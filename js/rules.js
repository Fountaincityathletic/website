/* Checkout + player-code rules. One place for the money math so the site, the dashboards
   and (at launch) the server-side checkout all agree. Settings live in data/content.js → loyalty.program.

   Rules:
   - One player code per order. A player can't use their own code.
   - Players buying for themselves get the player discount on shop items instead of a code.
   - Founder spots: no codes, no points, no discounts.
   - Discounts only stack up to the percent cap (optional dollar cap if one is set).
     A sale is never reduced; a code just adds less (or nothing) once the cap is reached.
   - The player still gets credit for the order even when their code adds no discount.
   - Fan Rewards points are separate from the caps, limited to $X per order. */
window.FCARules = (function () {
  const S = window.FCA_SITE || {}, R = S.loyalty || {}, P = R.program || {};
  const norm = e => String(e || "").trim().toLowerCase();
  const r2 = n => Math.round(n * 100) / 100;
  const tiers = () => (P.tiers || [{ rate: 0.05 }]).slice().sort((a, b) => a.rate - b.rate);

  // highest tier whose $-earned OR code-uses threshold is met (the base tier has none)
  function tierFor(earned, uses) {
    let t = tiers()[0];
    for (const x of tiers()) {
      const base = x.earned == null && x.uses == null;
      if (base || (x.earned != null && earned >= x.earned) || (x.uses != null && uses >= x.uses)) t = x;
    }
    return t;
  }
  function nextTier(earned, uses) { const cur = tierFor(earned, uses); return tiers().find(x => x.rate > cur.rate) || null; }

  // monthly rows → each month paid at the tier reached by the end of the month before
  function payouts(rows) {
    let e = 0, u = 0;
    return (rows || []).map(r => { const t = tierFor(e, u), earned = r2(r.profit * t.rate); e += earned; u += r.uses; return { ...r, rate: t.rate, earned }; });
  }
  function totals(rows) {
    const p = payouts(rows);
    const earned = r2(p.reduce((n, r) => n + r.earned, 0)), uses = p.reduce((n, r) => n + r.uses, 0);
    return { rows: p, earned, uses, sales: r2(p.reduce((n, r) => n + r.sales, 0)), profit: r2(p.reduce((n, r) => n + r.profit, 0)),
      tier: tierFor(earned, uses), next: nextTier(earned, uses) };
  }

  const byCode = code => (R.affiliates || []).find(a => norm(a.code) === norm(code)) || null;
  const byEmail = em => (R.affiliates || []).find(a => norm(a.email) === norm(em)) || null;

  /* price an order.
     o = { subtotal, salePct, code, buyerEmail, kind: "shop"|"tickets"|"founder", points }   (points = points the fan wants to spend)
     returns every line so checkout can show it, plus who gets credit. */
  function price(o) {
    const sub = Math.max(0, +o.subtotal || 0), kind = o.kind || "shop", notes = [];
    const out = { subtotal: r2(sub), sale: 0, player: 0, code: 0, points: 0, pointsUsed: 0, credit: null, notes };
    if (kind === "founder") { if (o.code) notes.push("Codes don't apply to Founder spots."); out.total = r2(sub); return out; }

    const capUsd = Math.min(sub * (P.maxDiscountPct ?? 0.2), P.maxDiscountUsd == null ? Infinity : P.maxDiscountUsd);
    out.sale = r2(sub * (+o.salePct || 0));                       // a sale always applies in full
    let room = Math.max(0, capUsd - out.sale);

    const buyer = byEmail(o.buyerEmail);
    if (buyer) {                                                   // player buying for themselves
      if (o.code) notes.push(norm(o.code) === norm(buyer.code) ? "You can't use your own code." : "Player orders can't use player codes.");
      if (kind === "shop") { out.player = r2(Math.min(sub * (P.playerShopPct ?? 0.15), room)); room -= out.player; }
    } else if (o.code) {
      const a = byCode(o.code);
      if (!a) notes.push("That code isn't valid.");
      else {
        out.credit = a.code;                                       // player gets credit no matter what
        out.code = r2(Math.min(sub * (P.codeDiscountPct ?? 0.05), room)); room -= out.code;
        if (out.code === 0) notes.push("Sale already at the max discount. Code saved, no extra discount.");
      }
    }
    const afterDisc = sub - out.sale - out.player - out.code;
    const per = R.perDollar || 20;                                // points come off in whole dollars (20 pts = $1)
    const dollars = Math.max(0, Math.min(Math.floor((+o.points || 0) / per), P.maxPointsUsdPerOrder ?? 10, Math.floor(afterDisc)));
    out.points = dollars; out.pointsUsed = dollars * per;
    out.total = r2(afterDisc - out.points);
    return out;
  }

  return { tierFor, nextTier, payouts, totals, price, tiers };
})();
