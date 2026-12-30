# AI 使用紀錄（Prompt / Problem / Solving）

本專題依老師規定允許使用 AI 完成。使用工具：**Claude Code**。
每一筆紀錄包含：我給 AI 的指令（Prompt）、過程遇到的問題（Problem）、最後的解法（Solving）。
網站上的版本在「關於」頁面（`/about#ai-log`），資料來源是 `public/data/ai-log.json`。

## 01. 技術選型：一個不需要打包工具、能直接部署的全端架構

**階段：** 企劃／架構　**標籤：** Express 5、NeDB、Import Map

**Prompt**

> 我要做網站設計期末個人作業「讓路給行人」，主題是臺中一中商圈的違規停車。課程規定必須使用 Express＋NeDB 後端、Vue 3 串接資料庫、Three.js、Leaflet、GSAP ScrollTrigger、RWD，並放上 GitHub、部署到 Render，另外要附 AI 使用紀錄。請先規劃專案架構，資料庫需要 hotspots、parkingLots、feedback 三個 collection。

**Problem**

需要的前端函式庫很多（Vue、Three.js、Leaflet、GSAP）。如果用 CDN 載入，上線後會依賴外部服務；如果改用 Vite 等打包工具，又多一層建置流程，部署到 Render 時多一個出錯的地方。

**Solving**

