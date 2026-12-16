# 讓路給行人 — YIELD TO PEDESTRIANS

一中商圈違停宣導網站｜網站設計期末專題（個人作業）

> 斑馬線是行人的，不是你的停車格。停進停車場，只要多走三分鐘。

## 頁面

| # | 路徑 | 頁面 | 重點技術 |
|---|------|------|----------|
| 01 | `/` | 首頁 | **Three.js** 可旋轉、可點擊拖吊違停車輛的 3D 路口；**GSAP ScrollTrigger** 水平捲動標線字典、路線描繪、逐字亮起 |
| 02 | `/map` | 違停熱點地圖 | **Leaflet** + **Vue 3** 讀 `hotspots`，篩選、排序、「我也看到了 +1」寫回資料庫 |
| 03 | `/parking` | 附近停車場清單 | **Vue 3** 讀 `parkingLots`，距離／價格／空位排序、定位、Leaflet 地圖 |
| 04 | `/video` | 30 秒宣導短片 | 以 **GSAP Timeline** 製作的動態影像＋自製播放器（拖曳、分鏡跳轉、全螢幕） |
| 05 | `/feedback` | 問卷回饋 | **Vue 3** 表單驗證 → `POST /api/feedback` → `feedback` collection，即時統計＋留言牆 |
| 06 | `/about` | 關於・AI 使用紀錄 | 技術說明、資料聲明、AI 使用紀錄（Prompt / Problem / Solving） |

## 課程規定對照

- [x] Express 後端（`server.js`、`server/api.js`）
- [x] NeDB 資料庫，三個 collections：`hotspots`、`parkingLots`、`feedback`（`server/db.js`）
- [x] Three.js（首頁 3D 路口，`public/js/scene.js`）＋**加分：可旋轉互動 3D**（拖曳旋轉、點擊拖吊）
- [x] Leaflet（熱點地圖、停車場地圖）
- [x] RWD（1024px / 640px 斷點，手機 3D 手勢不攔截捲動）
- [x] Vue 3 接資料庫（map / parking / feedback 三頁）
- [x] GSAP ScrollTrigger（全站）
- [x] AI 使用紀錄（`AI_LOG.md`＋網站 `/about#ai-log`）
- [x] GitHub + Render（`render.yaml`）

## 本機執行

```bash
npm install
npm start          # http://localhost:3000
npm run dev        # 存檔自動重啟
npm run reset-db   # 清空資料庫，下次啟動重新寫入 seed
```

需要 Node.js 20 以上。不需要打包工具：前端函式庫由 Express 直接從 `node_modules` 提供（`/vendor/*`），頁面用 `importmap` 載入 ES Module。

## API

| Method | Path | 說明 |
|--------|------|------|
| GET | `/api/hotspots?severity=&vehicle=` | 熱點清單（依回報數排序） |
| GET | `/api/hotspots/:id` | 單一熱點（`_id` 或 `code`） |
| POST | `/api/hotspots/:id/report` | 回報次數 +1 |
| GET | `/api/parking?sort=distance\|price\|free&type=&lat=&lng=` | 停車場（含距離、步行分鐘、模擬剩餘車位） |
| GET | `/api/feedback?limit=` | 最新回饋＋統計 |
| POST | `/api/feedback` | 新增回饋（伺服器端驗證、honeypot、30 秒限流） |
| GET | `/api/stats` | 首頁統計數字 |

## 部署到 Render

1. 把這個資料夾推上 GitHub。
2. Render → **New → Blueprint** → 選這個 repo（會讀 `render.yaml`）。
   或 **New → Web Service**：Build `npm install`、Start `npm start`。
3. 部署完成就有網址。

> 注意：Render 免費方案的磁碟不是永久的，重新部署或休眠後 NeDB 檔案會重置（伺服器啟動時會自動重新寫入 seed 資料，所以網站不會空白，但使用者送出的回饋會消失）。要永久保存可掛 Render Disk，並設定環境變數 `DATA_DIR` 指向掛載路徑。

## 資料聲明

熱點與停車場為專題示意資料（`data/seed/*.json`），非官方統計；剩餘車位依時段模擬。之後申請 TDX 帳號後，只要替換 `/api/parking` 的資料來源即可，前端不用改。
法規依據：《道路交通標誌標線號誌設置規則》、《道路交通安全規則》第 111、112 條。

## 設計系統

- 色彩：柏油 `#1F2328`、紅線 `#D7263D`（危險／違規）、綠 `#24794A`（解法／停車場）、白 `#F4F2EC`
- 字體：Bebas Neue（英文大標）、Noto Sans TC（中文）、JetBrains Mono（座標、編號、資料標籤）
- 元素：斑馬線頁面轉場、柏油顆粒材質、12 欄格線、跟隨游標的預覽卡、mix-blend 導覽列

## 專案結構

```
server.js            Express 入口
server/db.js         NeDB 連線與 seed
server/api.js        REST API
data/seed/           熱點、停車場 seed JSON
public/              六個頁面 + 404
public/css/          main.css（設計系統）、home.css、pages.css
public/js/core.js    全站共用：導覽、選單、游標、Lenis、轉場、Reveal
public/js/scene.js   Three.js 3D 路口
public/js/*.js       各頁面邏輯（Vue 3 / GSAP / Leaflet）
public/data/ai-log.json  AI 使用紀錄資料
```

## Credits

底圖 © OpenStreetMap contributors © CARTO。Three.js、Leaflet、Vue、GSAP、Lenis、NeDB（@seald-io/nedb）、Express 皆為開源專案。
