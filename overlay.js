// Stream overlay. The generator on the site sends its build to this page over a Supabase broadcast
// channel named after your overlay key, and this page draws it (and spins it in when it changes).
// Settings come from the address: overlay.html#k=KEY&l=row|stack&n=1|0&z=1&o=0.82
(() => {
  const SB_URL = 'https://vggudaftvvzjfqfxyoxd.supabase.co';           // same project as auth.js
  const SB_KEY = 'sb_publishable_TkM7pWuEaOvgROVZfNvUvw_nJUN4Olb';
  const q = Object.fromEntries(location.hash.slice(1).split('&').map(x => x.split('=').map(decodeURIComponent)));
  const key = (q.k || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 24);
  const root = document.getElementById('ov');
  document.body.classList.toggle('stack', q.l == 'stack');
  document.body.classList.toggle('nonames', q.n == '0');
  if (+q.z > 0) document.documentElement.style.setProperty('--z', Math.min(3, +q.z));
  if (q.o != null && +q.o >= 0) document.documentElement.style.setProperty('--o', Math.min(1, +q.o));

  // Sprite sheets, the same way the site draws them
  const files = { perk: 'perks', char: 'killers', surv: 'survivors', ...Object.fromEntries([...Array(16).keys()].map(n => ['add' + n, 'addons-' + n])) };
  document.head.append(Object.assign(document.createElement('style'), { textContent:
    Object.entries(sheets).map(([k, [c, r]]) => `.${k}{background-size:${c * 100}% ${r * 100}%}`).join('') +
    Object.entries(files).map(([k, f]) => `.${k}{background-image:url(${f}.webp)}`).join('') }));

  // Everything that arrives is checked: only known sprite classes, plain positions and plain text get through
  const okCls = c => typeof c == 'string' && c.length < 60 && c.split(' ').every(t => /^(sp|perk|char|surv|add|add\d{1,2}|letter)$/.test(t));
  const okPos = p => typeof p == 'string' && /^-?[\d.]+% -?[\d.]+%$/.test(p);
  const txt = (s, n = 60) => String(s ?? '').replace(/^Scourge Hook: /, '').slice(0, n);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e };
  const art = s => { if (!okCls(s.c)) return el('i', 'letter', '?'); if (s.c.includes('letter')) return el('i', 'letter', txt(s.t, 2)); const i = el('i', s.c.replace(/\b(roll|land)\b/g, '').trim()); if (okPos(s.p)) i.style.backgroundPosition = s.p; return i };

  // Reel spin, like the generator: the sheet scrolls past and eases onto the right icon; names scramble then decode
  const glyph = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@<>/=+*?!', scram = (t, keep = 0) => [...t].map((c, j) => j < keep || c == ' ' ? c : glyph[Math.random() * glyph.length | 0]).join('');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const spin = (i, label, word, n) => {
    if (calm || !i.animate || !i.style.backgroundPosition) return;
    const kind = [...i.classList].find(t => t in sheets), [, rows] = sheets[kind] || [1, 1]; if (rows < 2) return;
    const [xs, ys] = i.style.backgroundPosition.split(' '), row = Math.round(parseFloat(ys) / 100 * (rows - 1)), P = v => `${xs} ${(v / (rows - 1) * 100).toFixed(3)}%`, dur = 900 + n * 140;
    i.style.backgroundRepeat = 'repeat-y'; label?.parentElement.classList.add('spinning');
    const a = i.animate([{ backgroundPosition: P(row + Math.round(dur / 55)), filter: 'blur(1.4px)' }, { backgroundPosition: P(row), filter: 'none' }], { duration: dur, easing: 'cubic-bezier(.1,.55,.18,1)' });
    const t0 = performance.now(), mix = setInterval(() => { if (!label) return; const d = (performance.now() - t0) / dur; label.textContent = d > .8 ? scram(word, Math.floor((d - .8) / .2 * word.length)) : scram(word) }, 55);
    a.onfinish = () => { clearInterval(mix); i.style.backgroundRepeat = ''; i.classList.add('land'); if (label) { label.textContent = word; label.parentElement.classList.remove('spinning') } };
  };

  let last = '';
  const draw = b => {
    if (!b || !Array.isArray(b.slots)) return;
    const sig = JSON.stringify(b.slots.map(s => [s.id, s.n])); if (sig == last) return;
    const prev = last ? JSON.parse(last) : []; last = sig;
    const S = Object.fromEntries(b.slots.filter(s => s && /^(c|m|a\d|p\d)$/.test(s.id)).map(s => [s.id, s]));
    const killer = b.r == 'k', head = killer ? S.m : S.c;
    const card = el('div', 'card'), side = el('div', 'side'), adds = el('div', 'adds'), perks = el('div', 'perks'), jobs = [];
    const changed = id => !prev.some(([pid, pn]) => pid == id && pn == S[id]?.n);
    if (head) { const w = el('div', 'who'), i = art(head), nm = el('b', null, txt(head.n)); w.append(i, nm); card.append(w); if (changed(head.id)) jobs.push([i, nm, txt(head.n)]) }
    [...(killer ? [] : ['m']), 'a0', 'a1'].forEach(id => { const s = S[id]; if (!s) return; const d = el('div', 'oadd'), i = art(s), nm = el('span', null, txt(s.n)); d.append(i, nm); adds.append(d); if (changed(id)) jobs.push([i, nm, txt(s.n)]) });
    ['p0', 'p1', 'p2', 'p3'].forEach(id => { const s = S[id]; if (!s) return; const d = el('div', 'operk'), i = art(s), nm = el('span', null, txt(s.n)); d.append(i, nm); perks.append(d); if (changed(id)) jobs.push([i, nm, txt(s.n)]) });
    if (adds.children.length) side.append(adds); side.append(perks); card.append(side);
    root.replaceChildren(card);
    jobs.forEach(([i, nm, w], n) => spin(i, nm, w, n));
  };

  // The site's own preview sends builds straight in
  addEventListener('message', e => { if (e.origin == location.origin && e.data?.ovbuild) draw(e.data.ovbuild) });

  if (!key || !window.supabase) return;
  const sb = supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const ch = sb.channel('ov-' + key, { config: { broadcast: { self: false } } });
  ch.on('broadcast', { event: 'build' }, m => draw(m.payload))
    .subscribe(st => { if (st == 'SUBSCRIBED') ch.send({ type: 'broadcast', event: 'hello', payload: {} }) });
  setInterval(() => ch.send({ type: 'broadcast', event: 'hello', payload: {} }), 30000); // ask again now and then, in case the generator opened later
})();
