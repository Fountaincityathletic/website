/* Page renderers: Roster, Schedule, Stats, Records, Player, homepage leaders.
   Everything is computed from data/club.js — add data there, not here. */
window.FCAPages = (function () {
  const D = window.FCA;
  const yid = y => typeof y === "string" ? y : y.id;
  // hide unannounced signings and draft news
  Object.keys(D.rosters || {}).forEach(y => { D.rosters[y] = (D.rosters[y] || []).filter(r => r.announced !== false); });
  if (window.FCA_SITE) FCA_SITE.news = (FCA_SITE.news || []).filter(n => !n.draft);
  const qs = new URLSearchParams(location.search);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const P = id => D.players[id] || { name: id };
  const cur = () => String(D.currentSeason);
  const PHASES = { regular: "Regular Season", playoffs: "Playoffs", cup: "Cup" };
  const isCurrent = id => (D.rosters[cur()] || []).some(r => r.id === id);
  const linkSeasons = () => { const c = cur(); const prev = Object.keys(D.rosters || {}).sort((a, b) => b - a).find(y => y < c && (D.rosters[y] || []).length); return [c, prev].filter(Boolean); };
  const isLinkable = id => linkSeasons().some(y => (D.rosters[y] || []).some(r => r.id === id));
  const isGK = id => /goalkeeper/i.test(P(id).positions || "");
  const years = obj => Object.keys(obj || {}).sort((a, b) => b - a);
  const seasonInfo = y => D.seasons.find(s => String(s.year) === String(y)) || {};
  const numFor = (id, y) => { const r = (D.rosters[y] || []).find(r => r.id === id); return r ? r.num : ""; };
  const latestNum = id => { for (const y of years(D.rosters)) { const n = numFor(id, y); if (n !== "") return n; } return ""; };
  const ht = h => h ? h.replace("-", "′ ") + "″" : "—";
  const fmtDate = (iso, o = { month: "short", day: "numeric", year: "numeric" }) => iso ? new Date(iso + "T12:00:00").toLocaleDateString("en-US", o) : "TBD";
  const nameCell = id => isLinkable(id) ? `<a href="player.html?id=${id}">${esc(P(id).name)}</a>` : esc(P(id).name);
  const splitName = n => { const t = n.split(" "); let k = 1; if (/^(II|III|IV|Jr\.?)$/.test(t[t.length - 1]) && t.length > 2) k = 2; return [t.slice(0, -k).join(" "), t.slice(-k).join(" ")]; };
  const lastName = id => splitName(P(id).name)[1];
  const collegeTxt = p => p.college ? `${esc(p.college)}${p.collegeAlum ? ' <span class="alum">Alum</span>' : ""}` : p.prevClub ? `<span class="prev">${esc(p.prevClub)}</span>` : "—";
  const S = window.FCA_SITE || { links: {}, news: [], partners: [], products: [] };

  // ---- ages ----
  function ageOn(dob, onIso) {
    if (!dob || !onIso) return null;
    const b = new Date(dob + "T12:00:00"), d = new Date(onIso + "T12:00:00");
    let y = d.getFullYear() - b.getFullYear();
    const anniv = new Date(b); anniv.setFullYear(b.getFullYear() + y);
    if (anniv > d) { y--; anniv.setFullYear(b.getFullYear() + y); }
    return { y, d: Math.round((d - anniv) / 864e5), total: (d - b) / 864e5 };
  }
  const ageTxt = a => a ? `${a.y} yrs, ${a.d} days` : "—";
  const today = () => new Date().toISOString().slice(0, 10);

  // ---- matches ----
  const allMatches = () => years(D.matches).slice().reverse().flatMap(y => (D.matches[y] || []).map(m => ({ ...m, season: y })));
  const played = () => allMatches().filter(m => m.gf != null);
  const res = m => m.gf > m.ga ? "W" : m.gf < m.ga ? "L" : "D";
  const byDate = (a, b) => (a.date || "").localeCompare(b.date || "");
  const badge = m => `<a class="fg ${res(m).toLowerCase()}" href="${mHref(m)}" title="${fmtDate(m.date)} · ${m.home ? "vs" : "at"} ${esc(m.opponent)} · ${m.gf}–${m.ga}">${res(m)}</a>`;
  function formGuide(elId, n = 5) {
    const el = document.getElementById(elId); if (!el) return;
    const last = played().filter(m => m.date).sort(byDate).slice(-n);
    if (!last.length) { el.remove(); return; }
    el.innerHTML = `<span class="fg-label">Form</span>${last.map(badge).join("")}`;
  }
  function wdl(ms) { const r = { W: 0, D: 0, L: 0, gf: 0, ga: 0 }; ms.forEach(m => { r[res(m)]++; r.gf += m.gf; r.ga += m.ga; }); r.gp = ms.length; return r; }
  const wdlTxt = r => `${r.W}-${r.D}-${r.L}`;
  const slugify = t => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const mKey = m => m.week ? "w" + m.week : slugify(m.round);
  const mHref = m => `match.html?s=${m.season}&m=${mKey(m)}`;
  const vsTxt = m => `${m.home ? "vs" : "at"} ${esc(m.opponent)}`;
  const tlogo = (n, c = "tlogo") => { const f = window.FCALogo && FCALogo(n); return f ? `<img class="${c}" src="${f}" alt="">` : ""; };
  function scorersTxt(m, link = true) {
    const c = {}, flags = {};
    (m.goals || []).forEach(g => { c[g.id] = (c[g.id] || 0) + 1; flags[g.id] = flags[g.id] || []; if (g.pk) flags[g.id].push("PK"); if (g.gw) flags[g.id].push("GW"); });
    return Object.keys(c).map(id => `${link ? nameCell(id) : esc(P(id).name)}${c[id] > 1 ? " " + c[id] : ""}${flags[id].length ? ` <em>(${flags[id].join(", ")})</em>` : ""}`).join(", ");
  }

  // ---- stats ----
  function statRows(season, phase) {
    const ys = season === "all" ? years(D.stats) : [season];
    const out = [];
    for (const y of ys) {
      const s = D.stats[y] || {};
      const phases = phase === "all" ? Object.keys(s) : [phase];
      for (const ph of phases) for (const r of (s[ph] || [])) out.push({ ...r, season: y, phase: ph });
    }
    return out;
  }
  function aggregate(season, phase = "all") {
    const m = {};
    for (const s of statRows(season, phase)) {
      const t = m[s.id] || (m[s.id] = { id: s.id, gp: 0, gs: 0, min: 0, g: 0, a: 0, sh: 0, sot: 0, yc: 0, rc: 0, sv: 0, cs: 0, _s: new Set() });
      for (const k of ["gp", "gs", "min", "g", "a", "sh", "sot", "yc", "rc", "sv", "cs"]) t[k] += s[k] || 0;
      t._s.add(s.season);
    }
    return Object.values(m).map(t => ({ ...t, seasons: t._s.size }));
  }

  // ---- UI helpers ----
  function seasonSelect(el, list, selected, extra = []) {
    const opts = [...extra, ...list.map(y => ({ v: y, t: `${y} Season` }))];
    el.innerHTML = `<span>Season</span><select aria-label="Season">${opts.map(o => `<option value="${o.v}" ${String(o.v) === String(selected) ? "selected" : ""}>${o.t}</option>`).join("")}</select>`;
    el.querySelector("select").addEventListener("change", e => { const u = new URL(location); u.searchParams.set("season", e.target.value); location = u; });
  }
  function table(cols, rows, foot) {
    const wrap = document.createElement("div"); wrap.className = "tbl-wrap";
    let sortKey = null, dir = -1;
    function draw() {
      const r = [...rows];
      if (sortKey) { const c = cols.find(c => c.k === sortKey); r.sort((a, b) => { const x = c.v(a), y = c.v(b); return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir; }); }
      wrap.innerHTML = `<table class="data"><thead><tr>${cols.map(c =>
        `<th class="${c.num ? "num" : ""} ${c.sort !== false ? "sort" : ""}" data-k="${c.k}" title="${c.title || ""}">${c.h}${sortKey === c.k ? `<span class="dir">${dir < 0 ? "▼" : "▲"}</span>` : ""}</th>`).join("")}</tr></thead>
        <tbody>${r.map(row => `<tr>${cols.map(c => `<td class="${c.cls || (c.num ? "num" : "")}">${c.html ? c.html(row) : esc(c.v(row))}</td>`).join("")}</tr>`).join("")}</tbody>
        ${foot ? `<tfoot><tr>${cols.map(c => `<td class="${c.num ? "num" : ""}">${foot[c.k] ?? ""}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
      wrap.querySelectorAll("th.sort").forEach(th => th.onclick = () => {
        const k = th.dataset.k; if (sortKey === k) dir *= -1; else { sortKey = k; dir = typeof cols.find(c => c.k === k).v(rows[0] || {}) === "string" ? 1 : -1; } draw();
      });
    }
    draw(); return wrap;
  }
  const statCol = (k, h, title) => ({ k, h, title, v: r => r[k], html: r => r[k] || (k === "gp" || k === "min" ? r[k] : "–"), num: true });
  const empty = (title, text, btn = "") => `<div class="empty"><img src="${window.FCA_CREST}" alt=""><h3>${title}</h3><p>${text}</p>${btn}</div>`;
  function phaseTabs(active, available) {
    return `<div class="phase-tabs">${Object.entries({ regular: "Regular Season", playoffs: "Playoffs", all: "All Competitions" }).map(([k, t]) => {
      const u = new URL(location); u.searchParams.set("phase", k);
      return `<a href="${u.search}" class="${k === active ? "on" : ""} ${available.includes(k) || k === "all" ? "" : "dim"}">${t}</a>`;
    }).join("")}</div>`;
  }

  function leaderCards(rows, link) {
    return [["g", "Goals"], ["a", "Assists"], ["min", "Minutes"], ["gp", "Appearances"]].map(([k, label]) => {
      const sorted = [...rows].sort((a, b) => b[k] - a[k]); const top = sorted[0]; if (!top || !top[k]) return "";
      const ties = sorted.filter(r => r[k] === top[k]);
      const ph = ties.map(t => P(t.id)).find(x => x.photo);
      return `<a class="leader reveal ${ph ? "has-ph" : ""}" href="${link}" ${ph ? `style="background-image:linear-gradient(180deg,rgba(35,71,93,.1) 0%,rgba(22,47,62,.93) 64%),url('${ph.photo}');background-position:center,${ph.photoPos || "50% 25%"}"` : ""}><div class="cat">${label}</div><div class="val">${top[k].toLocaleString()}</div>
        <div class="who">${esc(ties.map(t => lastName(t.id)).join(" & "))}</div><div class="also">${esc(ties.map(t => P(t.id).name).join(", "))}</div></a>`;
    }).join("");
  }

  /* ================= ROSTER ================= */
  function roster() {
    const list = years(D.rosters);
    const season = qs.get("season") || cur();
    seasonSelect(document.getElementById("seasonPick"), list, season);
    document.getElementById("heroSeason").textContent = `${season} · ${seasonInfo(season).league || window.FCA_LEAGUE_SHORT} ${seasonInfo(season).division || ""}`;
    const out = document.getElementById("rosterOut");
    const rows = D.rosters[season] || [];
    if (!rows.length) {
      const prev = list.find(y => y < season && (D.rosters[y] || []).length);
      out.innerHTML = empty(`${season} Roster Coming Soon`, "Signings and re-signings will be announced on our socials and right here. Follow along so you don't miss an announcement.",
        prev ? `<a class="btn btn-gold arrow" href="roster.html?season=${prev}">View ${prev} Roster</a>` : "");
    } else {
      const opener = (D.matches[season] || []).map(m => m.date).filter(Boolean).sort()[0] || `${season}-04-01`;
      const ages = rows.map(r => ageOn(P(r.id).dob, opener)).filter(Boolean);
      const avg = ages.length ? (ages.reduce((t, a) => t + a.total, 0) / ages.length / 365.25).toFixed(1) : "—";
      out.innerHTML = `<div class="season-sum"><div><b>${rows.length}</b><span>Players</span></div>
        <div><b>${rows.filter(r => /,\s*(MO|KS)$/.test((P(r.id).hometown || "").trim())).length}</b><span>From MO / KS</span></div>
        <div><b>${rows.filter(r => P(r.id).hometown && !/,\s*[A-Z]{2}$/.test(P(r.id).hometown.trim())).length}</b><span>International</span></div>
        <div><b>${rows.filter(r => P(r.id).college && !P(r.id).collegeAlum).length}</b><span>Current College Players</span></div>
        <div><b>${rows.filter(r => P(r.id).college && P(r.id).collegeAlum).length}</b><span>College Alumni</span></div>
        <div><b>${avg}</b><span>Avg. Age (Opening Day)</span></div></div>`;
      out.appendChild(table([
        { k: "num", h: "No.", v: r => r.num, cls: "jn", num: true },
        { k: "name", h: "Name", v: r => lastName(r.id), cls: "nm", html: r => nameCell(r.id) + (r.tag ? ` <span class="tag">${esc(r.tag)}</span>` : "") },
        { k: "pos", h: "Position", v: r => P(r.id).positions || "", cls: "muted" },
        { k: "ht", h: "Ht.", v: r => P(r.id).height || "", html: r => ht(P(r.id).height), num: true },
        { k: "wt", h: "Wt.", v: r => P(r.id).weight || 0, html: r => P(r.id).weight || "—", num: true },
        { k: "dob", h: "Born", v: r => P(r.id).dob || "9999", html: r => P(r.id).dob ? fmtDate(P(r.id).dob, { month: "numeric", day: "numeric", year: "numeric" }) : "—", num: true },
        { k: "home", h: "Hometown", v: r => P(r.id).hometown || "", html: r => esc(P(r.id).hometown || "—"), cls: "muted" },
        { k: "col", h: "College / Prev. Club", v: r => P(r.id).college || P(r.id).prevClub || "", html: r => collegeTxt(P(r.id)), cls: "muted" },
      ], rows));
      if (season === cur()) out.insertAdjacentHTML("beforeend", `<div class="pending" style="margin-top:22px"><b>More ${cur()} signings coming soon.</b> New signings and re-signings are added here as they're announced.</div>`);
    }
    const staff = (D.staff || {})[season] || [];
    if (staff.length) out.insertAdjacentHTML("beforeend", `<h3 class="tbl-title" id="staff">Coaching Staff <small><a href="staff.html">Full staff →</a></small></h3><div class="staff">${staff.map(s =>
      `<div class="staff-card"><div class="ini">${splitName(s.name).map(x => x[0]).join("")}</div><div><b>${esc(s.name)}</b><span>${esc(s.role)}</span></div></div>`).join("")}</div>`);
  }

  /* ================= SCHEDULE ================= */
  function schedule() {
    const list = years(D.matches);
    const season = qs.get("season") || cur();
    seasonSelect(document.getElementById("seasonPick"), list, season);
    const si = seasonInfo(season);
    document.getElementById("heroSeason").textContent = `${season} · ${si.league || window.FCA_LEAGUE_SHORT} ${si.division || ""}`;
    const out = document.getElementById("schedOut");
    const ms = D.matches[season] || [];
    if (!ms.length) {
      const prev = list.find(y => y < season && (D.matches[y] || []).length);
      out.innerHTML = empty(`${season} Schedule Coming Soon`, `The ${season} ${window.FCA_LEAGUE} schedule will be posted here as soon as it's released.`,
        prev ? `<a class="btn btn-gold arrow" href="schedule.html?season=${prev}">View ${prev} Results</a>` : "");
      return;
    }
    const done = ms.filter(m => m.gf != null), reg = wdl(done.filter(m => m.phase === "regular")), all = wdl(done);
    const calBtn = `<div class="cal-row"><button class="btn btn-navy" id="calBtn" type="button">＋ Add ${season} schedule to calendar</button><span class="fine">Downloads a calendar file for Apple, Google or Outlook calendars.</span></div>`;
    out.innerHTML = `<div class="season-sum"><div><b>${wdlTxt(all)}</b><span>Overall W-D-L</span></div><div><b>${wdlTxt(reg)}</b><span>Regular Season</span></div>
      <div><b>${all.gf}</b><span>Goals For</span></div><div><b>${all.ga}</b><span>Goals Against</span></div>
      ${si.finish ? `<div><b>${esc(si.finish)}</b><span>Finish</span></div>` : ""}</div>` + calBtn;
    document.getElementById("calBtn").onclick = () => downloadICS(season, ms);
    for (const ph of ["regular", "cup", "playoffs"]) {
      const group = ms.filter(m => m.phase === ph); if (!group.length) continue;
      out.insertAdjacentHTML("beforeend", `<h3 class="tbl-title">${PHASES[ph]}</h3>` + group.map(m => {
        if (m.bye) return `<div class="match bye"><div class="d"><b>—</b><span>${esc(m.round || "")}</span></div><div class="op">${esc(m.round || "")} · Bye<small>Advanced on regular-season seeding</small></div><div></div><span></span></div>`;
        const r = m.gf == null ? "" : res(m);
        const d = m.date ? new Date(m.date + "T12:00:00") : null;
        const meta = [m.week ? `Week ${m.week}` : m.round, m.comp, m.venue, m.gf == null ? m.time : (m.time || null)].filter(Boolean).map(esc).join(" · ");
        const sc = scorersTxt(m), reds = (m.reds || []).map(id => esc(P(yid(id)).name)).join(", ");
        return `<div class="match"><div class="d">${d ? `<b>${d.getDate()}</b><span>${d.toLocaleDateString("en-US", { month: "short", weekday: "short" })}</span>` : `<b>—</b><span>TBD</span>`}</div>
          <div class="op">${tlogo(m.opponent, "op-logo")}${vsTxt(m)}<small>${meta}</small>
            ${sc ? `<div class="sc"><b>Goals:</b> ${sc}</div>` : ""}${reds ? `<div class="sc red"><b>Red card:</b> ${reds}</div>` : ""}${m.note ? `<div class="sc note">${esc(m.note)}</div>` : ""}</div>
          <div class="res">${r ? `<i class="${r}">${r}</i><span class="bug"><b>${m.gf}</b><b>${m.ga}</b></span>` : ""}</div>
          <div class="links">${m.gf != null
            ? `<a class="rc" href="${mHref({ ...m, season })}">Box Score →</a>${m.recap ? `<a class="rc" href="${esc(m.recap)}">Recap →</a>` : ""}`
            : `${m.preview ? `<a class="rc" href="${esc(m.preview)}">Preview →</a>` : ""}<a class="rc" href="https://speakeasygo.com/fountain-city-athletic?vid=VN-6bed">Tickets →</a>`}</div></div>`;
      }).join(""));
    }
  }

  function downloadICS(season, ms) {
    const pad = n => String(n).padStart(2, "0");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fountain City Athletic//Schedule//EN", "CALSCALE:GREGORIAN", `X-WR-CALNAME:Fountain City Athletic ${season}`, "X-WR-TIMEZONE:America/Chicago"];
    const icsEsc = s => String(s || "").replace(/[\\,;]/g, m => "\\" + m).replace(/\n/g, "\\n");
    ms.filter(m => m.date && !m.bye).forEach((m, i) => {
      const d = m.date.replace(/-/g, ""); let start, end;
      const t = (m.time || "").match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (t) { let h = +t[1] % 12 + (/pm/i.test(t[3]) ? 12 : 0); start = `DTSTART;TZID=America/Chicago:${d}T${pad(h)}${t[2]}00`; end = `DTEND;TZID=America/Chicago:${d}T${pad(Math.min(h + 2, 23))}${t[2]}00`; }
      else { const n = new Date(m.date + "T12:00:00"); n.setDate(n.getDate() + 1); start = `DTSTART;VALUE=DATE:${d}`; end = `DTEND;VALUE=DATE:${n.getFullYear()}${pad(n.getMonth() + 1)}${pad(n.getDate())}`; }
      const score = m.gf != null ? ` (${res(m)} ${m.gf}-${m.ga})` : "";
      lines.push("BEGIN:VEVENT", `UID:fca-${season}-${mKey(m)}@fountaincityathletic.com`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, start, end,
        `SUMMARY:${icsEsc(`FCA ${m.home ? "vs" : "at"} ${m.opponent}${score}`)}`, `LOCATION:${icsEsc(m.venue)}`, `DESCRIPTION:${icsEsc(`${m.week ? "Week " + m.week : m.round} · ${m.comp || "UPSL"}`)}`, "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" })); a.download = `fountain-city-athletic-${season}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ================= STATS ================= */
  function stats() {
    const list = years(D.stats);
    const season = qs.get("season") || list[0];
    const phase = qs.get("phase") || "regular";
    seasonSelect(document.getElementById("seasonPick"), list, season, list.length > 1 ? [{ v: "all", t: "All-Time" }] : []);
    document.getElementById("heroSeason").textContent = `${season === "all" ? "All-Time" : season + " Season"} · ${phase === "all" ? "All Competitions" : PHASES[phase]}`;
    const out = document.getElementById("statsOut");
    const avail = [...new Set(statRows(season, "all").map(r => r.phase))];
    const rows = aggregate(season, phase);
    out.innerHTML = phaseTabs(phase, avail);
    if (!rows.length) {
      out.insertAdjacentHTML("beforeend", empty(`No ${PHASES[phase] || ""} stats recorded`, phase === "playoffs" ? "Individual playoff stats weren't tracked for this season. Results and scores are on the Schedule page." : "Stats will appear after the first match.",
        `<a class="btn btn-gold" href="schedule.html?season=${season === "all" ? list[0] : season}">View Results</a>`));
      return;
    }
    const sum = k => rows.reduce((t, r) => t + r[k], 0);
    out.insertAdjacentHTML("beforeend", `<div class="leaders">${leaderCards(rows, "#field")}</div>
      <div class="season-sum" style="margin-top:28px"><div><b>${sum("g")}</b><span>Goals</span></div><div><b>${sum("a")}</b><span>Assists</span></div>
      <div><b>${rows.length}</b><span>Players Used</span></div><div><b>${sum("yc")}</b><span>Yellow Cards</span></div><div><b>${sum("rc")}</b><span>Red Cards</span></div></div>
      <h3 class="tbl-title" id="field">Field Players <small>Click a column to sort</small></h3>`);
    const yr = season === "all" ? null : season;
    const nm = { k: "name", h: "Player", v: r => lastName(r.id), cls: "nm", html: r => nameCell(r.id) };
    const no = { k: "num", h: "No.", v: r => +(yr ? numFor(r.id, yr) : latestNum(r.id)) || 0, html: r => yr ? numFor(r.id, yr) : latestNum(r.id), cls: "jn", num: true };
    const field = rows.filter(r => !isGK(r.id)).sort((a, b) => b.g - a.g || b.a - a.a || b.min - a.min);
    const tot = { name: "Team Totals" }; ["g", "a", "sh", "sot", "yc", "rc"].forEach(k => tot[k] = field.reduce((t, r) => t + (r[k] || 0), 0));
    out.appendChild(table([no, nm, ...(season === "all" ? [statCol("seasons", "Szn", "Seasons")] : []), statCol("gp", "GP", "Games played"), statCol("gs", "GS", "Games started"),
      statCol("min", "MIN", "Minutes"), statCol("g", "G", "Goals"), statCol("a", "A", "Assists"), statCol("sh", "SH", "Shots"), statCol("sot", "SOT", "Shots on target"), statCol("yc", "YC", "Yellow cards"), statCol("rc", "RC", "Red cards")], field, tot));
    const gks = rows.filter(r => isGK(r.id)).sort((a, b) => b.min - a.min);
    if (gks.length) {
      out.insertAdjacentHTML("beforeend", `<h3 class="tbl-title">Goalkeepers</h3>`);
      out.appendChild(table([no, nm, statCol("gp", "GP"), statCol("gs", "GS"), statCol("min", "MIN"), statCol("sv", "SV", "Saves"), statCol("cs", "CS", "Clean sheets"), statCol("yc", "YC"), statCol("rc", "RC")], gks));
      out.insertAdjacentHTML("beforeend", `<p class="fine">Saves were not fully tracked in 2026 and may be incomplete.</p>`);
    }
    fcaReveal();
  }

  /* ================= RECORDS ================= */
  function records() {
    const out = document.getElementById("recordsOut");
    const ms = played();
    if (!ms.length) { out.innerHTML = empty("Records Start With Match One", "Club records, all-time leaders and milestones will build here from the first match."); return; }
    const card = (label, value, who, sub) => `<div class="rec"><div class="rl">${label}</div><div class="rv">${value}</div>${who ? `<div class="rw">${who}</div>` : ""}${sub ? `<div class="rs">${sub}</div>` : ""}</div>`;
    const mLine = m => `${vsTxt(m)} · ${fmtDate(m.date)}${m.round ? " · " + esc(m.round) : ""}`;
    const ties = (arr, f) => { const best = f(arr[0]); return arr.filter(x => f(x) === best); };
    let html = `<nav class="rec-jump"><a href="#club">Club</a><a href="#leaders">All-Time Leaders</a><a href="#season">Single Season</a><a href="#match">Single Match</a><a href="#ages">Age Records</a><a href="#coaches">Head Coaches</a></nav>`;

    // --- club records ---
    const all = wdl(ms), reg = wdl(ms.filter(m => m.phase === "regular")), po = wdl(ms.filter(m => m.phase === "playoffs"));
    const home = wdl(ms.filter(m => m.home)), away = wdl(ms.filter(m => !m.home));
    const byMargin = [...ms].sort((a, b) => (b.gf - b.ga) - (a.gf - a.ga));
    const bigWin = byMargin[0] && byMargin[0].gf > byMargin[0].ga ? ties(byMargin, m => m.gf - m.ga) : [];
    const byLoss = [...ms].sort((a, b) => (b.ga - b.gf) - (a.ga - a.gf));
    const bigLoss = byLoss[0] && byLoss[0].ga > byLoss[0].gf ? ties(byLoss, m => m.ga - m.gf) : [];
    const mostGf = ties([...ms].sort((a, b) => b.gf - a.gf), m => m.gf);
    const highScore = ties([...ms].sort((a, b) => (b.gf + b.ga) - (a.gf + a.ga)), m => m.gf + m.ga);
    let ws = 0, wsBest = 0, ub = 0, ubBest = 0;
    ms.forEach(m => { ws = res(m) === "W" ? ws + 1 : 0; ub = res(m) !== "L" ? ub + 1 : 0; wsBest = Math.max(wsBest, ws); ubBest = Math.max(ubBest, ub); });
    const first = ms[0], firstWin = ms.find(m => res(m) === "W");
    const fg = ms.find(m => m.gf > 0); let firstGoal = null;
    if (fg) { if (fg.gf === 1) firstGoal = fg.goals?.[0]?.id; else if (fg.ga === 0) firstGoal = (fg.goals || []).find(g => g.gw)?.id; }
    const feat = (label, list, cls) => list.length ? `<div class="rec-feature ${cls}"><div class="rl">${label}</div>
      ${list.map(m => `<a class="fx" href="${mHref(m)}"><span class="bug big"><b>${m.gf}</b><b>${m.ga}</b></span><span class="fx-t">${vsTxt(m)}<small>${fmtDate(m.date)} · ${m.week ? "Week " + m.week : esc(m.round || "")}</small></span></a>`).join("")}</div>` : "";
    html += `<h2 class="rec-h" id="club">Club Records</h2><div class="rec-feats">${feat("Biggest Win", bigWin, "win")}${feat("Biggest Loss", bigLoss, "loss")}</div><div class="rec-grid">
      ${card("All-Time Record", wdlTxt(all), `${all.gp} matches`, `${all.gf} scored · ${all.ga} conceded`)}
      ${card("Regular Season", wdlTxt(reg), `${reg.gp} matches`, `${reg.gp ? Math.round(reg.W / reg.gp * 100) : 0}% win rate`)}
      ${card("Playoffs", wdlTxt(po), `${po.gp} match${po.gp === 1 ? "" : "es"}`, D.seasons.filter(s => s.finish).map(s => `${s.year}: ${esc(s.finish)}`).join(" · "))}
      ${card("Home / Away", `${wdlTxt(home)} <small>/</small> ${wdlTxt(away)}`, "Home record / Away record")}
      ${mostGf.length ? card("Most Goals in a Match", mostGf[0].gf, mostGf.map(mLine).join("<br>")) : ""}
      ${highScore.length ? card("Highest-Scoring Match", `${highScore[0].gf + highScore[0].ga} goals`, highScore.map(m => `${m.gf}–${m.ga} ${mLine(m)}`).join("<br>")) : ""}
      ${card("Longest Win Streak", wsBest, "matches")}
      ${card("Longest Unbeaten Run", ubBest, "matches")}
      ${card("Team Clean Sheets", ms.filter(m => m.ga === 0).length, "all-time")}
      ${first ? card("First Match", `${first.gf}–${first.ga} ${res(first)}`, mLine(first)) : ""}
      ${firstWin && firstWin !== first ? card("First Win", `${firstWin.gf}–${firstWin.ga}`, mLine(firstWin)) : ""}
      ${firstGoal ? card("First Goal in Club History", esc(P(firstGoal).name), mLine(fg)) : ""}
    </div>`;

    // --- all-time leaders ---
    const agg = aggregate("all", "all");
    const top = (k, label, filter = () => true) => {
      const r = agg.filter(filter).filter(x => x[k] > 0).sort((a, b) => b[k] - a[k]).slice(0, 5);
      if (!r.length) return "";
      return `<div class="lb"><h4>${label}</h4><ol>${r.map((x, i) => `<li><span class="rk">${i > 0 && r[i - 1][k] === x[k] ? "T" : i + 1}</span><span class="nm">${nameCell(x.id)}</span><b>${x[k].toLocaleString()}</b></li>`).join("")}</ol></div>`;
    };
    html += `<h2 class="rec-h" id="leaders">All-Time Leaders <small>All competitions with recorded stats</small></h2><div class="lb-grid">
      ${top("g", "Goals")}${top("a", "Assists")}${top("gp", "Appearances")}${top("gs", "Starts")}${top("min", "Minutes")}${top("cs", "Clean Sheets", x => isGK(x.id))}${top("sv", "Saves", x => isGK(x.id))}${top("yc", "Yellow Cards")}
    </div>`;

    // --- single season ---
    const sRows = []; years(D.stats).forEach(y => aggregate(y, "all").forEach(r => sRows.push({ ...r, season: y })));
    const ss = (k, label) => { const s = [...sRows].sort((a, b) => b[k] - a[k]); if (!s[0] || !s[0][k]) return ""; const t = ties(s, r => r[k]);
      return card(label, s[0][k].toLocaleString(), t.map(r => `${nameCell(r.id)} (${r.season})`).join("<br>")); };
    const ts = years(D.matches).map(y => ({ y, ...wdl((D.matches[y] || []).filter(m => m.gf != null)) })).filter(r => r.gp);
    const bestT = (k, label, fmt) => { const s = [...ts].sort((a, b) => b[k] - a[k]); return s[0] ? card(label, fmt ? fmt(s[0]) : s[0][k], ties(s, r => r[k]).map(r => r.y).join(", ")) : ""; };
    html += `<h2 class="rec-h" id="season">Single-Season Records</h2><div class="rec-grid">
      ${ss("g", "Most Goals")}${ss("a", "Most Assists")}${ss("min", "Most Minutes")}${ss("gp", "Most Appearances")}
      ${bestT("W", "Most Team Wins")}${bestT("gf", "Most Team Goals")}
    </div>`;

    // --- single match ---
    const perMatch = [];
    ms.forEach(m => { const c = {}; (m.goals || []).forEach(g => c[g.id] = (c[g.id] || 0) + 1); Object.entries(c).forEach(([id, n]) => perMatch.push({ id, n, m })); });
    perMatch.sort((a, b) => b.n - a.n);
    const hat = perMatch.filter(x => x.n >= 3);
    html += `<h2 class="rec-h" id="match">Single-Match Records</h2><div class="rec-grid">
      ${perMatch[0] ? card("Most Goals by a Player", perMatch[0].n, ties(perMatch, x => x.n).map(x => `${nameCell(x.id)} · ${mLine(x.m)}`).join("<br>")) : ""}
      ${card("Hat Tricks", hat.length, hat.map(x => `${nameCell(x.id)} (${x.n}) · ${mLine(x.m)}`).join("<br>") || "None yet")}
    </div>`;

    // --- ages ---
    const missing = new Set();
    const debuts = [], lasts = []; // youngest: first appearance; oldest: latest appearance (box scores where we have them)
    agg.filter(r => r.gp > 0).forEach(r => {
      const p = P(r.id); if (!p.dob) { missing.add(p.name); return; }
      const firstSeason = years(D.stats).slice().reverse().find(y => statRows(y, "all").some(s => s.id === r.id && s.gp > 0));
      const opener = (D.matches[firstSeason] || []).map(m => m.date).filter(Boolean).sort()[0];
      // appearances we have box scores for give exact dates
      const apps = ms.filter(m => m.date && ((m.starters || []).some(s => s.id === r.id) || (m.subs || []).some(s => s.id === r.id))).sort(byDate);
      const first = apps[0], last = apps[apps.length - 1];
      const date = (first && (!p.debut || first.date < p.debut) ? first.date : null) || p.debut || opener; const a = ageOn(p.dob, date);
      if (a) debuts.push({ id: r.id, a, date, exact: !!(first || p.debut) });
      const ldate = last ? last.date : date, la = ageOn(p.dob, ldate);
      if (la) lasts.push({ id: r.id, a: la, date: ldate, m: last, exact: !!last });
    });
    const goalsAt = []; ms.forEach(m => (m.goals || []).forEach(g => { const p = P(g.id); if (!p.dob) { missing.add(p.name); return; } goalsAt.push({ id: g.id, a: ageOn(p.dob, m.date), m }); }));
    debuts.sort((a, b) => a.a.total - b.a.total); lasts.sort((a, b) => a.a.total - b.a.total); goalsAt.sort((a, b) => a.a.total - b.a.total);
    const ageCard = (label, x, isGoal) => x ? card(label, esc(P(x.id).name), ageTxt(x.a), isGoal ? mLine(x.m) : `${x.exact ? "Debut" : "Debut season opener"} · ${fmtDate(x.date)}`) : "";
    html += `<h2 class="rec-h" id="ages">Age Records</h2><div class="rec-grid">
      ${ageCard("Youngest Player", debuts[0])}${(x => x ? card("Oldest Player", esc(P(x.id).name), ageTxt(x.a), x.m ? `Last appearance · ${mLine(x.m)}` : `Debut season opener · ${fmtDate(x.date)}`) : "")(lasts[lasts.length - 1])}
      ${ageCard("Youngest Goalscorer", goalsAt[0], true)}${ageCard("Oldest Goalscorer", goalsAt[goalsAt.length - 1], true)}
    </div><p class="fine">Player ages are measured on debut day; where an exact debut date isn't recorded, the opening match of their first season is used.${missing.size ? ` Not yet included (birthdate pending): ${[...missing].map(esc).join(", ")}. These records may change once added.` : ""}</p>`;

    // --- coaches ---
    const coachRows = (D.coaches || []).map(c => {
      const cm = ms.filter(m => c.seasons.map(String).includes(String(m.season)));
      const r = wdl(cm), rr = wdl(cm.filter(m => m.phase === "regular")), pr = wdl(cm.filter(m => m.phase === "playoffs"));
      const yrs = c.seasons.filter(y => (D.matches[y] || []).some(m => m.gf != null));
      return { ...c, r, rr, pr, yrs };
    });
    html += `<h2 class="rec-h" id="coaches">Head Coaches</h2><div id="coachTbl"></div>`;
    out.innerHTML = html;
    document.getElementById("coachTbl").appendChild(table([
      { k: "name", h: "Head Coach", v: c => c.name, cls: "nm", html: c => `${esc(c.name)}${c.seasons.map(String).includes(cur()) ? ' <span class="tag">Current</span>' : ""}` },
      { k: "yrs", h: "Seasons", v: c => c.yrs.join(", ") || "—", cls: "muted", sort: false },
      { k: "gp", h: "GP", v: c => c.r.gp, num: true }, { k: "w", h: "W", v: c => c.r.W, num: true }, { k: "d", h: "D", v: c => c.r.D, num: true }, { k: "l", h: "L", v: c => c.r.L, num: true },
      { k: "pct", h: "Win %", v: c => c.r.gp ? c.r.W / c.r.gp : 0, html: c => c.r.gp ? (c.r.W / c.r.gp * 100).toFixed(1) + "%" : "—", num: true },
      { k: "reg", h: "Regular", v: c => c.rr.W, html: c => wdlTxt(c.rr), num: true, sort: false },
      { k: "po", h: "Playoffs", v: c => c.pr.W, html: c => wdlTxt(c.pr), num: true, sort: false },
    ], coachRows));
  }

  /* ================= MATCH (box score) ================= */
  const POS = { GK: [50, 90], LB: [14, 70], LWB: [12, 60], CB: [50, 75], RB: [86, 70], RWB: [88, 60], CDM: [50, 58], DM: [50, 58], CM: [50, 45], LM: [14, 42], RM: [86, 42], CAM: [50, 32], AM: [50, 32], LW: [16, 22], RW: [84, 22], ST: [50, 14], CF: [50, 16] };
  function pitch(m, season) {
    const st = m.starters || []; const groups = {};
    st.forEach(s => (groups[s.pos] = groups[s.pos] || []).push(s));
    const dots = st.map(s => {
      const base = POS[s.pos] || [50, 50], g = groups[s.pos], i = g.indexOf(s), n = g.length;
      const spread = s.pos === "ST" || s.pos === "CF" ? 22 : 26;
      const x = n > 1 ? base[0] + (i - (n - 1) / 2) * spread : base[0], y = base[1];
      const p = P(s.id), [f, l] = splitName(p.name);
      const g2 = (m.goals || []).filter(g => g.id === s.id).length, yc = (m.yellows || []).some(y => yid(y) === s.id), rc = (m.reds || []).some(r => yid(r) === s.id);
      return `<a class="pd" href="${isLinkable(s.id) ? `player.html?id=${s.id}` : "#"}" style="left:${x}%;top:${y}%">
        <span class="pd-num">${s.num || numFor(s.id, season) || ""}</span>
        <span class="pd-name">${esc(p.kitName || l)}${m.motm === s.id ? ' <i class="pd-motm" title="Man of the Match">★</i>' : ""}${s.capt ? ' <i class="cap">C</i>' : ""}</span>
        <span class="pd-ev">${"⚽".repeat(g2)}${yc ? '<i class="card y"></i>' : ""}${rc ? '<i class="card r"></i>' : ""}${s.off ? `<i class="sub-off">▼${s.off}′</i>` : ""}</span></a>`;
    }).join("");
    const kit = m.kit || (m.home ? "home" : "away");
    return `<div class="pitch-wrap"><div class="pitch-head"><b>Starting XI</b><span>${m.motm ? `<em class="ph-motm"><i>★</i> Man of the Match: ${esc(P(m.motm).name)}</em>` : ""}${m.formation ? `<b class="ph-form">${esc(m.formation)}</b>` : ""}</span></div><div class="pitch kit-${kit}"><div class="pl box-t"></div><div class="pl box-b"></div><div class="pl mid"></div><div class="pl circ"></div>${dots}</div></div>`;
  }
  function timeline(m) {
    const ev = [];
    (m.goals || []).forEach(g => g.min && ev.push({ min: g.min, t: "goal", txt: `${P(g.id).name}${g.assist ? ` (assist ${P(g.assist).name})` : ""}${g.pk ? " (PK)" : ""}` }));
    (m.oppGoals || []).forEach(g => g.min && ev.push({ min: g.min, st: g.stoppage, t: "opp", txt: `${m.opponent} goal${g.by ? ": " + g.by : ""}${g.pk ? " (PK)" : ""}` }));
    (m.yellows || []).forEach(y => y.min && ev.push({ min: y.min, t: "yc", txt: `Yellow card: ${P(y.id).name}` }));
    (m.reds || []).forEach(r => r.min && ev.push({ min: r.min, t: "rc", txt: `Red card: ${P(r.id).name}` }));
    (m.staffCards || []).forEach(c => ev.push({ min: c.min, t: c.c === "r" ? "rc" : "yc", txt: `${c.c === "r" ? "Red" : "Yellow"} card: ${P(c.id).name} (${c.role})` }));
    (m.subs || []).forEach(s => s.on && ev.push({ min: s.on, t: "sub", txt: `${P(s.id).name} on${s.forId ? ` for ${P(s.forId).name}` : ""}${s.note ? ` · ${s.note}` : ""}` }));
    if (!ev.length) return "";
    ev.sort((a, b) => (a.min + (a.st || 0) / 100) - (b.min + (b.st || 0) / 100));
    const ml = e => `${e.min}${e.st ? "+" + e.st : ""}′`;
    const icon = t => ({ goal: "⚽", opp: "⚽", yc: '<i class="card y"></i>', rc: '<i class="card r"></i>', sub: "⇄" }[t]);
    return `<h3 class="tbl-title">Match Timeline</h3>
      <div class="tline"><div class="tl-bar"><span class="ht">HT</span>${ev.map(e => `<span class="tl-ev ${e.t}" style="left:${Math.min(e.min, 95) / 95 * 100}%" title="${ml(e)} ${esc(e.txt)}">${icon(e.t)}</span>`).join("")}</div>
      <div class="tl-scale"><span>0′</span><span>45′</span><span>${m.length && m.length < 90 ? "Ended " + m.length + "′" : "90′"}</span></div></div>
      <ol class="tl-list">${ev.map(e => `<li class="${e.t}"><b>${ml(e)}</b><span class="ic">${icon(e.t)}</span>${esc(e.txt)}</li>`).join("")}</ol>`;
  }
  function ytId(u) { const x = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return x ? x[1] : null; }
  function ytEmbed(m) {
    const id = ytId(m.video); if (!id) return "";
    return `<h3 class="tbl-title">Highlights</h3><div class="yt-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(m.opponent)} highlights" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a class="yt-fallback" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">▶ Watch on YouTube</a></div>`;
  }
  function h2h(m) {
    const all = played().filter(x => x.opponent === m.opponent && x.date).sort(byDate);
    if (!all.length) return "";
    const r = wdl(all), last = all.slice(-5).reverse();
    return `<div class="side-card h2h"><h4>All-Time vs ${esc(m.opponent)}</h4>
      <div class="h2h-rec"><div><b>${r.W}</b><span>W</span></div><div><b>${r.D}</b><span>D</span></div><div><b>${r.L}</b><span>L</span></div><div><b>${r.gf}–${r.ga}</b><span>Goals</span></div></div>
      <h5>Last ${last.length} meeting${last.length > 1 ? "s" : ""}</h5>
      <ul class="h2h-list">${last.map(x => `<li><a href="${mHref(x)}"><span class="fg ${res(x).toLowerCase()}">${res(x)}</span><span>${fmtDate(x.date, { month: "short", day: "numeric", year: "numeric" })}</span><span class="muted">${x.home ? "Home" : "Away"}${x.phase === "playoffs" ? " · Playoffs" : ""}</span><b>${x.gf}–${x.ga}</b></a></li>`).join("")}</ul></div>`;
  }
  function statsPanel(m) {
    if (!m.teamStats) return "";
    const rows = [["poss", "Possession", "%"], ["shots", "Shots"], ["sot", "Shots on target"], ["saves", "Saves"], ["corners", "Corners"], ["fouls", "Fouls"], ["off", "Offsides"], ["yc", "Yellow cards"], ["rc", "Red cards"]];
    const side = v => m.home ? v : [v[1], v[0]];
    const fcaL = m.home;
    const head = `<div class="ms-head"><span>${fcaL ? '<img src="${window.FCA_CREST}" alt="">FCA' : `${FCALogo(m.opponent) ? `<img src="${FCALogo(m.opponent)}" alt="">` : ""}${esc(m.opponent)}`}</span><span>${fcaL ? `${esc(m.opponent)}${FCALogo(m.opponent) ? `<img src="${FCALogo(m.opponent)}" alt="">` : ""}` : 'FCA<img src="${window.FCA_CREST}" alt="">'}</span></div>`;
    const body = (T, id, on) => `<div class="ms-body" data-p="${id}" ${on ? "" : "hidden"}>${rows.filter(r => T[r[0]]).map(([k, label, u]) => {
      const [l, r] = side(T[k]), tot = (l + r) || 1, lf = fcaL;
      return `<div class="ms-row"><div class="ms-vals"><b class="${lf ? "us" : ""}">${l}${u || ""}</b><span>${label}</span><b class="${!lf ? "us" : ""}">${r}${u || ""}</b></div><div class="ms-bar"><i class="${lf ? "us" : ""}" style="width:${l / tot * 100}%"></i><i class="${!lf ? "us" : ""}" style="width:${r / tot * 100}%"></i></div></div>`;
    }).join("")}</div>`;
    const tabs = m.teamStatsHT ? `<div class="ms-tabs" role="tablist"><button type="button" class="on" data-t="ft">Full Time</button><button type="button" data-t="ht">1st Half</button></div>` : "";
    return `<h3 class="tbl-title">Match Stats</h3><div class="mstats">${tabs}${head}${body(m.teamStats, "ft", true)}${m.teamStatsHT ? body(m.teamStatsHT, "ht", false) : ""}</div>`;
  }
  function match() {
    const season = qs.get("s"), key = qs.get("m");
    const list = (D.matches[season] || []).map(m => ({ ...m, season })).filter(m => !m.bye);
    const i = list.findIndex(m => mKey(m) === key), m = list[i];
    const out = document.getElementById("matchOut");
    if (!m) { out.innerHTML = `<section class="section"><div class="wrap">${empty("Match not found", "", `<a class="btn btn-gold" href="schedule.html">Back to Schedule</a>`)}</div></section>`; return; }
    const r = m.gf == null ? null : res(m);
    const oppIni = m.opponent.split(/\s+/).map(w => w[0]).join("").slice(0, 3).toUpperCase();
    const fca = `<div class="sb-team"><img src="${window.FCA_CREST}" alt=""><b>${window.FCA_TEAM_BR}</b></div>`;
    const opp = `<div class="sb-team">${FCALogo(m.opponent) ? `<div class="opp-badge has-logo"><img src="${FCALogo(m.opponent)}" alt="${esc(m.opponent)}"></div>` : `<div class="opp-badge">${esc(oppIni)}</div>`}<b>${esc(m.opponent)}</b></div>`;
    document.title = `${m.home ? "vs" : "at"} ${m.opponent} · ${fmtDate(m.date)} | Fountain City Athletic`;
    const timed = (m.goals || []).some(g => g.min);
    let goals;
    if (timed) goals = (m.goals || []).map(g => `<li><span class="gm">${g.min ? g.min + "′" : "⚽"}</span>${nameCell(g.id)}${g.pk ? " <em>(PK)</em>" : ""}${g.gw ? " <em>(Game-winner)</em>" : ""}${g.assist ? `<small>Assist: ${esc(P(g.assist).name)}</small>` : ""}</li>`).join("");
    else { const grp = {}; (m.goals || []).forEach(g => { (grp[g.id] = grp[g.id] || []).push(g); });
      goals = Object.entries(grp).map(([id, gs]) => `<li><span class="gm">⚽</span>${nameCell(id)}${gs.length > 1 ? ` <b class="x">×${gs.length}</b>` : ""}${gs.some(g => g.pk) ? " <em>(PK)</em>" : ""}${gs.some(g => g.gw) ? " <em>(Game-winner)</em>" : ""}</li>`).join(""); }
    const cnt = (id, k) => (m.goals || []).filter(g => g[k] === id).length;
    const cards = id => `${(m.yellows || []).some(y => yid(y) === id) ? '<i class="card y"></i>' : ""}${(m.reds || []).some(r => yid(r) === id) ? '<i class="card r"></i>' : ""}`;
    const box = (rows, sub) => table([
      { k: "num", h: "No.", v: x => +(x.num || numFor(x.id, season)) || 0, html: x => x.num || numFor(x.id, season), cls: "jn", num: true },
      { k: "name", h: "Player", v: x => lastName(x.id), cls: "nm", html: x => nameCell(x.id) + (m.motm === x.id ? ' <span class="motm" title="Man of the Match">★</span>' : "") + (x.capt ? ' <span class="tag">Captain</span>' : "") },
      { k: "pos", h: "Pos", v: x => x.pos || (P(x.id).positions || "").split(",")[0], cls: "muted", sort: false },
      { k: "chg", h: sub ? "On" : "Off", v: x => (sub ? x.on : x.off) || 0, html: x => sub ? `${x.on}′ <small class="muted">for ${esc(lastName(x.forId || ""))}</small>` : (x.off ? `${x.off}′` : "—"), num: true },
      { k: "min", h: "MIN", v: x => x.min || 0, html: x => x.min ?? "—", num: true },
      { k: "g", h: "G", v: x => cnt(x.id, "id"), html: x => cnt(x.id, "id") || "–", num: true },
      { k: "a", h: "A", v: x => cnt(x.id, "assist"), html: x => cnt(x.id, "assist") || "–", num: true },
      ...(m.playerStats ? [
        { k: "sh", h: "SH", v: x => ((m.playerStats[x.id] || {}).sh || 0), html: x => ((m.playerStats[x.id] || {}).sh || "–"), num: true },
        { k: "sot", h: "SOT", v: x => ((m.playerStats[x.id] || {}).sot || 0), html: x => ((m.playerStats[x.id] || {}).sot || "–"), num: true }] : []),
      { k: "c", h: "Cards", v: x => 0, html: x => cards(x.id), sort: false },
    ], rows);
    const gk = (m.starters || []).filter(s => s.pos === "GK").concat((m.subs || []).filter(s => isGK(s.id)));
    // goals against while each keeper was on the field (needs opponent goal minutes; otherwise team total)
    const gaFor = g => {
      const og = m.oppGoals || [];
      if (gk.length < 2 || !og.length || og.some(x => x.min == null)) return m.ga;
      const from = g.on || 0, to = g.off || 999;
      return og.filter(x => x.min > from && x.min <= to).length;
    };
    const gkRows = gk.map(g => `<tr><td class="nm">${nameCell(g.id)}</td><td class="num">${g.min ?? "—"}</td><td class="num">${(m.saves || {})[g.id] ?? "—"}</td><td class="num">${gaFor(g)}</td><td class="num">${m.ga === 0 && g.min >= 90 ? "✓" : "–"}</td></tr>`).join("");
    const hasBox = (m.starters || []).length > 0;
    out.innerHTML = `
    <section class="scoreboard"><div class="wrap">
      <a class="back" href="schedule.html?season=${season}">← ${season} Schedule</a>
      <div class="sb-meta">${[m.week ? "Week " + m.week : m.round, m.comp, PHASES[m.phase]].filter(Boolean).map(esc).join(" · ")}</div>
      <div class="sb-main">${m.home ? fca + "<div></div>" : ""}${!m.home ? opp + "<div></div>" : ""}
        <div class="sb-score">${r ? `<span>${m.home ? m.gf : m.ga}</span><i>${r === "W" ? "WIN" : r === "L" ? "LOSS" : "DRAW"}</i><span>${m.home ? m.ga : m.gf}</span>` : `<i class="up">${esc(m.time || "TBA")}</i>`}</div>
        <div></div>${m.home ? opp : fca}</div>
      <div class="sb-foot">${[fmtDate(m.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" }), m.time, m.venue].filter(Boolean).map(esc).join("  ·  ")}</div>
    </div></section>
    <section class="section"><div class="wrap match-grid">
      <div>
        ${m.recap || m.writeup ? `<h3 class="tbl-title">Recap</h3>${m.writeup ? `<div class="bio">${m.writeup}</div>` : ""}${m.recap ? `<a class="btn btn-navy arrow" href="${esc(m.recap)}">Read the Full Recap</a>` : ""}` : ""}
        ${hasBox ? pitch(m, season) : ""}
        ${ytEmbed(m)}
        ${timeline(m)}
        ${statsPanel(m)}
        <h3 class="tbl-title">Box Score</h3>
        ${hasBox ? "" : `<div class="pending"><b>Full box score coming soon.</b> Starters, substitutes and minutes for this match haven't been added yet.</div>`}
        <div id="boxStart"></div><div id="boxSubs"></div><div id="boxGK"></div>
        ${(m.unused || []).length ? `<p class="unused"><b>Unused substitutes:</b> ${m.unused.map(id => nameCell(id)).join(", ")}</p>` : ""}
        ${m.makeupXI ? `<h3 class="tbl-title">Makeup Starting XI <small>Second half, completed at a later date</small></h3><div class="xi">${m.makeupXI.map(id => `<span>${numFor(id, season) ? `<b>${numFor(id, season)}</b>` : ""}${nameCell(id)}</span>`).join("")}</div>` : ""}
      </div>
      <aside>
        <div class="side-card"><h4>Scoring</h4>${goals ? `<ul class="goal-list">${goals}</ul>` : `<p class="fine">${r ? "No Fountain City goals." : "Match not played yet."}</p>`}</div>
        ${(m.reds || []).length || (m.yellows || []).length || (m.staffCards || []).length ? `<div class="side-card"><h4>Discipline</h4><ul class="goal-list">${(m.yellows || []).map(y => `<li><i class="card y"></i>${nameCell(yid(y))}${y.min ? ` <em>${y.min}′</em>` : ""}</li>`).join("")}${(m.reds || []).map(rr => `<li><i class="card r"></i>${nameCell(yid(rr))}${rr.min ? ` <em>${rr.min}′</em>` : ""}</li>`).join("")}${(m.staffCards || []).map(c => `<li><i class="card ${c.c === "r" ? "r" : "y"}"></i><span>${esc(P(c.id).name)} (${esc(c.role.split(" ").map(w => w[0]).join(""))})</span> <em>${c.min}′</em></li>`).join("")}</ul></div>` : ""}
        ${m.note ? `<div class="side-card"><h4>Match Notes</h4><p>${esc(m.note)}</p></div>` : ""}
        ${h2h(m)}
        <div class="side-card yt-card"><h4>Watch</h4><a class="yt-link" href="${esc(S.links.youtube || "https://www.youtube.com/@FountainCityAthletic-kc")}" target="_blank" rel="noopener"><span class="yt-ico">▶</span>Fountain City Athletic on YouTube</a></div>
        <div class="mnav">${list[i - 1] ? `<a href="${mHref(list[i - 1])}">← ${list[i - 1].home ? "vs" : "at"} ${esc(list[i - 1].opponent)}</a>` : "<span></span>"}${list[i + 1] ? `<a href="${mHref(list[i + 1])}">${list[i + 1].home ? "vs" : "at"} ${esc(list[i + 1].opponent)} →</a>` : ""}</div>
      </aside>
    </div></section>`;
    out.querySelectorAll(".ms-tabs button").forEach(b => b.onclick = () => {
      out.querySelectorAll(".ms-tabs button").forEach(x => x.classList.toggle("on", x === b));
      out.querySelectorAll(".ms-body").forEach(x => x.hidden = x.dataset.p !== b.dataset.t);
    });
    if (hasBox) {
      document.getElementById("boxStart").append(Object.assign(document.createElement("h4"), { className: "box-h", textContent: "Starters" }), box(m.starters));
      if ((m.subs || []).length) document.getElementById("boxSubs").append(Object.assign(document.createElement("h4"), { className: "box-h", textContent: "Substitutes" }), box(m.subs, true));
      if (gkRows) document.getElementById("boxGK").innerHTML = `<h4 class="box-h">Goalkeeping</h4><div class="tbl-wrap"><table class="data"><thead><tr><th>Goalkeeper</th><th class="num">MIN</th><th class="num">Saves</th><th class="num">GA</th><th class="num">Clean Sheet</th></tr></thead><tbody>${gkRows}</tbody></table></div>`;
    }
  }

  /* ================= PLAYER ================= */
  function player() {
    const id = qs.get("id"); const p = D.players[id];
    const out = document.getElementById("playerOut");
    if (!p) { out.innerHTML = `<section class="section"><div class="wrap">${empty("Player not found", "", `<a class="btn btn-gold" href="roster.html">Back to Roster</a>`)}</div></section>`; return; }
    document.title = `${p.name} | Fountain City Athletic`;
    const [first, last] = splitName(p.name);
    const gk = isGK(id);
    const career = aggregate("all", "all").find(r => r.id === id) || { gp: 0, gs: 0, min: 0, g: 0, a: 0, sv: 0, cs: 0, yc: 0, rc: 0 };
    const rosterYears = years(D.rosters).filter(y => (D.rosters[y] || []).some(r => r.id === id));
    const age = ageOn(p.dob, today());
    const bar = gk ? [["gp", "Apps"], ["gs", "Starts"], ["min", "Minutes"], ["sv", "Saves"], ["cs", "Clean Sheets"]] : [["gp", "Apps"], ["gs", "Starts"], ["min", "Minutes"], ["g", "Goals"], ["a", "Assists"]];
    // Game log: every game with minutes in a box score, plus any game where they scored or assisted before box scores existed
    const gameLog = played().flatMap(m => {
      const st = (m.starters || []).find(s => s.id === id), sb = (m.subs || []).find(s => s.id === id), ap = st || sb;
      const gl = (m.goals || []).filter(g => g.id === id), as = (m.goals || []).filter(g => g.assist === id).length;
      if (!ap && !gl.length && !as) return [];
      const ps = (m.playerStats || {})[id] || {};
      return [{ m, ap, start: !!st, g: gl.length, f: gl, a: as, sh: m.playerStats ? (ps.sh || 0) : null, sot: m.playerStats ? (ps.sot || 0) : null,
        sv: (m.saves || {})[id], yc: (m.yellows || []).some(y => yid(y) === id), rc: (m.reds || []).some(r => yid(r) === id) }];
    }).sort((x, y) => (x.m.date || "").localeCompare(y.m.date || ""));
    const logGK = gk || gameLog.some(x => x.sv != null);
    const motms = played().filter(m => m.motm === id);
    const shotGames = gameLog.filter(x => x.sh != null);
    const shoot = shotGames.reduce((o, x) => (o.sh += x.sh, o.sot += x.sot, o.g += x.g, o), { sh: 0, sot: 0, g: 0 });
    out.innerHTML = `
    <section class="pro-hero ${p.photo ? "has-bg" : ""}" ${p.photo ? `style="--bg:url('${esc(p.photo)}');--bgpos:${esc(p.photoPos || "50% 25%")}"` : ""}><div class="pro-bg" ${p.photo ? `style="background-image:url('${esc(p.photo)}');background-position:${esc(p.photoPos || "50% 25%")}"` : ""}></div><div class="pro-num-bg">${latestNum(id)}</div><div class="wrap">
      <div class="pro-photo">${p.headshot ? `<img class="hs" src="${esc(p.headshot)}" alt="${esc(p.name)}">` : p.photo ? `<img class="hs" src="${esc(p.photo)}" alt="${esc(p.name)}" style="object-position:${esc(p.photoPos || "50% 25%")}">` : `<div class="ini">${first[0] || ""}${last[0] || ""}</div>`}<img class="ph-crest" src="${window.FCA_CREST}" alt=""></div>
      <div class="pro-info">
        <a class="back" href="roster.html?season=${isCurrent(id) ? cur() : (linkSeasons()[1] || cur())}">← Roster</a>
        <div class="pro-num">${latestNum(id) !== "" ? "#" + latestNum(id) : ""}</div>
        <h1 class="display"><span>${esc(first)}</span>${esc(last)}</h1>
        <div class="pro-pos">${esc(p.positions || "")}${isCurrent(id) ? ` · ${cur()} Roster` : ""}</div>
        <div class="pro-facts">
          <div><span>Height</span><b>${ht(p.height)}</b></div>
          <div><span>Weight</span><b>${p.weight ? p.weight + " lbs" : "—"}</b></div>
          <div><span>Born</span><b>${p.dob ? fmtDate(p.dob) : "—"}${age ? ` <small>(${age.y})</small>` : ""}</b></div>
          <div><span>Hometown</span><b>${esc(p.hometown || "—")}</b></div>
          <div><span>${p.college ? (p.collegeAlum ? "Alma Mater" : "College") : "Previous"}</span><b>${esc(p.college || p.prevClub || "—")}</b></div>
          <div><span>Seasons</span><b>${rosterYears.slice().reverse().join(", ") || "—"}</b></div>
          ${motms.length ? `<div><span>Man of the Match</span><b><span class="motm">★</span> ${motms.length}×</b></div>` : ""}
        </div>
      </div></div></section>
    <section class="pro-bar"><div class="wrap">${bar.map(([k, l]) => `<div><b>${(career[k] || 0).toLocaleString()}</b><span>Career ${l}</span></div>`).join("")}</div></section>
    <section class="section"><div class="wrap">
      ${p.bio ? `<h3 class="tbl-title">Bio</h3><div class="bio">${p.bio}</div>` : ""}
${shoot.sh && !gk ? `<h3 class="tbl-title">Shooting</h3><div class="shoot">
        <div><b>${shoot.sh}</b><span>Shots</span></div><div><b>${shoot.sot}</b><span>On Target</span></div>
        <div><b>${Math.round(shoot.sot / shoot.sh * 100)}%</b><span>Shot Accuracy</span></div><div><b>${Math.round(shoot.g / shoot.sh * 100)}%</b><span>Conversion</span></div></div>` : ""}
            <h3 class="tbl-title">Career Stats</h3><div id="careerTbl"></div>
      ${gameLog.length ? `<h3 class="tbl-title">Game Log</h3><div id="gameTbl"></div>` : ""}
    </div></section>`;
    const rows = statRows("all", "all").filter(r => r.id === id).sort((a, b) => a.season - b.season || (a.phase === "regular" ? -1 : 1));
    const cols = [{ k: "season", h: "Season", v: r => r.season, html: r => `<b>${r.season}</b>` },
      { k: "ph", h: "Competition", v: r => PHASES[r.phase] || r.phase, html: r => `${PHASES[r.phase] || r.phase} <span class="muted">· ${esc(seasonInfo(r.season).league || "")}</span>`, sort: false },
      statCol("gp", "GP"), statCol("gs", "GS"), statCol("min", "MIN"), ...(gk ? [statCol("sv", "SV"), statCol("cs", "CS")] : [statCol("g", "G"), statCol("a", "A"), statCol("sh", "SH"), statCol("sot", "SOT")]), statCol("yc", "YC"), statCol("rc", "RC")];
    const tgt = document.getElementById("careerTbl");
    if (!rows.length) tgt.innerHTML = `<p class="fine">No appearances recorded yet.</p>`;
    else {
      const tot = { season: "Career" }; ["gp", "gs", "min", "g", "a", "sh", "sot", "sv", "cs", "yc", "rc"].forEach(k => tot[k] = career[k] ?? 0); tgt.appendChild(table(cols, rows, tot));
      const seasonsPlayed = [...new Set(rows.map(r => r.season))];
      const missingPO = seasonsPlayed.filter(y => !(D.stats[y]?.playoffs || []).length && (D.matches[y] || []).some(m => m.phase === "playoffs" && m.gf != null));
      if (missingPO.length) tgt.insertAdjacentHTML("beforeend", `<p class="fine">Individual playoff stats were not recorded for ${missingPO.join(", ")}.</p>`);
    }
    if (gameLog.length) {
      const dash = v => v == null ? "–" : (v || "–");
      document.getElementById("gameTbl").appendChild(table([
        { k: "date", h: "Date", v: x => x.m.date || "", html: x => fmtDate(x.m.date, { month: "short", day: "numeric", year: "numeric" }) },
        { k: "opp", h: "Opponent", v: x => x.m.opponent, html: x => `<a href="${mHref(x.m)}">${vsTxt(x.m)}</a>${x.m.motm === id ? ' <span class="motm" title="Man of the Match">★</span>' : ""}`, cls: "nm" },
        { k: "res", h: "Result", v: x => x.m.gf - x.m.ga, html: x => `${res(x.m)} ${x.m.gf}–${x.m.ga}`, num: true },
        { k: "pos", h: "Pos", v: x => x.ap ? (x.ap.pos || "") : "", html: x => x.ap ? `${esc(x.ap.pos || "")}${x.start ? "" : ' <small class="muted">sub</small>'}` : "–", cls: "muted", sort: false },
        { k: "min", h: "MIN", v: x => x.ap ? x.ap.min || 0 : -1, html: x => x.ap ? x.ap.min ?? "–" : "–", num: true },
        { k: "g", h: "G", v: x => x.g, html: x => x.g ? `${x.g}${x.f.some(g => g.pk) ? " <em>(PK)</em>" : ""}${x.f.some(g => g.gw) ? " <em>(GW)</em>" : ""}` : "–", num: true },
        { k: "a", h: "A", v: x => x.a, html: x => x.a || "–", num: true },
        { k: "sh", h: "SH", v: x => x.sh ?? -1, html: x => dash(x.sh), num: true },
        { k: "sot", h: "SOT", v: x => x.sot ?? -1, html: x => dash(x.sot), num: true },
        ...(logGK ? [{ k: "sv", h: "SV", v: x => x.sv ?? -1, html: x => x.sv ?? "–", num: true }] : []),
        { k: "c", h: "Cards", v: x => 0, html: x => `${x.yc ? '<i class="card y"></i>' : ""}${x.rc ? '<i class="card r"></i>' : ""}`, sort: false },
      ], gameLog));
    }
  }


  /* ================= STANDINGS ================= */
  function standings() {
    const list = years(D.standings || {});
    if (!list.length) list.push(String(D.currentSeason));
    const season = qs.get("season") || list[0];
    seasonSelect(document.getElementById("seasonPick"), list, season);
    const st = (D.standings || {})[season];
    const out = document.getElementById("standOut");
    document.getElementById("heroSeason").textContent = st ? st.title : `${season}`;
    if (!st) { out.innerHTML = empty(`${season} Standings Coming Soon`, "The table will appear once the season starts."); return; }
    const us = st.rows.findIndex(r => r.us) + 1, me = st.rows.find(r => r.us);
    out.innerHTML = `<div class="season-sum"><div><b>${us}${["th","st","nd","rd"][us % 10 > 3 || [11,12,13].includes(us % 100) ? 0 : us % 10]}</b><span>Position</span></div>
      <div><b>${me.pts}</b><span>Points</span></div><div><b>${me.w}-${me.d}-${me.l}</b><span>W-D-L</span></div><div><b>${me.gd > 0 ? "+" : ""}${me.gd}</b><span>Goal Diff.</span></div></div>
      <div class="form-guide" id="standForm"></div>`;
    const t = table([
      { k: "pos", h: "Pos", v: r => st.rows.indexOf(r) + 1, cls: "jn", num: true },
      { k: "team", h: "Club", v: r => r.team, cls: "nm", html: r => { const i = st.rows.indexOf(r);
          const tags = `${r.team === st.champion ? '<span class="stag champ">Season Champion</span>' : ""}${st.byes && i < st.byes ? '<span class="stag bye">Bye</span>' : ""}${r.team === st.playoffChampion ? '<span class="stag cup">Playoff Champion</span>' : ""}`;
          return (r.us ? `<b class="us-name"><img src="${window.FCA_CREST}" alt="">${esc(r.team)}</b>` : `<span class="t-name">${tlogo(r.team)}${esc(r.team)}</span>`) + tags; } },
      { k: "gp", h: "GP", v: r => r.gp, num: true }, { k: "w", h: "W", v: r => r.w, num: true }, { k: "d", h: "D", v: r => r.d, num: true }, { k: "l", h: "L", v: r => r.l, num: true },
      { k: "gd", h: "GD", v: r => r.gd, html: r => (r.gd > 0 ? "+" : "") + r.gd, num: true },
      { k: "pts", h: "PTS", v: r => r.pts, html: r => `<b>${r.pts}</b>`, num: true },
    ], st.rows);
    t.classList.add("standings"); out.appendChild(t);
    { const el = document.getElementById("standForm"), ms = (D.matches[season] || []).filter(m => m.gf != null && m.date).map(m => ({ ...m, season })).sort(byDate).slice(-5);
      if (el) ms.length ? el.innerHTML = `<span class="fg-label">Form</span>${ms.map(badge).join("")}` : el.remove(); }
    t.querySelectorAll("tbody tr").forEach((tr, i) => { if (st.rows[i] && st.rows[i].us) tr.classList.add("us"); if (st.playoffSpots && i === st.playoffSpots - 1) tr.classList.add("cutline"); });
    out.insertAdjacentHTML("beforeend", `<p class="fine"><span class="key cut"></span> Playoff line &nbsp; <span class="stag bye">Bye</span> First-round bye &nbsp; ${esc(st.note || "")}</p>`);
    if (st.bracket) {
      const seed = n => st.rows.findIndex(r => r.team === n) + 1;
      const team = (n, s, win, score) => `<div class="bt ${win ? "win" : "out"} ${n === "Fountain City Athletic" || n === window.FCA_TEAM ? "us" : ""}"><span class="sd">${s}</span><span class="tn">${n === "Fountain City Athletic" ? `<img class="tlogo" src="${window.FCA_CREST}" alt="">` : tlogo(n)}${esc(n)}</span>${score != null ? `<b>${score}</b>` : win ? `<b class="adv">✓</b>` : ""}</div>`;
      const byes = st.rows.slice(0, st.byes || 0);
      out.insertAdjacentHTML("beforeend", `<h3 class="tbl-title" id="bracket">Playoff Bracket</h3><div class="bracket">
        ${st.bracket.map((r, ri) => `<div class="bround"><h4>${esc(r.round)}</h4><div class="bgames">${ri === 0 && byes.length ? byes.map(b => `<div class="bgame bye-g">${team(b.team, seed(b.team), true)}<div class="bt out"><span class="sd"></span><span class="tn">Bye</span></div></div>`).join("") : ""}${r.games.map(g => { const sc = g.score ? g.score.split("–") : [null, null];
          return `<div class="bgame">${team(g.a, g.sa, g.w === "a", sc[0])}${team(g.b, g.sb, g.w === "b", sc[1])}</div>`; }).join("")}</div></div>`).join("")}
        ${st.playoffChampion ? `<div class="bround champ-col"><h4>Champion</h4><div class="bgames"><div class="champ-card"><span>🏆</span><b>${esc(st.playoffChampion)}</b><small>${esc(st.title)}</small></div></div></div>` : ""}</div>`);
    }
  }

  /* ================= COACHING STAFF ================= */
  function staff() {
    const list = years(D.staff || {});
    const season = qs.get("season") || cur();
    const prevStaffed = list.find(y => y < season && (D.staff[y] || []).length);
    seasonSelect(document.getElementById("seasonPick"), list, season);
    document.getElementById("heroSeason").textContent = `${season} Season`;
    const out = document.getElementById("staffOut");
    const rows = (D.staff || {})[season] || [];
    out.innerHTML = rows.length ? `<div class="people">${rows.map(s => { const pl = s.playerId && D.players[s.playerId];
      const ph = pl && pl.photo; const bio = pl && pl.bio;
      return `<article class="person">
        <div class="person-ph">${ph ? `<img src="${esc(ph)}" alt="${esc(s.name)}" style="object-position:${esc(pl.photoPos || "50% 20%")}">` : `<span>${splitName(s.name).map(x => x[0]).join("")}</span>`}</div>
        <div class="person-body"><div class="role">${esc(s.role)}</div><h3>${esc(s.name)}</h3>
          ${s.hometown ? `<div class="meta">Hometown: ${esc(s.hometown)}</div>` : ""}
          ${bio ? `<p>${esc(bio)}</p>` : `<p class="fine">Bio coming soon.</p>`}
          ${pl && isLinkable(s.playerId) ? `<a class="link-more" href="player.html?id=${s.playerId}">Player profile →</a>` : ""}</div></article>`; }).join("")}</div>`
      : empty(`${season} Staff Coming Soon`, "The coaching staff will be announced with the roster.", prevStaffed ? `<a class="btn btn-gold arrow" href="staff.html?season=${prevStaffed}">View ${prevStaffed} Staff</a>` : "");
    const coaches = (D.coaches || []).map(c => { const cm = played().filter(m => c.seasons.map(String).includes(String(m.season))); return { ...c, r: wdl(cm) }; });
    if (coaches.length) out.insertAdjacentHTML("beforeend", `<h3 class="tbl-title">Head Coach Records <small><a href="records.html#coaches">All-time →</a></small></h3>
      <div class="rec-grid">${coaches.map(c => `<div class="rec"><div class="rl">${esc(c.name)}</div><div class="rv">${wdlTxt(c.r)}</div><div class="rw">${c.r.gp} matches · ${c.r.gp ? (c.r.W / c.r.gp * 100).toFixed(1) : 0}% wins</div></div>`).join("")}</div>`);
  }

  /* ================= NEWS ================= */
  const newsCard = (n, big) => `<a class="ncard ${big ? "big" : ""} reveal" href="article.html?id=${n.id}">
    <div class="ncard-img" style="background-image:url('${esc(n.img || "img/team-huddle.jpg")}')"></div>
    <div class="ncard-body"><div class="date">${fmtDate(n.date)} · ${esc(n.cat)}</div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p></div></a>`;
  function news() {
    const out = document.getElementById("newsOut"); const ns = [...S.news].sort((a, b) => b.date.localeCompare(a.date));
    const cats = ["All", ...new Set(ns.map(n => n.cat))]; const cat = qs.get("cat") || "All";
    const shown = ns.filter(n => cat === "All" || n.cat === cat);
    if (!ns.length) { out.innerHTML = empty("News Coming Soon", "Signings, previews and recaps will be posted here."); return; }
    out.innerHTML = `<div class="phase-tabs">${cats.map(c => `<a href="?cat=${encodeURIComponent(c)}" class="${c === cat ? "on" : ""}">${esc(c)}</a>`).join("")}</div>
      <div class="news-grid2">${shown.map((n, i) => newsCard(n, i === 0 && cat === "All")).join("")}</div>`;
    fcaReveal();
  }
  function article() {
    const n = S.news.find(x => x.id === qs.get("id")); const out = document.getElementById("articleOut");
    if (!n) { out.innerHTML = `<section class="section"><div class="wrap">${empty("Story not found", "", `<a class="btn btn-gold" href="news.html">All News</a>`)}</div></section>`; return; }
    document.title = `${n.title} | ${window.FCA_TEAM}`;
    const m = n.match && (D.matches["2026"] || []).map(x => ({ ...x, season: "2026" })).find(x => mKey(x) === n.match);
    const more = S.news.filter(x => x.id !== n.id).slice(0, 3);
    out.innerHTML = `<section class="art-hero" style="background-image:linear-gradient(180deg,rgba(22,47,62,.25),rgba(22,47,62,.95) 75%),url('${esc(n.img || "img/team-huddle.jpg")}')"><div class="wrap">
        <a class="back" href="news.html">← All News</a><div class="cat">${esc(n.cat)}</div><h1 class="display">${esc(n.title)}</h1>
        <div class="byline">By ${esc(n.author)} · ${fmtDate(n.date, { month: "long", day: "numeric", year: "numeric" })}</div></div></section>
      <section class="section"><div class="wrap art-grid"><div class="prose">${n.body}</div>
        <aside>${m ? `<div class="side-card"><h4>Match Center</h4><a class="fx dark" href="${mHref(m)}"><span class="bug"><b>${m.gf}</b><b>${m.ga}</b></span><span class="fx-t">${vsTxt(m)}<small>${fmtDate(m.date)}</small></span></a><a class="link-more" href="${mHref(m)}">Box score →</a></div>` : ""}
        <div class="side-card"><h4>More News</h4><ul class="more-news">${more.map(x => `<li><a href="article.html?id=${x.id}">${esc(x.title)}</a><small>${fmtDate(x.date)}</small></li>`).join("")}</ul></div></aside></div></section>`;
  }
  function homeNews(elId) {
    const el = document.getElementById(elId); if (!el) return;
    const ns = [...S.news].sort((a, b) => b.date.localeCompare(a.date));
    const [f, ...rest] = ns;
    if (!f) { el.innerHTML = empty("News Coming Soon", "Signings, previews and recaps will be posted here."); return; }
    el.innerHTML = `<a class="story feature reveal" href="article.html?id=${f.id}"><div class="media"><img src="${esc(f.img)}" alt=""></div>
      <div class="content"><span class="cat">${esc(f.cat)}</span><h3>${esc(f.title)}</h3><p>${esc(f.summary)}</p></div></a>
      <div class="news-list">${rest.slice(0, 3).map(n => `<a class="news-item reveal" href="article.html?id=${n.id}"><div class="thumb" style="background:url('${esc(n.img)}') center 30%/cover"></div>
        <div><div class="date">${fmtDate(n.date, { month: "short", day: "numeric" })} · ${esc(n.cat)}</div><h4>${esc(n.title)}</h4></div></a>`).join("")}</div>`;
    fcaReveal();
  }

  /* ================= PARTNERS / FRONT OFFICE / SHOP ================= */
  function partners(elId, compact) {
    const el = document.getElementById(elId); if (!el) return;
    el.innerHTML = S.partners.map(x => `<a class="partner ${compact ? "" : "pcard"}" href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.name)}</b>${compact ? "" : `<span>${esc(x.tier)}</span>${x.why ? `<p class="why">${esc(x.why)}</p>` : ""}`}</a>`).join("");
  }
  function frontOffice() {
    const el = document.getElementById("foOut"); if (!el) return;
    el.innerHTML = `<div class="people">${(D.frontOffice || []).map(s => `<article class="person"><div class="person-ph">${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}" style="object-position:${esc(s.photoPos || "60% 20%")}">` : `<span>${splitName(s.name).map(x => x[0]).join("")}</span>`}</div>
      <div class="person-body"><div class="role">${esc(s.role)}</div><h3>${esc(s.name)}</h3></div></article>`).join("")}</div>`;
  }
  function shop() {
    const el = document.getElementById("shopOut"); if (!el) return;
    const store = S.links.store;
    el.innerHTML = S.products.map((x, i) => `<a class="product reveal" href="${esc(store)}" target="_blank" rel="noopener">
      <div class="pimg">${x.tag ? `<span class="flag">${esc(x.tag)}</span>` : ""}<img class="pcrest" src="${window.FCA_CREST}" alt=""></div>
      <h4>${esc(x.name)}</h4><div class="price">$${x.price.toFixed(2)}</div></a>`).join("");
    fcaReveal();
  }

  function instaStrip(elId) {
    const el = document.getElementById(elId); if (!el) return;
    const ig = (S.links || {}).instagram || "https://www.instagram.com/fountaincityathletic/";
    const pics = (S.instagramPhotos || []);
    el.innerHTML = pics.map(src => `<a class="ig-tile" href="${esc(ig)}" target="_blank" rel="noopener" style="background-image:url('${esc(src)}')"><span>View on Instagram</span></a>`).join("");
  }
  function heroVideo() {
    const v = (S.links || {}).heroVideo, hero = document.querySelector(".hero"); if (!v || !hero) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.createElement("video"); Object.assign(el, { src: v, muted: true, loop: true, autoplay: true, playsInline: true }); el.className = "hero-video"; el.setAttribute("aria-hidden", "true");
    hero.prepend(el); el.play && el.play().catch(() => {});
  }
  function alumni() {
    const el = document.getElementById("alumniOut"); if (!el) return;
    const yrsFor = id => years(D.rosters).filter(y => (D.rosters[y] || []).some(r => r.id === id)).sort();
    const card = (id, tag, now) => { const p = P(id);
      return `<article class="alum"><div class="alum-ph" ${p.photo ? `style="background-image:url('${esc(p.photo)}');background-position:${esc(p.photoPos || "50% 20%")}"` : ""}>${p.photo ? "" : `<span>${splitName(p.name).map(x => x[0]).join("")}</span>`}</div>
        <div class="alum-body"><div class="role">Fountain City ${yrsFor(id).join(", ")}</div><h3>${nameCell(id)}</h3><p class="now"><span>${tag}</span>${esc(now)}</p></div></article>`; };
    // players on any roster who currently play in college (college listed, not marked alum)
    const inCollege = [...new Set(Object.values(D.rosters).flat().map(r => r.id))].filter(id => P(id).college && !P(id).collegeAlum)
      .sort((a, b) => P(a).college.localeCompare(P(b).college) || lastName(a).localeCompare(lastName(b)));
    const alums = S.alumni || [];
    const tabs = [["college", `In College (${inCollege.length})`], ["alumni", `Alumni${alums.length ? ` (${alums.length})` : ""}`]];
    el.innerHTML = `<div class="ms-tabs al-tabs">${tabs.map(([k, l], n) => `<button type="button" data-t="${k}" class="${n ? "" : "on"}">${l}</button>`).join("")}</div>
      <div class="al-pane" data-p="college"><div class="alumni">${inCollege.map(id => card(id, "College", P(id).college)).join("")}</div></div>
      <div class="al-pane" data-p="alumni" hidden>${alums.length ? `<div class="alumni">${alums.map(a => card(a.id, "Now", a.now)).join("")}</div>` : empty("Alumni Coming Soon", "Former Fountains and where they play now.")}</div>`;
    el.querySelectorAll(".al-tabs button").forEach(b => b.onclick = () => {
      el.querySelectorAll(".al-tabs button").forEach(x => x.classList.toggle("on", x === b));
      el.querySelectorAll(".al-pane").forEach(x => x.hidden = x.dataset.p !== b.dataset.t);
    });
  }
  /* ================= HOME ================= */
  function homeLeaders(elId, season) {
    const el = document.getElementById(elId); if (!el) return;
    el.innerHTML = leaderCards(aggregate(String(season), "regular"), "stats.html?season=" + season); fcaReveal();
  }

  return { roster, stats, schedule, records, match, player, homeLeaders, standings, staff, news, article, homeNews, partners, frontOffice, shop, instaStrip, heroVideo, played, res, mHref, formGuide, alumni };
})();
