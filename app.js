{
const T = window.THAI, DAY = 864e5;
const P = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = (() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
const lmp = P(T.lmp), edd = P(T.edd);
const days = d => Math.round((d - lmp) / DAY);
const fmt = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
const fmtS = s => fmt(P(s));
const gaTxt = n => `${Math.floor(n / 7)} tuần ${n % 7} ngày`;
// Quy đổi ra tháng ngày: đếm tháng dương lịch từ ngày đầu kỳ kinh quy đổi (T.lmp)
const mTxt = d => {
  let m = (d.getFullYear() - lmp.getFullYear()) * 12 + d.getMonth() - lmp.getMonth();
  if (d.getDate() < lmp.getDate()) m--;
  const n = Math.round((d - new Date(lmp.getFullYear(), lmp.getMonth() + m, lmp.getDate())) / DAY);
  return m > 0 ? `${m} tháng ${n} ngày` : `${n} ngày`;
};
window.GA_MONTHS = mTxt;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = x => String(x).replace('.', ',');
const $ = id => document.getElementById(id);

// ---- Hôm nay
const gd = days(today), left = Math.round((edd - today) / DAY);
$('today').textContent = fmt(today);
$('ga').textContent = gd >= 0 ? gaTxt(gd) : '—';
$('gaM').textContent = gd >= 0 ? 'Tức ' + mTxt(today) : '';
$('prog').style.width = Math.max(0, Math.min(100, gd / 280 * 100)) + '%';
$('eddLine').textContent = `Dự sinh ${fmt(edd)} theo ${T.eddBy}.`;
$('countdown').textContent = left > 0 ? `Còn ${left} ngày đến ngày dự sinh, đã đi được ${Math.round(gd / 280 * 100)}% chặng đường.` : (left === 0 ? 'Hôm nay là ngày dự sinh.' : `Đã qua ngày dự sinh ${-left} ngày.`);
const up = T.schedule.find(s => P(s.to) >= today);
if (up) { const dd = Math.round((P(up.from) - today) / DAY); $('nextUp').textContent = `Việc tiếp theo: ${up.title}, ${dd > 0 ? 'còn ' + dd + ' ngày (' + fmtS(up.from) + ')' : 'đang trong thời gian làm'}.`; }

const rob = d => ((d - 23.73) / 8.052) ** 2, robInv = c => 8.052 * Math.sqrt(c) + 23.73;
const vs = T.visits.filter(v => v.crl), last = vs[vs.length - 1];
const lastHr = [...T.visits].reverse().find(v => typeof v.hr === 'number');
const lastV = [...T.visits].reverse().find(v => !v.ketQua);
let est = '';
if (last) { const el = Math.round((today - P(last.date)) / DAY), sa = robInv(last.crl) + el; if (sa <= 98 && el > 0) est = Math.round(rob(sa)); }
const K = [
  ['Lần khám gần nhất', fmtS(lastV.date), lastV.place],
  ['Chiều dài phôi đo được', last ? num(last.crl) + ' mm' : '—', last ? 'ngày ' + fmtS(last.date) : ''],
  ['Tim thai gần nhất', lastHr ? lastHr.hr + ' lần/phút' : '—', lastHr ? 'ngày ' + fmtS(lastHr.date) : ''],
  ['Chiều dài ước tính hôm nay', est ? '~' + est + ' mm' : '—', est ? 'tính từ số đo gần nhất' : 'chỉ ước tính đến tuần 14']
];
$('kpis').innerHTML = K.map(k => `<div><span>${esc(k[0])}</span><b>${esc(k[1])}</b><span>${esc(k[2])}</span></div>`).join('');

// ---- Biểu đồ
const HRN = { 6: [100, 130], 7: [120, 160], 8: [140, 175], 9: [150, 190], 10: [155, 190], 11: [150, 180], 12: [140, 175], 13: [135, 170], 14: [130, 165] };
function chart(svg, cfg) {
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight, m = { l: 38, r: 12, t: 12, b: 28 };
    const x = d => m.l + (d - cfg.x0) / (cfg.x1 - cfg.x0) * (W - m.l - m.r), y = v => H - m.b - (v - cfg.y0) / (cfg.y1 - cfg.y0) * (H - m.t - m.b);
    let s = '';
    for (let w = Math.ceil(cfg.x0 / 7); w * 7 <= cfg.x1; w++) s += `<line x1="${x(w * 7)}" x2="${x(w * 7)}" y1="${m.t}" y2="${H - m.b}" stroke="var(--line)"/><text x="${x(w * 7)}" y="${H - 8}" font-size="12" text-anchor="middle" fill="var(--mut)">${w}t</text>`;
    for (const v of cfg.yt) s += `<text x="${m.l - 6}" y="${y(v) + 4}" font-size="12" text-anchor="end" fill="var(--mut)">${v}</text><line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-dasharray="2 4"/>`;
    const lo = [], hi = [];
    for (let d = cfg.x0; d <= cfg.x1; d++) { const b = cfg.band(d); if (b) { lo.push([x(d), y(b[0])]); hi.push([x(d), y(b[1])]); } }
    if (lo.length) s += `<path d="M${hi.map(p => p.join(',')).join('L')}L${lo.reverse().map(p => p.join(',')).join('L')}Z" fill="var(--acc2)"/>`;
    const pts = cfg.pts.filter(p => p[0] >= cfg.x0 && p[0] <= cfg.x1);
    if (pts.length > 1) s += `<polyline points="${pts.map(p => x(p[0]) + ',' + y(p[1])).join(' ')}" fill="none" stroke="${cfg.col}" stroke-width="2"/>`;
    for (const p of pts) s += `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="5" fill="${cfg.col}"/><text x="${x(p[0])}" y="${y(p[1]) - 10}" font-size="12" text-anchor="middle" fill="var(--ink)">${num(p[1])}</text>`;
    const tx = x(gd); if (gd >= cfg.x0 && gd <= cfg.x1) s += `<line x1="${tx}" x2="${tx}" y1="${m.t}" y2="${H - m.b}" stroke="var(--acc)" stroke-dasharray="4 3"/><text x="${tx + 4}" y="${m.t + 10}" font-size="12" fill="var(--acc)">hôm nay</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = s;
  };
  const ro = new ResizeObserver(draw); ro.observe(svg);
}
const xMax = Math.max(98, Math.min(gd + 7, 280));
chart($('crlChart'), { x0: 35, x1: Math.min(xMax, 100), y0: 0, y1: 70, yt: [0, 20, 40, 60], col: 'var(--acc)',
  pts: vs.map(v => [days(P(v.date)), v.crl]), band: d => d >= 42 ? [rob(d - 5), rob(d + 5)] : null });
chart($('hrChart'), { x0: 35, x1: 100, y0: 90, y1: 200, yt: [100, 130, 160, 190], col: 'var(--blue)',
  pts: T.visits.filter(v => typeof v.hr === 'number').map(v => [days(P(v.date)), v.hr]), band: d => HRN[Math.floor(d / 7)] || null });

// ---- Các lần khám
const chip = (l, v) => v == null ? '' : `<span>${esc(l)}: ${esc(typeof v === 'number' ? num(v) : v)}</span>`;
$('tl').innerHTML = [...T.visits].reverse().map(v => {
  const n = days(P(v.date));
  return `<article class="visit${v.img ? '' : ' noimg'}${v.alert ? ' alert' : ''}">
  ${v.img ? `<img src="${esc(v.img)}" alt="Ảnh siêu âm ngày ${esc(fmtS(v.date))}" loading="lazy" data-big="${esc(v.img)}">` : ''}
  <div><div class="vh"><b>${esc(v.title)}</b><span class="mut">${esc(fmtS(v.date))} · ${n >= 0 ? esc(gaTxt(n)) + ' (' + esc(mTxt(P(v.date))) + ')' : ''}</span></div>
  <div class="mut" style="font-size:14px">${esc(v.place)}</div>
  <div class="chips">${chip('Túi thai', v.gs != null ? v.gs + ' mm' : null)}${chip('CRL', v.crl != null ? num(v.crl) + ' mm' : null)}${chip('Tim thai', typeof v.hr === 'number' ? v.hr + ' lần/phút' : v.hr)}${chip('Noãn hoàng', v.yolk)}</div>
  <p>${esc(v.note)}</p></div></article>`;
}).join('');
const dlg = $('dlg');
$('tl').addEventListener('click', e => { const s = e.target.dataset && e.target.dataset.big; if (s) { $('dlgImg').src = s; $('dlgImg').alt = e.target.alt; dlg.showModal(); } });
$('dlgX').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

// ---- Lịch khám
$('sch').innerHTML = T.schedule.map(s => {
  const a = P(s.from), b = P(s.to), st = b < today ? ['past', 'Đã qua'] : a <= today ? ['now', 'Đang trong thời gian'] : ['next', 'Còn ' + Math.round((a - today) / DAY) + ' ngày'];
  const dt = s.from === s.to ? fmtS(s.from) : fmtS(s.from) + ' – ' + fmtS(s.to);
  const mo = s.from === s.to ? mTxt(a) : mTxt(a) + ' – ' + mTxt(b);
  return `<div class="si"><div class="d">${esc(dt)}<br>${esc(s.ga)}<br><span class="mo">${esc(mo)}</span></div><div><b>${esc(s.title)}</b><div class="mut" style="font-size:14px">${esc(s.note)}</div></div><span class="st ${st[0]}">${esc(st[1])}</span></div>`;
}).join('');
window.GA_DAYS = gd;
}
