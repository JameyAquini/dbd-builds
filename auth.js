// Accounts: log in with a name + password and your builds and challenge progress follow you to any device.
// Saves live in the same database as bingo rooms, under /acct. Each account is stored under a random-looking address made from
// the name AND password, and is encrypted with a key made from the password, so nobody else can find or read it.
(() => {
  const DB = (window.relayCfg || ['https://dbd-bingo-e01a0-default-rtdb.firebaseio.com'])[0];
  const KEYS = ['mybuilds', 'adept', 'alphabet', 'bingo', 'bingoname', 'bodyguard', 'hardcore', 'streaks'];
  const set0 = Storage.prototype.setItem, del0 = Storage.prototype.removeItem;
  const raw = k => localStorage.getItem(k);
  const stamp = () => +raw('syncstamp') || 0;
  const pack = () => Object.fromEntries(KEYS.filter(k => raw(k) != null).map(k => [k, raw(k)]));
  const te = new TextEncoder(), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  let acct = null, key = null, timer = 0, ready = false;
  try { acct = JSON.parse(raw('acct') || 'null') } catch { }

  // --- crypto -------------------------------------------------------------------------------------------------------
  const derive = async (name, pass) => {
    const n = name.trim().toLowerCase();
    const id = b64(await crypto.subtle.digest('SHA-256', te.encode('dbdacct|' + n + '|' + pass))).replace(/[^a-z0-9]/gi, '').slice(0, 32);
    const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: te.encode('dbdbuilds:' + n), iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    return { id, k, raw: b64(await crypto.subtle.exportKey('raw', k)) };
  };
  const loadKey = async r => crypto.subtle.importKey('raw', unb64(r), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const seal = async o => { const iv = crypto.getRandomValues(new Uint8Array(12)), d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(o))); return b64(iv) + '.' + b64(d) };
  const open = async s => { const [iv, d] = s.split('.'); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, key, unb64(d)))) };

  // --- database (same REST style as bingo) -----------------------------------------------------------------------------
  const url = id => `${DB}/acct/${id}.json`;
  const get = async id => { const r = await fetch(url(id), { cache: 'no-store' }); if (!r.ok) throw r.status; return r.json() };
  const put = async (id, v) => { const r = await fetch(url(id), { method: 'PUT', body: JSON.stringify(v), keepalive: v.length < 60000 }); if (!r.ok) throw r.status };

  // --- header button + dialog ----------------------------------------------------------------------------------------
  const box = document.createElement('div'); box.id = 'acct';
  document.querySelector('.site .wrap').insertBefore(box, document.getElementById('menu'));
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5Z"/></svg>';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let note = '';
  const draw = () => {
    if (!acct) { box.innerHTML = `<button class="dlog" data-in>${icon}<span>Log in</span></button>`; return }
    box.innerHTML = `<button class="dme" data-me aria-expanded="false"><b class="ini">${esc(acct.name[0].toUpperCase())}</b><span>${esc(acct.name)}</span></button>
      <div class="dmenu" hidden><p>${note || 'Your builds and challenge progress are saved to this account.'}</p><button data-out>Log out</button></div>`;
  };
  const dlg = document.createElement('dialog'); dlg.id = 'login';
  dlg.innerHTML = `<form method="dialog"><h2>Log in</h2><p class="ldesc">Save your builds and challenge progress, and pick them up on any device.</p>
    <label>Name<input name="n" autocomplete="username" maxlength="32" required></label>
    <label>Password<input name="p" type="password" autocomplete="current-password" minlength="6" required></label>
    <p class="lmsg" role="status"></p>
    <div class="lbtns"><button class="go" value="in">Log in</button><button class="go alt" value="new">Create account</button></div>
    <p class="lfine">Your saves are locked with your password, so it can't be reset. Keep it somewhere safe.</p>
    <button class="lx" value="x" formnovalidate aria-label="Close">✕</button></form>`;
  document.body.appendChild(dlg);
  const msg = (t, bad) => { const m = dlg.querySelector('.lmsg'); m.textContent = t; m.classList.toggle('bad', !!bad) };

  dlg.querySelector('form').addEventListener('submit', async e => {
    const how = e.submitter?.value; if (how == 'x') return;
    e.preventDefault();
    const f = e.target, name = f.n.value.trim(), pass = f.p.value;
    if (!name || pass.length < 6) { msg('Use a name and a password of at least 6 characters.', 1); return }
    f.querySelectorAll('button').forEach(b => b.disabled = true); msg(how == 'new' ? 'Creating your account…' : 'Logging in…');
    try {
      const d = await derive(name, pass); key = d.k;
      const have = await get(d.id);
      if (how == 'in' && have == null) { msg('No account with that name and password. Check them, or press Create account.', 1); return }
      if (how == 'new' && have != null) { msg('That account already exists, so you’ve been logged in to it.') }
      acct = { name, id: d.id, k: d.raw }; set0.call(localStorage, 'acct', JSON.stringify(acct));
      await sync(have); draw(); dlg.close(); f.reset(); msg('');
    } catch (err) { key = null; msg('Couldn’t reach the save server. Check your connection and try again.', 1); console.warn(err) }
    finally { f.querySelectorAll('button').forEach(b => b.disabled = false) }
  });

  box.onclick = async e => {
    if (e.target.closest('[data-in]')) { msg(''); dlg.showModal(); dlg.querySelector('[name=n]').focus() }
    else if (e.target.closest('[data-me]')) { const m = box.querySelector('.dmenu'), b = box.querySelector('[data-me]'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden) }
    else if (e.target.closest('[data-out]')) { if (timer) await push(); acct = key = null; ready = false; note = ''; del0.call(localStorage, 'acct'); draw() }
  };
  document.addEventListener('click', e => { if (!box.contains(e.target)) { const m = box.querySelector('.dmenu'); if (m) m.hidden = true } });

  // --- syncing -------------------------------------------------------------------------------------------------------
  const push = async () => {
    clearTimeout(timer); timer = 0;
    if (!acct || !key || !ready) return;
    try { await put(acct.id, await seal({ t: stamp() || Date.now(), d: pack() })); if (note) { note = ''; draw() } }
    catch (err) { note = 'Couldn’t save to your account just now. Your changes are kept on this device and will save next time.'; draw() }
  };
  const touched = k => { if (!KEYS.includes(k)) return; set0.call(localStorage, 'syncstamp', Date.now()); clearTimeout(timer); timer = setTimeout(push, 1200) };
  Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === localStorage) touched(k) };
  Storage.prototype.removeItem = function (k) { del0.call(this, k); if (this === localStorage) touched(k) };
  addEventListener('visibilitychange', () => { if (document.visibilityState == 'hidden' && timer) push() });

  // Newer copy wins. If the account's copy is newer, load it and reload the page so everything shows it.
  const sync = async have => {
    let cloud = null;
    if (have != null) { try { cloud = await open(have) } catch { note = 'Couldn’t read your saved data.'; return } }
    ready = true;
    const local = pack();
    if (cloud && cloud.t > stamp() && JSON.stringify(cloud.d) != JSON.stringify(local)) {
      KEYS.forEach(k => k in cloud.d ? set0.call(localStorage, k, cloud.d[k]) : del0.call(localStorage, k));
      set0.call(localStorage, 'syncstamp', cloud.t);
      location.reload(); return;
    }
    if (!cloud || JSON.stringify(cloud.d) != JSON.stringify(local)) await push();
  };

  draw();
  if (acct) (async () => { try { key = await loadKey(acct.k); await sync(await get(acct.id)); draw() } catch { note = 'Couldn’t reach your account just now. Your changes are kept on this device.'; draw() } })();
})();
