// Accounts: your builds and challenge progress follow you to any device.
//
// Sign in with Discord / Twitch (Supabase): fill in the two values below from
// Supabase → Project Settings → API, and list the sign-in buttons you switched on in Supabase.
// While they're empty the site uses the built-in name + password login instead.
const SB_URL = 'https://vggudaftvvzjfqfxyoxd.supabase.co';
const SB_KEY = 'sb_publishable_TkM7pWuEaOvgROVZfNvUvw_nJUN4Olb';
const SB_PROVIDERS = ['discord'];

(() => {
  const KEYS = ['mybuilds', 'mydel', 'adept', 'alphabet', 'bingo', 'bingoname', 'bodyguard', 'hardcore', 'streaks', 'friends', 'seen', 'notimute'];
  const set0 = Storage.prototype.setItem, del0 = Storage.prototype.removeItem;
  const raw = k => localStorage.getItem(k);
  const stamp = () => +raw('syncstamp') || 0;
  const pack = () => Object.fromEntries(KEYS.filter(k => raw(k) != null).map(k => [k, raw(k)]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SVG = {
    user: '<path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5Z"/>',
    discord: '<path fill="currentColor" d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.1-.8-9.6-3.6-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/>',
    twitch: '<path fill="currentColor" d="M4.3 2 3 5.4v13.7h4.7V22h2.6l2.8-2.9h4.2L23 13.4V2H4.3Zm16.8 10.5-3.3 3.3h-5.1l-2.9 2.8v-2.8H5.6V3.9h15.5v8.6Zm-3.2-6.4v5h-1.9v-5h1.9Zm-5.2 0v5h-1.9v-5h1.9Z"/>'
  };
  const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG[n]}</svg>`;
  const NAMES = { discord: 'Discord', twitch: 'Twitch' };

  // Shared: header box, dropdown, change tracking, newer-copy-wins sync. A "backend" supplies load()/save().
  const box = document.createElement('div'); box.id = 'acct';
  const hr = document.createElement('div'); hr.id = 'hright'; hr.innerHTML = '<div id="bell" hidden></div>'; hr.appendChild(box); document.querySelector('.site .wrap').insertBefore(hr, document.getElementById('menu')); // bell + account, top right
  let who = null, be = null, timer = 0, ready = false, note = '', myCode = '';
  const menu = () => box.querySelector('.dmenu');
  const draw = () => {
    if (!who) {
      box.innerHTML = be.providers?.length == 1
        ? `<button class="dlog solo ${be.providers[0]}" data-prov="${be.providers[0]}">${ico(be.providers[0])}<span>Sign in</span></button>`
        : be.providers
        ? `<button class="dlog" data-open aria-expanded="false">${ico('user')}<span>Sign in</span></button>
           <div class="dmenu" hidden><p>Your builds and progress sync across devices.</p>${be.providers.map(p => `<button class="prov ${p}" data-prov="${p}">${ico(p)}Sign in with ${NAMES[p] || p}</button>`).join('')}</div>`
        : `<button class="dlog" data-in>${ico('user')}<span>Log in</span></button>`;
      return;
    }
    box.innerHTML = `<button class="dme" data-open aria-expanded="false">${who.pic ? `<img src="${esc(who.pic)}" alt="" referrerpolicy="no-referrer">` : `<b class="ini">${esc(who.name[0].toUpperCase())}</b>`}<span>${esc(who.name)}</span></button>
      <div class="dmenu dacct" hidden><div class="dhd"><span class="dav">${who.pic ? `<img src="${esc(who.pic)}" alt="" referrerpolicy="no-referrer">` : esc(who.name[0].toUpperCase())}</span><div><b>${esc(who.name)}</b><small>${note ? esc(note) : 'Your builds sync across devices'}</small></div></div><div id="dfr"></div><button class="out" data-out><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M16 17l5-5-5-5M21 12H9"/></svg>${be.providers ? 'Sign out' : 'Log out'}</button></div>`;
    window.dbdMenu?.();
  };
  box.onclick = async e => {
    const t = e.target;
    if (t.closest('[data-open]')) { const m = menu(), b = t.closest('[data-open]'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden) }
    else if (t.closest('[data-prov]')) be.signIn(t.closest('[data-prov]').dataset.prov);
    else if (t.closest('[data-in]')) be.openLogin();
    else if (t.closest('[data-out]')) { if (timer) await push(); await be.signOut(); who = null; myCode = ''; tell(); ready = false; note = ''; draw() }
  };
  document.addEventListener('click', e => { if (!box.contains(e.target) && menu()) menu().hidden = true });

  const push = async () => {
    clearTimeout(timer); timer = 0;
    if (!who || !ready) return;
    try { await be.save({ t: stamp() || Date.now(), d: pack() }); be.after?.(); if (note) { note = ''; draw() } }
    catch (err) { note = 'Couldn’t save to your account just now. Your changes are kept on this device and will save next time.'; draw(); console.warn(err) }
  };
  const touched = k => { if (!KEYS.includes(k)) return; set0.call(localStorage, 'syncstamp', Date.now()); clearTimeout(timer); timer = setTimeout(push, 1200) };
  Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === localStorage) touched(k) };
  Storage.prototype.removeItem = function (k) { del0.call(this, k); if (this === localStorage) touched(k) };
  addEventListener('visibilitychange', () => { if (document.visibilityState == 'hidden' && timer) push() });

    // Two copies (this device and your account) are merged, never wiped: for settings the newer copy wins, your builds
    // from both are kept (minus ones you deleted), and anything one copy doesn't have is taken from the other
    const J = v => { try { return JSON.parse(v) } catch { return null } };
    const merge = (win, lose) => {
      const o = { ...lose, ...win };
      const del = new Set([...(J(win.mydel) || []), ...(J(lose.mydel) || [])]);
      const seen = new Set(), out = [];
      for (const x of [...(J(win.mybuilds) || []), ...(J(lose.mybuilds) || [])]) { const k = x?.[7] || JSON.stringify(x); if (seen.has(k) || del.has(k)) continue; seen.add(k); out.push(x) }
      if (win.mybuilds != null || lose.mybuilds != null) o.mybuilds = JSON.stringify(out);
      if (del.size) o.mydel = JSON.stringify([...del].slice(-300));
      return o;
    };
    const putAll = d => KEYS.forEach(k => k in d ? set0.call(localStorage, k, d[k]) : del0.call(localStorage, k));
    const canon = o => JSON.stringify(Object.keys(o || {}).sort().map(k => [k, o[k]]));
    const same = (x, y) => canon(x) == canon(y); // the same settings, whatever order they are in
    const sync = async cloud => {
      ready = true;
      const local = pack(), newer = cloud && cloud.t > stamp();
      const m = !cloud ? local : newer ? merge(cloud.d, local) : merge(local, cloud.d);
      // this device changed: store it and reload at once (the account is saved straight after the reload)
      if (!same(m, local)) { putAll(m); set0.call(localStorage, 'syncstamp', newer && same(m, cloud.d) ? cloud.t : Date.now()); location.reload(); return true }
      if (!cloud || !same(m, cloud.d)) await push();
      window.dbdSynced = true; dispatchEvent(new Event('dbdsynced'));
    };
  const tell = () => { window.dbdUser = who ? { name: who.name, pic: who.pic || '', code: myCode } : null; dispatchEvent(new Event('dbduser')) };
  const signedIn = async user => { who = user; tell(); draw(); try { if (!(await sync(await be.load()))) be.after?.() } catch (err) { note = 'Couldn’t reach your account just now. Your changes are kept on this device.'; draw(); console.warn(err) } };

  // ---- Backend 1: Supabase with Discord / Twitch -------------------------------------------------------------------
  if (SB_URL && SB_KEY) {
    let sb, uid = null;
    be = {
      providers: SB_PROVIDERS,
      signIn: async p => { sessionStorage.setItem('authback', location.hash); await sb.auth.signInWithOAuth({ provider: p, options: { redirectTo: location.origin + location.pathname } }) },
      signOut: () => sb.auth.signOut(),
      load: async () => {
        const { data, error } = await sb.from('user_data').select('data,updated_at').eq('user_id', uid).maybeSingle();
        if (error) throw error; return data && { t: Date.parse(data.updated_at), d: data.data };
      },
      save: async o => { const { error } = await sb.from('user_data').upsert({ user_id: uid, data: o.d, updated_at: new Date(o.t).toISOString() }); if (error) throw error },
      // Your public profile for friends: a friend code, your Discord name and picture, and your saved builds
      after: async () => {
        if (!uid || !who) return; let b = []; try { b = JSON.parse(raw('mybuilds') || '[]').filter(x => /^[mg]\|/.test(x?.[7] || '')) } catch { } // only builds they made
        // friends only get the builds you've made Public; if that can't be checked, they get none
        let pub = new Set(); try { const { data, error } = await sb.from('community_builds').select('key').eq('user_id', uid); if (!error) pub = new Set((data || []).map(r => r.key)) } catch { }
        b = b.filter(x => pub.has(x[7]));
        window.dbdProfileErr = '';
        if (!myCode) { const { data, error } = await sb.from('profiles').select('code').eq('user_id', uid).maybeSingle(); if (error) { window.dbdProfileErr = error.message || error.code; tell(); return } myCode = data?.code || '' }
        for (let t = 0; t < 4; t++) {
          const code = myCode || [...crypto.getRandomValues(new Uint8Array(6))].map(x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
          const { error } = await sb.from('profiles').upsert({ user_id: uid, code, name: who.name, avatar: who.pic || '', builds: b, updated_at: new Date().toISOString() });
          if (!error) { myCode = code; if (window.dbdUser?.code != code) tell(); return }
          if (error.code != '23505' || myCode) { console.warn('profile save failed', error.message); window.dbdProfileErr = error.message || error.code; tell(); return }
        }
      }
    };
    // Community builds: anyone can read; signed-in players can share, like, and delete their own
    // Blocks swearing, slurs and "kys"-type abuse in comments and public builds. The database checks the same list.
    const BAD_ANY = ['fuck','fuk','fck','fuq','cunt','nigg','niga','faggot','fagot','retard','shit','bitch','biatch','whore','slut','wank','twat','cocksuck','motherf','dickhead','asshole','arsehole','bellend','pussy','dildo','jizz','killyourself','killurself','kilyourself','neckyourself','hangyourself','tranny','hitler']
    const BAD_WORD = ['ass','arse','asses','dick','dicks','cock','cocks','fag','fags','tit','tits','cum','nig','nigs','dyke','hoe','hoes','rape','raped','raping','rapist','kys','spic','chink','kike','beaner','coon','pedo','nazi','prick','porn','penis','kill yourself','kill urself','go die','neck yourself','hang yourself']
    const squash = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[0@4]/g, m => ({ '0': 'o', '@': 'a', '4': 'a' })[m]).replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[5$]/g, 's').replace(/7/g, 't')
    const once = w => w.replace(/(.)\1+/g, '$1')
    window.dbdBad = text => {
      // "f u c k" and "f.u.c.k" become one word; "fuuuck" becomes "fuck"
      const toks = squash(text).replace(/[^a-z\s.\-_*]+/g, ' ').replace(/\b([a-z])[\s.\-_*]+(?=[a-z]\b)/g, '$1').split(/[^a-z]+/).filter(Boolean)
      const words = ' ' + toks.join(' ') + ' ', wordsOnce = ' ' + toks.map(once).join(' ') + ' '
      return toks.some(t => BAD_ANY.some(w => t.includes(w) || once(w).length > 3 && once(t).includes(once(w)))) || BAD_WORD.some(w => words.includes(' ' + w + ' ') || once(w) == w && wordsOnce.includes(' ' + w + ' '))
    }
    const clean = (...t) => { if (t.some(window.dbdBad)) { const e = new Error('blocked words'); e.code = 'BADWORDS'; throw e } }
    const row = b => ({ build: b, role: b[5] ? 'k' : 's', name: String(b[0]).slice(0, 40), key: String(b[7] || b[0]).slice(0, 300), search: [b[0], b[5], b[6], ...b[1]].filter(Boolean).join(' ').toLowerCase().slice(0, 500) });
    window.dbdCom = {
      list: async ({ role = '', sort = 'top', q = '', from = 0, size = 30 } = {}) => {
        let r = sb.from('community_builds').select('id,user_id,author,avatar,build,role,name,score,comments,created_at').not('user_id', 'is', null); // pre-built builds show as the site's own
        if (role) r = r.eq('role', role);
        if (q) r = r.ilike('search', '%' + q.replace(/[%_]/g, '') + '%');
        r = sort == 'new' ? r.order('created_at', { ascending: false }) : r.order('score', { ascending: false }).order('created_at', { ascending: false });
        const { data, error } = await r.range(from, from + size - 1); if (error) throw error; return data || [];
      },
      get: async id => { const { data, error } = await sb.from('community_builds').select('id,user_id,author,avatar,build,role,name,score,comments,created_at').eq('id', id).maybeSingle(); if (error) throw error; return data },
      // the pre-built builds' ids, likes and comments (they have no owner)
      site: async () => { const out = []; for (let f = 0; f < 5000; f += 1000) { const { data, error } = await sb.from('community_builds').select('id,key,score,comments').is('user_id', null).range(f, f + 999); if (error) throw error; out.push(...(data || [])); if (!data || data.length < 1000) break } return out },
      me: () => uid,
      share: async b => { clean(b[0], b[4]); const { data, error } = await sb.from('community_builds').insert(row(b)).select('id').single(); if (error) throw error; return data.id },
      update: async (id, b) => { clean(b[0], b[4]); const { error } = await sb.from('community_builds').update(row(b)).eq('id', id); if (error) throw error },
      mineKeys: async () => { if (!uid) return []; const { data, error } = await sb.from('community_builds').select('id,key').eq('user_id', uid); if (error) throw error; return data || [] },
      remove: async id => { const { error } = await sb.from('community_builds').delete().eq('id', id); if (error) throw error },
      // votes: +1, -1, or 0 to clear
      vote: async (id, v) => { const { error } = v ? await sb.from('build_votes').upsert({ build_id: id, user_id: uid, value: v }) : await sb.from('build_votes').delete().eq('build_id', id).eq('user_id', uid); if (error) throw error },
      myVote: async id => { if (!uid) return 0; const { data } = await sb.from('build_votes').select('value').eq('build_id', id).eq('user_id', uid).maybeSingle(); return data?.value || 0 },
      // reply columns come from the latest SQL; without them, comments still load
      comments: async id => { const q = c => sb.from('build_comments').select(c).eq('build_id', id).order('created_at', { ascending: false }).limit(200); let { data, error } = await q('id,user_id,author,avatar,body,created_at,reply_to,reply_id'); if (error) ({ data, error } = await q('id,user_id,author,avatar,body,created_at')); if (error) throw error; return data || [] },
      comment: async (id, body, re) => { clean(body); const row = { build_id: id, body }; if (re) { row.reply_to = re.uid; row.reply_id = re.id } const { error } = await sb.from('build_comments').insert(row); if (error) throw error },
      byUser: async u => { const { data, error } = await sb.from('community_builds').select('id,user_id,author,avatar,build,role,name,score,comments,created_at').eq('user_id', u).order('score', { ascending: false }).order('created_at', { ascending: false }).limit(60); if (error) throw error; return data || [] },
      profile: async u => { if (!uid) return null; let r = await sb.from('profiles').select('user_id,name,avatar,code,bio,fav_s,fav_k,steam,twitch,youtube,discord').eq('user_id', u).maybeSingle(); if (r.error) r = await sb.from('profiles').select('user_id,name,avatar,code,bio,fav_s,fav_k').eq('user_id', u).maybeSingle(); if (r.error) r = await sb.from('profiles').select('user_id,name,avatar,code').eq('user_id', u).maybeSingle(); return r.data || null },
      // your bio and favourites (bad words are blocked by the database)
      saveProfile: async o => { if (!uid) throw new Error('signed out'); const { error } = await sb.from('profiles').update({ bio: o.bio || null, fav_s: o.fav_s || null, fav_k: o.fav_k || null, ...(o.links ? { steam: o.links.steam || null, twitch: o.links.twitch || null, youtube: o.links.youtube || null, discord: o.links.discord || null } : {}) }).eq('user_id', uid); if (error) throw error },
      // builds you have liked: their ids, and the builds themselves
      likedIds: async () => { if (!uid) return []; const { data, error } = await sb.from('build_votes').select('build_id').eq('user_id', uid).eq('value', 1).limit(2000); if (error) throw error; return (data || []).map(r => +r.build_id) },
      liked: async () => { if (!uid) return []; const { data, error } = await sb.from('build_votes').select('build_id,community_builds(id,user_id,author,avatar,build,role,name,score,comments,created_at)').eq('user_id', uid).eq('value', 1).limit(300); if (error) throw error; return (data || []).map(r => r.community_builds).filter(Boolean) },
      // flag a build or a comment: reason is rude, spam or other
      report: async o => { if (!uid) throw new Error('signed out'); const { error } = await sb.from('reports').insert({ build_id: o.build || null, comment_id: o.comment || null, reason: o.reason }); if (error) throw error },
      // what's happened since `ts`: likes/comments on your builds, replies to you, new builds from friends
      activity: async (ts, mine, friends) => {
        if (!uid) return {}; const out = { likes: [], coms: [], reps: [], fbs: [] }, safe = async p => { try { const { data, error } = await p; return error ? [] : data || [] } catch { return [] } };
        const [likes, coms, reps, fbs] = await Promise.all([
          mine.length ? safe(sb.from('build_votes').select('build_id,user_id,created_at').in('build_id', mine).gt('created_at', ts).neq('user_id', uid).order('created_at', { ascending: false }).limit(40)) : [],
          mine.length ? safe(sb.from('build_comments').select('id,build_id,user_id,author,avatar,body,created_at').in('build_id', mine).gt('created_at', ts).neq('user_id', uid).order('created_at', { ascending: false }).limit(40)) : [],
          safe(sb.from('build_comments').select('id,build_id,user_id,author,avatar,body,created_at').eq('reply_to', uid).gt('created_at', ts).neq('user_id', uid).order('created_at', { ascending: false }).limit(40)),
          friends.length ? safe(sb.from('community_builds').select('id,user_id,author,avatar,name,created_at').in('user_id', friends).gt('created_at', ts).order('created_at', { ascending: false }).limit(30)) : []]);
        const who = [...new Set(likes.map(l => l.user_id))], names = who.length ? await safe(sb.from('profiles').select('user_id,name,avatar').in('user_id', who)) : [];
        out.likes = likes.map(l => { const p = names.find(n => n.user_id == l.user_id); return { ...l, author: p?.name || 'Someone', avatar: p?.avatar || '' } });
        out.coms = coms; out.reps = reps; out.fbs = fbs; return out },
      uncomment: async cid => { const { error } = await sb.from('build_comments').delete().eq('id', cid); if (error) throw error }
    };
    // Friend requests: you send one by code; they accept or decline. Accepted = friends both ways
    const between = x => `and(from_id.eq.${uid},to_id.eq.${x}),and(from_id.eq.${x},to_id.eq.${uid})`;
    // Bingo invites: sent to a friend, shown in their bell for 6 hours or until they join or dismiss it
    window.dbdInv = {
      send: async (to, code) => { if (!uid) throw new Error('signed out'); const { error } = await sb.from('game_invites').insert({ to_id: to, code }); if (error) throw error },
      mine: async () => { if (!uid) return []; const since = new Date(Date.now() - 6 * 36e5).toISOString(); const { data, error } = await sb.from('game_invites').select('id,from_id,code,created_at').eq('to_id', uid).gt('created_at', since).order('created_at', { ascending: false }).limit(20); if (error) throw error; return data || [] },
      remove: async id => { const { error } = await sb.from('game_invites').delete().eq('id', id); if (error) throw error }
    };
    window.dbdFr = {
      request: async code => {
        const { data: p, error: e1 } = await sb.from('profiles').select('user_id').eq('code', code).maybeSingle(); if (e1) throw e1;
        if (!p) return 'nocode'; if (p.user_id == uid) return 'self';
        const { data: ex, error: e2 } = await sb.from('friend_requests').select('from_id,to_id,status').or(between(p.user_id)); if (e2) throw e2;
        if (ex?.some(r => r.status == 'accepted')) return 'already';
        if (ex?.some(r => r.from_id == p.user_id)) { const { error } = await sb.from('friend_requests').update({ status: 'accepted' }).eq('from_id', p.user_id).eq('to_id', uid); if (error) throw error; return 'accepted' }
        if (ex?.length) return 'sent';
        const { error } = await sb.from('friend_requests').insert({ from_id: uid, to_id: p.user_id }); if (error) throw error; return 'requested';
      },
      // everyone you're linked with: friends, requests you sent, requests sent to you
      all: async () => { if (!uid) return []; const { data, error } = await sb.from('friend_requests').select('from_id,to_id,status,created_at').or(`from_id.eq.${uid},to_id.eq.${uid}`); if (error) throw error; return (data || []).map(r => ({ other: r.from_id == uid ? r.to_id : r.from_id, mine: r.from_id == uid, status: r.status, at: r.created_at })) },
      profiles: async ids => { if (!ids.length) return []; const { data, error } = await sb.from('profiles').select('user_id,code,name,avatar,builds,updated_at').in('user_id', ids); if (error) throw error; return data || [] },
      accept: async x => { const { error } = await sb.from('friend_requests').update({ status: 'accepted' }).eq('from_id', x).eq('to_id', uid); if (error) throw error },
      remove: async x => { const { error } = await sb.from('friend_requests').delete().or(between(x)); if (error) throw error },
      me: () => uid
    };
    window.dbdProfile = () => be.after();
    window.dbdFriends = async codes => { if (!sb || !codes.length) return []; const { data, error } = await sb.from('profiles').select('code,name,avatar,builds,updated_at').in('code', codes); if (error) throw error; return data || [] };
    draw();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    setTimeout(() => { if (!window.dbdKnown) { window.dbdKnown = true; tell() } }, 5000); // if sign-in can't load, say so rather than wait
    s.onload = async () => {
      sb = supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }); window.dbdReady = true; dispatchEvent(new Event('dbdready'));
      sb.auth.onAuthStateChange((ev, session) => {
        const u = session?.user, id = u?.id || null;
        if (!window.dbdKnown) { window.dbdKnown = true; if (!id) tell() } // the first answer says whether you are signed in
        if (id && id !== uid) {
          uid = id;
          const m = u.user_metadata || {};
          setTimeout(() => signedIn({ name: m.custom_claims?.global_name || m.full_name || m.nickname || m.name || m.preferred_username || 'Player', pic: m.avatar_url || m.picture || '' }));
        } else if (!id && uid) { uid = null; who = null; myCode = ''; tell(); ready = false; draw() }
      });
      await sb.auth.getSession(); // finishes the sign-in when you come back from Discord / Twitch
      if (/[?&](code|error)=/.test(location.search)) { // tidy the address and go back to the page you were on
        const back = sessionStorage.getItem('authback') || '#home'; sessionStorage.removeItem('authback');
        history.replaceState(null, '', location.pathname + back);
        dispatchEvent(new HashChangeEvent('hashchange'));
      }
    };
    document.head.appendChild(s);
    return;
  }

  // ---- Backend 2: name + password, stored encrypted in the bingo database under /acct ----------------------------------
  const DB = (window.relayCfg || ['https://dbd-bingo-e01a0-default-rtdb.firebaseio.com'])[0];
  const te = new TextEncoder(), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  let acct = null, key = null;
  try { acct = JSON.parse(raw('acct') || 'null') } catch { }
  const derive = async (name, pass) => {
    const n = name.trim().toLowerCase();
    const id = b64(await crypto.subtle.digest('SHA-256', te.encode('dbdacct|' + n + '|' + pass))).replace(/[^a-z0-9]/gi, '').slice(0, 32);
    const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: te.encode('dbdbuilds:' + n), iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    return { id, k, raw: b64(await crypto.subtle.exportKey('raw', k)) };
  };
  const seal = async o => { const iv = crypto.getRandomValues(new Uint8Array(12)), d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(o))); return b64(iv) + '.' + b64(d) };
  const open = async s => { const [iv, d] = s.split('.'); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, key, unb64(d)))) };
  const url = id => `${DB}/acct/${id}.json`;
  const get = async id => { const r = await fetch(url(id), { cache: 'no-store' }); if (!r.ok) throw r.status; return r.json() };
  const put = async (id, v) => { const r = await fetch(url(id), { method: 'PUT', body: JSON.stringify(v), keepalive: v.length < 60000 }); if (!r.ok) throw r.status };
  let fetched; // what the server held at login, so load() doesn't fetch it twice
  be = {
    providers: null,
    openLogin: () => { msg(''); dlg.showModal(); dlg.querySelector('[name=n]').focus() },
    signOut: async () => { acct = key = null; del0.call(localStorage, 'acct') },
    load: async () => { const v = fetched !== undefined ? fetched : await get(acct.id); fetched = undefined; return v == null ? null : open(v) },
    save: async o => put(acct.id, await seal(o))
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
      acct = { name, id: d.id, k: d.raw }; set0.call(localStorage, 'acct', JSON.stringify(acct));
      fetched = have; dlg.close(); f.reset(); msg('');
      await signedIn({ name });
    } catch (err) { key = null; msg('Couldn’t reach the save server. Check your connection and try again.', 1); console.warn(err) }
    finally { f.querySelectorAll('button').forEach(b => b.disabled = false) }
  });
  draw();
  if (acct) (async () => { try { key = await crypto.subtle.importKey('raw', unb64(acct.k), 'AES-GCM', false, ['encrypt', 'decrypt']) } catch { return } signedIn({ name: acct.name }) })();
})();
