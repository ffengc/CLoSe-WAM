// CLoSe-WAM project page: navigation state, lazy video playback, scenario gallery, charts and tables (no external libraries).
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NS = "http://www.w3.org/2000/svg";
  const COL = { ours: "#0F4D92", oursSoft: "#9DBBE0", base: "#B64342", baseSoft: "#E3B3B2", other: "#CDD1D7", ink: "#15171C", ink2: "#444A55", ink3: "#7A808B", grid: "#ECEAE6", green: "#2E8B57", fast: "#B8711F" };
  const fmt = (v, d = 1) => Number(v).toFixed(d);

  // ---------------------------------------------------------------- nav
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const links = $$(".nav-links a");
  const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => spy.observe(s));
  }

  // ---------------------------------------------------------------- videos: play only while visible
  const autoVideos = $$("video[data-autoplay], #hero-video, #player-video");
  if ("IntersectionObserver" in window) {
    const vo = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (v.getAttribute("src")) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } }
      else v.pause();
    }), { threshold: 0.3 });
    autoVideos.forEach(v => vo.observe(v));
  }

  // ---------------------------------------------------------------- scenario gallery
  const SC = window.SCENARIOS || [];
  const player = $("#player-video"), cap = $("#player-caption"), thumbs = $("#thumbs");
  function select(i, play) {
    const s = SC[i]; if (!s) return;
    $$(".thumb", thumbs).forEach((b, j) => b.setAttribute("aria-selected", j === i ? "true" : "false"));
    player.poster = `media/scenarios/${s.token}_poster.jpg`;
    player.src = `media/scenarios/${s.token}.mp4`;
    cap.innerHTML = `<span class="pc-title">${s.city} &middot; ${s.what}</span>` +
      `<span class="pc-res"><b class="pc-base">Base WAM</b> ${s.base.toLowerCase()} at ${fmt(s.end_s)}&nbsp;s (driving score ${fmt(s.base_ds)})</span>` +
      `<span class="pc-res"><b class="pc-ours">CLoSe-WAM</b> reaches the goal at ${fmt(s.goal_s)}&nbsp;s (driving score 100)</span>` +
      (s.note ? `<span class="pc-res">${s.note}</span>` : "");
    if (play) { const p = player.play(); if (p && p.catch) p.catch(() => {}); }
  }
  SC.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "thumb"; b.type = "button"; b.setAttribute("role", "tab");
    b.innerHTML = `<img src="media/scenarios/${s.token}_thumb.jpg" alt="" loading="lazy" width="403" height="200">` +
      `<span class="t-meta"><span class="t-city">${s.city}</span>${s.what}<br><span class="t-end">base: ${s.base.toLowerCase()} at ${fmt(s.end_s)} s</span></span>`;
    b.addEventListener("click", () => select(i, true));
    thumbs.appendChild(b);
  });
  if (SC.length) select(SC.length > 1 ? 1 : 0, false);

  // ---------------------------------------------------------------- svg helpers
  function el(tag, attrs, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function svg(w, h, host) { const s = el("svg", { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "xMidYMid meet" }); host.appendChild(s); return s; }

  // ---------------------------------------------------------------- Table 1 as a bar chart
  (function navsafeChart() {
    const host = $("#chart-navsafe"); if (!host) return;
    const rows = []; let cur = [];
    (window.NAVSAFE || []).forEach(r => { if (r.group) { cur = []; rows.push({ group: r.group, items: cur }); } else cur.push(r); });
    rows.forEach(g => { if (g.group !== "Ours") g.items.sort((a, b) => b.ds - a.ds); });
    const L = 250, R = 990, X1 = 80, RH = 25, GH = 34;
    let h = 26; rows.forEach(g => { h += GH + g.items.length * RH; }); h += 10;
    const s = svg(1000, h, host), x = v => L + (R - L - 70) * v / X1;
    for (let v = 0; v <= X1; v += 20) {
      el("line", { x1: x(v), x2: x(v), y1: 18, y2: h - 8, stroke: COL.grid, "stroke-width": 1 }, s);
      el("text", { x: x(v), y: 12, "text-anchor": "middle", "font-size": 11, fill: COL.ink3 }, s, v);
    }
    let y = 26;
    rows.forEach(g => {
      y += GH;
      el("text", { x: 0, y: y - 11, "font-size": 12.5, "font-style": "italic", fill: COL.ink3 }, s, g.group);
      g.items.forEach(r => {
        const ours = r.kind === "ours", base = r.kind === "base";
        const fill = ours ? COL.ours : base ? COL.baseSoft : COL.other;
        el("text", { x: 0, y: y + RH / 2 + 4, "font-size": 13.5, fill: ours ? COL.ours : COL.ink, "font-weight": ours ? 600 : 400 }, s, r.name + (r.single ? " †" : ""));
        el("rect", { x: L, y: y + 4, width: Math.max(1, x(r.ds) - L), height: RH - 8, rx: 3.5, fill }, s);
        const t = el("text", { x: x(r.ds) + 7, y: y + RH / 2 + 4, "font-size": 13, "font-weight": 600, fill: ours ? COL.ours : COL.ink2 }, s, fmt(r.ds, 2));
        if (r.gain) el("tspan", { fill: COL.green, "font-size": 12, dx: 6 }, t, r.gain);
        y += RH;
      });
    });
  })();

  (function navsafeTable() {
    const t = $("#table-navsafe"); if (!t) return;
    const cols = window.NAVSAFE_COLS, data = (window.NAVSAFE || []).filter(r => !r.group);
    const best = [Math.max(...data.map(r => r.ds))].concat(cols.map((_, j) => Math.max(...data.map(r => r.m[j]))));
    let html = `<thead><tr><th>Method</th><th class="venue">Venue</th><th>DS</th>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>`;
    (window.NAVSAFE || []).forEach(r => {
      if (r.group) { html += `<tr class="grp"><td colspan="${3 + cols.length}">${r.group}</td></tr>`; return; }
      const cls = r.kind || "";
      const cell = (v, b) => `<td class="${v === b ? "best" : ""}">${fmt(v, 2)}</td>`;
      html += `<tr class="${cls}"><td>${r.name}${r.single ? " <span class=dagger>&dagger;</span>" : ""}</td><td class="venue">${r.venue || "&ndash;"}</td>` +
        `<td class="${r.ds === best[0] ? "best" : ""}">${fmt(r.ds, 2)}${r.gain ? `<span class="gain">${r.gain}</span>` : ""}</td>` +
        r.m.map((v, j) => cell(v, best[j + 1])).join("") + `</tr>`;
    });
    t.innerHTML = html + "</tbody>";
  })();

  (function navhardTable() {
    const t = $("#table-navhard"); if (!t) return;
    const D = window.NAVHARD || [], mx = [0, 1, 2].map(j => Math.max(...D.map(r => r.v[j])));
    let html = `<thead><tr><th>Method</th><th style="text-align:left">DS</th><th>EPDMS</th><th>RC</th></tr></thead><tbody>`;
    D.forEach(r => {
      html += `<tr class="${r.kind || ""}"><td>${r.name}</td><td class="bar"><div class="barcell"><i style="width:${(r.v[0] / 70 * 100).toFixed(1)}%"></i><span>${fmt(r.v[0], 2)}</span></div></td>` +
        r.v.slice(1).map((v, j) => `<td class="${v === mx[j + 1] ? "best" : ""}">${fmt(v, 2)}</td>`).join("") + `</tr>`;
    });
    t.innerHTML = html + "</tbody>";
  })();

  // ---------------------------------------------------------------- Table 3: first round (names above the bars; drawn for ~600 px)
  (function round1() {
    const host = $("#chart-round1"); if (!host) return;
    const D = window.ROUND1 || [], W = 600, RH = 50, T = 30, h = T + D.length * RH;
    const s = svg(W, h, host), x = v => 4 + (W - 110) * v / 60;
    el("text", { x: 0, y: 14, "font-size": 12, fill: COL.ink3 }, s, "Driving score (bar) and success rate (SR), without calibration");
    D.forEach((r, i) => {
      const y = T + i * RH, ours = r.kind === "ours", base = r.kind === "base";
      el("text", { x: 0, y: y + 13, "font-size": 13.5, fill: ours ? COL.ours : COL.ink, "font-weight": ours ? 600 : 400 }, s, r.name);
      el("rect", { x: 0, y: y + 20, width: x(r.ds), height: 16, rx: 4, fill: ours ? COL.ours : base ? COL.baseSoft : COL.other }, s);
      el("text", { x: x(r.ds) + 8, y: y + 33, "font-size": 13.5, "font-weight": 600, fill: ours ? COL.ours : COL.ink2 }, s, fmt(r.ds));
      el("text", { x: W, y: y + 33, "font-size": 12.5, "text-anchor": "end", fill: COL.ink3 }, s, `SR ${fmt(r.sr)}%`);
    });
  })();

  // ---------------------------------------------------------------- Table 4: second round (grouped columns; ~600 px)
  (function round2() {
    const host = $("#chart-round2"); if (!host) return;
    const D = window.ROUND2; if (!D) return;
    const W = 600, H = 330, T = 70, B = 280, cols = [COL.other, COL.oursSoft, COL.ours];
    const s = svg(W, H, host), y = v => B - (B - T) * v / 80;
    D.rows.forEach((r, j) => {
      const ly = 10 + j * 19;
      el("rect", { x: 0, y: ly, width: 12, height: 12, rx: 3, fill: cols[j] }, s);
      el("text", { x: 19, y: ly + 10.5, "font-size": 12.5, fill: j === 2 ? COL.ours : COL.ink2, "font-weight": j === 2 ? 600 : 400 }, s, r.name);
    });
    for (let v = 0; v <= 80; v += 20) {
      el("line", { x1: 28, x2: W, y1: y(v), y2: y(v), stroke: COL.grid }, s);
      el("text", { x: 20, y: y(v) + 4, "text-anchor": "end", "font-size": 11, fill: COL.ink3 }, s, v);
    }
    const gw = (W - 36) / D.sets.length, bw = 42, g = 7;
    D.sets.forEach((name, i) => {
      const cx = 36 + gw * (i + 0.5);
      D.rows.forEach((r, j) => {
        const x0 = cx + (j - 1) * (bw + g) - bw / 2, v = r.v[i];
        el("rect", { x: x0, y: y(v), width: bw, height: B - y(v), rx: 4, fill: cols[j] }, s);
        el("text", { x: x0 + bw / 2, y: y(v) - 7, "text-anchor": "middle", "font-size": 12.5, "font-weight": 600, fill: j === 2 ? COL.ours : COL.ink2 }, s, fmt(v));
      });
      el("text", { x: cx, y: B + 22, "text-anchor": "middle", "font-size": 13.5, "font-weight": 600, fill: COL.ink }, s, name);
    });
    el("text", { x: W, y: 20, "text-anchor": "end", "font-size": 12, fill: COL.ink3 }, s, "Driving score, with calibration");
  })();

  // ---------------------------------------------------------------- Table 5: calibration (dumbbells; names above; ~600 px)
  (function calib() {
    const host = $("#chart-calib"); if (!host) return;
    const D = window.CALIB || [], W = 600, X0 = 40, X1 = 80, RH = 46, GH = 28, T = 46, XL = 14, XR = 530;
    let h = T; D.forEach(r => { h += r.group ? GH : RH; }); h += 4;
    const s = svg(W, h, host), x = v => XL + (XR - XL) * (v - X0) / (X1 - X0);
    for (let v = X0; v <= X1; v += 10) {
      el("line", { x1: x(v), x2: x(v), y1: 36, y2: h - 4, stroke: COL.grid }, s);
      el("text", { x: x(v), y: 31, "text-anchor": "middle", "font-size": 11, fill: COL.ink3 }, s, v);
    }
    el("circle", { cx: 6, cy: 10, r: 5, fill: "#fff", stroke: COL.base, "stroke-width": 2 }, s);
    el("text", { x: 16, y: 14, "font-size": 12.5, fill: COL.ink2 }, s, "without calibration");
    el("circle", { cx: 150, cy: 10, r: 5.5, fill: COL.ours }, s);
    el("text", { x: 160, y: 14, "font-size": 12.5, fill: COL.ink2 }, s, "with calibration");
    el("text", { x: W, y: 14, "text-anchor": "end", "font-size": 12, fill: COL.ink3 }, s, "Driving score on NavSafe");
    let y = T;
    D.forEach(r => {
      if (r.group) { el("text", { x: 0, y: y + 19, "font-size": 12.5, "font-style": "italic", fill: COL.ink3 }, s, r.group); y += GH; return; }
      const cy = y + 30;
      const t = el("text", { x: 0, y: y + 13, "font-size": 13.5, fill: COL.ink }, s, r.name);
      if (r.added) el("tspan", { dx: 8, "font-size": 10, fill: COL.fast, "font-family": "JetBrains Mono, monospace", "letter-spacing": "0.06em" }, t, "ADDITIONAL RESULT");
      el("line", { x1: x(r.wo), x2: x(r.wi), y1: cy, y2: cy, stroke: "#B9C9DD", "stroke-width": 4, "stroke-linecap": "round" }, s);
      el("circle", { cx: x(r.wo), cy, r: 6, fill: "#fff", stroke: COL.base, "stroke-width": 2.2 }, s);
      el("circle", { cx: x(r.wi), cy, r: 6.5, fill: COL.ours }, s);
      el("text", { x: x(r.wo) - 11, y: cy + 4.5, "text-anchor": "end", "font-size": 12.5, fill: COL.ink3 }, s, fmt(r.wo));
      el("text", { x: x(r.wi) + 12, y: cy + 4.5, "font-size": 13, "font-weight": 600, fill: COL.ours }, s, fmt(r.wi));
      el("text", { x: W, y: cy + 4.5, "text-anchor": "end", "font-size": 13, "font-weight": 600, fill: COL.green }, s, "+" + fmt(r.wi - r.wo));
      y += RH;
    });
  })();

  // ---------------------------------------------------------------- copy BibTeX
  $$("[data-copy]").forEach(b => b.addEventListener("click", () => {
    const t = $(b.getAttribute("data-copy")).textContent;
    const done = () => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => {});
    else { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove(); done(); }
  }));
})();