所有函式庫都用 npm 安裝並鎖定版本，由 Express 把 <code>node_modules</code> 裡需要的檔案以靜態路由掛在 <code>/vendor/*</code>，頁面用瀏覽器原生的 <code>&lt;script type="importmap"&gt;</code> 載入 ES Module，不需要打包。後端用 Express 5 搭配 <code>@seald-io/nedb</code>（NeDB 的維護版本）存資料，<code>compression</code> 壓縮回應，<code>npm start</code> 一行指令就能啟動。

## 02. 建立「道路標線」視覺系統

**階段：** 視覺設計　**標籤：** Design System、Typography、CSS

**Prompt**

> 上一版的設計不夠好看，這次請以 CSS Design Awards 得獎網站的水準為目標。配色固定為深色柏油 #1F2328、紅線 #D7263D、綠 #24794A 和白色；字體使用 Noto Sans TC、Bebas Neue 和 JetBrains Mono。

**Problem**

紅、綠、白的組合很容易做成廉價的「交通警示牌」風格；三種字體混用如果沒有規則，畫面會很亂。

**Solving**

先定義使用規則：紅色只代表「危險／違規」，綠色只代表「解法／合法停車」，其餘都用柏油色與白色。字體分工：Bebas Neue 做超大英文標題、Noto Sans TC 900 做中文標題、JetBrains Mono 做座標與編號這類資料標籤。版面使用 12 欄格線，再加上 CSS 柏油顆粒材質、斑馬線造型的頁面轉場、自訂游標與滑過列表時出現的預覽卡片；捲動使用 Lenis 平滑捲動並與 GSAP ScrollTrigger 同步。

## 03. 可以旋轉、也可以互動的 3D 路口

**階段：** Three.js（加分項）　**標籤：** Three.js、OrbitControls、Raycaster

**Prompt**

> 加分項是可以旋轉的互動 3D，請在首頁做一個和主題相關的 3D 場景。

**Problem**

只會旋轉的模型缺乏互動意義。OrbitControls 在手機上會攔截往下滑的手勢，使用者會卡在首頁無法捲動；而且「拖曳旋轉」和「點擊選取」會互相干擾。

**Solving**

用 Three.js 建立一中商圈路口的低多邊形場景，加入 OrbitControls 旋轉與 UnrealBloomPass 光暈後製。路口上有 3 台違停車，用 Raycaster 判斷點到哪台車，點擊後車子被「拖吊」，行人路線從「繞進車道」變成「安全通過斑馬線」。以 pointerdown 到 pointerup 的移動距離是否超過 6px 區分點擊與拖曳；手機版預設 <code>touch-action: pan-y</code> 保留頁面捲動，按「啟用旋轉」後才交給 3D 控制；畫面離開視窗時用 IntersectionObserver 暫停渲染，節省效能。

## 04. 處理 Three.js r187 的棄用警告

**階段：** Three.js（除錯）　**標籤：** Three.js、Playwright、Debug

**Prompt**

> 請用 Playwright 開啟首頁截圖，並列出瀏覽器 console 的錯誤和警告。

**Problem**

Three.js r187 在 console 出現警告：<code>THREE.Clock</code> 已棄用，<code>PCFSoftShadowMap</code> 已被移除。

**Solving**

陰影改用 <code>PCFShadowMap</code>；動畫時間改用 <code>performance.now()</code> 自行計算每格的時間差，取代 <code>THREE.Clock</code>。之後每次修改都用 Playwright（Chromium 無頭瀏覽器）自動開啟所有頁面，檢查 console 錯誤與 CSP 違規，作為回歸測試。

## 05. 中文逐字動畫的排版問題

**階段：** GSAP 動畫　**標籤：** GSAP、ScrollTrigger、中文排版

**Prompt**

> 請用截圖檢查首頁的宣言段落，這段文字在捲動時會一個字一個字亮起。

**Problem**

把每個中文字包成 <code>inline-block</code> 之後，瀏覽器的避頭尾規則失效，「、」跑到行首；HTML 原始碼裡的換行也被當成空白，句子中間出現多餘的空格。

**Solving**

逐字亮起的段落改用 <code>inline</code> 的 span（opacity 對 inline 元素同樣有效），加上 CSS <code>line-break: strict</code>，並移除段落原始碼中的換行，再由 GSAP ScrollTrigger 的 <code>scrub</code> 依捲動進度控制每個字的透明度。標題的逐行進場動畫則自行實作：以 <code>&lt;br&gt;</code> 切行，每行包一層 <code>overflow: hidden</code> 的遮罩。

## 06. 還沒有 TDX 帳號時的停車場資料設計

**階段：** 資料／API　**標籤：** NeDB、REST API、TDX

**Prompt**

> 停車場資料先用 seed JSON 建立，因為交通部 TDX 的即時資料需要另外申請帳號。

**Problem**

沒有即時資料，停車場頁面缺乏「即時」的感覺；但之後接上 TDX 時，又不希望重寫前端。

**Solving**

伺服器啟動時，若 collection 是空的，就把 <code>data/seed/*.json</code> 寫入 NeDB。<code>GET /api/parking</code> 在伺服器端用球面距離公式計算距離與步行分鐘並排序，剩餘車位則依台灣時間模擬（平日 17–19 時、假日 14–20 時為尖峰），頁面標示「模擬」。API 回傳格式固定，並預留 <code>server/tdx.js</code>（設定 TDX 金鑰環境變數後才啟用；目前尚未取得金鑰，沒有實際串接）。

## 07. 沒有實拍素材的 30 秒短片

**階段：** 短片製作　**標籤：** GSAP Timeline、動態分鏡、播放器

**Prompt**

> 網站需要一支 30 秒的宣導短片。

**Problem**

個人作業沒有拍攝資源；用一般 mp4 也很難和網站的視覺系統一致。另外，用 GSAP 的 <code>.call()</code> 切換字幕時，往回拖曳進度條不會反向執行，字幕會錯亂。

**Solving**

整支短片做成一條 30 秒的 GSAP timeline（俯視角的路口動態分鏡），並自製播放器：播放／暫停、拖曳進度條、分鏡刻度、鍵盤操作。字幕與畫面狀態不用 <code>.call()</code>，而是在 timeline 的 <code>onUpdate</code> 中依「目前時間」計算，因此任意拖曳都正確。播放器也會先檢查是否有實拍 mp4，有的話自動替換。

## 08. 對照小組企劃書，重做網站的核心流程

**階段：** 企劃對齊　**標籤：** 企劃書、Vue 3、QR Code

**Prompt**

> 附上小組企劃書《減少汽機車違規停車行為》。之前給你的資料不完整，請閱讀企劃書後，依內容調整網站。

**Problem**

第一版只根據簡短的頁面清單製作，變成一般的宣導網站。企劃書真正的核心是「QR Code 掃碼 → 30 秒情境同理短影音 → 合法停車場導引」的手機流程、三支短片、中長期的罰單地理圍欄，以及可量測的 KPI。熱點與停車場也和企劃書圖 1 不同。製作罰單示意頁時又遇到兩個錯誤：Vue 的 reactive proxy 與原始物件比較永遠不相等，選取狀態不會亮；新頁面的 <code>.ticket</code> class 和問卷收據的樣式衝突。

**Solving**

逐章對照企劃書重做：新增 <code>/scan</code> 三步驟流程（依企劃書線框圖）、三支 9:16 動態分鏡短片（依分鏡表）、<code>/ticket-demo</code> 罰單地理圍欄情境模擬（標示為模擬，不仿冒任何機關頁面）、用 <code>qrcode-generator</code> 產生的 <code>/qr</code> 可列印告示牌、<code>/dashboard</code> KPI 儀表板與現勘前後測表單。資料改用企劃書的 3 個熱點與 A–E 停車場；新增 <code>events</code> collection，只記錄瀏覽器端隨機產生的工作階段代碼，做去識別化的流量統計。兩個錯誤分別改為以欄位值比較，以及把 class 改名為 <code>.tdemo</code>。

## 09. 把網站畫面整理成 Figcraft 設計稿

**階段：** 企劃（Figcraft）　**標籤：** Figcraft、Playwright、設計稿

**Prompt**

> 老師要先看 Figcraft 的設計稿，請把網站各頁的桌機與手機畫面整理成設計稿。

**Problem**

設計稿要和網站實際畫面一致，每次網站修改後都要重拍。擷取時遇到兩個問題：網站的嚴格 CSP 擋住了擷取腳本插入的樣式；長頁面截圖超過 Chromium 單張 16384px 的上限。

**Solving**

用 Playwright 腳本自動擷取每頁的桌機（1440px）與手機（390px）畫面，再拼成一張總覽設計稿與多頁 PDF，可匯入 Figcraft。被 CSP 擋住的樣式插入，改用 <code>page.evaluate()</code> 直接設定元素的 style；特別長的頁面降低 deviceScaleFactor，讓高度在上限內。隨著網站修改共重拍了四版。

## 10. 繳費前強制觀看短片（後來依簡報改回，見第 16 筆）

**階段：** 需求變更　**標籤：** 伺服器驗證、播放器、Rate Limit

**Prompt**

> 30 秒短片不能略過，要強制播放：只要使用者需要繳費，就必須看完才能繳費。

**Problem**

原本依企劃書做成可略過。改成強制後，除了拿掉略過按鈕，還要防止快轉、切換分頁偷跑，以及直接修改網頁跳過，只在前端擋是不夠的。實作時又遇到兩個錯誤：播放器在初始化完成前就讀取 timeline，導致所有播放器失效；測試時速率限制擋下了核發憑證的請求（HTTP 429）。

**Solving**

播放器加上鎖定模式（不能拖曳超過已看過的位置、切換分頁自動暫停）；伺服器在開始播放時發 token，實際經過 29.5 秒以上才核發觀看憑證，繳費前再向伺服器驗證。播放器改用可選串連 <code>api?.tl</code> 避免初始化前存取；遇到 409／429 時自動等待後重試。這個功能後來因為與簡報和《行政程序法》的立場矛盾而移除，改回友善引導。

## 11. ZAP by Checkmarx 掃描：從 3 個中風險到全部通過

**階段：** 網路安全（加分項）　**標籤：** ZAP、CSP、helmet

**Prompt**

> 老師說可以用 ZAP by Checkmarx 掃描網站的安全性，能加分，請幫我加上。

**Problem**

第一次掃描有 3 個 Medium、1 個 Low：沒有 CSP、缺少防點擊劫持標頭、外部字型沒有 SRI、缺少 nosniff。要套用嚴格 CSP 又有三個障礙：頁面有 inline script、Vue 瀏覽器版執行時編譯範本需要 <code>unsafe-eval</code>、Google Fonts 無法加 SRI。後來還發現第一次「通過」的掃描其實沒跑 DOM XSS 測試，因為 ZAP 找不到瀏覽器就自動跳過，報告上看不出來，是讀 zap.log 才發現的。

**Solving**

inline script 全部移到檔案；import map 由伺服器啟動時計算 SHA-256 雜湊放進 CSP；寫 <code>scripts/build-templates.js</code> 用 <code>@vue/compiler-dom</code> 把 Vue 範本預先編譯成 render 函式，改用 Vue runtime 版本；字型改用 <code>@fontsource</code> 自架。再加上 <code>helmet</code> 安全標頭、Permissions-Policy、<code>express-rate-limit</code> 速率限制與 API 不快取。讓 ZAP 透過 Chromium（加 <code>--no-sandbox</code>）執行 AJAX 爬蟲與 DOM XSS 測試，用 Automation Framework 的 YAML 計畫跑被動＋主動掃描。Three.js 註解裡的 GitHub 留言編號被誤判為時間戳記，以 <code>alertFilter</code> 只針對該檔案標記為誤判並寫明理由。結果 High／Medium／Low 皆為 0，報告放在 <code>security/</code>。

## 12. 停車前檢查地圖：事前預防＋事後勸導

**階段：** 企劃延伸　**標籤：** Leaflet、PWA、Geolocation

**Prompt**

> 老師建議可以更積極：做一個停車地圖，車停在不該停的地方時，跳出「確定要在這裡停車嗎？這裡已經開出不少罰單」。能不能接 Google Maps 這類主流地圖？不行的話也可以提案做 App。罰單數據可以先模擬，並保留短片的事後勸導，兩者結合。

**Problem**

查證後發現 Google Maps App 沒有第三方外掛機制，無法在裡面跳出提醒；能與主流導航整合的 Waze for Cities 必須由政府機關申請。網頁無法在背景偵測停車，課堂展示時也不可能真的開車。手機版測試時，地圖的縮放按鈕蓋住了警示視窗。

**Solving**

在網站內做 <code>/check</code>：用 Leaflet 畫出禁停區（以「線段加寬／圓形」表示），在前端換算成公尺座標判斷車子是否落在範圍內。即時定位模式用 Geolocation API，停留約 20 秒判定為停車；示範模式可拖曳車子，放開 3 秒後判定。跳出提醒時顯示罰單數（標示為示意數據）、最近的合法停車場與導航，也可以直接看 30 秒短片。加上 Web App Manifest 與 Service Worker，可安裝到手機桌面。重新整理圖層的 z-index 順序，讓警示視窗永遠在地圖控制項之上。原生 App 與 Waze for Cities 寫進提案作為下一階段。

## 13. 還沒有伺服器時，先做成 claude.ai artifact 預覽版

**階段：** 預覽版　**標籤：** Mock API、jsDelivr、建置腳本

**Prompt**

> 先不要放上 GitHub。可以直接做成 claude.ai 的 artifact，讓我先在線上看到網站嗎？

**Problem**

artifact 只能放靜態檔案，沒有 Express 後端；網站裡全部是絕對路徑（<code>/js/…</code>、<code>/scan</code>）；外部圖片會被擋，地圖底圖無法載入。第一次測試時 import map 寫成 <code>vendor/…</code>，瀏覽器不接受這種相對路徑，所有 Vue 頁面都沒有畫面。

**Solving**

寫 <code>scripts/build-artifact.js</code> 產生 <code>dist-artifact/</code>：把絕對路徑改寫成相對路徑、頁面路由改成 <code>.html</code>，函式庫改由 jsDelivr 載入並固定版本；import map 改用 <code>./vendor/…</code>。另寫 <code>artifact/mockapi.js</code> 在瀏覽器中模擬所有 API，問卷與回報存進 artifact 的共享資料庫。用模擬 artifact CSP 的本機伺服器加 Playwright 測試全部頁面與流程。正式網站的程式碼不受影響。

## 14. 30 秒短片的音效：瀏覽器即時合成

**階段：** 體驗強化　**標籤：** Web Audio API、OfflineAudioContext、ffmpeg

**Prompt**

> 網站還可以做得更極致。先從音效開始：短片需要音效，之後再加網站的互動音效和背景音樂。

**Problem**

短片是 GSAP 動態分鏡，不是影片檔，沒有音軌；使用現成音效檔有版權與檔案大小的問題。聲音必須跟著畫面：暫停、拖曳、換片、切換分頁時都要同步。連續快轉時，每次都重新排程會產生大量音源（7 次快轉建立了 702 個音源）。

**Solving**

用 Web Audio API 的振盪器、雜訊與濾波器即時合成所有聲音（街道環境音、引擎、喇叭、腳步、心跳、和弦），依三支片的時間軸寫成音效表，可從任一秒開始排程。畫面與聲音誤差超過 0.35 秒自動重新對齊；快轉改為停止 0.15 秒後才重新排程（音源數降到約 145 個）。用 <code>OfflineAudioContext</code> 離線渲染成 WAV，以每 0.5 秒的 RMS、波形圖與 ffmpeg 的 EBU R128 量測檢查，發現結尾和弦比高潮還大聲，調整後整體約 −17 LUFS、峰值 −2 dBFS、無破音。

## 15. 網站互動音效與背景音樂

**階段：** 體驗強化　**標籤：** Web Audio API、sessionStorage、事件委派

**Prompt**

> 接著加上網站的互動音效和背景音樂。

**Problem**

網站是多頁式架構，每次換頁都會整頁重新載入，背景音樂會被切斷；瀏覽器也規定每一頁都要使用者先點擊才能發出聲音。網站突然出聲會嚇到人，背景音樂也不能蓋過短片。

**Solving**

頁首加上 SOUND 開關，預設關閉並用 localStorage 記住。背景音樂同樣用 Web Audio 合成（72 BPM、8 小節和弦循環），以 lookahead 排程器播放；換頁前把小節位置存進 sessionStorage，新頁面第一次點擊時從同一小節淡入。短片播放時透過自訂事件通知音樂自動壓低並加上低通濾波。互動音效用事件委派掛在全站，各頁另有專屬音效。離線量測背景音樂約 −23 LUFS，比短片低約 6 dB；並把太小聲的選單關閉與轉場音效調大。

## 16. 依八分鐘講稿，統一網站與簡報的說法

**階段：** 上台前修正　**標籤：** 內容一致性、行政程序法、Playwright

**Prompt**

> 附上組員整理的八分鐘上台講稿，請依講稿的建議修改網站和相關內容。

**Problem**

講稿指出四個問題：一、簡報和企劃書寫「不強制觀看、可以略過」，網站卻寫繳費前必須看完，連首頁開場文字也有；二、步行時間有 2–8 分鐘、3–6 分鐘、「多走 3 分鐘」三種說法；三、示意數據與 KPI 目標不能被講成成果；四、上台要現場操作網站，需要確認流程順暢，並準備沒有網路時的截圖。

**Solving**

以簡報為準，把強制觀看改回友善引導：所有入口都有「立即觀看／略過」；罰單示意頁改成照常繳費，繳費完成後只有一中商圈的案件才跳出可略過的宣導視窗；移除播放器鎖定模式與伺服器的觀看憑證 API。步行時間統一為 2–8 分鐘，儀表板加註 KPI 是「目標，不是成果」。用 Playwright 依講稿的操作步驟自動跑一次，輸出六張附說明的備用截圖 PDF。API 變動後重跑 ZAP，結果仍是 High／Medium／Low 皆為 0。

## 17. 依期末須知部署到 GitHub 與 Render

**階段：** 部署　**標籤：** GitHub、Render、Blueprint

**Prompt**

> 期末須知要求繳交 GitHub 專案連結和 Render 伺服器連結。請把專案準備好推上 GitHub，並部署到 Render。

**Problem**

原本希望程式碼不要公開，所以曾經準備用 Railway 的 CLI 直接上傳本機資料夾（已寫好 <code>railway.json</code>），但這需要帳號權杖，最後沒有部署。期末須知確認要繳交 GitHub 與 Render 連結後改回原計畫。另外 Render 免費方案的磁碟不是永久的，重新部署或休眠後 NeDB 的資料檔會被清掉。

**Solving**

公開前檢查 repo：沒有金鑰或密碼，commit 作者使用 noreply 信箱，<code>.gitignore</code> 排除 <code>node_modules</code>、資料庫檔與設計稿原檔。用 <code>render.yaml</code>（Render Blueprint）定義服務：Node 22、build 指令 <code>npm install &amp;&amp; npm run build</code>（預先編譯 Vue 範本）、啟動指令 <code>npm start</code>、健康檢查 <code>/api/stats</code>。部署前先從乾淨的 git clone 模擬一次安裝、建置與啟動。伺服器啟動時偵測 collection 為空就自動寫入種子資料，所以即使磁碟被清空，網站也一定有資料可以展示；若要永久保存問卷，可以掛 Render Disk。

## 18. 依老師回饋修正：文字分段出現、地圖底圖失效、側欄資訊過多

**階段：** 老師回饋　**標籤：** GSAP ScrollTrigger、Leaflet、OpenStreetMap

**Prompt**

> 老師覺得首頁宣言字太多，希望捲動時一句一句出現；地圖沒有顯示出來，請修正，其他頁面的地圖也一起處理；停車前檢查地圖的側欄字太多，希望滑鼠移到某個點才顯示內容。

**Problem**

宣言原本是一整段逐字亮起，五句話擠在一起不好讀。所有地圖頁都只顯示「API KEY REQUIRED」浮水印：查證後發現 CARTO 從 2026 年 9 月起，免費底圖也必須帶 API 金鑰。改寫宣言時又遇到兩個問題：GSAP 的 snap 會依捲動速度推算目標，快速捲動會一次跳過好幾句，而且搭配 Lenis 平滑捲動時 snap 沒有作用；計數器掛在 ScrollTrigger 的 onUpdate 上，比 scrub 的動畫早更新，畫面已出現三句時還顯示 01。側欄的說明改成浮動提示後，提示框會被側欄的捲動區域裁掉。

**Solving**

宣言拆成五句，用 GSAP ScrollTrigger 的 <code>pin</code> 把畫面固定，時間軸上每句是「短促蹦出（back.out）＋較長停留」，往下捲一次就出現一句，前面的句子變暗保留，最後整段一起亮起；移除 snap，計數器改用時間軸本身的 <code>onUpdate</code>，並以 Playwright 模擬滑鼠滾輪逐步驗證。底圖改用不需要金鑰的 OpenStreetMap 標準圖磚，抽成共用模組 <code>public/js/basemap.js</code> 給四個地圖頁使用，用 CSS <code>filter</code> 轉成深色以配合網站色調；依 OSM 圖磚使用規範標示出處並送出 Referer，CSP 的 img-src 改為只允許 OSM 圖磚網域。側欄只保留標題、模式切換、情境按鈕、狀態與罰單前三名，其餘說明收進「i」提示，滑鼠移上或手機點一下才顯示；滑到前三名時，地圖同步標亮該禁停區並打開說明。提示框改以側欄為定位容器並撐滿側欄寬度，解決被裁切的問題。

## 19. 改版後使用者看不到新畫面：Service Worker 與瀏覽器快取

**階段：** 老師回饋　**標籤：** Service Worker、HTTP 快取、CSS 堆疊情境

**Prompt**

> 首頁的捲動動畫和 Park Check 的地圖還是沒有更新出來，而且左邊的側欄會蓋在最上層，擋住漢堡選單。

**Problem**

伺服器上已經是新版，但使用者的瀏覽器仍執行舊程式：網站的 Service Worker 對 CSS／JS 採「快取優先」，而且快取名稱固定、永不更新；伺服器又對網站檔案設定了 1 小時的瀏覽器快取。頁面 HTML 是新的、程式卻是舊的，所以首頁動畫找不到新結構、地圖仍載入需要金鑰的 CARTO。用 Playwright 模擬「先看過舊版、再部署新版」重現問題時，也發現就算 Service Worker 改成網路優先，fetch 仍會拿到瀏覽器 HTTP 快取裡的舊檔。側欄擋住選單則是 z-index 問題：漢堡選單是 70、頁首 80，側欄卻是 1050，Leaflet 自己的圖層也有 400–1000，全部在同一個堆疊情境裡比較。

**Solving**

Service Worker 改版號（ytp-v2，啟用時刪除舊快取）；只有 /vendor 函式庫維持快取優先，網站自己的 CSS、JS、圖片與頁面改為網路優先、離線才用快取，並以 <code>fetch(request, { cache: 'no-cache' })</code> 略過瀏覽器 HTTP 快取。伺服器對網站檔案改送 <code>Cache-Control: no-cache</code>，每次以 ETag 向伺服器確認（沒改就回 304）。註冊時加上 <code>updateViaCache: 'none'</code>，偵測到新版 Service Worker 接手（controllerchange）就自動重新整理一次。圖層方面，<code>.check</code> 與 <code>.leaflet-container</code> 加上 <code>isolation: isolate</code> 自成堆疊情境，內部再高的 z-index 都不會蓋過頁首與選單。以 Playwright 持久化瀏覽器設定檔重跑升級情境：舊訪客重新整理一次即換成新版，並用 <code>elementFromPoint</code> 確認選單位於最上層。

## 20. 停車前檢查地圖的禁停區對不上街道：改用 OpenStreetMap 實際資料產生

**階段：** 老師回饋　**標籤：** OpenStreetMap、Node.js、道路交通安全規則

**Prompt**

> Park Check 的禁停區怪怪的，不夠全面。

**Problem**

底圖修好、看得到街道後才發現：原本的 10 個禁停區是用估計的座標手動畫的，和實際道路對不上，例如「一中街 × 育才街口」其實落在約 110 公尺外的三民路口，有些紅線甚至畫進臺科大校園；而且只涵蓋少數幾個點。查詢 OpenStreetMap 時，Overpass API 的連線在建立階段一直被中斷，改用 OSM 官方 API 才取得資料。產生資料時又遇到兩個問題：三民路三段是雙向分隔道路，同一個路口有好幾個交點，被算成兩個路口；示意罰單用固定亂數產生，第三名變成隨機的路口，不是企劃書的熱點。

**Solving**

從 OSM 官方 API（<code>/api/0.6/map</code>）取得一中商圈範圍的資料，只保留需要的道路、路口、斑馬線、公車站、消防栓與停車場，存成 <code>data/osm/yizhong.json</code>，並標示 © OpenStreetMap contributors（ODbL）。寫 <code>scripts/build-zones.js</code>（<code>npm run zones</code>）自動產生禁停區：主要道路的共用節點就是路口（同名路口 60 公尺內合併），依《道路交通安全規則》第 111、112 條畫出路口 10 公尺、行人穿越道 10 公尺、公車站 10 公尺、消防栓 5 公尺的範圍；紅線、雙黃線、標線型人行道依企劃書的三個熱點，沿實際道路的節點畫線（三民路三段取東側北上車道）。結果從 10 處增加到 82 處，地圖依種類上色並加上圖例。示意罰單數依種類設定範圍，讓前三名維持企劃書的三個熱點（58、46、37）。熱點與停車場座標也一起對齊 OSM，從實際路口計算的步行時間（2、5、5、6、8 分鐘）和簡報一致。以 Playwright 截圖確認禁停區與街道重合，並測試四個快速情境的判定結果。
