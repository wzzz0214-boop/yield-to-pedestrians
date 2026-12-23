# AI 使用紀錄（Prompt / Problem / Solving）

本專題依老師規定允許使用 AI 完成。使用工具：**Claude Code**。
每一筆紀錄包含：我給 AI 的指令（Prompt）、過程遇到的問題（Problem）、最後的解法（Solving）。
網站上的版本在「關於」頁面（`/about#ai-log`），資料來源是 `public/data/ai-log.json`。

## 01. 把老師的所有規定塞進一個能部署的專案

**階段：** 企劃 / 架構　**標籤：** Express、NeDB、架構

**Prompt**

> 網站設計期末「讓路給行人」（一中商圈違停宣導網站，個人作業）。一定要有：Express + NeDB 後端、Three.js 和 Leaflet、RWD、Vue 3 接資料庫、GSAP ScrollTrigger、AI 使用紀錄，最後放 GitHub 並部署到 Render。6 個頁面，collections：hotspots、parkingLots、feedback。

**Problem**

需求很多（Vue、Three.js、Leaflet、GSAP），如果用 CDN，Render 上線後依賴外部服務；如果用 Vite 打包，又多一層建置步驟，Render 部署容易出錯。

**Solving**

所有函式庫用 npm 安裝，Express 直接把 `node_modules` 裡的檔案掛在 `/vendor/*`，前端用 `importmap` 載入 ES Module。不用打包、不用 CDN，`npm start` 就能跑，Render 只要 build: `npm install`。

---

## 02. 上一版太醜：重新定義「道路標線」視覺語言

**階段：** 視覺設計　**標籤：** Design、Typography、CSSDA

**Prompt**

> 上一版設計太醜，這次請把視覺品質放第一，參考 CSS Design Awards 等級的網站（例如 Agrumea Farm、Infia City、Map of Myth、Explore Washington Park）。色彩：深色柏油 #1F2328、紅線 #D7263D、綠 #24794A、白；字體 Noto Sans TC、Bebas Neue、JetBrains Mono。

**Problem**

紅綠白配色很容易變成「交通警示牌」的廉價感；三種字體混用如果沒有規則會很亂。

**Solving**

訂出用色規則：紅色只代表「危險／違規」，綠色只代表「解法／停車場」，其他都是柏油與白。字體分工：Bebas Neue 做超大英文標題、Noto Sans TC 900 做中文標題、JetBrains Mono 做座標、編號這類「資料標籤」。再加上柏油顆粒材質、斑馬線頁面轉場、跟著游標的預覽卡片和 12 欄格線，讓畫面有雜誌感。

---

## 03. 可以旋轉、也可以「玩」的 3D 路口（加分項）

**階段：** Three.js　**標籤：** Three.js、互動、加分

**Prompt**

> 加分項可以做能旋轉的互動 3D。

**Problem**

只是會轉的模型太無聊；而且 OrbitControls 在手機上會吃掉手指往下滑的手勢，使用者會被困在首頁滑不下去。另外拖曳旋轉和點擊選取會互相干擾。

**Solving**

做成小遊戲：路口有 3 台違停車輛，點擊就會被「拖吊」飛走，斑馬線上的行人會從「繞進車道（紅）」變成「安全直行（綠）」。用 pointerdown/pointerup 移動距離小於 6px 判斷是點擊不是拖曳。手機版預設 `touch-action: pan-y` 不攔截捲動，按「啟用旋轉」才交給 3D。

---

## 04. 新版 Three.js 的棄用警告

**階段：** Three.js　**標籤：** Three.js、Debug

**Prompt**

> 用 Playwright 開首頁截圖檢查，並列出 console 錯誤。

**Problem**

Three.js r187 在 console 出現警告：`THREE.Clock` 已棄用、`PCFSoftShadowMap` 已被移除。

**Solving**

陰影改用 `PCFShadowMap`；時間計算改用 `performance.now()` 自己算 delta，順便讓「畫面離開視窗就暫停渲染」的邏輯更單純（IntersectionObserver 控制 pause / resume）。

