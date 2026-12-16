#!/bin/bash
# 用法：ZAP_HOME=/path/to/ZAP_2.17.1 CHROME_BIN=/path/to/chrome npm run zap   （或 bash scripts/zap-scan.sh http://localhost:3000）
# 需要 Java 17+ 與 ZAP（https://www.zaproxy.org/download/）。報告輸出到 security/
set -e
TARGET=${1:-http://localhost:3000}
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/security"
: "${ZAP_HOME:?請設定 ZAP_HOME 為 ZAP 安裝資料夾}"
sed "s#TARGET#$TARGET#g; s#OUTDIR#$OUT#g" "$OUT/zap-plan.yaml" > /tmp/zap-plan.yaml
cd "$ZAP_HOME"
# CHROME_BIN：給 AJAX 爬蟲與 DOM XSS 規則使用的 Chrome／Chromium（版本需與 ZAP 內建 ChromeDriver 相容）
CHROME_OPTS=()
if [ -n "$CHROME_BIN" ]; then CHROME_OPTS=(-config "selenium.chromeBinary=$CHROME_BIN" -config rules.domxss.browserid=chrome-headless
    -config "selenium.chromeArgs.arg(0).argument=--no-sandbox" -config "selenium.chromeArgs.arg(0).enabled=true"
    -config "selenium.chromeArgs.arg(1).argument=--disable-dev-shm-usage" -config "selenium.chromeArgs.arg(1).enabled=true"); fi
java -Xmx2g -jar zap-*.jar -cmd -silent -dir /tmp/zap-home-$$ -config start.checkForUpdates=false "${CHROME_OPTS[@]}" -autorun /tmp/zap-plan.yaml
node "$ROOT/scripts/zap-summary.js"
