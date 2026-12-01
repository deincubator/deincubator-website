{
const NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* label cells of stacked tables for phones */
for (const t of document.querySelectorAll('table.stack')) {
  const heads = [...t.querySelectorAll('thead th')].map(h => h.textContent);
  for (const r of t.querySelectorAll('tbody tr')) [...r.children].forEach((c, i) => { if (!c.dataset.l) c.dataset.l = heads[i] || ''; });
}

/* home: spec-to-field route drawn as a PCB trace */
const route = document.getElementById('route');
if (route) {
  const st = [
    ['Requirement spec', 'patent-grade, testable'],
    ['Feasibility', 'technical, operational, economic'],
    ['Hardware and schematic', 'power, sensing, protection'],
    ['Firmware and security', 'embedded C, secure boot, protocols'],
    ['Test and certification', 'SIL, ISO 27001, safety'],
    ['Field and lifecycle', 'SLA, AMC, warranty, OTA']
  ];
  const draw = () => {
    const W = route.clientWidth, H = route.clientHeight;
    let s = '';
    if (W >= 640) {
      const left = 70, right = W - 70, yA = H * 0.36, yB = H * 0.64;
      const xs = st.map((_, i) => left + i * (right - left) / (st.length - 1));
      const ys = st.map((_, i) => i % 2 ? yB : yA);
      let d = `M${xs[0]} ${ys[0]}`;
      for (let i = 1; i < xs.length; i++) {
        const jog = Math.abs(ys[i] - ys[i - 1]);
        const mx = (xs[i - 1] + xs[i]) / 2;
        d += `H${mx - jog / 2}L${mx + jog / 2} ${ys[i]}H${xs[i]}`;
      }
      s += `<path d="${d}" fill="none" stroke="var(--trace)" stroke-width="5" stroke-linejoin="round"/>`;
      st.forEach((p, i) => {
        const x = xs[i], y = ys[i], hot = i === 0, up = i % 2 === 0;
        const r = hot ? 17 : 12;
        s += `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="var(--bg)" stroke="${hot ? 'var(--hot)' : 'var(--trace)'}" stroke-width="3"/>`;
        s += `<circle cx="${x}" cy="${y}" r="${r - 4}" fill="${hot ? 'var(--hot)' : 'var(--trace)'}"/>`;
        const ty = up ? y - r - 30 : y + r + 34;
        const anc = i === 0 ? 'start' : i === st.length - 1 ? 'end' : 'middle';
        const tx = i === 0 ? x - r - 6 : i === st.length - 1 ? x + r + 6 : x;
        s += `<text x="${tx}" y="${ty}" text-anchor="${anc}" font-size="15.5" font-weight="600" fill="var(--ink)">${esc(p[0])}</text>`;
        s += `<text x="${tx}" y="${ty + 19}" text-anchor="${anc}" font-size="13.5" fill="var(--soft)">${esc(p[1])}</text>`;
      });
      const ax = xs[0] - 23, ay = yA - 97;
      s += `<text x="${ax}" y="${ay}" font-size="14" font-weight="600" fill="var(--hotink)">Most failures start here</text>`;
      s += `<text x="${ax}" y="${ay + 19}" font-size="13.5" fill="var(--soft)">47% of failed projects: poor requirements (PMI)</text>`;
    } else {
      const x = 34, top = 40, bot = H - 60;
      const ys = st.map((_, i) => top + i * (bot - top) / (st.length - 1));
      s += `<path d="M${x} ${ys[0]}V${ys.at(-1)}" stroke="var(--trace)" stroke-width="5"/>`;
      st.forEach((p, i) => {
        const y = ys[i], hot = i === 0, r = hot ? 15 : 11;
        s += `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="var(--bg)" stroke="${hot ? 'var(--hot)' : 'var(--trace)'}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="${hot ? 'var(--hot)' : 'var(--trace)'}"/>`;
        s += `<text x="${x + 32}" y="${y - 2}" font-size="15.5" font-weight="600" fill="var(--ink)">${esc(p[0])}</text><text x="${x + 32}" y="${y + 17}" font-size="13.5" fill="var(--soft)">${esc(p[1])}</text>`;
        if (hot) s += `<text x="${x + 32}" y="${y + 37}" font-size="13.5" font-weight="600" fill="var(--hotink)">Most failures start here (PMI: 47%)</text>`;
      });
    }
    route.innerHTML = `<svg role="img" aria-label="Six stations from requirement specification to field lifecycle" viewBox="0 0 ${W} ${H}">${s}</svg>`;
  };
  const roRoute = new ResizeObserver(draw); roRoute.observe(route);
}

/* why page: cost to fix a requirements error, NASA JSC 2004 */
const cost = document.getElementById('cost');
if (cost) {
  const rows = [
    {p: 'Requirements', lo: 1, hi: 1},
    {p: 'Design', lo: 3, hi: 8},
    {p: 'Build', lo: 7, hi: 16},
    {p: 'Integration and test', lo: 21, hi: 78},
    {p: 'Operations', lo: 29, hi: 1500}
  ];
  const draw = () => {
    const W = cost.clientWidth, H = cost.clientHeight, narrow = W < 520;
    const m = {l: narrow ? 44 : 56, r: 16, t: 40, b: narrow ? 64 : 60};
    const Y = v => m.t + (H - m.t - m.b) * (1 - Math.log10(v) / Math.log10(2000));
    const step = (W - m.l - m.r) / rows.length;
    const X = i => m.l + step * (i + 0.5);
    let s = '';
    for (const t of [1, 10, 100, 1000]) {
      s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--rule)"/>`;
      s += `<text x="${m.l - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="13" fill="var(--soft)">${t}x</text>`;
    }
    rows.forEach((r, i) => {
      const x = X(i), hot = i === rows.length - 1, c = hot ? 'var(--hot)' : 'var(--ink)';
      const mid = Math.sqrt(r.lo * r.hi);
      if (r.hi > r.lo) s += `<line x1="${x}" x2="${x}" y1="${Y(r.lo)}" y2="${Y(r.hi)}" stroke="${c}" stroke-width="3"/><line x1="${x - 9}" x2="${x + 9}" y1="${Y(r.lo)}" y2="${Y(r.lo)}" stroke="${c}" stroke-width="3"/><line x1="${x - 9}" x2="${x + 9}" y1="${Y(r.hi)}" y2="${Y(r.hi)}" stroke="${c}" stroke-width="3"/>`;
      s += `<circle cx="${x}" cy="${Y(mid)}" r="7" fill="${c}"/>`;
      const lab = r.hi > r.lo ? `${r.lo}–${r.hi.toLocaleString('en')}x` : '1x';
      s += `<text x="${x}" y="${Y(r.hi) - 14}" text-anchor="middle" font-size="${narrow ? 12.5 : 14}" font-weight="600" fill="${hot ? 'var(--hotink)' : 'var(--ink)'}">${lab}</text>`;
      const name = narrow ? r.p.replace('Integration and test', 'Test').replace('Requirements', 'Reqs') : r.p;
      if (!narrow && step < 170 && name.includes(' and ')) {
        const [a, b] = name.split(' and ');
        s += `<text x="${x}" y="${H - m.b + 24}" text-anchor="middle" font-size="14" fill="var(--ink)"><tspan x="${x}">${esc(a)}</tspan><tspan x="${x}" dy="17">and ${esc(b)}</tspan></text>`;
      } else s += `<text x="${x}" y="${H - m.b + 24}" text-anchor="middle" font-size="${narrow ? 12.5 : 14}" fill="var(--ink)">${esc(name)}</text>`;
    });
    s += `<text x="${m.l}" y="18" font-size="13" fill="var(--soft)">Relative cost to fix, log scale</text>`;
    cost.innerHTML = `<svg role="img" aria-label="Cost to fix a requirements error rises from 1x to as much as 1,500x" viewBox="0 0 ${W} ${H}">${s}</svg>`;
  };
  const roCost = new ResizeObserver(draw); roCost.observe(cost);
}

/* contact form: compose an email (static site, no server) */
const form = document.getElementById('enquiry');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const body = `Name: ${f.get('name')}\nCompany: ${f.get('company')}\nEmail: ${f.get('email')}\nInterest: ${f.get('topic')}\n\n${f.get('msg')}`;
    const href = `mailto:corporate@deincubator.com?subject=${encodeURIComponent('Enquiry: ' + f.get('topic'))}&body=${encodeURIComponent(body)}`;
    const note = document.getElementById('formnote');
    note.textContent = 'Your email app should open with the message ready to send. If it does not, write to corporate@deincubator.com.';
    window.location.href = href;
  });
}
}