---

## 05. 中文逐字動畫：標點跑到行首、多出空白

**階段：** GSAP　**標籤：** GSAP、ScrollTrigger、中文排版

**Prompt**

> 截圖檢查首頁宣言段落（捲動時一個字一個字亮起）。

**Problem**

把每個中文字包成 `inline-block` 後，瀏覽器的避頭尾規則失效，「、」跑到行首；HTML 原始碼裡的換行也被當成空白，句子中間出現奇怪的空格。GSAP SplitText 依空白斷詞，對中文也不適用。

**Solving**

逐字亮起的段落改用 `inline` 的 span（opacity 對 inline 元素一樣有效），加上 `line-break: strict`，並把段落原始碼的換行移除。標題的逐行動畫則自己寫：用 `<br>` 切行，每行包一個 overflow:hidden 的遮罩。

---

## 06. TDX 停車場資料要另外申請帳號

**階段：** 資料　**標籤：** NeDB、API、TDX

**Prompt**

> 停車場資料先用 seed JSON（TDX 要另外申請帳號）。

**Problem**

沒有即時資料，停車場頁面會很死；但之後換成 TDX 時又不想重寫前端。

**Solving**

seed JSON 在伺服器啟動時寫入 NeDB；`/api/parking` 依台灣時間的尖峰時段（午餐、夜市）模擬剩餘車位，並在伺服器端計算距離、步行分鐘、排序。API 格式固定，之後只要換掉資料來源，Vue 前端不用改。頁面上清楚標示「模擬即時」。

---

## 07. 沒有實拍素材，30 秒短片怎麼做？

**階段：** 短片　**標籤：** GSAP Timeline、Motion

**Prompt**

> 6 個頁面之一是 30 秒宣導短片。

**Problem**

個人作業沒有拍攝團隊；而且如果短片只是一般 mp4，就沒辦法跟網站的視覺系統一致。用 GSAP 做動畫時，`.call()` 切換字幕在「往回拖曳進度條」時不會反向執行，字幕會錯亂。

**Solving**

整支片是一條 30 秒的 GSAP timeline（俯視角的路口動態圖像），自己做播放器：播放／暫停、拖曳進度條、分鏡跳轉、全螢幕、鍵盤空白鍵。字幕和行人顏色不用 `.call()`，而是在 `onUpdate` 裡依「目前時間」計算，所以任意拖曳都正確。

---

## 08. Render 免費方案的磁碟不是永久的

**階段：** 部署　**標籤：** Render、GitHub、NeDB

**Prompt**

> 最後放 GitHub 並部署到 Render。

**Problem**

Render 免費 Web Service 重新部署或休眠重啟後，本機檔案會被清掉，NeDB 的 `.db` 檔（包含使用者送出的回饋）會消失。

**Solving**

伺服器啟動時偵測 collection 是空的就自動 seed，網站永遠有資料可展示；資料夾位置可用 `DATA_DIR` 環境變數指定，若之後要永久保存回饋，可以掛 Render Disk 或改用 MongoDB Atlas。附上 `render.yaml`，連 GitHub repo 就能一鍵部署。

---

## 09. 網站漏了企劃書的主線：重新對照企劃書調整

**階段：** 企劃對齊　**標籤：** 企劃書、QR Code、KPI

**Prompt**

> 我說的電子罰單畫面是來自這份企劃書（應用文與習作《減少汽機車違規停車行為》），原先的企劃書可能沒有給你，請閱讀企劃書後再看著做調整。

**Problem**

第一版只根據簡短的頁面清單製作，做成一般的宣導網站；企劃書真正的核心是「QR Code 掃碼 → 30 秒情境同理短影音 → 合法停車場導引」這條手機流程、三支短片、中長期罰單繳費頁地理圍欄觸發，以及可量測的 KPI。熱點與停車場資料也和企劃書圖 1 不同，回報數字是虛構的。

**Solving**

