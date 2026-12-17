/* Fan Rewards member accounts.
   PREVIEW MODE: accounts live in this browser only (localStorage), so you can click through the
   whole flow. Before launch this file's storage calls get swapped for a real backend
   (sign-in by email link, points and roles kept on the server where nobody can edit them).
   The rest of the site only talks to the functions returned at the bottom, so nothing else changes. */
window.FCAAuth = (function () {
  const KEY = "fca_member_v1";
  const S = window.FCA_SITE || {}, R = S.loyalty || {};
  let mem = null;
  const norm = e => String(e || "").trim().toLowerCase();
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch (e) { return mem; } };
  const save = u => { mem = u; try { localStorage.setItem(KEY, JSON.stringify(u)); } catch (e) {} fire(); };
  const fire = () => { try { document.dispatchEvent(new CustomEvent("fca:member")); } catch (e) {} };
  const today = () => new Date().toISOString().slice(0, 10);

  function affiliate(email) { return (R.affiliates || []).find(a => norm(a.email) === norm(email)) || null; }
  function user() { const u = load(); if (u) u.affiliate = affiliate(u.email); return u; }

  function signIn({ email, name, bday }) {
    email = norm(email);
    let u = load();
    if (!u || norm(u.email) !== email) {
      u = { email, name: (name || "").trim() || email.split("@")[0], bday: bday || "", points: 0, history: [], follows: {}, joined: today() };
      u.history.push({ d: today(), what: "Joined Fan Rewards", pts: 0 });
    } else {
      if (name) u.name = name.trim();
      if (bday && !u.bday) u.bday = bday;
    }
    save(u); return user();
  }
  function signOut() { mem = null; try { localStorage.removeItem(KEY); } catch (e) {} fire(); }
  function update(patch) {
    const u = load(); if (!u) return null;
    if (patch.name) u.name = patch.name.trim();
    if (patch.bday && !u.bday) u.bday = patch.bday;   // birthday locks once set
    save(u); return user();
  }
  function earn(pts, what) { const u = load(); if (!u) return; u.points += pts; u.history.unshift({ d: today(), what, pts }); save(u); }
  function follow(net) {
    const u = load(); if (!u || u.follows[net]) return false;
    u.follows[net] = true; u.points += 10; u.history.unshift({ d: today(), what: "Followed on " + net, pts: 10 }); save(u); return true;
  }
  function redeem(item) {
    const u = load(); if (!u || u.points < item.pts) return null;
    const code = "FCA-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    u.points -= item.pts; u.history.unshift({ d: today(), what: "Redeemed: " + item.what, pts: -item.pts, code }); save(u); return code;
  }
  return { user, signIn, signOut, update, earn, follow, redeem, affiliate };
})();
