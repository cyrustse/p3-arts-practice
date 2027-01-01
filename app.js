import {
  NOTE_LIST,
  playNote,
  playMelody,
  playDrum,
  playInstrumentPreview,
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakCantonese
} from './audio-engine.js';
import { STAGES, CHALLENGES } from './stages-data.js';
import { DAILY_BANK } from './daily-bank.js';

const ALL_QUESTIONS = [...CHALLENGES, ...DAILY_BANK];
const DAILY_QUIZ_COUNT = 30;

const STORAGE = {
  stars: 'p3_arts_stars',
  streak: 'p3_arts_streak',
  badges: 'p3_arts_badges',
  stageScores: 'p3_arts_stage_scores',
  wrongIds: 'p3_arts_wrong_ids',
  dailyDates: 'p3_arts_daily_dates',
  seenIds: 'p3_arts_seen_ids'
};

const state = {
  view: 'map',
  mode: 'stage', // 'stage' | 'daily' | 'wrong'
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE.wrongIds) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),
  seenIds: JSON.parse(localStorage.getItem(STORAGE.seenIds) || '[]'),
  activeStage: null, // stage object or null (daily / wrong review)
  list: [],
  idx: 0,
  answered: false,
  sessionCorrect: 0,
  // per-challenge interactive states
  selectedChoice: null,
  seqInput: [],
  mixSelected: [],
  sortSelectedItem: null,
  sortPlacements: {}, // itemId -> binId
  symGrid: [] // 4x3 right half
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewStudio: document.getElementById('view-studio'),
  viewBadges: document.getElementById('view-badges'),
  dailyBanner: document.getElementById('dailyBanner'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid')
};

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.wrongIds, JSON.stringify(state.wrongIds));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  localStorage.setItem(STORAGE.seenIds, JSON.stringify(state.seenIds));
  renderHUD();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongIds.length;
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewPlay.classList.toggle('hidden', view !== 'play');
  el.viewStudio.classList.toggle('hidden', view !== 'studio');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');

  if (view === 'map') renderMap();
  if (view === 'daily') startDaily30();
  if (view === 'badges') renderBadges();
  if (view === 'studio') resizeStudioCanvas();
  if (view === 'wrong') startWrongReview();
}

