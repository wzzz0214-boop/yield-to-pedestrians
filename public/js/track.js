// 去識別化事件追蹤：隨機 session id 只存在 sessionStorage，不收集任何個資
export const sid = (() => {
  let s = sessionStorage.getItem('ytp-sid');
  if (!s) { s = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join(''); sessionStorage.setItem('ytp-sid', s); }
  return s;
})();
export function track(type, data = {}) {
  const body = JSON.stringify({ type, sid, ...data });
  if (navigator.sendBeacon) navigator.sendBeacon('/api/events', new Blob([body], { type: 'application/json' }));
  else fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
}
