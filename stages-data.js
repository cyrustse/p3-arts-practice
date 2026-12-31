// 香港教育局小三音樂與視覺藝術：5 大互動探險關卡題庫（30 個混合互動＋圖示挑戰）

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '音樂小琴手',
    subtitle: '音高・唱名 Do-Re-Mi・聽音辨認',
    icon: '🎹',
    badgeName: '音樂小琴手徽章',
    color: '#ef4444',
    bg: 'linear-gradient(135deg, #fee2e2, #ffedd5)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '節奏大師',
    subtitle: '拍子記號・音符時值・力度強弱',
    icon: '🥁',
    badgeName: '節奏大師徽章',
    color: '#f59e0b',
    bg: 'linear-gradient(135deg, #fef3c7, #fef9c3)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '樂器博物館',
    subtitle: '中西樂器・吹拉彈打分類',
    icon: '🎻',
    badgeName: '樂器達人徽章',
    color: '#8b5cf6',
    bg: 'linear-gradient(135deg, #ede9fe, #fce7f3)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '魔法調色室',
    subtitle: '三原色混色・間色・冷暖色',
    icon: '🎨',
    badgeName: '調色魔法師徽章',
    color: '#06b6d4',
    bg: 'linear-gradient(135deg, #cffafe, #dcfce7)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '視藝小畫家',
    subtitle: '左右對稱・線條情感・近大遠小',
    icon: '🖼️',
    badgeName: '視藝小畫家徽章',
    color: '#ec4899',
    bg: 'linear-gradient(135deg, #fce7f3, #ffedd5)'
  }
];

function svgStaffNote(posY, label = '') {
  return `
    <svg viewBox="0 0 260 110" class="art-svg">
      <rect width="260" height="110" rx="12" fill="#fffdf7" stroke="#fed7aa" stroke-width="2"/>
      ${[25, 40, 55, 70, 85].map(y => `<line x1="20" y1="${y}" x2="240" y2="${y}" stroke="#64748b" stroke-width="1.5"/>`).join('')}
      <text x="28" y="73" font-size="48" fill="#1e293b">𝄞</text>
      <ellipse cx="145" cy="${posY}" rx="11" ry="8" fill="#ef4444" transform="rotate(-15 145 ${posY})"/>
      <line x1="155" y1="${posY}" x2="155" y2="${posY - 36}" stroke="#ef4444" stroke-width="3"/>
      ${label ? `<text x="195" y="60" font-size="16" font-weight="800" fill="#0f172a">${label}</text>` : ''}
    </svg>
  `;
}

