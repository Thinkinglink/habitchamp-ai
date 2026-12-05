const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + require('path').resolve(__dirname, '../index.html'));
  const out = await p.evaluate(() => {
    const N = 300, DAYS = 56;
    const R = Object.keys(REASONS);
    function makeStudent(rng) {
      const base = 0.35 + rng() * 0.25;
      const w = R.map(() => rng() + 0.1), tot = w.reduce((a, b) => a + b);
      const reasons = Object.fromEntries(R.map((r, i) => [r, w[i] / tot]));
      const eff = {}, best = {};
      for (const r of R) { const ids = REASONS[r].ids; const bi = Math.floor(rng() * ids.length); best[r] = ids[bi];
        eff[r] = Object.fromEntries(ids.map((id, i) => [id, i === bi ? 0.8 : 0.3 + rng() * 0.2])); }
      return { base, reasons, eff, best };
    }
    const pickReason = (st, rng) => { let x = rng(), a = 0; for (const r of R) { a += st.reasons[r]; if (x < a) return r; } return R[3]; };
    function run(mode) {
      let done = 0, total = 0, afterN = 0, afterW = 0; const bestHit = {1:[0,0],2:[0,0],3:[0,0],4:[0,0],5:[0,0],6:[0,0],7:[0,0],8:[0,0]};
      for (let i = 0; i < N; i++) {
        const st = makeStudent(mulberry32(1000 + i)); const rng = mulberry32(5000 + i);
        S = fresh(); const M = newMember({ name: "S" + i }); S.members = [M]; const m = M.habits[0];
        let pending = null; // {reason,sid}
        for (let d = 0; d < DAYS; d++) {
          const day = addDays("2026-11-02", d);
          const pr = pending ? (mode === "none" ? st.base : st.eff[pending.reason][pending.sid]) : st.base;
          const ok = rng() < pr; total++; if (ok) done++;
          if (pending) { afterN++; if (ok) afterW++; }
          if (ok) { checkIn(m, day, true, null, rng); pending = null; }
          else {
            const reason = pickReason(st, rng);
            const e = checkIn(m, day, false, reason, rng);
            if (mode === "random") { const ids = REASONS[reason].ids; e.sid = ids[Math.floor(rng() * ids.length)]; m.pending.sid = e.sid; }
            pending = { reason, sid: e.sid };
            if (mode === "ai") { const wk = Math.floor(d / 7) + 1; bestHit[wk][1]++; if (e.sid === st.best[reason]) bestHit[wk][0]++; }
          }
        }
      }
      return { completion: Math.round(1000 * done / total) / 10, nextDay: Math.round(1000 * afterW / afterN) / 10,
        bestPick: Object.fromEntries(Object.entries(bestHit).map(([k, [h, n]]) => [k, n ? Math.round(1000 * h / n) / 10 : null])) };
    }
    return { ai: run("ai"), random: run("random"), none: run("none") };
  });
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
