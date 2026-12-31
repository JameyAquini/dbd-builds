// Discord login + cloud save (Supabase). Fill these two in from Supabase → Project Settings → API.
const SB_URL = '';
const SB_KEY = '';

(() => {
  if (!SB_URL || !SB_KEY) return; // not set up yet: no login button, site works as before
  const KEYS = ['mybuilds', 'adept', 'alphabet', 'bingo', 'bingoname', 'bodyguard', 'hardcore', 'streaks'];
  const set0 = Storage.prototype.setItem, del0 = Storage.prototype.removeItem;
  const raw = k => localStorage.getItem(k);
  const stamp = () => +raw('syncstamp') || 0;
  const pack = () => Object.fromEntries(KEYS.filter(k => raw(k) != null).map(k => [k, raw(k)]));
  let sb, user = null, timer = 0, ready = false;

  // Header button
  const box = document.createElement('div'); box.id = 'acct';
  document.querySelector('.site .wrap').insertBefore(box, document.getElementById('menu'));
  const logo = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.1-.8-9.6-3.6-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const draw = (state = '') => {
    if (!user) { box.innerHTML = `<button class="dlog" data-in>${logo}<span>Log in</span></button>`; return }
    const m = user.user_metadata || {}, name = m.custom_claims?.global_name || m.full_name || m.name || 'Account';
    box.innerHTML = `<button class="dme" data-me aria-expanded="false">${m.avatar_url ? `<img src="${esc(m.avatar_url)}" alt="">` : logo}<span>${esc(name)}</span></button>
      <div class="dmenu" hidden><p>${state || 'Your builds and progress are saved to your account.'}</p><button data-out>Log out</button></div>`;
  };
  box.onclick = async e => {
    if (e.target.closest('[data-in]')) {
      sessionStorage.setItem('authback', location.hash);
      await sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } });
    } else if (e.target.closest('[data-me]')) {
      const m = box.querySelector('.dmenu'), b = box.querySelector('[data-me]');
      m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden);
    } else if (e.target.closest('[data-out]')) { await push(); await sb.auth.signOut(); }
  };
  document.addEventListener('click', e => { if (!box.contains(e.target)) { const m = box.querySelector('.dmenu'); if (m) m.hidden = true } });

  // Upload (debounced) whenever a saved key changes
  const push = async () => {
    clearTimeout(timer); timer = 0;
    if (!user || !ready) return;
    const { error } = await sb.from('user_data').upsert({ user_id: user.id, data: pack(), updated_at: new Date(stamp() || Date.now()).toISOString() });
    if (error) console.warn('cloud save failed', error.message);
  };
  const touched = k => { if (!KEYS.includes(k)) return; set0.call(localStorage, 'syncstamp', Date.now()); clearTimeout(timer); timer = setTimeout(push, 1200) };
  Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === localStorage) touched(k) };
  Storage.prototype.removeItem = function (k) { del0.call(this, k); if (this === localStorage) touched(k) };
  addEventListener('visibilitychange', () => { if (document.visibilityState == 'hidden' && timer) push() });

  // On login: newer copy wins. Cloud newer → load it and reload the page so everything shows it.
  const sync = async () => {
    const { data: row, error } = await sb.from('user_data').select('data,updated_at').eq('user_id', user.id).maybeSingle();
    if (error) { console.warn('cloud load failed', error.message); draw('Couldn’t reach your cloud save. Your changes are kept on this device.'); return }
    ready = true;
    const local = pack(), cloudT = row ? Date.parse(row.updated_at) : 0;
    if (row && cloudT > stamp() && JSON.stringify(row.data) != JSON.stringify(local)) {
      KEYS.forEach(k => k in row.data ? set0.call(localStorage, k, row.data[k]) : del0.call(localStorage, k));
      set0.call(localStorage, 'syncstamp', cloudT);
      location.reload(); return;
    }
    if (!row || JSON.stringify(row.data) != JSON.stringify(local)) await push();
  };

  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  s.onload = async () => {
    sb = supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
    let last = null;
    sb.auth.onAuthStateChange((ev, session) => {
      const id = session?.user?.id || null;
      user = session?.user || null; draw();
      if (id && id !== last) setTimeout(sync); // first time we see this user on this page
      if (!id) ready = false;
      last = id;
    });
    await sb.auth.getSession(); // waits for the Discord ?code= to be swapped for a session
    if (/[?&](code|error)=/.test(location.search)) { // back from Discord: tidy the address, return to the page you were on
      const back = sessionStorage.getItem('authback') || '#home'; sessionStorage.removeItem('authback');
      history.replaceState(null, '', location.pathname + back);
      dispatchEvent(new HashChangeEvent('hashchange'));
    }
  };
  document.head.appendChild(s);
  draw();
})();