function renderDailyBanner() {
  if (!el.dailyBanner) return;
  const today = getTodayKey();
  const checkedToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = Math.min(state.seenIds.length, DAILY_BANK.length);

  el.dailyBanner.innerHTML = `
    <div class="daily-banner-left">
      <div class="daily-banner-title">📅 每日 30 題藝術大挑戰（${DAILY_BANK.length} 題精選題庫）</div>
      <div class="daily-banner-sub">
        優先重溫錯題＋智能抽取未做新題，連續 5 日唔重複，輕鬆備戰小三音樂與視藝！
      </div>
      <div class="daily-status-row">
        <span class="daily-pill ${checkedToday ? 'checked' : 'unchecked'}">
          ${checkedToday ? '✅ 今日已打卡' : '📅 今日未打卡'}
        </span>
        <span class="daily-pill">🔥 累積打卡 ${totalDays} 天</span>
        <span class="daily-pill">📚 已探索 ${seenCount} / ${DAILY_BANK.length} 題</span>
      </div>
    </div>
    <div class="daily-banner-cta">
      <button class="btn-primary" id="startDailyBannerBtn">📅 開始今日 30 題挑戰</button>
    </div>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => switchView('daily'));
}

function renderMap() {
  renderDailyBanner();
  el.stagesGrid.innerHTML = STAGES.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = CHALLENGES.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">第 ${st.num} 島 ${hasBadge ? '・🏅已獲徽章' : ''}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="最高紀錄 ${best}/${total}">${starStr}</div>
          <span class="play-pill">開始闖關 →</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? '✅ 已解鎖！好犀利！' : `於「${st.title}」答對 5 題解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  state.mode = 'stage';
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.list = CHALLENGES.filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewStudio.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startDaily30() {
  state.mode = 'daily';
  state.activeStage = null;

  // 1. Prioritize Daily Bank questions currently in wrongIds
  const wrongPool = shuffle(DAILY_BANK.filter((q) => state.wrongIds.includes(q.id)));
  const wrongIdSet = new Set(wrongPool.map((q) => q.id));

  // 2. Prioritize unseen Daily Bank questions (reset cycle if all 150 have been seen)
  let unseenPool = shuffle(
    DAILY_BANK.filter((q) => !wrongIdSet.has(q.id) && !state.seenIds.includes(q.id))
  );

  if (unseenPool.length === 0 && state.seenIds.length >= DAILY_BANK.length) {
    state.seenIds = [];
    saveState();
    unseenPool = shuffle(DAILY_BANK.filter((q) => !wrongIdSet.has(q.id)));
  }

  const picked = [...wrongPool, ...unseenPool].slice(0, DAILY_QUIZ_COUNT);

  // 3. If still fewer than 30 (e.g., last partial cycle), top up from remaining bank
  if (picked.length < DAILY_QUIZ_COUNT) {
    const pickedIdSet = new Set(picked.map((q) => q.id));
    const restPool = shuffle(DAILY_BANK.filter((q) => !pickedIdSet.has(q.id)));
    picked.push(...restPool.slice(0, DAILY_QUIZ_COUNT - picked.length));
  }

  state.list = picked;
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewStudio.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startWrongReview() {
  state.mode = 'wrong';
  state.activeStage = null;
  state.list = ALL_QUESTIONS.filter((c) => state.wrongIds.includes(c.id));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewStudio.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">錯題本暫時清空！</h2>
        <p style="color:#64748b;margin-bottom:18px;">表現非常好，快去藝術探險島或者挑戰每日 30 題啦！</p>
        <div class="action-row">
          <button class="btn-primary" id="emptyBackBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="emptyDailyBtn">📅 挑戰每日 30 題</button>
        </div>
      </div>
    `;
    document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('emptyDailyBtn').addEventListener('click', () => switchView('daily'));
    return;
  }
  renderChallenge();
}

function resetPerChallengeState(c) {
  state.answered = false;
  state.selectedChoice = null;
  state.seqInput = [];
  state.mixSelected = [];
  state.sortSelectedItem = null;
  state.sortPlacements = {};
  if (c.type === 'symmetry_grid') {
    state.symGrid = c.leftPattern.map((row) => row.map(() => 0));
  }
}

function renderChallenge() {
  if (state.idx >= state.list.length) {
    renderStageComplete();
    return;
  }

  const c = state.list[state.idx];
  resetPerChallengeState(c);
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.mode === 'stage' && state.activeStage
      ? `${state.activeStage.icon} ${state.activeStage.title}`
      : state.mode === 'daily'
        ? '📅 每日 30 題'
        : '📕 錯題重溫';

  let interactiveHtml = '';
  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${shuffle(c.options)
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${escapeAttr(opt)}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'piano_melody') {
    interactiveHtml = `
      <div class="seq-slots" id="seqSlots">
        ${c.targetSequence.map((_, i) => `<div class="seq-slot" id="slot-${i}">?</div>`).join('')}
      </div>
      <div class="piano-wrap">
        <div class="piano-keys" id="gamePianoKeys">
          ${NOTE_LIST.map(
            (n) => `
            <button class="piano-key" data-note="${n.id}" style="background:${n.color}">
              <span class="key-num">${n.num}</span>
              <span>${n.label}</span>
            </button>
          `
          ).join('')}
        </div>
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="demoMelodyBtn">🔊 聽一次目標旋律</button>
        <button class="btn-secondary" id="clearSeqBtn">🔄 重新彈奏</button>
      </div>
    `;
  } else if (c.type === 'piano_ear') {
    interactiveHtml = `
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-primary" id="playMysteryBtn">🔊 播放神秘音符</button>
      </div>
      <div class="seq-slots">
        <div class="seq-slot" id="earSelectedSlot" style="min-width:160px;">尚未選擇音符</div>
      </div>
      <div class="piano-wrap">
        <div class="piano-keys" id="gamePianoKeys">
          ${NOTE_LIST.map(
            (n) => `
            <button class="piano-key" data-note="${n.id}" style="background:${n.color}">
              <span class="key-num">${n.num}</span>
              <span>${n.label}</span>
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;
  } else if (c.type === 'rhythm_tap') {
    interactiveHtml = `
      <div class="seq-slots" id="seqSlots">
        ${c.targetPattern.map((_, i) => `<div class="seq-slot" id="slot-${i}">?</div>`).join('')}
      </div>
      <div class="drum-arena">
        <button class="drum-pad drum-strong" id="drumStrongBtn">
          <span style="font-size:2.2rem">🥁</span>
          <span>大鼓（強）</span>
        </button>
        <button class="drum-pad drum-weak" id="drumWeakBtn">
          <span style="font-size:2rem">🪘</span>
          <span>小鼓（弱）</span>
        </button>
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="clearSeqBtn">🔄 重新拍打</button>
      </div>
    `;
  } else if (c.type === 'color_mix') {
    interactiveHtml = `
      <div class="mix-lab">
        <div class="paint-tubes">
          <button class="paint-btn" data-paint="red" style="background:#ef4444">🔴 紅色顏料</button>
          <button class="paint-btn" data-paint="yellow" style="background:#eab308;color:#1e293b">🟡 黃色顏料</button>
          <button class="paint-btn" data-paint="blue" style="background:#3b82f6">🔵 藍色顏料</button>
        </div>
        <div class="mixing-bowl" id="mixingBowl">揀 2 支顏料</div>
        <button class="btn-secondary" id="resetMixBtn">🧹 洗乾淨調色碗</button>
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#64748b;text-align:center;margin-bottom:10px;">
        玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！
      </p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}" data-family="${it.family || ''}">
            <span>${it.emoji}</span><span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  } else if (c.type === 'symmetry_grid') {
    const leftCells = c.leftPattern
      .flat()
      .map((val) => `<div class="sym-cell" style="background:${val ? c.color : '#f8fafc'}"></div>`)
      .join('');
    const rightCells = c.leftPattern
      .map((row, r) =>
        row
          .map((_, col) => `<div class="sym-cell editable" data-r="${r}" data-c="${col}"></div>`)
          .join('')
      )
      .join('');
    interactiveHtml = `
      <div class="sym-wrap">
        <div class="sym-half">${leftCells}</div>
        <div class="sym-axis" title="對稱軸"></div>
        <div class="sym-half" id="symRightGrid">${rightCells}</div>
      </div>
    `;
  }

  const unitLabel = state.mode === 'stage' ? '關' : '題';
  const nextLabel =
    state.idx + 1 < total
      ? state.mode === 'stage'
        ? '下一關 →'
        : '下一題 →'
      : state.mode === 'daily'
        ? '完成今日打卡 🎉'
        : '查看過關獎勵 🏆';

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span style="font-weight:900;color:#be185d">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#64748b">第 ${state.idx + 1} / ${total} ${unitLabel}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">檢查答案 ✨</button>
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakCantonese(c.prompt));
  document.getElementById('submitBtn').addEventListener('click', () => handleSubmit(c));
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.idx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'piano_melody') {
    document.getElementById('demoMelodyBtn').addEventListener('click', () => playMelody(c.targetSequence));
    document.getElementById('clearSeqBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.seqInput = [];
      c.targetSequence.forEach((_, i) => {
        const slot = document.getElementById(`slot-${i}`);
        slot.textContent = '?';
        slot.classList.remove('filled');
      });
    });
    document.querySelectorAll('#gamePianoKeys .piano-key').forEach((key) => {
      key.addEventListener('click', () => {
        const note = key.dataset.note;
        playNote(note, 0.45, true);
        if (state.answered || state.seqInput.length >= c.targetSequence.length) return;
        const pos = state.seqInput.length;
        state.seqInput.push(note);
        const slot = document.getElementById(`slot-${pos}`);
        slot.textContent = NOTE_LIST.find((n) => n.id === note)?.label || note;
        slot.classList.add('filled');
      });
    });
  } else if (c.type === 'piano_ear') {
    document.getElementById('playMysteryBtn').addEventListener('click', () => playNote(c.targetNote, 0.7, true));
    document.querySelectorAll('#gamePianoKeys .piano-key').forEach((key) => {
      key.addEventListener('click', () => {
        const note = key.dataset.note;
        playNote(note, 0.45, true);
        if (state.answered) return;
        state.selectedChoice = note;
        const slot = document.getElementById('earSelectedSlot');
        slot.textContent = '已選：' + (NOTE_LIST.find((n) => n.id === note)?.label || note);
        slot.classList.add('filled');
      });
    });
  } else if (c.type === 'rhythm_tap') {
    const pushBeat = (beat, label, isStrong) => {
      playDrum(isStrong);
      if (state.answered || state.seqInput.length >= c.targetPattern.length) return;
      const pos = state.seqInput.length;
      state.seqInput.push(beat);
      const slot = document.getElementById(`slot-${pos}`);
      slot.textContent = label;
      slot.classList.add('filled');
    };
    document.getElementById('drumStrongBtn').addEventListener('click', () => pushBeat('strong', '強', true));
    document.getElementById('drumWeakBtn').addEventListener('click', () => pushBeat('weak', '弱', false));
    document.getElementById('clearSeqBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.seqInput = [];
      c.targetPattern.forEach((_, i) => {
        const slot = document.getElementById(`slot-${i}`);
        slot.textContent = '?';
        slot.classList.remove('filled');
      });
    });
  } else if (c.type === 'color_mix') {
    const bowl = document.getElementById('mixingBowl');
    const updateBowl = () => {
      const s = [...state.mixSelected].sort().join('+');
      const map = {
        red: { hex: '#ef4444', text: '🔴 紅色', fg: '#fff' },
        yellow: { hex: '#eab308', text: '🟡 黃色', fg: '#1e293b' },
        blue: { hex: '#3b82f6', text: '🔵 藍色', fg: '#fff' },
        'red+yellow': { hex: '#f97316', text: '🟠 橙色！', fg: '#fff' },
        'blue+yellow': { hex: '#22c55e', text: '🟢 綠色！', fg: '#fff' },
        'blue+red': { hex: '#a855f7', text: '🟣 紫色！', fg: '#fff' }
      };
      const res = map[s];
      if (!res) {
        bowl.style.background = '#f8fafc';
        bowl.style.color = '#475569';
        bowl.textContent = '揀 2 支顏料';
      } else {
        bowl.style.background = res.hex;
        bowl.style.color = res.fg;
        bowl.textContent = res.text;
        playSfx('splash');
      }
    };
    document.querySelectorAll('.paint-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        const p = btn.dataset.paint;
        if (state.mixSelected.includes(p)) {
          state.mixSelected = state.mixSelected.filter((x) => x !== p);
          btn.classList.remove('selected');
        } else if (state.mixSelected.length < 2) {
          state.mixSelected.push(p);
          btn.classList.add('selected');
        }
        updateBowl();
      });
    });
    document.getElementById('resetMixBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.mixSelected = [];
      document.querySelectorAll('.paint-btn').forEach((b) => b.classList.remove('selected'));
      updateBowl();
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
      });
      document.querySelectorAll('.sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };
    document.querySelectorAll('.sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.answered) return;
        if (ch.dataset.family) playInstrumentPreview(ch.dataset.family);
        state.sortSelectedItem = ch.dataset.item;
        renderBins();
      });
    });
    document.querySelectorAll('.bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.answered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('splash');
        renderBins();
      });
    });
    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      renderBins();
    });
  } else if (c.type === 'symmetry_grid') {
    document.querySelectorAll('#symRightGrid .sym-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        if (state.answered) return;
        const r = Number(cell.dataset.r);
        const col = Number(cell.dataset.c);
        state.symGrid[r][col] = state.symGrid[r][col] ? 0 : 1;
        cell.style.background = state.symGrid[r][col] ? c.color : '#f8fafc';
        playNote('Sol', 0.12);
      });
    });
  }
}