function svgDynamics(symbol, desc) {
  return `
    <svg viewBox="0 0 240 100" class="art-svg">
      <rect width="240" height="100" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>
      <text x="120" y="64" text-anchor="middle" font-size="48" font-weight="900" font-style="italic" fill="#b45309">${symbol}</text>
      ${desc ? `<text x="120" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">${desc}</text>` : ''}
    </svg>
  `;
}

function svgPerspective() {
  return `
    <svg viewBox="0 0 280 140" class="art-svg">
      <rect width="280" height="140" rx="14" fill="#e0f2fe"/>
      <rect y="75" width="280" height="65" fill="#86efac"/>
      <polygon points="120,75 160,75 245,140 35,140" fill="#cbd5e1"/>
      <!-- 遠樹（小） -->
      <rect x="92" y="62" width="5" height="15" fill="#78350f"/>
      <circle cx="94" cy="56" r="10" fill="#15803d"/>
      <!-- 近樹（大） -->
      <rect x="42" y="82" width="12" height="36" fill="#78350f"/>
      <circle cx="48" cy="68" r="24" fill="#16a34a"/>
    </svg>
  `;
}

function svgLines(kind) {
  if (kind === 'zigzag') {
    return `
      <svg viewBox="0 0 260 90" class="art-svg">
        <rect width="260" height="90" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2"/>
        <polyline points="20,65 55,25 90,65 125,25 160,65 195,25 235,65" fill="none" stroke="#dc2626" stroke-width="5" stroke-linejoin="miter"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 260 90" class="art-svg">
      <rect width="260" height="90" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
      <path d="M 20 45 Q 50 15, 80 45 T 140 45 T 200 45 T 245 45" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
    </svg>
  `;
}

export const CHALLENGES = [
  // ==================== STAGE 1: 🎹 音樂小琴手 (6關) ====================
  {
    id: 'a1',
    stageId: 'stage1',
    type: 'piano_melody',
    topic: '互動彈琴・唱名',
    prompt: '🎹 互動小遊戲：請喺下面嘅彩色鋼琴鍵，順序彈出《小星星》頭 4 個音：Do → Do → Sol → Sol！',
    targetSequence: ['Do', 'Do', 'Sol', 'Sol'],
    hint: '睇住琴鍵上面嘅字，撳兩下紅色「Do」，再撳兩下青色「Sol」！',
    explanation: '做得好！《小星星》嘅頭四個音就係 1-1-5-5（Do - Do - Sol - Sol）！'
  },
  {
    id: 'a2',
    stageId: 'stage1',
    type: 'piano_ear',
    topic: '互動聽音辨認',
    prompt: '👂 聽音大挑戰：撳一下「🔊 播放神秘音符」，再喺下面鋼琴撳出同一個音！（提示：喺 Do、Mi、Sol 之中）',
    targetNote: 'Sol',
    hint: '可以多撳幾次「播放神秘音符」，再逐個試彈比較高低音！',
    explanation: '好耳力！呢個明亮嘅音正正係「Sol (5)」。'
  },
  {
    id: 'a3',
    stageId: 'stage1',
    type: 'choice',
    topic: '音階與音高',
    svg: () => svgStaffNote(55, '高低音'),
    prompt: '在音階「Do, Re, Mi, Fa, Sol, La, Ti」中，哪一個音比「Mi」高一音？',
    options: ['Re', 'Fa', 'Sol', 'Do'],
    answer: 'Fa',
    explanation: '音階由低至高排列是 Do → Re → Mi → Fa → Sol → La → Ti，所以比 Mi 高一音是 Fa！'
  },
  {
    id: 'a4',
    stageId: 'stage1',
    type: 'piano_melody',
    topic: '互動彈琴・《兩隻老虎》',
    prompt: '🎹 互動小遊戲：試下用鋼琴彈出《兩隻老虎》頭 4 個音：Do → Re → Mi → Do！',
    targetSequence: ['Do', 'Re', 'Mi', 'Do'],
    hint: '依次撳：紅(Do) → 橙(Re) → 黃(Mi) → 紅(Do)！',
    explanation: '太棒喇！1-2-3-1（Do-Re-Mi-Do）就係經典兒歌《兩隻老虎》嘅開頭！'
  },
  {
    id: 'a5',
    stageId: 'stage1',
    type: 'choice',
    topic: '五線譜概念',
    svg: () => svgStaffNote(28, '高？低？'),
    prompt: '在五線譜上，音符的位置越「高」，代表聲音越怎樣？',
    options: ['越低沉', '越高音', '越大聲', '越慢'],
    answer: '越高音',
    explanation: '五線譜好似樓梯咁：位置越高代表音高越高，位置越低代表音高越低。'
  },
  {
    id: 'a6',
    stageId: 'stage1',
    type: 'piano_ear',
    topic: '互動聽音辨認',
    prompt: '👂 聽音大挑戰：撳「🔊 播放神秘音符」，再喺鋼琴彈出呢個高音！（提示：係 Do2 高音Do、Re 或 La）',
    targetNote: 'Do2',
    hint: '聽下佢係咪好高音？試下最右邊粉紅色嘅「高音Do」！',
    explanation: '答啱喇！最右邊嘅粉紅鍵「高音Do (1̇)」比低音 Do 高一個八度。'
  },

  // ==================== STAGE 2: 🥁 節奏大師 (6關) ====================
  {
    id: 'a7',
    stageId: 'stage2',
    type: 'rhythm_tap',
    topic: '互動拍節奏・3/4 拍',
    prompt: '🥁 節奏大挑戰：3/4 拍嘅規律係「強、弱、弱」！請依次撳下面嘅大鼓同小鼓：強 → 弱 → 弱！',
    targetPattern: ['strong', 'weak', 'weak'],
    hint: '先拍 1 下紅色「大鼓（強）」，再拍 2 下藍色「小鼓（弱）」！',
    explanation: '好節奏感！3/4 拍好似跳華爾滋圓舞曲咁，係「強、弱、弱（碰、恰、恰）」！'
  },
  {
    id: 'a8',
    stageId: 'stage2',
    type: 'choice',
    topic: '音符時值',
    svg: () => svgDynamics('♩', '四分音符'),
    prompt: '在 4/4 拍中，一個「四分音符」（♩）佔多少拍？',
    options: ['半拍', '1 拍', '2 拍', '4 拍'],
    answer: '1 拍',
    explanation: '在 4/4 拍中：四分音符 ♩ = 1 拍、二分音符 𝅗𝅥 = 2 拍、全音符 𝅝 = 4 拍。'
  },
  {
    id: 'a9',
    stageId: 'stage2',
    type: 'rhythm_tap',
    topic: '互動拍節奏・2/4 拍',
    prompt: '🥁 節奏大挑戰：進行曲（2/4 拍）好似行步操「一、二、一、二」！請拍出：強 → 弱 → 強 → 弱！',
    targetPattern: ['strong', 'weak', 'strong', 'weak'],
    hint: '紅（強）→ 藍（弱）→ 紅（強）→ 藍（弱）！',
    explanation: '好整齊！2/4 拍嘅強弱規律係「強、弱」，最常用於輕快嘅進行曲！'
  },
  {
    id: 'a10',
    stageId: 'stage2',
    type: 'choice',
    topic: '力度記號',
    svg: () => svgDynamics('p', 'piano'),
    prompt: '樂譜上的力度記號「p」（piano）代表要怎樣演奏？',
    options: ['強（大聲）', '弱（輕聲）', '越來越快', '停止演奏'],
    answer: '弱（輕聲）',
    explanation: '「p」（piano）代表弱／輕聲；「f」（forte）代表強／大聲。'
  },
  {
    id: 'a11',
    stageId: 'stage2',
    type: 'choice',
    topic: '力度記號',
    svg: () => svgDynamics('f', 'forte'),
    prompt: '如果想表達雄壯有力、大聲的感覺，樂譜上會寫哪個力度記號？',
    options: ['p', 'pp', 'f', 'mp'],
    answer: 'f',
    explanation: '「f」（forte）代表強（大聲），「ff」代表很強！'
  },
  {
    id: 'a12',
    stageId: 'stage2',
    type: 'choice',
    topic: '音符加減',
    prompt: '一個「二分音符」（2 拍）加上兩個「四分音符」（各 1 拍），總共是多少拍？',
    options: ['2 拍', '3 拍', '4 拍', '5 拍'],
    answer: '4 拍',
    explanation: '2 拍 + 1 拍 + 1 拍 = 4 拍，剛好等於一個「全音符」的時值！'
  },

  // ==================== STAGE 3: 🎻 樂器博物館 (6關) ====================
  {
    id: 'a13',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・中西樂器',
    prompt: '🏛️ 博物館整理員：請將下面 4 件樂器，分類放入「🏮 中國樂器」同「🎼 西洋樂器」展櫃！（撳樂器可以聽試音）',
    bins: [
      { id: 'cn', label: '🏮 中國樂器' },
      { id: 'west', label: '🎼 西洋樂器' }
    ],
    items: [
      { id: 'guzheng', label: '古箏', emoji: '🪕', family: 'plucked', bin: 'cn' },
      { id: 'violin', label: '小提琴', emoji: '🎻', family: 'bowed', bin: 'west' },
      { id: 'erhu', label: '二胡', emoji: '🎻', family: 'bowed', bin: 'cn' },
      { id: 'trumpet', label: '小號', emoji: '🎺', family: 'wind', bin: 'west' }
    ],
    explanation: '整理得好乾淨！古箏同二胡係中國傳統樂器；小提琴同小號係西洋管弦樂器。'
  },
  {
    id: 'a14',
    stageId: 'stage3',
    type: 'choice',
    topic: '中國樂器分類',
    prompt: '「古箏」同「琵琶」都係用手指撥動琴弦發聲，佢哋屬於邊一類中國樂器？',
    options: ['吹管樂器', '拉弦樂器', '彈撥樂器', '敲擊樂器'],
    answer: '彈撥樂器',
    explanation: '中國樂器分為「吹、拉、彈、打」四大類：古箏和琵琶屬於「彈撥樂器」。'
  },
  {
    id: 'a15',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・演奏方式',
    prompt: '🎧 聽聲分類：將下面 4 件樂器分成「💨 吹氣發聲（吹管）」同「🥁 敲打發聲（敲擊）」！',
    bins: [
      { id: 'wind', label: '💨 吹管樂器' },
      { id: 'perc', label: '🥁 敲擊樂器' }
    ],
    items: [
      { id: 'flute', label: '牧童笛', emoji: '🪈', family: 'wind', bin: 'wind' },
      { id: 'drum', label: '大鼓', emoji: '🥁', family: 'percussion', bin: 'perc' },
      { id: 'dizi', label: '中國笛子', emoji: '🎋', family: 'wind', bin: 'wind' },
      { id: 'triangle', label: '三角鐵', emoji: '🔔', family: 'percussion', bin: 'perc' }
    ],
    explanation: '完全正確！牧童笛同笛子靠吹氣振動空氣柱發聲；大鼓同三角鐵靠敲擊發聲。'
  },
  {
    id: 'a16',
    stageId: 'stage3',
    type: 'choice',
    topic: '中國拉弦樂器',
    prompt: '以下哪一種樂器只有兩條弦，用弓拉出優美動人的聲音？',
    options: ['二胡', '古箏', '木魚', '嗩吶'],
    answer: '二胡',
    explanation: '「二胡」有兩條弦，屬於中國拉弦樂器，音色非常富有表現力。'
  },
  {
    id: 'a17',
    stageId: 'stage3',
    type: 'choice',
    topic: '西洋樂器',
    prompt: '在西洋管弦樂團中，小提琴、中提琴、大提琴屬於哪一個家族？',
    options: ['弦樂器', '木管樂器', '銅管樂器', '敲擊樂器'],
    answer: '弦樂器',
    explanation: '它們都靠琴弓摩擦琴弦發聲，屬於西洋弦樂器家族。'
  },
  {
    id: 'a18',
    stageId: 'stage3',
    type: 'choice',
    topic: '敲擊樂器特性',
    prompt: '在音樂課堂常用的敲擊樂器中，哪一種可以奏出「高低不同」的音階（有固定音高）？',
    options: ['響板', '沙槌', '木琴', '三角鐵'],
    answer: '木琴',
    explanation: '木琴（或鋼片琴）有長短不同的音片，可以敲出 Do-Re-Mi 的旋律，屬於有固定音高的敲擊樂器！'
  },

  // ==================== STAGE 4: 🎨 魔法調色室 (6關) ====================
  {
    id: 'a19',
    stageId: 'stage4',
    type: 'color_mix',
    topic: '互動混色實驗・間色',
    prompt: '🧪 調色實驗 1：請從「紅、黃、藍」三原色中，選出 2 支顏料倒進調色碗，調出「🟠 橙色」！',
    targetColor: 'orange',
    targetLabel: '🟠 橙色',
    targetHex: '#f97316',
    required: ['red', 'yellow'],
    explanation: '魔法成功！紅色 ＋ 黃色 ＝ 橙色（間色）。'
  },
  {
    id: 'a20',
    stageId: 'stage4',
    type: 'color_mix',
    topic: '互動混色實驗・間色',
    prompt: '🧪 調色實驗 2：請選出 2 支三原色顏料，幫小青蛙調出「🟢 綠色」！',
    targetColor: 'green',
    targetLabel: '🟢 綠色',
    targetHex: '#22c55e',
    required: ['yellow', 'blue'],
    explanation: '魔法成功！黃色 ＋ 藍色 ＝ 綠色（間色）。'
  },
  {
    id: 'a21',
    stageId: 'stage4',
    type: 'color_mix',
    topic: '互動混色實驗・間色',
    prompt: '🧪 調色實驗 3：請選出 2 支三原色顏料，為提子調出「🟣 紫色」！',
    targetColor: 'purple',
    targetLabel: '🟣 紫色',
    targetHex: '#a855f7',
    required: ['red', 'blue'],
    explanation: '魔法成功！紅色 ＋ 藍色 ＝ 紫色（間色）。'
  },
  {
    id: 'a22',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・暖色與冷色',
    prompt: '🌡️ 色彩溫度計：將下面 4 種顏色分類放入「☀️ 暖色系（溫暖活潑）」同「❄️ 冷色系（清涼寧靜）」！',
    bins: [
      { id: 'warm', label: '☀️ 暖色系' },
      { id: 'cool', label: '❄️ 冷色系' }
    ],
    items: [
      { id: 'c_red', label: '火紅色', emoji: '🔴', bin: 'warm' },
      { id: 'c_blue', label: '海洋藍', emoji: '🔵', bin: 'cool' },
      { id: 'c_orange', label: '太陽橙', emoji: '🟠', bin: 'warm' },
      { id: 'c_green', label: '森林綠', emoji: '🟢', bin: 'cool' }
    ],
    explanation: '好醒目！紅、橙、黃令人聯想到太陽同火焰，係暖色；藍、綠令人聯想到大海同冰雪，係冷色。'
  },
  {
    id: 'a23',
    stageId: 'stage4',
    type: 'choice',
    topic: '三原色知識',
    prompt: '在顏料調色中，哪三種顏色稱為「三原色」（不能由其他顏色調出來）？',
    options: ['紅、黃、藍', '紅、綠、紫', '黑、白、灰', '橙、綠、紫'],
    answer: '紅、黃、藍',
    explanation: '紅、黃、藍是顏料的三原色，把它們兩兩混合就會變成橙、綠、紫三種間色！'
  },
  {
    id: 'a24',
    stageId: 'stage4',
    type: 'choice',
    topic: '色彩明度',
    prompt: '在紅色水彩中加入大量「白色」顏料，紅色會變成怎樣？',
    options: ['變成深黑色', '變成淺粉紅色（更明亮）', '變成綠色', '完全沒有變化'],
    answer: '變成淺粉紅色（更明亮）',
    explanation: '加入白色可以提高顏色的明度，令深色變淺（如紅＋白變粉紅）。'
  },

  // ==================== STAGE 5: 🖼️ 視藝小畫家 (6關) ====================
  {
    id: 'a25',
    stageId: 'stage5',
    type: 'symmetry_grid',
    topic: '互動拼圖・左右對稱',
    prompt: '🦋 蝴蝶對稱挑戰：左邊係蝴蝶嘅左翼，請喺右邊方格點擊上色，砌出「完全左右對稱」嘅右翼！',
    // 4 rows x 3 cols (left side template; right side is mirror!)
    leftPattern: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 1, 1],
      [1, 0, 0]
    ],
    color: '#ec4899',
    explanation: '好靚嘅對稱蝴蝶！左右對稱嘅圖形沿中間摺線對摺時，兩邊會完全重合！'
  },
  {
    id: 'a26',
    stageId: 'stage5',
    type: 'choice',
    topic: '構圖與透視',
    svg: () => svgPerspective(),
    prompt: '觀察這幅風景畫：前面的樹畫得很大，遠處的樹畫得很小，這是運用了什麼構圖方法來表現遠近？',
    options: ['近大遠小', '近小遠大', '左右對稱', '全部一樣大'],
    answer: '近大遠小',
    explanation: '「近大遠小」能讓平面圖畫產生立體的空間感和距離感！'
  },
  {
    id: 'a27',
    stageId: 'stage5',
    type: 'choice',
    topic: '線條與情感',
    svg: () => svgLines('zigzag'),
    prompt: '這條尖銳的「鋸齒折線」，最適合用來表達哪一種感覺或畫面？',
    options: ['閃電、激動或緊張的感覺', '平靜安睡的湖面', '輕柔飄浮的白雲', '慢慢流動的小溪'],
    answer: '閃電、激動或緊張的感覺',
    explanation: '鋸齒折線尖銳有力，常常用來表現閃電、爆炸或強烈激動的情緒！'
  },
  {
    id: 'a28',
    stageId: 'stage5',
    type: 'choice',
    topic: '線條與情感',
    svg: () => svgLines('wave'),
    prompt: '柔和的「波浪曲線」，通常給人什麼感覺？',
    options: ['生硬、危險', '柔美、流動、輕鬆', '尖銳、刺痛', '憤怒、吵鬧'],
    answer: '柔美、流動、輕鬆',
    explanation: '波浪線條流暢柔和，常常用來畫海浪、微風、飄帶，給人輕鬆優美的感覺。'
  },
  {
    id: 'a29',
    stageId: 'stage5',
    type: 'symmetry_grid',
    topic: '互動拼圖・剪紙對稱',
    prompt: '✂️ 傳統剪紙挑戰：請按照左邊嘅愛心圖案，喺右邊點擊填色完成對稱剪紙！',
    leftPattern: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 1],
      [0, 0, 1]
    ],
    color: '#ef4444',
    explanation: '剪紙係中華傳統民間藝術，將紅紙對摺再剪，打開就會出現完美嘅左右對稱圖案！'
  },
  {
    id: 'a30',
    stageId: 'stage5',
    type: 'choice',
    topic: '視藝媒介與創作',
    prompt: '如果想用樹葉表面凸起的葉脈，蘸上顏料印在畫紙上，這種創作方法叫做什麼？',
    options: ['拓印／印畫', '素描', '摺紙', '泥塑'],
    answer: '拓印／印畫',
    explanation: '利用物件本身嘅凹凸質感蘸上顏料印出紋理，叫做「拓印／印畫」，好玩又有獨特肌理！'
  }
];
