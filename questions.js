export const ARTS_QUESTIONS = [
  // ================= 音樂科 (Music) =================
  {
    id: 'm1',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '音符與時值',
    prompt: '在 4/4 拍中，一個「四分音符」（♩）佔多少拍？',
    options: ['1 拍', '2 拍', '4 拍', '半拍'],
    answer: '1 拍',
    explanation: '在 4/4 拍中，四分音符佔 1 拍，二分音符佔 2 拍，全音符佔 4 拍。'
  },
  {
    id: 'm2',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '力度記號',
    prompt: '樂譜上的力度記號「p」（piano）代表什麼意思？',
    options: ['弱（輕聲）', '強（大聲）', '漸強', '停頓'],
    answer: '弱（輕聲）',
    explanation: '「p」是義大利文 piano 的縮寫，代表弱（輕聲）；「f」（forte）代表強（大聲）。'
  },
  {
    id: 'm3',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '力度記號',
    prompt: '如果想表示音樂要「大聲（強）」，應該用哪一個記號？',
    options: ['f', 'p', 'mp', 'pp'],
    answer: 'f',
    explanation: '「f」代表強（forte），「p」代表弱，「mp」代表中弱，「pp」代表很弱。'
  },
  {
    id: 'm4',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '樂器分類',
    prompt: '以下哪一種屬於「中國彈撥樂器」？',
    options: ['古箏', '二胡', '笛子', '小提琴'],
    answer: '古箏',
    explanation: '古箏用手指撥弦發聲，屬於中國彈撥樂器；二胡是拉弦樂器，笛子是吹管樂器。'
  },
  {
    id: 'm5',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '拍子記號',
    prompt: '「3/4 拍」的強弱規律通常是怎樣的？',
    options: ['強、弱、弱', '強、弱', '強、弱、次強、弱', '弱、強、弱'],
    answer: '強、弱、弱',
    explanation: '3/4 拍每小節有 3 拍，節奏感像圓舞曲（華爾滋），規律是「強、弱、弱」。'
  },
  {
    id: 'm6',
    strand: 'music',
    strandLabel: '🎵 音樂科',
    topic: '音高與唱名',
    prompt: '在音階「Do, Re, Mi, Fa, Sol, La, Ti」中，哪一個音比「Mi」高一音？',
    options: ['Fa', 'Re', 'Sol', 'Do'],
    answer: 'Fa',
    explanation: '音階由低至高順序為 Do → Re → Mi → Fa → Sol → La → Ti，所以比 Mi 高一音是 Fa。'
  },

  // ================= 視覺藝術科 (Visual Arts) =================
  {
    id: 'v1',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '色彩理論（三原色）',
    prompt: '以下哪一組顏色屬於「三原色」？',
    options: ['紅、黃、藍', '紅、橙、黃', '綠、紫、橙', '黑、白、灰'],
    answer: '紅、黃、藍',
    explanation: '三原色是紅、黃、藍，它們不能由其他顏色混合而成，但可以調配出其他顏色。'
  },
  {
    id: 'v2',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '色彩混合（間色）',
    prompt: '將「黃色」和「藍色」顏料混合在一起，會變成什麼顏色？',
    options: ['綠色', '紫色', '橙色', '啡色'],
    answer: '綠色',
    explanation: '黃色 + 藍色 = 綠色；紅色 + 黃色 = 橙色；紅色 + 藍色 = 紫色。'
  },
  {
    id: 'v3',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '冷色與暖色',
    prompt: '以下哪一種顏色給人「溫暖、太陽、火焰」的感覺，屬於「暖色」？',
    options: ['橙色', '藍色', '藍綠色', '深紫色'],
    answer: '橙色',
    explanation: '紅、橙、黃屬於暖色，給人溫暖活潑的感覺；藍、綠、藍紫屬於冷色，給人涼爽寧靜的感覺。'
  },
  {
    id: 'v4',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '視覺元素',
    prompt: '用手指摸砂紙時感到「粗糙」，摸玻璃時感到「光滑」，這是哪一種視覺／觸覺元素？',
    options: ['質感', '色彩', '明暗', '空間'],
    answer: '質感',
    explanation: '物件表面的粗糙、光滑、凹凸等特徵稱為「質感」（Texture）。'
  },
  {
    id: 'v5',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '創作技巧與對稱',
    prompt: '將一張紙對摺，剪出半隻蝴蝶的形狀再打開，會得到什麼效果？',
    options: ['左右對稱圖案', '漸變色彩', '立體雕塑', '透視效果'],
    answer: '左右對稱圖案',
    explanation: '對摺剪紙是最常見的製作「對稱圖案」的方法，左右兩邊形狀完全相同。'
  },
  {
    id: 'v6',
    strand: 'va',
    strandLabel: '🖌️ 視覺藝術科',
    topic: '立體創作',
    prompt: '以下哪一種藝術創作屬於「立體作品」（3D）？',
    options: ['黏土泥塑動物', '水彩風景畫', '鉛筆素描', '蠟筆拓印'],
    answer: '黏土泥塑動物',
    explanation: '泥塑作品有長、闊、高三個維度，可以從不同角度欣賞，屬於立體作品。'
  }
];
