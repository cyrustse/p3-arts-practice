# 🎨 小三藝術樂園（Hong Kong EDB P3 Arts Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p3-arts-practice/

專為香港小學三年級學生設計的音樂與視覺藝術互動探險網站，緊貼香港教育局藝術教育課程重點，內置 Web Audio 合成彩色鋼琴、節奏鼓、魔法調色碗及左右對稱畫板，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大藝術探險島（30 關互動挑戰）
1. **🎹 音樂小琴手**：8 鍵彩色互動鋼琴，彈奏《小星星》／《兩隻老虎》旋律及「聽音辨認」挑戰。
2. **🥁 節奏大師**：大鼓（強）與小鼓（弱）互動拍節奏（2/4 拍、3/4 拍）＋ 音符時值與力度記號（`p` / `f`）。
3. **🎻 樂器博物館**：點擊樂器試聽音色，分類中西樂器及吹管／敲擊樂器。
4. **🎨 魔法調色室**：三原色（紅、黃、藍）互動混色碗調出橙、綠、紫間色 ＋ 暖色與冷色分類。
5. **🖼️ 視藝小畫家**：蝴蝶與剪紙「左右對稱拼圖」＋ 近大遠小透視與線條情感圖示題。

### ✨ 自由創作室 & 遊戲化
- **🎹 彩色互動鋼琴室**：自由彈奏 8 鍵音階，附《小星星》、《兩隻老虎》、《歡樂頌》一鍵旋律示範。
- **🦋 左右對稱魔法畫板**：開啟鏡像對稱畫筆繪製蝴蝶／萬花筒圖案，支援一鍵儲存 PNG 作品。
- 星星 ⭐、連對 Combo 🔥、5 大藝術徽章牆 🏅、錯題重溫、Web Audio 音效及廣東話語音讀題。

## 📁 檔案結構

- `index.html` — 探險地圖、互動關卡、自由創作室與徽章牆
- `styles.css` — 活潑藝術工作室風格響應式設計
- `app.js` — 互動小遊戲引擎、鋼琴／對稱畫板與本地進度儲存
- `stages-data.js` — 5 大藝術島嶼（30 個互動與 SVG 挑戰）
- `audio-engine.js` — Web Audio 鋼琴／鼓聲／樂器試音與廣東話讀題引擎

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