function handleSubmit(c) {
  if (state.answered) return;
  let isCorrect = false;

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'piano_melody') {
    if (state.seqInput.length < c.targetSequence.length) return alert('仲未彈完所有音符呀！');
    isCorrect = c.targetSequence.every((n, i) => state.seqInput[i] === n);
  } else if (c.type === 'piano_ear') {
    if (!state.selectedChoice) return alert('請先聽音再喺鋼琴撳一個音符！');
    isCorrect = state.selectedChoice === c.targetNote;
  } else if (c.type === 'rhythm_tap') {
    if (state.seqInput.length < c.targetPattern.length) return alert('仲未拍完所有拍子呀！');
    isCorrect = c.targetPattern.every((b, i) => state.seqInput[i] === b);
  } else if (c.type === 'color_mix') {
    if (state.mixSelected.length < 2) return alert('請揀 2 支三原色顏料進行混色！');
    const chosen = [...state.mixSelected].sort().join('+');
    const req = [...c.required].sort().join('+');
    isCorrect = chosen === req;
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert('請將全部 4 個項目都分類放入展櫃／分類箱先！');
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  } else if (c.type === 'symmetry_grid') {
    // Mirror check: right[r][col] === left[r][2 - col]
    isCorrect = c.leftPattern.every((row, r) =>
      row.every((_, col) => state.symGrid[r][col] === c.leftPattern[r][row.length - 1 - col])
    );
  }

  state.answered = true;
  if (state.mode === 'daily' && !state.seenIds.includes(c.id)) {
    state.seenIds.push(c.id);
  }
  if (isCorrect) {
    state.sessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (state.mode === 'wrong' || state.mode === 'daily') {
      state.wrongIds = state.wrongIds.filter((id) => id !== c.id);
    }
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(c.id)) state.wrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  fb.innerHTML = `
    <div style="font-size:1.1rem;margin-bottom:6px;">
      ${isCorrect ? '🎉 太犀利喇！答啱咗，加 1 粒星！' : '💡 差少少呀！唔緊要，睇下小貼士再加油！'}
    </div>
    <div>${c.explanation}</div>
  `;

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderStageComplete() {
  const total = state.list.length;
  const ok = state.sessionCorrect;

  if (state.mode === 'daily') {
    const today = getTodayKey();
    const firstCheckInToday = !state.dailyDates.includes(today);
    if (firstCheckInToday) {
      state.dailyDates.push(today);
      saveState();
    }
    playSfx('win');

    const pct = total ? Math.round((ok / total) * 100) : 0;
    const seenCount = Math.min(state.seenIds.length, DAILY_BANK.length);

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.5rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.6rem;margin:8px 0;">📅 每日 30 題藝術挑戰完成！</h2>
        <div style="font-size:2.6rem;font-weight:900;color:#ec4899;margin:8px 0;">${ok} / ${total} <span style="font-size:1.2rem;color:#64748b;">(${pct}%)</span></div>
        <div class="daily-checkin-card">
          <div style="font-size:1.15rem;margin-bottom:6px;">
            ${firstCheckInToday ? '✅ 今日打卡成功！你真係好勤力！' : '✅ 今日已打卡完成，額外加操好犀利！'}
          </div>
          <div style="font-size:0.95rem;">
            🔥 累積打卡 ${state.dailyDates.length} 天 ・ 📚 已探索 ${seenCount} / ${DAILY_BANK.length} 題
          </div>
        </div>
        <p style="color:#64748b;margin-bottom:20px;">
          ${pct >= 80 ? '音樂同視藝知識都好穩陣，繼續保持每日打卡好習慣！' : '做得好！可以去錯題重溫再鞏固一下，明天繼續加油！'}
        </p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="replayDailyBtn">📅 再挑戰 30 題</button>
          ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="goWrongBtn">📕 重溫錯題 (${state.wrongIds.length})</button>` : ''}
        </div>
      </div>
    `;

    document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('replayDailyBtn').addEventListener('click', () => startDaily30());
    const goWrongBtn = document.getElementById('goWrongBtn');
    if (goWrongBtn) goWrongBtn.addEventListener('click', () => switchView('wrong'));
    return;
  }

  let newBadgeMsg = '';

  if (state.mode === 'stage' && state.activeStage) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">🏅 恭喜解鎖新徽章：【${state.activeStage.badgeName}】！</div>`;
    }
    saveState();
  }
  playSfx('win');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${state.activeStage ? state.activeStage.title : '錯題重溫'} 完成！</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#ec4899;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#64748b;margin-bottom:20px;">
        ${ok >= 5 ? '你已經掌握晒呢個藝術島嶼嘅秘訣！' : '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
        <button class="btn-secondary" id="replayStageBtn">🔄 再玩一次</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('replayStageBtn').addEventListener('click', () => {
    if (state.activeStage) startStage(state.activeStage.id);
    else startWrongReview();
  });
}

