// 由 security/zap-report.json（與 -before.json）產生網站用的摘要 public/data/zap-summary.json
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'security');
const RISK = { 3: 'high', 2: 'medium', 1: 'low', 0: 'info' };
function summarize(file) {
  if (!fs.existsSync(file)) return null;
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const counts = { high: 0, medium: 0, low: 0, info: 0, falsePositive: 0 };
  const alerts = [];
  for (const site of j.site || []) for (const a of site.alerts) {
    // 被 alertFilter 標成 False Positive 的規則：count 為 0，另外計數，不算進風險等級
    if (Number(a.count) === 0) { counts.falsePositive++; alerts.push({ risk: 'false-positive', id: a.pluginid, name: a.alert, count: 0 }); continue; }
    counts[RISK[a.riskcode]]++;
    alerts.push({ risk: RISK[a.riskcode], id: a.pluginid, name: a.alert, count: Number(a.count) });
  }
  alerts.sort((a, b) => 'hmli'.indexOf(a.risk[0]) - 'hmli'.indexOf(b.risk[0]));
  return { generated: j['@generated'], version: j['@version'], counts, alerts };
}
const out = { tool: 'ZAP by Checkmarx', after: summarize(path.join(dir, 'zap-report.json')), before: summarize(path.join(dir, 'zap-report-before.json')) };
fs.writeFileSync(path.join(__dirname, '..', 'public', 'data', 'zap-summary.json'), JSON.stringify(out, null, 2));
console.log('zap summary:', JSON.stringify(out.after.counts));
