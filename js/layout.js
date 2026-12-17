/* Shared header, score strip and footer for every page.
   Edit the nav or footer here once and every page updates. */
/* Opponent logos: any spelling of a club's name → its badge in img/teams/ */
window.FCALogo = (function () {
  const M = { "al madinah": "al-madinah", "al-madinah wichita": "al-madinah", "cku": "cku", "central kansas united": "cku",
    "dodge city toros": "dodge-city-toros", "dodge city toros fc": "dodge-city-toros", "athletic wichita": "athletic-wichita",
    "emporia fc": "emporia-fc", "chivas kansas": "chivas-kansas", "ryogoku": "ryogoku", "ryogoku academy": "ryogoku",
    "kc legends": "kc-legends", "kansas city legends": "kc-legends", "sporting wichita": "sporting-wichita",
    "fountain city athletic": null };
  return n => { const k = M[String(n || "").trim().toLowerCase()]; return k ? "img/teams/" + k + ".png" : null; };
})();
(function () {
  // women's side: merge its overrides (news, camps, alumni…) over the shared site content
  const S0 = window.FCA_SITE;
  if (window.FCA_SIDE === "women" && S0 && S0.women) { const W = S0.women; Object.keys(W).forEach(k => { if (k === "links") S0.links = Object.assign({}, S0.links, W.links); else S0[k] = W[k]; }); }
  const L = (window.FCA_SITE || {}).links || {};
  const TICKETS = L.tickets || "https://speakeasygo.com/fountain-city-athletic?vid=VN-6bed";
  const SHOP = "shop.html";
  const UPSL = window.FCA_SIDE === "women" ? window.FCA_LEAGUE_URL : (L.league || "https://www.apslsoccer.com/");
  const CREST = window.FCA_CREST || "img/crest.png", TEAM = window.FCA_TEAM || "Fountain City Athletic";
  const here = (location.pathname.split("/").pop() || "index.html").replace(/^$/, "index.html");
  const sideFile = ({ "player.html": "roster.html", "match.html": "schedule.html", "article.html": "news.html" })[here] || here;
  const sideSwitch = `<div class="side-switch" role="group" aria-label="Team"><a data-side href="${sideFile}" class="${window.FCA_SIDE === "women" ? "" : "on"}">Men's</a><a data-side href="women/${sideFile}" class="${window.FCA_SIDE === "women" ? "on" : ""}">Women's</a></div>`;
  const ig = '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2z"/></svg>';
  const yt = '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>';
  const tt = '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a5 5 0 01-3.9-4.4V2h-3.4v13.5a2.9 2.9 0 11-2-2.7V9.3a6.3 6.3 0 105.4 6.2V8.7a8.3 8.3 0 004.8 1.5V6.8l-.9-.1z"/></svg>';
  const socials = `
    <a href="https://www.instagram.com/fountaincityathletic/" aria-label="Instagram">${ig}</a>
    <a href="https://www.youtube.com/@FountainCityAthletic-kc" aria-label="YouTube">${yt}</a>
    <a href="https://www.tiktok.com/@fountaincityathletic" aria-label="TikTok">${tt}</a>`;

  // ---- score ticker: every completed match from the latest season with results, scrolling ----
  const mk = m => m.week ? "w" + m.week : String(m.round || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  function strip() {
    const D = window.FCA || {}; const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const y = Object.keys(D.matches || {}).sort().reverse().find(k => (D.matches[k] || []).some(m => m.gf != null));
    const ms = y ? D.matches[y].filter(m => m.gf != null) : [];
    const cards = ms.map(m => { const w = m.gf > m.ga, l = m.gf < m.ga, r = w ? "W" : l ? "L" : "D";
      return `<a class="ss-card" href="match.html?s=${y}&m=${mk(m)}">
        <div class="k"><i class="r ${r}">${r}</i>${m.phase === "playoffs" ? esc(m.round || "Playoffs") : "Week " + m.week} · ${y}</div>
        <div class="row ${w || !l ? "win" : "lose"}"><span><img class="tl" src="${CREST}" alt="">${TEAM}</span><b>${m.gf}</b></div>
        <div class="row ${l || !w ? "win" : "lose"}"><span>${FCALogo(m.opponent) ? `<img class="tl" src="${FCALogo(m.opponent)}" alt="">` : ""}${esc(m.opponent)}</span><b>${m.ga}</b></div></a>`; }).join("");
    const extra = `<a class="ss-card" href="schedule.html"><div class="k">${D.currentSeason || ""} · ${window.FCA_LEAGUE}</div>
        <div class="row win"><span>Schedule Release</span><b>Soon</b></div><div class="row lose"><span>Full fixture list</span><b>→</b></div></a>`;
    const set = cards + extra;
    if (!cards) return `<div class="ss-move ss-still">${extra}</div>`;
    return `<div class="ss-move">${set}<span class="ss-dup" aria-hidden="true">${set}</span></div>`;
  }

  const top = `
  <div class="utility"><div class="wrap">
    <div class="tag">${sideSwitch}<span class="t-off">Official Site of <b>${TEAM}</b> · </span><a class="u-upsl" href="${UPSL}" target="_blank" rel="noopener">${window.FCA_LEAGUE_LOGO ? `<img src="${window.FCA_LEAGUE_LOGO}" alt="">` : ""}${window.FCA_LEAGUE}</a></div>
    <nav aria-label="Utility">
      <a class="u-acct" id="uAcct" href="rewards.html">Loyalty</a><a class="u-hide" href="founders.html">Founders</a><a href="${SHOP}">Shop</a><a class="u-hide" href="contact.html">Contact</a><a class="u-tix" href="${TICKETS}">Tickets</a>
      <div class="socials">${socials}</div>
    </nav></div></div>
  <div class="scorestrip" aria-label="Scores and updates"><div class="wrap">
    <div class="ss-label">Scores</div><div class="ss-track ticker">${strip()}</div></div></div>
  <header class="main" id="top"><div class="wrap">
    <a href="index.html" class="brand" aria-label="Fountain City Athletic home">
      <img src="${CREST}" alt="${TEAM} crest">
      <div class="wm"><strong>${TEAM}</strong><span>Kansas City · Est. 2025</span></div>
    </a>
    <nav class="primary-nav" id="primaryNav" aria-label="Main"><ul>
      <li><button aria-haspopup="true">First Team <i class="caret"></i></button><ul class="dropdown">
        <li><a href="roster.html">Roster</a></li>
        <li><a href="schedule.html">Schedule &amp; Results</a></li>
        <li><a href="stats.html">Stats</a></li>
        <li><a href="standings.html">Standings</a></li>
        <li><a href="staff.html">Coaching Staff</a></li>
        <li><a href="records.html">Records &amp; History</a></li>
        <li><a href="trials.html">Trial Info Request</a></li>
      </ul></li>
      <li><button aria-haspopup="true">Youth <i class="caret"></i></button><ul class="dropdown">
        <li><a href="youth.html">Youth Pathway</a></li>
        <li><a href="camps.html">Camps &amp; Clinics</a></li>
        <li><a href="youth.html#u19">U19 · Coming Soon</a></li>
        <li><a href="youth.html#academy">Academy</a></li>
        <li><a href="youth.html#pre-academy">Pre-Academy</a></li>
      </ul></li>
      <li><a href="news.html">News</a></li>
      <li><button aria-haspopup="true">Club <i class="caret"></i></button><ul class="dropdown">
        <li><a href="about.html">About Us</a></li>
        <li><a href="history.html">History</a></li>
        <li><a href="front-office.html">Front Office</a></li><li><a href="alumni.html">Alumni</a></li>
        <li><a href="foundation.html">Foundation</a></li>
        <li><a href="partners.html">Partners</a></li>
        <li><a href="partners.html#opportunities">Partner With Us</a></li>
        <li><a href="founders.html">Founders</a></li>
        <li><a href="rewards.html">Fan Rewards</a></li>${L.donate ? `<li><a href="${L.donate}" target="_blank" rel="noopener">Donate</a></li>` : ""}
        <li><a href="media.html">Media Credentials</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul></li>
      <li><a href="${SHOP}">Shop</a></li>
    </ul>
    <div class="mobile-cta"><a class="btn btn-outline" href="founders.html">Join Us</a><a class="btn btn-gold" href="${TICKETS}">Tickets</a></div>
    <div class="mobile-acct" id="mAcct"></div>
    </nav>
    <div class="header-cta">
      <a class="btn btn-outline" href="founders.html">Join Us</a>
      <a class="btn btn-gold" href="${TICKETS}">Tickets</a>
    </div>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></header>`;

  const foot = `
  <footer><div class="wrap">
    <form class="newsletter" id="newsletter" novalidate>
      <div><h5>Stay in the loop</h5><p>Signings, schedule drops and matchday news, straight to your inbox.</p></div>
      <div class="nl-row"><label class="sr" for="nl-email">Email address</label><input id="nl-email" type="email" name="EMAIL" placeholder="you@email.com" autocomplete="email" required><button class="btn btn-gold" type="submit">Sign up</button></div>
      <p class="nl-msg" id="nl-msg" aria-live="polite"></p>
    </form>
    <div class="foot-top">
      <div class="foot-brand">
        <a href="index.html" class="brand"><img src="${CREST}" alt="">
          <div class="wm"><strong>${TEAM}</strong><span>Kansas City · Est. 2025</span></div></a>
        <p>${window.FCA_SIDE === "women" ? "Kansas City's WPSL2 women's club." : "Kansas City's club in the APSL Midwest."} A 501(c)(3) nonprofit built by and for the City of Fountains.</p>
        <div class="socials">${socials}</div>
      </div>
      <div><h5>First Team</h5><ul>
        <li><a href="roster.html">Roster</a></li><li><a href="schedule.html">Schedule</a></li>
        <li><a href="stats.html">Stats</a></li><li><a href="records.html">Records</a></li><li><a href="standings.html">Standings</a></li>
        <li><a href="staff.html">Coaching Staff</a></li><li><a href="trials.html">Trials</a></li></ul></div>
      <div><h5>Youth</h5><ul>
        <li><a href="youth.html#u19">U19 (Coming Soon)</a></li>
        <li><a href="youth.html#academy">Academy</a></li><li><a href="youth.html#pre-academy">Pre-Academy</a></li><li><a href="camps.html">Camps</a></li></ul></div>
      <div><h5>Club</h5><ul>
        <li><a href="about.html">About Us</a></li><li><a href="history.html">History</a></li><li><a href="front-office.html">Front Office</a></li><li><a href="alumni.html">Alumni</a></li>
        <li><a href="foundation.html">Foundation</a></li><li><a href="partners.html">Partners</a></li>
        <li><a href="news.html">News</a></li><li><a href="media.html">Media Credentials</a></li></ul></div>
      <div><h5>Fans</h5><ul>
        <li><a href="${TICKETS}">Tickets</a></li><li><a href="${SHOP}">Shop</a></li><li><a href="rewards.html">Fan Rewards</a></li>${L.donate ? `<li><a href="${L.donate}" target="_blank" rel="noopener">Donate</a></li>` : ""}
        <li><a href="founders.html">Founders</a></li>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="brand.html">Brand Use</a></li></ul></div>
    </div>
    <div class="foot-bottom">
      <span>Fountain City Athletic™ is a trademark of the Fountain City Athletic Foundation. © ${new Date().getFullYear()} All rights reserved.</span>
      <span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · <a href="brand.html">Brand Use &amp; Permissions</a> · <a href="${UPSL}">${window.FCA_LEAGUE_SHORT}</a></span>
    </div></div></footer>`;

  const t = document.getElementById("site-top"); if (t) t.outerHTML = top;
  const f = document.getElementById("site-footer"); if (f) f.outerHTML = foot;

  // newsletter: posts to your provider when configured, otherwise opens an email
  const nl = document.getElementById("newsletter");
  nl && nl.addEventListener("submit", e => {
    const em = document.getElementById("nl-email"), msg = document.getElementById("nl-msg");
    if (!em.value || !em.checkValidity()) { e.preventDefault(); em.classList.add("bad"); msg.textContent = "Enter a valid email address."; return; }
    if (L.newsletter) { nl.action = L.newsletter; nl.method = "post"; nl.target = "_blank"; msg.textContent = "Thanks! Check your inbox to confirm."; return; }
    e.preventDefault(); location.href = `mailto:info@fountaincityathletic.com?subject=${encodeURIComponent("Newsletter signup")}&body=${encodeURIComponent("Please add " + em.value + " to the Fountain City Athletic newsletter.")}`;
    msg.textContent = "Your email app will open to confirm your signup.";
  });

  // behaviors
  const header = document.querySelector("header.main");
  addEventListener("scroll", () => header && header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  // ---- member state in the top bar + mobile menu ----
  const FTN = '<svg class="ftn" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.6c-.7 1.6-1.6 2.5-1.6 3.8a1.6 1.6 0 003.2 0c0-1.3-.9-2.2-1.6-3.8z"/><path d="M10.6 7.4C7.4 7.6 5 9.6 4.3 13M13.4 7.4c3.2.2 5.6 2.2 6.3 5.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path fill="currentColor" d="M7.2 9.6h9.6l-1.3 2.3H8.5zM11 11.9h2v4.4h-2zM2.6 16.3h18.8l-1.6 4.6H4.2z"/></svg>';
  function acct() {
    const live = ((window.FCA_SITE || {}).loyalty || {}).live;
    const A = window.FCAAuth, u = live && A && A.user();
    const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const top = document.getElementById("uAcct"), mob = document.getElementById("mAcct");
    if (top) { top.href = u ? "profile.html" : "rewards.html"; top.innerHTML = u ? (u.affiliate ? `${FTN}Dashboard` : `${FTN}${u.points.toLocaleString()} pts`) : `${FTN}Loyalty`; top.classList.toggle("in", !!u); }
    if (mob) mob.innerHTML = u
      ? `<a class="ma-who" href="profile.html"><span class="ma-av">${esc((u.name || "?")[0])}</span><span><b>${esc(u.name)}</b><small>${u.affiliate ? "Player dashboard" : u.points.toLocaleString() + " pts · My profile"}</small></span></a><button type="button" class="ma-out" id="maOut">Log out</button>`
      : `<a class="ma-who" href="rewards.html"><span class="ma-av">${FTN}</span><span><b>Fan Rewards</b><small>${live ? "Sign in or join free" : "Coming soon"}</small></span></a>`;
    const out = document.getElementById("maOut"); out && out.addEventListener("click", () => { A.signOut(); location.href = "index.html"; });
  }
  acct(); document.addEventListener("fca:member", acct);

  const burger = document.getElementById("burger"), nav = document.getElementById("primaryNav");
  burger && burger.addEventListener("click", () => {
    nav.style.setProperty("--nav-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
    const open = nav.classList.toggle("open");
    document.body.classList.toggle("nav-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  nav && nav.querySelectorAll("li > button").forEach(b => b.addEventListener("click", () => {
    if (innerWidth <= 1024) {
      const li = b.parentElement, was = li.classList.contains("open");
      nav.querySelectorAll("li.open").forEach(x => x.classList.remove("open"));
      if (!was) li.classList.add("open");
      b.blur();
    }
  }));
  window.fcaReveal = function () {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
  };
  fcaReveal();
})();
