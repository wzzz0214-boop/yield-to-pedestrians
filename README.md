# 讓路給行人 — YIELD TO PEDESTRIANS

一中商圈違停宣導網站｜網站設計期末專題（個人作業）

> 斑馬線是行人的，不是你的停車格。停進合法車格，只要多走幾步路（步行 2–8 分鐘）。

## 依據企劃書

本網站實作應用文與習作企劃書《減少汽機車違規停車行為——一中商圈違停改善與情境式數位道安教育配套企劃書》（多媒三1 第七組）的數位部分：多場域 QR Code → 30 秒情境同理短影音 → 合法停車場導引，並把每一步做成可衡量的 KPI。

## 頁面

| # | 路徑 | 頁面 | 對應企劃書 | 重點技術 |
|---|------|------|-----------|----------|
| 01 | `/` | 首頁 | 摘要、緣起、運作方式 | **Three.js** 可旋轉、可點擊拖吊違停車輛的 3D 路口；**GSAP ScrollTrigger** |
| 02 | `/check` | 停車前檢查地圖（PWA） | 老師建議延伸：事前預防 | 停在禁停區跳出「確定要在這裡停車嗎？」、罰單數（示意）、導航到合法停車場；示範模式／即時定位 |
| 03 | `/scan?src=tow\|hotspot\|lot` | 掃碼體驗 | 伍、四 UI 線框圖（畫面 1–3） | **Vue 3**：友善引導彈窗 → 9:16 短影音＋公益徽章 → 合法停車場＋**Leaflet** |
| 04 | `/map` | 違停熱點地圖 | 伍、二 圖 1 | **Leaflet**：3 熱點、A–E 停車場、250／500 m 步行圈、導引動線 |
| 05 | `/parking` | 合法停車場 | 伍、四 畫面三 | **Vue 3**：距離／空位排序、定位、導航；TDX 選用串接 |
| 06 | `/video` | 三支情境短影音 | 伍、三 分鏡腳本 | 9:16 **GSAP** 動態分鏡，實拍 mp4 放入 `public/media/` 自動替換 |
| 07 | `/feedback` | 不記名認知問卷 | 參、目標（認知 75%） | **Vue 3** 表單 → `feedback` collection |
| 08 | `/dashboard` | 成效儀表板 | 參、目標＋附錄四 | KPI 對照目標、前後測圖表、現勘紀錄表單、CSV 匯出 |
| 09 | `/about` | 企劃・AI 紀錄 | — | 企劃對照表、技術說明、AI 使用紀錄 |
| — | `/ticket-demo` | 罰單繳費後宣導視窗示意 | 伍、一 中長期 | 地理圍欄 `/api/geofence`，繳費完成後才跳出、可略過；標示為情境模擬 |
| — | `/qr` | QR Code 告示牌 | 伍、一 短期試辦 | 三種告示牌，可列印 A4 |

## 本機執行

```bash
npm install
npm start          # http://localhost:3000
npm run dev        # 存檔自動重啟
npm run reset-db   # 清空資料庫，下次啟動重新寫入 seed
```

需要 Node.js 20 以上。前端函式庫由 Express 直接從 `node_modules` 提供（`/vendor/*`），頁面用 `importmap` 載入 ES Module。唯一的建置步驟是 `npm run build`：把 Vue 範本預先編譯成 render 函式（`public/js/tpl/`，已提交，修改範本後需重跑），讓 CSP 不必開放 `unsafe-eval`。

## API

| Method | Path | 說明 |
|--------|------|------|
| GET | `/api/hotspots` | 熱點清單（含現勘紀錄） |
| POST | `/api/hotspots/:id/report` | 「我也看到了」回報 +1 |
| POST | `/api/hotspots/:id/observations` | 新增現勘紀錄（前測／後測） |
| GET | `/api/parking?sort=distance\|free&lat=&lng=` | 合法停車場（距離、步行分鐘、剩餘車位；TDX 或模擬） |
| POST | `/api/events` | 去識別化事件（scan / play / complete / skip / parking_view / nav_click …） |
| GET | `/api/feedback` / POST `/api/feedback` | 不記名認知問卷 |
| GET | `/api/kpi` | 儀表板 KPI |
| GET | `/api/geofence?district=&road=` | 罰單違規地點是否屬一中商圈 |
| GET | `/api/zones` | 禁停區與罰單數（示意數據） |
| GET | `/api/stats` | 首頁統計 |

NeDB collections：`hotspots`、`parkingLots`、`feedback`、`events`、`zones`（禁停區，示意數據）。

## TDX 即時車位（選用）

申請交通部 TDX 帳號後：
1. 設定環境變數 `TDX_CLIENT_ID`、`TDX_CLIENT_SECRET`（Render → Environment）。
2. 執行 `npm run tdx:check 停車場名稱關鍵字`，找到 CarParkID，填進 `data/seed/parkingLots.json` 的 `tdxId`。
3. 刪除 `data/db` 讓 seed 重新寫入（或 `npm run reset-db`），重啟後 `/api/parking` 會回傳 `source: "TDX"`。