// ================= 自由創作室：鋼琴 + 左右對稱畫板 =================
function initStudioPiano() {
  const wrap = document.getElementById('studioPianoKeys');
  wrap.innerHTML = NOTE_LIST.map(
    (n) => `
    <button class="piano-key" data-note="${n.id}" style="background:${n.color}">
      <span class="key-num">${n.num}</span>
      <span>${n.label}</span>
    </button>
  `
  ).join('');

  wrap.querySelectorAll('.piano-key').forEach((key) => {
    key.addEventListener('click', () => playNote(key.dataset.note, 0.5, true));
  });

  const songs = {
    star: ['Do', 'Do', 'Sol', 'Sol', 'La', 'La', 'Sol'],
    tiger: ['Do', 'Re', 'Mi', 'Do', 'Do', 'Re', 'Mi', 'Do'],
    ode: ['Mi', 'Mi', 'Fa', 'Sol', 'Sol', 'Fa', 'Mi', 'Re']
  };
  document.querySelectorAll('.song-btn').forEach((btn) => {
    btn.addEventListener('click', () => playMelody(songs[btn.dataset.song], 340));
  });
}

let studioMirror = true;
let studioColor = '#ec4899';
const studioCanvas = document.getElementById('studioCanvas');
const sCtx = studioCanvas.getContext('2d');

