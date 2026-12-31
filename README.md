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

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p3-arts-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p3-arts-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p3-arts-practice.git
cd p3-arts-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p3-arts-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p3-arts-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