逐章對照企劃書重做：新增 `/scan` 三畫面流程（依圖 3 線框圖）、三支 9:16 動態分鏡短片（依伍、三分鏡表）、`/ticket-demo` 罰單觸發示意（明確標示為模擬，不仿冒任何機關頁面）、`/qr` 告示牌、`/dashboard` KPI 儀表板與附錄四現勘表單；資料改用企劃書的 3 個熱點與 A–E 停車場，回報數從 0 開始；問卷改為不記名認知問卷；新增 `events` collection 做去識別化流量統計，並預留 TDX 即時車位串接。

---

## 10. 短片改為繳費前強制觀看、不可略過

**階段：** 需求變更　**標籤：** 強制觀看、伺服器驗證、法規

**Prompt**

> 那個 30 秒的影片是不能略過的，他需要強制播放，只要他需要繳費，他就需要看完才能繳費。

**Problem**

原設計依企劃書「捌、風險管理」做成可略過，避免《行政程序法》不當聯結爭議；改為強制後，除了拿掉略過按鈕，還要防止快轉、切分頁偷跑，以及直接改網頁跳過——只在前端擋是不夠的。

**Solving**

需要繳費的入口（保管場 `src=tow`、罰單 `src=ticket`）改為強制觀看：播放器鎖定模式不能快轉超過已看過的位置、切換分頁自動暫停；開始播放向伺服器取得 token，伺服器確認實際經過 ≥ 29.5 秒才核發觀看憑證 `V-XXXXXX`，繳費步驟再用 `GET /api/views/:code` 驗證，通過後才開啟「確認繳費」。熱點與停車場入口不涉及繳費，維持可略過。另在罰單示意頁註記：強制觀看可能涉及不當聯結禁止原則，正式導入前需法制評估。

---

## 11. ZAP by Checkmarx 掃描：從 3 個中風險到全部通過

**階段：** 網路安全　**標籤：** ZAP、CSP、資安

**Prompt**

> 老師有說過可以加 ZAP by Checkmarx 掃描做足網路安全，能加分。

**Problem**

第一次掃描（強化前）有 3 個 Medium、1 個 Low：沒有 CSP、缺少防點擊劫持標頭、Google Fonts 沒有 SRI、缺少 nosniff。要上嚴格 CSP 又遇到三個障礙：頁面裡有 inline script（import map、preloader、QR 頁）、Vue 瀏覽器版在執行時編譯範本需要 `unsafe-eval`、Google Fonts 是外部且無法加 SRI。 第一次「通過」的掃描其實漏掉了 DOM XSS 測試——ZAP 找不到瀏覽器而自動跳過，報告上看不出來，是讀 zap.log 才發現的。

**Solving**

inline script 全部移到檔案；import map 改用伺服器啟動時自動計算的 SHA-256 雜湊放進 CSP；寫 `scripts/build-templates.js` 把 Vue 範本預先編譯成 render 函式、改用 Vue runtime；字型改用 @fontsource 自架；加上 helmet 安全標頭、Permissions-Policy、速率限制與 API 不快取。過程中速率限制擋到測試的憑證請求，因此加上自動重試。重新掃描（含主動攻擊測試）結果 High／Medium／Low 皆為 0，報告放在 `security/`，網站「關於」頁顯示 ZAP 通過標記。 接著讓 ZAP 使用 Chromium（加 `--no-sandbox`）執行 AJAX 爬蟲與 DOM XSS 測試，爬到的網址從 75 個增加到 311 個；多出的 1 個 Low（Timestamp Disclosure）經查是 Three.js 註解裡的 GitHub 留言編號，以 `alertFilter` 只針對該檔案標記為 False Positive 並寫明理由。最終：High 0／Medium 0／Low 0。

---

## 12. 停車前檢查地圖：事前預防＋事後勸導

**階段：** 企劃延伸　**標籤：** PWA、Leaflet、地理圍欄

**Prompt**

