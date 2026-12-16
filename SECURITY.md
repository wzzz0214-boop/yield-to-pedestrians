# 網路安全說明（ZAP by Checkmarx 掃描）

本網站以 **ZAP by Checkmarx**（原 OWASP ZAP）2.17.1 進行掃描驗證，包含：

- **被動掃描**：爬蟲走訪全站頁面，檢查安全標頭、CSP、Cookie、資訊洩漏等
- **主動掃描**：對頁面與 API 送出攻擊測試（SQL／NoSQL 注入、XSS、路徑穿越、指令注入、伺服器端漏洞等）

## 結果

| 風險等級 | 強化前 | 強化後 |
|---|---|---|
| High | 0 | **0** |
| Medium | 3 | **0** |
| Low | 1 | **0** |
| Informational | 3 | 4 |
| False Positive（已確認誤判） | — | 1 |

強化前的問題：未設定 CSP、缺少防點擊劫持標頭、Google Fonts 外部樣式沒有 SRI、部分回應缺少 `X-Content-Type-Options`。

強化後的掃描另外加上 **AJAX 爬蟲**（用 Chromium 實際執行 JavaScript，找到 311 個網址，傳統爬蟲只有 75 個）與 **DOM XSS 主動測試**。剩下 4 項為 **Informational（資訊性提示，非漏洞）**：
- *Information Disclosure - Suspicious Comments*：第三方函式庫（Three.js、Vue 等）原始碼裡含有 TODO、bug 等字眼的註解
- *Modern Web Application*：偵測到網站使用 JavaScript（已用 AJAX 爬蟲涵蓋）
- *Session Management Response Identified*：偵測到觀看憑證 API 回傳 `token` 欄位
- *User Agent Fuzzer*：主動掃描以不同 User-Agent 測試的紀錄

**已確認誤判（False Positive）1 項**：*Timestamp Disclosure - Unix*（規則 10096）把 `three.module.js` 註解裡的 GitHub 留言連結 `issuecomment-1645185067` 當成 Unix 時間戳記。這是 Three.js 原始碼的註解、不是伺服器洩漏的時間，因此在掃描計畫裡用 `alertFilter` 只針對這個檔案標記為 False Positive（見 `security/zap-plan.yaml`）。

完整報告：`security/zap-report.html`（強化後）、`security/zap-report-before.html`（強化前）；網站上也可以從「關於 → Security」開啟。

## 安全措施

| 項目 | 做法 | 位置 |
|---|---|---|
| CSP | `script-src 'self'` ＋ 各頁 import map 的 SHA-256 雜湊；禁止 inline script、`eval`、外部網域 | `server/security.js` |
| Vue 預先編譯 | 範本編譯成 render 函式，瀏覽器只載入 Vue runtime，不需 `unsafe-eval` | `scripts/build-templates.js` |
| 安全標頭 | helmet：X-Frame-Options DENY、frame-ancestors 'none'、nosniff、HSTS、Referrer-Policy、COOP／COEP／CORP | `server/security.js` |
| Permissions-Policy | 只允許本站使用定位，關閉相機、麥克風、付款等 | `server/security.js` |
| 不依賴外部資源 | 字型自架（@fontsource）、函式庫由本站提供；外部只允許 CARTO 底圖圖片 | `public/css/fonts.css` |
| 速率限制 | 寫入 API 每分鐘 60 次、事件 300 次、讀取 600 次 | `server/security.js` |
| 輸入驗證 | 伺服器端白名單驗證、長度限制、JSON 上限 20 KB、honeypot | `server/api.js` |
| 強制觀看防繞過 | 伺服器計時 ≥ 29.5 秒才核發觀看憑證，繳費前再驗證 | `server/api.js` |
| 隱私 | 不記名問卷；流量統計不記錄 IP、User-Agent | `server/api.js` |

> 注意：CSP 的 `style-src-attr` 仍允許元素的 `style` 屬性（動畫與地圖定位需要），`<style>` 區塊與外部樣式表則只允許本站。

## 重新掃描

```bash
# 1. 下載 ZAP（需要 Java 17+）：https://www.zaproxy.org/download/
# 2. 啟動網站（掃描時暫停速率限制，讓主動掃描的攻擊請求不被 429 擋掉）
RATE_LIMIT=off npm start
# 3. 另一個終端機
ZAP_HOME=/path/to/ZAP_2.17.1 CHROME_BIN=/path/to/chrome npm run zap   # CHROME_BIN 供 AJAX 爬蟲與 DOM XSS 測試
```

報告會輸出到 `security/`，並更新網站上的摘要 `public/data/zap-summary.json`。修改任何頁面的 import map 後，伺服器重啟時會自動重新計算 CSP 雜湊；修改 Vue 範本後請執行 `npm run build`。