function drawMirrorAxis() {
  const rect = studioCanvas.getBoundingClientRect();
  if (!rect.width) return;
  sCtx.save();
  sCtx.strokeStyle = '#fbcfe8';
  sCtx.lineWidth = 2;
  sCtx.setLineDash([6, 6]);
  sCtx.beginPath();
  sCtx.moveTo(rect.width / 2, 0);
  sCtx.lineTo(rect.width / 2, rect.height);
  sCtx.stroke();
  sCtx.restore();
}

function resizeStudioCanvas() {
  const rect = studioCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const dpr = window.devicePixelRatio || 1;
  studioCanvas.width = rect.width * dpr;
  studioCanvas.height = rect.height * dpr;
  sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sCtx.fillStyle = '#ffffff';
  sCtx.fillRect(0, 0, rect.width, rect.height);
  if (studioMirror) drawMirrorAxis();
}

function initStudioCanvas() {
  let drawing = false;
  let lastPos = null;

  const getPos = (e) => {
    const r = studioCanvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width };
  };

  studioCanvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    studioCanvas.setPointerCapture(e.pointerId);
    lastPos = getPos(e);
  });

  studioCanvas.addEventListener('pointermove', (e) => {
    if (!drawing || !lastPos) return;
    const pos = getPos(e);
    sCtx.strokeStyle = studioColor;
    sCtx.lineWidth = 6;
    sCtx.lineCap = 'round';
    sCtx.beginPath();
    sCtx.moveTo(lastPos.x, lastPos.y);
    sCtx.lineTo(pos.x, pos.y);
    sCtx.stroke();

    if (studioMirror) {
      sCtx.beginPath();
      sCtx.moveTo(pos.w - lastPos.x, lastPos.y);
      sCtx.lineTo(pos.w - pos.x, pos.y);
      sCtx.stroke();
    }
    lastPos = pos;
  });

  const stop = () => {
    drawing = false;
    lastPos = null;
  };
  studioCanvas.addEventListener('pointerup', stop);
  studioCanvas.addEventListener('pointercancel', stop);

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      studioColor = sw.dataset.color;
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  document.getElementById('mirrorToggleBtn').addEventListener('click', (e) => {
    studioMirror = !studioMirror;
    e.currentTarget.textContent = `🪞 鏡像對稱：${studioMirror ? '開' : '關'}`;
  });

  document.getElementById('clearStudioCanvasBtn').addEventListener('click', resizeStudioCanvas);

  document.getElementById('saveArtBtn').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'my-p3-artwork.png';
    link.href = studioCanvas.toDataURL('image/png');
    link.click();
  });
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? '🔊 音效：開' : '🔇 音效：關';
});

renderHUD();
renderMap();
initStudioPiano();
initStudioCanvas();
