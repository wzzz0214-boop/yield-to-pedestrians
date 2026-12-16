// QR Code 告示牌：依網址產生三種入口的 QR Code
import './core.js';
import qrcode from '/vendor/qrcode/qrcode.mjs';
const base = document.getElementById('base');
const spot = document.getElementById('spot');
base.value = localStorage.getItem('ytp-base') || location.origin;
const names = { 'HS-1': '一中街 × 育才街口', 'HS-2': '三民路三段標線型人行道', 'HS-3': '太平路沿線' };
function draw() {
  const b = base.value.replace(/\/+$/, '');
  localStorage.setItem('ytp-base', b);
  const urls = { tow: `${b}/scan?src=tow`, hotspot: `${b}/scan?src=hotspot&spot=${spot.value}`, lot: `${b}/scan?src=lot` };
  document.querySelectorAll('[data-qr]').forEach((el) => {
    const qr = qrcode(0, 'M'); qr.addData(urls[el.dataset.qr]); qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true }) + `<span class="s-url">${urls[el.dataset.qr].replace(/^https?:\/\//, '')}</span>`;
  });
  document.getElementById('spotName').textContent = names[spot.value];
}
document.getElementById('printBtn').addEventListener('click', () => window.print());
base.addEventListener('input', draw); spot.addEventListener('change', draw); draw();