> 老師說可以更激進：做停車地圖，車停在不對的地方時跳出「確定要在這裡停車嗎？這裡已經產生了好一些的罰單」。能不能接 Google Maps 之類的主流地圖？不行的話也可以做 App。罰單數據先模擬，並保留罰單影片的後續勸導，兩者結合。

**Problem**

查證後發現 Google Maps App 沒有第三方外掛機制，無法在它裡面跳提醒；Google Maps Platform 只能用來做自己的地圖；真正能接主流地圖的是 Waze for Cities，但必須由政府機關申請。網頁也無法在背景偵測停車，只有原生 App 能做背景地理圍欄與「行駛→停止」判斷。課堂展示時也不可能真的開車。

**Solving**

在網站內做成可安裝的 PWA（manifest＋Service Worker）：禁停區以「線段加寬／圓形」表示並在前端判斷是否落在範圍內；即時定位模式停留約 20 秒判定為停車，示範模式可拖曳車子；跳出提醒時顯示罰單數（明確標示示意數據）、最近合法停車場與導航，並可看 30 秒短片；若仍堅持停車，再提醒「被開單時繳費前須完整觀看短片」，與既有的事後勸導串成兩階段。原生 App、Android Auto 停車類 App 與 Waze for Cities 寫入提案作為下一階段。

---

## 13. 30 秒短片音效：瀏覽器即時合成

**階段：** 體驗強化　**標籤：** Web Audio API、GSAP、音效設計

**Prompt**

> 網站還可以再極致一點，先從音效做起：短片需要音效，之後再加網站互動音效與背景音樂。

**Problem**

短片是 GSAP 動態分鏡而不是影片檔，沒有音軌；直接找音效檔有版權與檔案大小問題，在 artifact 版本也無法載入外部音檔。聲音還必須跟著畫面走：暫停、拖曳進度條、換片、切到別的分頁時都要同步，強制觀看模式也不能因此出錯。

**Solving**

用 Web Audio API 在瀏覽器即時合成所有聲音（街道環境音、汽機車引擎、喇叭、腳步、定格衝擊、心跳、和弦、提示音），依每支片的時間軸寫成音效表，可從任一秒開始排程；播放器暫停／換片時停止，連續快轉時延遲 0.15 秒再重新排程，畫面與聲音誤差超過 0.35 秒就自動對齊；新增靜音按鈕並記住偏好。用 OfflineAudioContext 離線渲染成 WAV，以每 0.5 秒 RMS 與波形圖檢查：發現結尾和弦比定格高潮還大聲、環境音過大，調整後三支片高潮都在 16–17 秒、整體約 −17 LUFS、峰值 −2 dBFS、無破音。

## 14. 網站互動音效與背景音樂

**階段：** 體驗強化　**標籤：** Web Audio API、音效設計、無障礙

**Prompt**

> 接著做網站互動音效和背景音樂。

**Problem**

網站是多頁式，每次換頁整頁重新載入，背景音樂會被切斷；瀏覽器也規定每一頁都要使用者先點擊才能出聲。網站突然發出聲音會嚇到人、在教室或公共場合也不合適；背景音樂也不能蓋過短片的聲音。

**Solving**

頁首加 SOUND 開關，預設關閉、記住選擇；背景音樂用 Web Audio 即時合成（72 BPM、8 小節和弦循環：和弦墊底、低音、輕鼓、帶延遲的撥弦、遠處車流），換頁前把小節位置存在 sessionStorage，新頁面第一次點擊時接著播並淡入；短片播放時用事件通知音樂自動壓低並加低通。互動音效以事件委派掛在全站（hover、點擊、選單、轉場、表單錯誤），各頁另有專屬音效：停車警示、合法停車、規劃路線、取得觀看憑證、問卷收據列印、繳費、地圖標記、3D 路口拖吊與清空。離線渲染量測：背景音樂約 −23 LUFS，比短片低約 6 dB；調整了音量偏小的選單關閉與轉場音效。手機版開關只顯示等化器圖示，減少動態偏好時等化器不跳動。
