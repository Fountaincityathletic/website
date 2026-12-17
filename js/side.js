/* Which side of the club this page belongs to. Women's pages set window.FCA_SIDE = "women" before loading this. */
(function () {
  var w = window.FCA_SIDE === "women";
  window.FCA_SIDE = w ? "women" : "men";
  window.FCA_TEAM = w ? "Fountain City Athletic Women" : "Fountain City Athletic";
  window.FCA_TEAM_BR = w ? "Fountain City<br>Athletic Women" : "Fountain City<br>Athletic";
  window.FCA_LEAGUE = w ? "WPSL2" : "APSL Midwest";
  window.FCA_LEAGUE_SHORT = w ? "WPSL2" : "APSL";
  window.FCA_LEAGUE_URL = w ? "https://wpsl2.sportzstudio.com/" : "https://www.apslsoccer.com/";
  window.FCA_LEAGUE_LOGO = w ? "" : ""   /* APSL logo goes here once sent: "img/teams/apsl.png" */;
  window.FCA_CREST = w ? "img/crest-women.png" : "img/crest.png";
  if (!w) return;
  // Women's pages live in /women/ with <base href="../">, so every internal page link gets the women/ prefix.
  var skip = /^(https?:|mailto:|tel:|#|\/|javascript:|women\/|\.\.\/|data:)/;
  function fix(a) {
    var h = a.getAttribute("href");
    if (!h || a.hasAttribute("data-side") || skip.test(h) || !/\.html(\?|#|$)/.test(h)) return;
    a.setAttribute("href", "women/" + h);
  }
  function scan(root) { if (root.tagName === "A") fix(root); if (root.querySelectorAll) root.querySelectorAll("a[href]").forEach(fix); }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); if (m.type === "attributes") fix(m.target); }); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  document.addEventListener("DOMContentLoaded", function () { scan(document.body); });
})();