> 這段串接尚未用真實帳號測試，啟用前請先用 `tdx:check` 確認欄位格式。

## 部署到 Render

1. 把這個資料夾推上 GitHub。
2. Render → **New → Blueprint** → 選這個 repo（會讀 `render.yaml`）。
   或 **New → Web Service**：Build `npm install`、Start `npm start`。
3. 部署完成就有網址。

> 注意：Render 免費方案的磁碟不是永久的，重新部署或休眠後 NeDB 檔案會重置（伺服器啟動時會自動重新寫入 seed 資料，所以網站不會空白，但使用者送出的回饋會消失）。要永久保存可掛 Render Disk，並設定環境變數 `DATA_DIR` 指向掛載路徑。

## 兩階段設計：事前預防＋事後勸導

1. **停車前（預防）**：`/check` 停車前檢查地圖。車輛停在禁停區（紅線、路口 10 公尺、斑馬線、標線型人行道、消防栓、公車站）時跳出提醒，顯示該處罰單數、最近的合法停車場與導航，也可以看 30 秒短片。可「加到主畫面」當 App 使用（PWA）。
2. **停車後（勸導）**：在保管場等候領車、在熱點看到告示牌時掃碼，友善邀請觀看 30 秒短片，可以略過（見下節）。

> 為什麼不是 Google Maps 外掛？Google Maps App 沒有第三方外掛機制，無法在裡面跳出提醒；能與主流導航整合的途徑是 Waze for Cities（需由交通局等政府機關申請）。網頁版只能在頁面開啟時偵測停車；背景自動偵測需要原生 App（地理圍欄＋行動辨識），列為下一階段提案。禁停區位置由 `npm run zones`（`scripts/build-zones.js`）從 OpenStreetMap 資料產生（`data/osm/yizhong.json`，© OpenStreetMap contributors，ODbL）：路口、行人穿越道、公車站、消防栓取自 OSM 點位，紅線／雙黃線／標線型人行道依企劃書熱點畫在實際道路上；規則依《道路交通安全規則》第 111、112 條。罰單數為示意數據。

## 友善引導，不強制觀看

依簡報與企劃書「捌、風險管理」：所有入口（保管場、熱點告示牌、停車場入口）都有「略過」按鈕，**不會因為沒看短片就不能繳費或領車**（行政程序法）。中長期的罰單管道（`/ticket-demo`）也是在**繳費完成後**，只有違規地點在一中商圈的案件才跳出宣導視窗，同樣可以略過。不放商業廣告、不發折抵券，合法停車場一視同仁。

> 早期版本曾試做「看完才能繳費」，因為與簡報、企劃書和行政程序法的立場矛盾，已改回友善引導。

## 部署到 Railway（不經過 GitHub）

```bash
npm i -g @railway/cli      # 安裝 Railway CLI
railway login              # 用瀏覽器登入（沒有帳號會引導註冊）
railway init               # 建立新專案
railway up                 # 上傳目前資料夾並部署（讀取 railway.json）
railway domain             # 產生公開網址
railway variables --set NODE_ENV=production
```

- 資料庫是 NeDB 檔案；要讓問卷與統計在重新部署後保留，在 Railway 為服務加一個 Volume（例如掛在 `/data`），並設定變數 `DATA_DIR=/data`。
- Railway 新帳號有 30 天、5 美元額度的試用，之後需依官網方案付費。

## claude.ai artifact 預覽版

`npm run artifact` 產生 `dist-artifact/`：靜態檔案版本，可上傳成 claude.ai artifact。
- 沒有後端：API 由 `artifact/mockapi.js` 在瀏覽器模擬；問卷、事件、熱點回報、現勘紀錄存在 artifact 共享資料庫（需「可互動」權限，否則只存在自己的瀏覽器）
- 函式庫改由 jsDelivr 載入（版本固定）；地圖不載入街道底圖；定位、PWA 安裝、列印在 artifact 裡不可用

## 資料聲明

- 熱點（3 個）與停車場（A–E）取自企劃書圖 1；熱點座標對齊 OpenStreetMap 的路口與路段，新興、精武、臺中公園地下停車場使用 OSM 的停車場位置，育才街停車場 OSM 未標名稱，仍為近似值，請於現勘時校正 `data/seed/*.json`。
- 剩餘車位在串接 TDX 前為**依時段模擬的數值**，頁面上皆標示「模擬」。
- 回報數、掃碼人次、問卷都從 0 開始累積，沒有預填數字。
- 罰單觸發頁為情境模擬，不仿照任何政府機關頁面，不含真實罰單資料。
- 法規依據：《道路交通標誌標線號誌設置規則》、《道路交通安全規則》第 111、112 條。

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

底圖 © OpenStreetMap 貢獻者（OSM 標準圖磚）。Three.js、Leaflet、Vue、GSAP、Lenis、NeDB（@seald-io/nedb）、Express 皆為開源專案。
