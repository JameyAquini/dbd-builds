{
// Picture fingerprints, so a changed picture is never shown from an old copy
const vers={"addons-0": "c5490165", "addons-1": "0a4e4c31", "addons-10": "887c76d9", "addons-11": "aefd2153", "addons-12": "13ee9563", "addons-13": "a085517d", "addons-14": "bb690e11", "addons-15": "b4e7da45", "addons-2": "780e6353", "addons-3": "7c7c6886", "addons-4": "402500c7", "addons-5": "b1be95a0", "addons-6": "bfff045f", "addons-7": "8db27f02", "addons-8": "258e2d1f", "addons-9": "9c547987", "bingo-back": "eaedc8d3", "bingo-front": "7e0e1f68", "bodyguard-back": "2d343c30", "bodyguard-front": "23c16887", "grades": "c06fc066", "hardcore-back": "ee070520", "hardcore-front": "1a1e5661", "ic-bp": "f5c1d485", "ic-crow": "75a22490", "ic-gen": "5bec239f", "ic-pup": "017859fb", "ic-shard": "02a7e8d7", "killers-hero": "6953d7c2", "killers": "e4e53f39", "perks": "474f8b5e", "shrine": "91e2dffe", "survivors": "98b086ab"},ver=f=>vers[f]?'?v='+vers[f]:'';
// Build styles. Builds themselves live in builds.js
const cats={Meta:'Meta',Chase:'Chase',Heal:'Healing',Gen:'Gen Rush',Save:'Saves',Solo:'Solo Queue',Troll:'Troll'},kcats={Meta:'Meta',Chase:'Chase',Gen:'Gen slowdown',Info:'Auras and tracking',Stealth:'Stealth',Hex:'Hex',Heal:'Healing slowdown',Hook:'Hooks and carrying',Endgame:'Endgame'};
const slug=n=>norm(n).replace(/[^a-z]+/g,'-'),kall=Object.entries(kbuilds).flatMap(([k,l])=>l.map(b=>[b[0],b[1],b[4],b[2],b[3],k])),blist={s:builds,k:kall};
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'‘]/g,'');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const perks=Object.keys(info),press=(id,v)=>[...$(id).children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v));
// Old perk names still work: was = the names a perk used to have, now = today's name, aka = everything to search by
const was=p=>Object.keys(renamed).filter(o=>renamed[o]==p&&!o.includes(' / ')),now=p=>renamed[p]||p,spelt={'Barbecue & Chili':'Barbecue & Chilli BBQ','Hex: Blood Favor':'Hex: Blood Favour'},aka=p=>[p,...was(p),spelt[p]||''].join(' ');
// Pictures are cells of big sheets
const files={perk:'perks',char:'killers',surv:'survivors',...Object.fromEntries([...Array(16).keys()].map(n=>['add'+n,'addons-'+n]))};
document.head.append(Object.assign(document.createElement('style'),{textContent:Object.entries(sheets).map(([k,[c,r]])=>`.${k}{background-size:${c*100}% ${r*100}%}`).join('')+Object.entries(files).map(([k,f])=>`.${k}{background-image:url(${f}.webp${ver(f)})}`).join('')}));
const pos=(k,i)=>{const [c,r]=sheets[k];i%=c*r;return `${i%c/(c-1)*100}% ${Math.floor(i/c)/(r-1)*100}%`};
const sp=(k,i)=>`<i class="sp ${k}${k=='add'?' add'+(i>>6):''}" style="background-position:${pos(k,i)}"></i>`,pk=p=>sp('perk',info[p][2+1]);
const gear=[...Object.values(killers).flat(),...items.flat(2)],gi=(n,l=gear)=>l.find(x=>x[0]==n);
// Add-on and item tips are looked up by their place in the sheet, since names repeat between killers
const gown=Object.fromEntries([...Object.entries(killers).flatMap(([k,l])=>l.map(x=>[x[2],[x,x[0]=='Blight Serum'?'Any killer':k]])),...items.flatMap(t=>t.flatMap((l,i)=>l.map(x=>[x[2],[x,i?'Survivor add-on':'Survivor item']])))]);
const adb=x=>`<button data-a="${x[2]}" aria-label="${esc(x[0])}">${ad(x)}</button>`;
const ad=x=>x[2]?sp('add',x[2]):`<i class="letter" aria-hidden="true">${esc(x[0].replace(/[^A-Za-z]/g,'')[0])}</i>`;
const face=n=>sp('char',kface[n]);
// Portrait for a banner: sized so the head fits and the shoulders run into the corner
const bust=(k,i)=>{const [t,b,e]=fits[k][i],r=Math.max(e,.75),s=1/(b-t+.06);return sp(k,i).replace('class="sp','class="bust sp').replace('style="',`style="--s:${s.toFixed(3)};--y:${((.05-t)*s).toFixed(3)};--x:${((r-1)*s).toFixed(3)};`)};
const st=l=>l.map((h,i)=>h.replace(/^<(\w+)/,`<$1 style="--i:${Math.min(i,14)}"`)).join('');
const svg=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,I={dice:svg('<g stroke="none" fill="currentColor" fill-rule="evenodd"><path transform="rotate(14 12 12)" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm.800 3.200a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm8.400 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM12 10.300a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm-4.200 4.100a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm8.400 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z"/></g>').replace('class="ic','class="ic dice'),again:svg('<path d="M20 11a8 8 0 0 0-14.300-4L3 9.500M3 4v5.500h5.500M4 13a8 8 0 0 0 14.300 4l2.700-2.500M21 20v-5.500h-5.500"/>'),lock:svg('<rect x="5" y="11" width="14" height="9.500" rx="2" fill="currentColor"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>'),free:svg('<rect x="5" y="11" width="14" height="9.500" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 7.600-1.700"/>'),undo:svg('<path d="M8 5 3.500 9.500 8 14M4 9.500h10a5.500 5.500 0 0 1 0 11h-3"/>'),copy:svg('<rect x="9" y="9" width="11.500" height="11.500" rx="2"/><path d="M5.500 15H4.500a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1H14a1 1 0 0 1 1 1v1"/>'),pic:svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),pen:svg('<path d="m4 20 1-4.500L16.500 4 20 7.500 8.500 19 4 20ZM14 6.500l3.500 3.500"/>'),bin:svg('<path d="M4 6.500h16M9 6.500V4h6v2.500M6.500 6.500 7.500 20h9l1-13.500M10 10.500v6M14 10.500v6"/>'),tick:svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),plus:svg('<path d="M12 5v14M5 12h14"/>'),heart:svg('<path d="M12 20S3.500 15 3.500 9.200A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2.200C20.500 15 12 20 12 20Z"/>')};
// Saved builds stay in this browser. A build is [name, perks, styles, item and add-ons, tip, killer, survivor, id]; the last two only on builds you made or generated
const bkey=b=>b[7]||(b[5]||'s')+'|'+b[0],okb=b=>Array.isArray(b)&&typeof b[0]=='string'&&Array.isArray(b[1])&&b[1].length>0&&b[1].length<5&&b[1].every(p=>info[p])&&Array.isArray(b[2])&&Array.isArray(b[3])&&b[3].every(x=>gi(x))&&(!b[5]||killers[b[5]])&&(!b[6]||b[6]in sface);
let mine=[];try{mine=JSON.parse(localStorage.getItem('mybuilds')||'[]').map(b=>Array.isArray(b?.[1])?[b[0],b[1].map(now),...b.slice(2)]:b).filter(okb)}catch{}
const mycount=()=>{$('mylink').innerHTML=`${svg('<path d="M12 5v14M5 12h14"/>')}Make a build`};mycount();
$('mylink').addEventListener('click',e=>{e.preventDefault();mtab='mine';const go=()=>document.querySelector(`#v-my-builds [data-make="${side}"]`)?.click();if(location.hash=='#my-builds'){fdraw(true);setTimeout(go,60)}else{location.hash='#my-builds';setTimeout(go,120)}});
const keepAll=()=>{mycount();try{localStorage.setItem('mybuilds',JSON.stringify(mine));return true}catch{toast('This browser would not save it');return false}};
const kept=k=>mine.some(b=>bkey(b)==k),heart=b=>{const k=bkey(b),y=kept(k);return `<button data-save="${esc(k)}" aria-pressed="${y}" aria-label="Save ${esc(b[0])}" title="${y?'Remove from My builds':'Save to My builds'}">${I.heart}</button>`};
const gone={},byKey=k=>mine.find(b=>bkey(b)==k)||gone[k]||fbuilds.find(b=>bkey(b)==k)||cmbuilds.find(b=>bkey(b)==k)||builds.find(b=>bkey(b)==k)||kall.find(b=>bkey(b)==k);
const keep=(b,k=bkey(b))=>{if(kept(k)){gone[k]=mine.find(x=>bkey(x)==k);mine=mine.filter(x=>bkey(x)!=k);if(keepAll())toast('Removed from My builds')}else{mine=[b,...mine];if(keepAll())toast('Saved to My builds')}
 document.querySelectorAll('[data-save]').forEach(x=>{if(x.dataset.save==k){x.setAttribute('aria-pressed',kept(k));x.title=kept(k)?'Remove from My builds':'Save to My builds'}})};
let mside='';
const own=()=>mine.filter(b=>/^[mg]\|/.test(bkey(b))),mdraw=()=>{const of=v=>own().filter(b=>!v||(v=='k')==!!b[5]),l=of(mside);$('mside').innerHTML=[['','All'],['s','Survivor'],['k','Killer']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==mside}">${t}<small>${of(v).length}</small></button>`).join('');
 $('mine').innerHTML=st(l.map(b=>card(b,'','mine')))||`<div class="none">${own().length?'None of that kind yet.':'No builds yet. Make your own and it shows up here.'}</div>`};
// Builds
let side='s',cat='',bk='',sk='';
const card=(b,q,solo)=>{const [n,ps,,k,tip,who]=b,my=solo=='mine',oth=solo=='others',kc=!!who,g=k.map(x=>gi(x,kc?killers[who]:gear));return `<article>${my?'':`<div class="keep"><button data-pic="${esc(bkey(b))}" aria-label="Share ${esc(n)} as a picture" title="Share as a picture">${I.pic}</button></div>`}${who&&(!solo||my||oth)?`<a class="by" href="#builds/${slug(who)}">${esc(who)}</a>`:''}${!who&&(my||oth)?`<span class="by sv">Survivor</span>`:''}<h3>${esc(n)}</h3><p class="meta">${esc(tip)}</p><div class="set">${ps.map(p=>`<button data-p="${esc(p)}"${q&&norm(aka(p)).includes(q)?' class="hit"':''}>${pk(p)}${esc(p.split(' / ')[0].replace('Scourge Hook: ','').replace('Thanato','Thanato\u00ad'))}</button>`).join('')}${'<span class="pno" aria-hidden="true"><i></i></span>'.repeat(Math.max(0,4-ps.length))}</div><div class="kit">${g.length?g.map(adb).join(''):'<i class="no"></i>'.repeat(3)}<p>${kc?`<b>Add-ons</b>${k.map(esc).join(', ')||'Any will do'}`:g.length?`<b>${esc(k[0])}</b>${k.slice(1).map(esc).join(', ')||'No add-ons'}`:'<b>No item</b>Any will do'}</p></div>${my?`<div class="mfoot">${cmCan(b)?`<button class="vsw" data-vis="${esc(bkey(b))}" role="switch" aria-checked="${cmpub.has(bkey(b))}" aria-pressed="${cmpub.has(bkey(b))}" title="${cmpub.has(bkey(b))?'Everyone can see this in Community builds':'Only you can see this'}"><i></i><span>${cmpub.has(bkey(b))?'Public':'Private'}</span></button>`:'<span class="vsw off">Private</span>'}<span class="mico">${cmpub.has(bkey(b))?`<a class="ib" href="#b/${cmpub.get(bkey(b))}" title="View its page" aria-label="View its page"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>`:''}<button class="ib" data-edit="${esc(bkey(b))}" title="Edit" aria-label="Edit">${I.pen}</button><button class="ib" data-pic="${esc(bkey(b))}" title="Share as a picture" aria-label="Share as a picture">${I.pic}</button><button class="ib del" data-drop="${esc(bkey(b))}" title="Remove" aria-label="Remove">${I.bin}</button></span></div>`:''}</article>`};
const kf=n=>`<a class="face" href="#builds/${slug(n)}">${face(n)}<b>${esc(n)}</b></a>`;
const sf=n=>`<a class="face sv" href="#builds/${slug(n)}">${sp('surv',sface[n])}<b>${esc(n)}</b></a>`,ownP=n=>perks.filter(p=>info[p][0]==n);
let limit=36,reel='';
// One build per killer, newest killer first, then everybody's second build, and so on
let kmix;const kmixed=()=>kmix=Object.keys(kface).reverse().flatMap(k=>kall.filter(b=>b[5]==k).map((b,i)=>[i,b])).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);kmixed();
const trip=(n,l)=>`<div class="trip">${l.map(p=>`<div>${pk(p)}<span><b>${esc(p)}</b><p>${esc(info[p][2])}</p></span></div>`).join('')}</div>`;
// Community builds sit in the same grid as the site's own, one in every few cards, and have their own filter
let cmAll=[],cmAllAt=0;const cmAllLoad=async(force)=>{if(!window.dbdCom||!window.dbdReady||!force&&Date.now()-cmAllAt<6e4)return;cmAllAt=Date.now();try{const L=[];for(const r of['s','k'])L.push(...await dbdCom.list({role:r,sort:'top',size:120}));cmAll=L.map(cmclean).filter(Boolean);cmAll.forEach(c=>{if(!cmbuilds.some(x=>bkey(x)==bkey(c.b)))cmbuilds=[...cmbuilds,c.b]});if(!$('v-builds').hidden)draw()}catch(e){console.warn(e)}};
addEventListener('dbdready',()=>cmAllLoad(true));
const draw=more=>{if(more!==1)limit=36;const q=norm($('q').value.trim()),kill=side=='k',one=bk||sk,own=one?ownP(one):[],uses=b=>b[1].filter(p=>own.includes(p)).length,all=bk?kall.filter(b=>b[5]==bk):sk?builds.filter(uses).sort((a,b)=>uses(b)-uses(a)):kill?kmix:builds;press('bside',side);
 const hitQ=b=>!q||[b[0],b[5]||'',...b[1].map(aka),...b[3]].some(x=>norm(x).includes(q)),cmSide=sk?[]:cmAll.filter(c=>!!c.b[5]==kill&&(!bk||c.b[5]==bk)),cmL=cmSide.filter(c=>(!cat||cat=='__c'||(c.b[2]||[]).includes(cat))&&(hitQ(c.b)||q&&norm(c.author).includes(q))).map(c=>({cm:c}));
 const site=cat=='__c'?[]:all.filter(b=>(!cat||b[2].includes(cat))&&hitQ(b)),l=cat=='__c'?cmL:site.reduce((o,b,i)=>{o.push(b);if(i%4==1&&cmL.length>o.cmi)o.push(cmL[o.cmi++]);return o},Object.assign([],{cmi:0}));if(cat!='__c')l.push(...cmL.slice(l.cmi));const who=one?[]:Object.keys(kill?kface:sface).reverse().filter(n=>norm(n).includes(q));
 // the row of characters is only redrawn when it changes, so it keeps its place
 const now=side+q+one;$('sreel').hidden=!who.length;if(now!=reel){reel=now;$('sreel').innerHTML=who.map(kill?kf:sf).join('');$('sreel').scrollLeft=0;$('sreel').setAttribute('aria-label',kill?'Killers':'Survivors')}
 $('khead').hidden=!one;if(one)$('khead').innerHTML=`<div class="bio ${sk?'sv':''}"><div><a href="#builds" class="back">← All ${sk?'survivors':'killers'}</a><h2>${esc(one)}</h2></div>${sk?bust('surv',sface[sk]):bust('char',kface[bk])}</div>${trip(one,own)}${bk?`<details class="box2"><summary>All ${killers[bk].length} add-ons</summary><div class="adds">${killers[bk].map(a=>`<div>${ad(a)}<span>${esc(a[0])}<small>${rare[a[1]]||''}</small><em>${esc(a[3])}</em></span></div>`).join('')}</div></details>`:''}<h2 class="uses">${sk?`Builds with ${esc(sk)}’s perks`:`Builds for ${esc(bk.replace('The ','the '))}`}</h2>`;
 $('n').textContent=l.length+(l.length==1?' build':' builds');
 $('grid').innerHTML=st(l.slice(0,limit).map(b=>b.cm?cmcard(b.cm):card(b,q,!!bk)))||'<div class="none">No builds match that search.<br><button class="go" id="reset">Show all builds</button></div>';
 $('more').hidden=l.length<=limit;$('more').textContent=`Show more (${l.length-limit} left)`;
 // the menu lists survivor styles or killer types, whichever side is showing
 const C=kill?kcats:cats;$('cat').innerHTML=[['','All builds'],['__c','Community builds'],...Object.entries(C)].map(([c,t])=>[c,t,c=='__c'?cmSide.length:all.filter(b=>!c||b[2].includes(c)).length+(c?0:cmSide.length)]).filter(x=>x[2]||x[0]==cat).map(([c,t,n])=>`<option value="${c}">${t} (${n})</option>`).join('');$('cat').value=cat;$('cat').setAttribute('aria-label',kill?'Killer build type':'Survivor build style')};
$('more').onclick=()=>{const n=limit;limit+=36;draw(1);$('grid').children[n]?.querySelector('button')?.focus({preventScroll:true})};
$('q').oninput=()=>draw();
const toB=()=>{if(location.hash!='#builds')location.hash='builds'};
$('bside').onclick=e=>{const v=e.target.dataset.v;if(v){side=v;cat='';$('q').value='';bk=sk='';toB();draw()}};
const chip=(id,key,set)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b){const v=b.dataset[key];set(v);$(id).querySelector(`[data-${key}="${v}"]`).focus({preventScroll:true})}};
$('cat').onchange=e=>{cat=e.target.value;draw()};
$('grid').onclick=e=>{if(e.target.id=='reset'){cat='';$('q').value='';draw()}};
const pick=p=>{side=info[p][1];cat='';bk=sk='';$('q').value=p.split(' / ')[0];draw();$('who').close();toB();scrollTo(0,0)};
// Perks
let ps='';
const prow=p=>`<button data-p="${esc(p)}">${pk(p)}<span>${esc(p)}<small>${esc(info[p][0])}</small></span></button>`;
const plist=()=>{const q=norm($('pq').value.trim()),of=k=>perks.filter(p=>info[p][1]==k&&(!q||[aka(p),info[p][0],info[p][2]].some(x=>norm(x).includes(q)))).sort((a,b)=>a.localeCompare(b)),l={k:of('k'),s:of('s')};
 $('pside').innerHTML=[['','All',l.k.length+l.s.length],['k','Killer',l.k.length],['s','Survivor',l.s.length]].map(([k,t,n])=>`<button data-k="${k}" aria-pressed="${k==ps}">${t}<small>${n}</small></button>`).join('');
 $('perklist').innerHTML=[['k','Killer perks'],['s','Survivor perks']].map(([k,t])=>l[k].length&&(!ps||ps==k)?`<h2>${t}</h2><div class="plist">${l[k].map(prow).join('')}</div>`:'').join('')||'<div class="none">No perk matches that search.</div>'};
$('pq').oninput=plist;chip('pside','k',v=>{ps=v;plist();scrollTo(0,0)});
// Characters
const rare={c:'Common',u:'Uncommon',r:'Rare',v:'Very rare',i:'Iridescent',e:'Event'};
const open=n=>{const k=n in kface,own=perks.filter(p=>info[p][0]==n);
 $('who').innerHTML=`<button class="x" aria-label="Close" autofocus>✕</button><div class="bio ${k?'':'sv'}"><h2>${esc(n)}</h2>${face(n)}</div><div class="inner">${own.length?`<h3>Perks</h3><div class="plist">${own.map(p=>`<button data-p="${esc(p)}">${pk(p)}<span>${esc(p)}</span></button>`).join('')}</div>`:''}${k?`<h3>Add-ons</h3><div class="adds">${killers[n].map(a=>`<div>${ad(a)}<span>${esc(a[0])}<small>${rare[a[1]]}</small><em>${esc(a[3])}</em></span></div>`).join('')}</div>`:''}</div>`;
 $('who').setAttribute('aria-label',n);$('who').showModal();$('who').scrollTop=0};
$('who').onclick=e=>{if(e.target==$('who')||e.target.closest('.x'))$('who').close()};$('who').onclose=()=>hide();
$('who').addEventListener('scroll',()=>cur&&hide());
// Shrine: the four perks and the reset time live in shrine.json, which is refreshed after every reset
let shrine=[],shrineEnd=0,looked=0;const week=6048e5;
const setShrine=d=>{const l=(d.perks||[]).map(now).filter(p=>info[p]),e=Date.parse(d.end);if(l.length!=4||!e||e<shrineEnd)return;shrineEnd=e;if(l.join()==shrine.join())return;shrine=l;
 $('hshrine').innerHTML=l.map(p=>`<button data-p="${esc(p)}">${pk(p)}${esc(p)}</button>`).join('');
 $('shrineperks').innerHTML=l.map(p=>`<button class="pk" data-p="${esc(p)}">${pk(p)}<b>${esc(p)}</b>${esc(info[p][0])}<span class="cost"><img src="ic-shard.webp?v=02a7e8d7" alt="" width="22" height="24">2,000 shards</span></button>`).join('')};
setShrine({perks:['Last Stand','Distortion','Hex: Overture of Doom','Surge'],end:'2027-01-05T15:00:00Z'});
const loadShrine=()=>{looked=Date.now();fetch('shrine.json?t='+looked,{cache:'no-store'}).then(r=>r.ok?r.json():0).then(d=>{if(d){setShrine(d);tick()}}).catch(()=>{})};
const clocks=[...document.querySelectorAll('[data-count]')];clocks.forEach(c=>c.innerHTML=['days','hours','mins','secs'].map(u=>`<div><b></b>${u}</div>`).join(''));
const tick=()=>{const n=Date.now();let e=shrineEnd;while(e<=n)e+=week;const t=Math.floor((e-n)/1e3),v=[t/86400,t/3600%24,t/60%60,t%60].map(x=>String(Math.floor(x)).padStart(2,'0')),old=n>=shrineEnd;
 if(old&&n-looked>6e4)loadShrine();
 $('stale').hidden=!old;$('sh').textContent=old?'Last week’s perks':'This week’s perks';document.querySelector('#v-home .head h2').textContent=old?'Last week’s shrine':'This week’s shrine';
 clocks.forEach(c=>c.querySelectorAll('b').forEach((b,i)=>{if(b.textContent!=v[i]){b.textContent=v[i];b.className='';void b.offsetWidth;b.className='t'}}))};
tick();setInterval(tick,1000);loadShrine();
// Codes
// They live in codes.json: [code, reward, last day as yyyy-mm-dd or blank]. Dated codes disappear once their last day is over
let codes=[],codeState='Loading codes…';
const left=c=>c[2]?(new Date(c[2]+'T23:59:59')-new Date())/864e5:1e9,live=()=>codes.filter(c=>left(c)>0),day=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
// Grouped: codes with a last day first, then the rest, then the long run of flag charms and badges
const ends=c=>{const d=Math.ceil(left(c)-1);return d<=0?'Last day':d==1?'Ends tomorrow':d<14?`${d} days left`:'Until '+day(c[2])},flag=c=>/ flag (charm|badge)$/i.test(c[1]);
const crow=c=>`<button class="code" data-code="${esc(c[0])}" aria-label="Copy ${esc(c[0])}, ${esc(c[1])}"><span><b>${esc(flag(c)?c[1].replace(/ flag /i,' '):c[1])}</b><code>${esc(c[0])}</code>${c[2]?`<small${left(c)<7?' class="soon"':''}>${ends(c)}</small>`:''}</span>${I.copy}</button>`;
const clist=()=>{const q=$('cq').value.trim().toLowerCase(),all=live(),l=all.filter(c=>(c[0]+' '+c[1]).toLowerCase().includes(q)).sort((a,b)=>left(a)-left(b));
 $('ccount').textContent=!codes.length?'':q?`${l.length} of ${all.length} codes`:`${all.length} active codes`;
 $('codelist').innerHTML=[['Limited time',c=>c[2]],['No end date',c=>!c[2]&&!flag(c)],['Pride flags',c=>!c[2]&&flag(c)]].map(([t,f])=>[t,l.filter(f)]).filter(x=>x[1].length).map(([t,x])=>`<h2>${t}<small>${x.length}</small></h2><div class="codes">${x.map(crow).join('')}</div>`).join('')||`<div class="none">${codes.length?'No codes match that search.':codeState}</div>`;
 $('tc').textContent=codes.length?`${live().length} active codes for charms, banners and Bloodpoints.`:'Active codes for charms, banners and Bloodpoints.'};
$('cq').oninput=clist;
fetch('codes.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(l=>{codes=l.filter(c=>Array.isArray(c)&&/^[A-Z0-9]{2,30}$/.test(c[0])&&typeof c[1]=='string'&&/^(\d{4}-\d\d-\d\d)?$/.test(c[2]||''));clist();window.nsoon?.()}).catch(()=>{codeState='The codes couldn’t load. Refresh the page to try again.';clist()});
$('codelist').onclick=async e=>{const b=e.target.closest('[data-code]');if(!b)return;const c=b.dataset.code;try{await navigator.clipboard.writeText(c);b.classList.add('ok');b.lastElementChild.outerHTML=I.tick;setTimeout(()=>{b.classList.remove('ok');b.lastElementChild.outerHTML=I.copy},1800);toast(c+' copied')}catch{toast('Copy failed. The code is '+c)}};
let tm;const toast=(m,undo)=>{$('toast').textContent=m;if(undo){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{undo();$('toast').className=''};$('toast').append(b)}$('toast').className='on';clearTimeout(tm);tm=setTimeout(()=>$('toast').className='',undo?7000:2400)};
// Generator. Slots: c survivor, m killer or item, a0-a1 add-ons, p0-p3 perks
let gen=null,reels=[],past=[],slotk='';
const any=(l,not=[])=>{const a=l.filter(x=>!not.includes(x));return a[Math.random()*a.length|0]},locked=k=>gen.lock.includes(k),isK=(g=gen)=>g.role=='k';
const weigh=(l,f)=>{let t=0;const w=l.map(x=>t+=f(x)),r=Math.random()*t;return t?l[w.findIndex(x=>x>r)]:any(l)};
const mains=(g=gen)=>isK(g)?Object.keys(killers):items.flatMap(i=>i[0].map(x=>x[0])),addl=(g=gen)=>!g.main?[]:isK(g)?killers[g.main]:items.find(i=>gi(g.main,i[0]))[1],adds=(g=gen)=>addl(g).map(x=>x[0]),pool=(g=gen)=>perks.filter(p=>info[p][1]==g.role&&(!g.ok||g.ok(p))).sort((a,b)=>a.localeCompare(b));
// "Works together" leans on the builds list: this killer's builds (or the chosen survivor style) first, then perks often seen beside the ones already picked
const near=b=>isK()?b[5]==gen.main?6:.05:!gen.style||b[2].includes(gen.style)?1:.01,tires=p=>p!='Adrenaline'&&/Exhausts you|you Exhausted for/.test(info[p][2]);
// Things that turned up in the last few rolls are less likely to come straight back
let lately=[];const seenn=x=>1/(1+1.6*lately.filter(l=>l.includes(x)).length);
// Some perks only work with, or only without, a certain kind of item
const kind=x=>['med','tool','light','map','key','fog','fire'][items.findIndex(t=>gi(x,t[0]))],suits=x=>{const k=kind(x),h=p=>gen.perks.includes(p);return !(h('Autodidact')&&k=='med')&&!(h('Champion of Light')&&k!='light')&&!(h('Change of Plan')&&k!='tool')};
const pickMain=not=>{const l=mains().filter(x=>x!=not);return isK()||!gen.fit?any(l):weigh(l,x=>suits(x)?builds.reduce((n,b)=>n+(b[3][0]==x?near(b)*(.05+b[1].filter(p=>gen.perks.includes(p)).length**2):0),0)**.8*seenn(x):0)};
const pickAdd=not=>{const l=adds().filter(x=>!not.includes(x));return gen.fit?weigh(l,x=>.02+blist[gen.role].reduce((n,b)=>n+((!isK()||b[5]==gen.main)&&b[3].includes(x)?near(b):0),0)**.8*seenn(x)):any(l)};
const pickPerk=not=>{const l=pool().filter(p=>!not.includes(p));if(!gen.fit)return any(l);const have=gen.perks.filter(Boolean),s={},tr=have.some(tires);
 for(const b of blist[gen.role]){const w=near(b)*(isK()||!have.length?1:.12)*(1+(isK()?5:14)*b[1].filter(p=>have.includes(p)).length);for(const p of b[1])s[p]=(s[p]||0)+w}
 // the first perk is close to an even draw from the style, the rest follow what suits it
 return weigh(l,p=>tr&&tires(p)||(s[p]||0)<(have.length?.3:.9)?0:s[p]**(have.length?1:.35)*seenn(p))};
const rollAdds=()=>{for(const i of[0,1])if(!locked('a'+i)||!adds().includes(gen.adds[i])){gen.lock=gen.lock.filter(k=>k!='a'+i);gen.adds[i]=null}for(const i of[0,1])gen.adds[i]??=pickAdd(gen.adds)||null};
const rollPerks=()=>{for(let i=0;i<4;i++)if(!locked('p'+i))gen.perks[i]=null;for(let i=0;i<4;i++)gen.perks[i]??=pickPerk(gen.perks)};
const save=()=>{past.push(JSON.stringify(gen));if(past.length>30)past.shift()};
const rollAll=()=>{if(gen.main)lately=[[...gen.perks,...gen.adds,gen.main],...lately].slice(0,6);if(!locked('c'))gen.ch=any(Object.keys(sface),[gen.ch]);if(!isK())rollPerks();if(!locked('m'))gen.main=pickMain(gen.main);rollAdds();if(isK())rollPerks()};
const fresh=role=>{gen={role,fit:gen?gen.fit:true,style:'Chase',main:null,ch:null,adds:[],perks:[],lock:[]};rollAll()};
const slot=(k,art,n,sub,p='')=>`<div class="slot s-${k[0]=='c'||k=='m'&&isK()?`${k} who${k=='c'?' sv':''}`:k[0]}${locked(k)?' locked':''}"><button class="hold" data-pick="${k}" data-slot="${k}" aria-haspopup="dialog">${art}<span><b>${esc(n)}</b><small>${esc(sub)}</small>${p&&`<em>${esc(info[p]?.[2]||p)}</em>`}</span></button><div class="acts"><button data-l="${k}" aria-pressed="${locked(k)}" aria-label="Lock ${esc(n)}" title="${locked(k)?'Unlock':'Lock'}">${locked(k)?I.lock:I.free}</button><button data-r="${k}" aria-label="Reroll ${esc(n)}" title="Reroll"${locked(k)?' disabled':''}>${I.again}</button></div></div>`;
const seg=(d,l,v,t)=>`<div class="seg" role="group" aria-label="${t}">${l.map(([x,n])=>`<button data-${d}="${x}" aria-pressed="${x==v}">${n}</button>`).join('')}</div>`;
const gdraw=msg=>{reels.forEach(clearInterval);reels=[];const g=gen,k=isK(),am=addl();
 $('gen').innerHTML=`<div class="gbar">${seg('role',[['k','Killer'],['s','Survivor']],g.role,'Role')}${seg('fit',[['1','Works together'],['0','Fully random']],g.fit?'1':'0','How perks are chosen')}<button class="go" data-roll>${I.dice}Roll build</button>${!k&&g.fit?`<div class="chips" role="group" aria-label="Style">${['Chase','Heal','Gen','Save','Solo','Troll'].map(c=>`<button data-style="${c}" aria-pressed="${c==g.style}">${cats[c]}</button>`).join('')}</div>`:''}</div>
<div class="lo">${k?slot('m',face(g.main),g.main,'Killer'):slot('c',sp('surv',sface[g.ch]),g.ch,'Survivor')}<div><div class="row g" style="--n:${k?2:3}">${k?'':slot('m',ad(gi(g.main)),g.main,'Item',gi(g.main)[3])}${g.adds.map((a,i)=>{const x=a&&gi(a,am);return x?slot('a'+i,ad(x),a,rare[x[1]],x[3]):`<div class="slot s-a off"><div class="hold"><i class="void"></i><span><b>No add-on</b><small>This item takes none</small></span></div></div>`}).join('')}</div>
<div class="row p" style="--n:4">${g.perks.map((p,i)=>slot('p'+i,pk(p),p,info[p][0],p)).join('')}</div></div></div>
<div class="done"><p role="status">${msg||'Click any part to change it.'}</p>${g.lock.length?`<button class="sm" data-act="clear">${I.free}Unlock all</button>`:''}<button class="sm" data-act="undo"${past.length?'':' disabled'}>${I.undo}Undo</button><button class="sm" data-act="copy">${I.copy}Copy text</button><button class="sm" data-act="pic">${I.pic}Share picture</button><button class="sm hs" data-act="save" data-save="${esc(bkey(current()))}" aria-pressed="${kept(bkey(current()))}">${I.heart}Save</button></div>`};
const current=()=>[(isK()?gen.main:gen.ch)+' build',[...gen.perks],[],isK()?[...gen.adds]:[gen.main,...gen.adds.filter(Boolean)],'Made in the generator.',isK()?gen.main:null,isK()?null:gen.ch,'g|'+[gen.main,isK()?'':gen.ch,...gen.adds,...gen.perks].join('|')];
// Slot-machine spin: flick through random pictures, then land on the real one
// Rerolls spin like a slot machine: icons scroll past and slow down, names scramble and then decode. Slots stop left to right
const glyph='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@<>/=+*?!',scram=(t,keep=0)=>[...t].map((c,j)=>j<keep||c==' '?c:glyph[Math.random()*glyph.length|0]).join('');
const unpin=x=>{x.style.height=x.style.overflow=''};
const decode=(x,t)=>{let k=0;const f=()=>{k+=Math.max(1,t.length/9|0);x.textContent=k>=t.length?t:scram(t,k);if(k<t.length)reels.push(setTimeout(f,28));else unpin(x)};f()};
const spin=keys=>{if(calm)return;keys.forEach((k,i)=>{const b=$('gen').querySelector(`[data-slot=${k}]`),el=b?.querySelector('.sp');if(!el)return;const kind=el.classList[1],[,rows]=sheets[kind]||[1,1],[xs,ys]=el.style.backgroundPosition.split(' ');
 const name=b.querySelector('b'),word=name?.textContent||'',row=Math.round(parseFloat(ys)/100*(rows-1)),P=v=>`${xs} ${(v/(rows-1)*100).toFixed(3)}%`,dur=900+i*140,from=row+Math.round(dur/55);
 // Hold the name at the height of the real one, so scrambled letters can't make the cards grow and shrink
 if(name){name.style.height=name.offsetHeight+'px';name.style.overflow='hidden'}
 b.classList.add('spinning');el.style.backgroundRepeat='repeat-y';
 // The sheet scrolls past like a reel strip: fast with a little motion blur, easing onto the right icon
 const a=el.animate([{backgroundPosition:P(from),filter:'blur(1.4px) brightness(1.15)'},{filter:'blur(.8px)',offset:.55},{backgroundPosition:P(row),filter:'none'}],{duration:dur,easing:'cubic-bezier(.1,.55,.18,1)'});
 let t0=performance.now();const mix=()=>{if(!el.isConnected||!b.classList.contains('spinning'))return;if(name){const done=(performance.now()-t0)/dur;name.textContent=done>.8?scram(word,Math.floor((done-.8)/.2*word.length)):scram(word)}reels.push(setTimeout(mix,55))};mix();
 a.onfinish=()=>{el.style.backgroundRepeat='';b.classList.remove('spinning');el.classList.remove('land');void el.offsetWidth;el.classList.add('land');if(name)decode(name,word)};
 a.oncancel=()=>{el.style.backgroundRepeat='';b.classList.remove('spinning');if(name){name.textContent=word;unpin(name)}}})};
const setp=(k,v)=>{const i=+k[1];if(k=='c')gen.ch=v||any(Object.keys(sface),[gen.ch]);else if(k=='m'){gen.main=v||pickMain(gen.main);rollAdds()}else{const l=k[0]=='a'?gen.adds:gen.perks,was=l[i];if(!v)l[i]=null;l[i]=v||(k[0]=='a'?pickAdd:pickPerk)([...l,was])}};
const free=()=>[isK()?null:'c','m','a0','a1','p0','p1','p2','p3'].filter(k=>k&&!locked(k));
const roll=()=>{save();rollAll();gdraw('New build rolled.');spin(free())};
$('gen').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const {role,fit,style,l,r,act,pick:pk1}=b.dataset;let q='';
 if('roll'in b.dataset){roll();q='[data-roll]'}
 else if(role){if(role!=gen.role){save();fresh(role);gdraw();spin(free())}q=`[data-role=${role}]`}
 else if(fit){if((fit=='1')!=gen.fit){save();gen.fit=fit=='1';rollAll();gdraw(gen.fit?'Perks now come from builds that suit each other.':'Anything can turn up now.');spin(free())}q=`[data-fit="${fit}"]`}
 else if(style!=null){if(style!=gen.style){save();gen.style=style;rollAll();gdraw();spin(free())}q=`[data-style="${style}"]`}
 else if(l){gen.lock=locked(l)?gen.lock.filter(x=>x!=l):[...gen.lock,l];gdraw(locked(l)?'Locked. It stays put when you roll.':'Unlocked.');q=`[data-l=${l}]`}
 else if(r){save();setp(r);gdraw('Rerolled.');spin(r=='m'?['m','a0','a1'].filter(k=>!locked(k)):[r]);q=`[data-r=${r}]`}
 else if(act=='undo'){gen=JSON.parse(past.pop());gdraw('Went back one step.');q=past.length?'[data-act=undo]':'[data-roll]'}
 else if(act=='clear'){gen.lock=[];gdraw('Everything is unlocked.');q='[data-roll]'}
 else if(act=='pic')share(current());
 else if(act=='save')keep(current());
 else if(act=='copy'){const t=`${isK()?`Killer: ${gen.main}`:`Survivor: ${gen.ch}\nItem: ${gen.main}`}\nAdd-ons: ${gen.adds.filter(Boolean).join(', ')||'none'}\nPerks: ${gen.perks.join(', ')}`;navigator.clipboard.writeText(t).then(()=>toast('Build copied'),()=>toast('Copy failed'))}
 else if(pk1)choose(pk1);
 if(q)$('gen').querySelector(q)?.focus({preventScroll:true})};
// Picker: every option for one slot, with pictures and search
let tgt=null;
const choose=(k,g=gen)=>{hide();slotk=k;tgt=g;$('pn').hidden=g==gen||k=='m'&&isK(g);$('ph').textContent={c:'Choose a survivor',m:isK(g)?'Choose a killer':'Choose an item',a:'Choose an add-on',p:'Choose a perk'}[k[0]];$('pf').value='';$('picker').showModal();fill();$('picker').scrollTop=0;if(matchMedia('(hover:hover)').matches)$('pf').focus()};
const fill=()=>{const g0=tgt,k=slotk,t=k[0],q=norm($('pf').value.trim()),faces=t=='c'||t=='m'&&isK(g0),now=t=='c'?g0.ch:t=='m'?g0.main:(t=='a'?g0.adds:g0.perks)[k[1]],used=t=='a'?g0.adds:t=='p'?g0.perks:[];
 const l=(t=='c'?Object.keys(sface).sort():t=='m'?mains(g0):t=='a'?adds(g0):pool(g0)).filter(x=>(x==now||!used.includes(x))&&(!q||norm((t=='p'?aka(x):x)+' '+(t=='p'?info[x][0]+info[x][2]:faces?'':(y=>y?rare[y[1]]+y[3]:'')(gi(x,t=='a'?addl(g0):gear)))).includes(q))).sort((a,b)=>q&&t=='p'?norm(aka(b)).includes(q)-norm(aka(a)).includes(q):0);
 $('pl').className=faces?'f':'';const evs=x=>!faces&&t!='p'&&(t=='a'?gi(x,addl(g0)):gi(x))[1]=='e',fe=l.sort((a,b)=>evs(a)-evs(b)).find(evs);
 $('pl').innerHTML=l.map(x=>{const g=t=='a'?gi(x,addl(g0)):t=='m'&&!isK(g0)?gi(x):0;return `${x==fe?`<h3>Event ${t=='a'?'add-ons':'items'}</h3>`:''}<button data-v="${esc(x)}"${x==now?' aria-current="true"':''}>${t=='c'?sp('surv',sface[x]):faces?face(x):t=='p'?pk(x):ad(g)}<span><b>${esc(x)}</b>${t=='p'?`<small>${esc(info[x][0])}</small><p>${esc(info[x][2])}</p>`:g?`<small>${rare[g[1]]}</small><p>${esc(g[3])}</p>`:''}</span></button>`}).join('')||'<p>Nothing matches that search.</p>'};
$('pf').oninput=fill;$('px').onclick=()=>$('picker').close();
$('picker').onclick=e=>{const b=e.target.closest('[data-v]');if(e.target==$('picker'))$('picker').close();if(b&&tgt!=gen){(tgt.ok?hset:eset)(slotk,b.dataset.v||null)}else if(b){save();setp(slotk,b.dataset.v);$('picker').close();gdraw('Updated.');$('gen').querySelector(`[data-pick=${slotk}]`).focus({preventScroll:true})}};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='r'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!$('v-generator').hidden&&!document.querySelector('dialog[open]'))roll()});
fresh('k');gdraw();
// Share picture: draws a build on a 1200 x 630 card. Sheets are fetched as files so the canvas may be exported
const bits={},sheet=k=>bits[k]??=fetch(files[k]+'.webp'+ver(files[k])).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>createImageBitmap(b)).catch(e=>{delete bits[k];throw e});
let pblob=null,pname='';
const share=async b=>{hide();const [n,ps,,k,,who,ch]=b,c=document.createElement('canvas'),x=c.getContext('2d'),css=getComputedStyle(document.documentElement),v=i=>css.getPropertyValue(i).trim();c.width=1200;c.height=630;pblob=null;
 $('pimg').hidden=true;$('pwait').hidden=false;$('pwait').textContent='Drawing your picture…';$('pcopy').disabled=$('psave').disabled=true;$('pic').showModal();
 try{const sv=ch||ps.map(p=>info[p][0]).find(o=>o in sface),kind=who?'char':'surv',i=who?kface[who]:sface[sv];
  await Promise.all(['800 60px "Barlow Condensed"','600 21px Barlow','700 21px Barlow'].map(f=>document.fonts?.load(f).catch(()=>{})));
  const [P,A,F]=await Promise.all([sheet('perk'),Promise.all(k.map(a=>{const g=gi(a,who?killers[who]:gear)[2];return g?sheet('add'+(g>>6)):0})),sheet(kind)]);
  const cell=(im,key,i,X,Y,s)=>{const [cs]=sheets[key],z=im.width/cs;x.drawImage(im,i%cs*z,Math.floor(i/cs)*z,z,z,X,Y,s,s)};
  x.fillStyle=v('--bg');x.fillRect(0,0,1200,630);let g=x.createRadialGradient(215,290,20,215,290,460);g.addColorStop(0,v(who?'--red':'--blue'));g.addColorStop(1,v('--bg'));x.fillStyle=g;x.fillRect(0,0,1200,630);
  x.imageSmoothingQuality='high';if(i!=null){const pc=document.createElement('canvas'),y=pc.getContext('2d'),[cs]=sheets[kind],z=F.width/cs;pc.width=pc.height=520;y.imageSmoothingQuality='high';y.drawImage(F,i%cs*z,Math.floor(i/cs)*z,z,z,0,0,520,520);y.globalCompositeOperation='destination-in';let m=y.createLinearGradient(0,0,520,0);m.addColorStop(0,'#000');m.addColorStop(.84,'#000');m.addColorStop(.97,'#0000');y.fillStyle=m;y.fillRect(0,0,520,520);x.drawImage(pc,-45,60)}
  g=x.createLinearGradient(0,420,0,630);g.addColorStop(0,v('--bg')+'00');g.addColorStop(1,v('--bg'));x.fillStyle=g;x.fillRect(0,420,1200,210);
  const lines=(t,w,max)=>{const o=[''];for(const q of t.split(' ')){const u=(o.at(-1)+' '+q).trim();if(x.measureText(u).width<=w||!o.at(-1))o[o.length-1]=u;else o.push(q)}if(o.length>max){o.length=max;o[max-1]+='…'}return o};
  x.fillStyle=v('--ink');x.textBaseline='top';let s=68;do{s-=2;x.font=`800 ${s}px "Barlow Condensed","Arial Narrow",sans-serif`}while(x.measureText(n.toUpperCase()).width>690&&s>34);x.fillText(n.toUpperCase(),470,48);
  x.fillStyle=v('--dim');x.font='600 24px Barlow,sans-serif';x.fillText(who||(ch?'Survivor: '+ch:'Survivor build'),472,122);
  ps.forEach((p,j)=>{const X=462+j*180;cell(P,'perk',info[p][3],X+8,172,160);x.fillStyle=v('--ink');x.font='700 21px Barlow,sans-serif';x.textAlign='center';lines(p.split(' / ')[0],166,3).forEach((l,m)=>x.fillText(l,X+88,344+m*25));x.textAlign='left'});
  const kit=k.map(a=>gi(a,who?killers[who]:gear)),w=720/Math.max(kit.length,1);
  kit.forEach((a,j)=>{const X=470+j*w;x.fillStyle=v('--card');x.beginPath();x.roundRect(X,460,w-14,112,12);x.fill();if(a[2])cell(A[j],'add',a[2]%64,X+14,474,84);x.fillStyle=v('--ink');x.font='600 20px Barlow,sans-serif';const L=lines(a[0],w-136,3);L.forEach((l,m)=>x.fillText(l,X+112,517-L.length*12+m*24))});
  x.fillStyle=v('--acc');x.fillRect(0,622,1200,8);
  pblob=await new Promise((y,z)=>c.toBlob(q=>q?y(q):z(0),'image/png'));pname=slug(n).replace(/^-|-$/g,'')+'.png';if($('pimg').src)URL.revokeObjectURL($('pimg').src);$('pimg').src=URL.createObjectURL(pblob);$('pimg').alt=`${n}: ${ps.join(', ')}`;$('pimg').hidden=false;$('pwait').hidden=true;$('pcopy').disabled=$('psave').disabled=false}
 catch{$('pwait').textContent='The picture couldn’t be drawn. Close this and try again.'}};
$('pclose').onclick=()=>$('pic').close();$('pic').onclick=e=>{if(e.target==$('pic'))$('pic').close()};
const psay=t=>{$('pmsg').textContent=t};$('pic').onclose=()=>psay('');
if(!window.ClipboardItem||!navigator.clipboard?.write)$('pcopy').hidden=true;
$('pcopy').onclick=()=>navigator.clipboard.write([new ClipboardItem({'image/png':pblob})]).then(()=>psay('Copied. Paste it into Discord.'),()=>psay('Copying was blocked. Save it, or right-click the picture and copy it.'));
$('psave').hidden=false;
$('psave').onclick=()=>{const a=document.createElement('a');a.href=$('pimg').src;a.download=pname;document.body.append(a);a.click();a.remove();psay('Saved to your downloads.')};
document.addEventListener('click',e=>{const s=e.target.closest?.('[data-save]:not([data-act])'),p=e.target.closest?.('[data-pic]');if(s){const b=byKey(s.dataset.save);if(b)keep(b)}else if(p){const b=byKey(p.dataset.pic);if(b)share(b)}});
// Build maker. ed is the build being made: same slots as the generator, any of them may be empty
let ed=null;
const eopen=(role,b)=>{const g=v=>[0,1].map(i=>v[i]||null);ed=b?{role:b[5]?'k':'s',main:b[5]||b[3][0]||null,ch:b[6]||null,adds:g(b[5]?b[3]:b[3].slice(1)),perks:[0,1,2,3].map(i=>b[1][i]||null),name:b[0],tip:b[4]=='Made in the generator.'?'':b[4],cs:[...b[2]],old:bkey(b)}:{role,main:null,ch:null,adds:[null,null],perks:[null,null,null,null],name:'',tip:'',cs:[],old:''};edraw();scrollTo(0,0)};
const eslot=(k,art,n,sub,p,off)=>`<div class="slot s-${k[0]=='c'||k=='m'&&isK(ed)?`${k} who${k=='c'?' sv':''}`:k[0]}"><button class="hold" data-ed="${k}" aria-haspopup="dialog"${off?' disabled':''}>${art||`<i class="void">${I.plus}</i>`}<span><b>${esc(n)}</b><small>${esc(sub)}</small>${p?`<em>${esc(info[p]?.[2]||p)}</em>`:''}</span></button></div>`;
const edraw=msg=>{$('mlist').hidden=!!ed;$('maker').hidden=!ed;if(!ed)return mdraw();const g=ed,k=isK(g),am=addl(g);
 $('maker').innerHTML=`<div class="ehead"><button class="eback" data-e="no">← Your builds</button><h1>${g.old?'Edit build':`New ${k?'killer':'survivor'} build`}</h1><p class="lead">Press any slot to fill it. You need at least one perk to save.</p></div><div class="efields"><label class="ename">Name<input id="en" maxlength="40" autocomplete="off" placeholder="${k?'Orbital Huntress':'Late night looper'}" value="${esc(g.name)}"></label><label class="etip"><span>Tip <small>optional</small></span><input id="et" maxlength="110" autocomplete="off" placeholder="How do you play it?" value="${esc(g.tip)}"></label><label class="epub"><input type="checkbox" role="switch" id="epub"${(g.pub??cmpub.has(g.old||''))?' checked':''}><span><b>Public</b><small>Show it on the Builds page</small></span></label></div>
<div class="lo">${k?eslot('m',g.main&&face(g.main),g.main||'Choose a killer','Killer'):eslot('c',g.ch&&sp('surv',sface[g.ch]),g.ch||'Any survivor','Survivor')}<div><div class="row g" style="--n:${k?2:3}">${k?'':eslot('m',g.main&&ad(gi(g.main)),g.main||'Choose an item','Item',g.main&&gi(g.main)[3])}${g.adds.map((a,i)=>{const x=a&&gi(a,am);return eslot('a'+i,x&&ad(x),a||'Add-on',x?rare[x[1]]||'Add-on':g.main?am.length?'Empty':'This item takes none':k?'Pick a killer first':'Pick an item first',x?x[3]:'',!am.length)}).join('')}</div>
<div class="row p" style="--n:4">${g.perks.map((p,i)=>eslot('p'+i,p&&pk(p),p||'Add a perk',p?info[p][0]:'Empty',p)).join('')}</div></div></div>
<div class="efoot"><p id="em" role="status">${msg||''}</p><button class="sm" data-e="no">Cancel</button><button class="go" data-e="yes">Save build</button></div>`};
const eset=(k,v)=>{const i=k[1];if(k=='c')ed.ch=v;else if(k=='m'){ed.main=v;const ok=adds(ed);ed.adds=ed.adds.map(a=>ok.includes(a)?a:null)}else(k[0]=='a'?ed.adds:ed.perks)[i]=v;$('picker').close();edraw();$('maker').querySelector(`[data-ed=${k}]`).focus({preventScroll:true})};
const esave=()=>{const g=ed,k=isK(g),ps=g.perks.filter(Boolean),as=g.adds.filter(Boolean),bad=k&&!g.main?'Choose a killer first.':!ps.length?'Add at least one perk first.':'';if(bad){$('em').textContent=bad;return}
 const b=[g.name.trim()||(k?g.main:g.ch||'My survivor')+' build',ps,g.cs,k?as:g.main?[g.main,...as]:[],g.tip.trim(),k?g.main:null,k?null:g.ch,/^m\|/.test(g.old)?g.old:'m|'+Date.now().toString(36)];
 const at=mine.findIndex(x=>bkey(x)==g.old);if(at<0)mine=[b,...mine];else mine[at]=b;if(!keepAll())return;const pub=g.pub??cmpub.has(bkey(b));ed=null;mside='';edraw();toast('Build saved');scrollTo(0,0);
 if(pub||cmpub.has(bkey(b)))cmSet(b,pub).then(ok=>{if(ok&&pub)toast('Saved, and public in Community builds');mdraw()})};
$('pn').onclick=()=>(tgt.ok?hset:eset)(slotk,null);
$('maker').addEventListener('input',e=>{if(e.target.id=='en')ed.name=e.target.value;if(e.target.id=='et')ed.tip=e.target.value});
$('maker').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {ed:k,e:act}=b.dataset;if(k)choose(k,ed);else if(act=='no'){ed=null;edraw()}else if(act=='yes')esave()};
$('mlist').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {make,edit,drop,v}=b.dataset;if(make)eopen(make);else if(v!=null){mside=v;mdraw()}else if(edit)eopen('',byKey(edit));
 else if(drop){const at=mine.findIndex(x=>bkey(x)==drop),x=mine[at];mine=mine.filter(y=>y!=x);if(cmpub.has(drop))cmSet(x,false);if(keepAll())toast(`Removed ${x[0]}`,()=>{mine.splice(at,0,x);keepAll();mdraw()});mdraw()}};
// Bodyguard, a challenge by Zerbs: one run, kept in this browser. Everything shown is worked out from the match log
// The pool on Zerbs’ own tracker: [name, perks]
const guard=[
["Altruistic", ["We're Gonna Live Forever", "Shoulder the Burden", "Botany Knowledge", "Duty of Care"]],
["Flashbang Save 1", ["Flashbang", "Background Player", "Champion of Light", "Bond"]],
["Flashbang Save 2", ["Flashbang", "Cross-Examination", "Bond", "Champion of Light"]],
["Flashlight Save 1", ["Background Player", "Champion of Light", "Bond", "Vigil"]],
["Flashlight Save 2", ["Cross-Examination", "Champion of Light", "Light-footed", "Background Player"]],
["Joker", ["No Mither", "Self-Care", "Plot Twist", "Finesse"]],
["Last Stand", ["Last Stand", "Iron Will", "Background Player", "Resilience"]],
["Medic", ["Botany Knowledge", "Empathic Connection", "Desperate Measures", "Do No Harm"]],
["Sabo 1", ["Saboteur", "Breakout", "Background Player", "Bond"]],
["Sabo 2", ["Saboteur", "Breakout", "Background Player", "Resilience"]],
["Unhook", ["Shoulder the Burden", "We'll Make It", "Babysitter", "Reassurance"]],
["WGLF", ["We're Gonna Live Forever", "Resilience", "For the People", "Bond"]],
["WGLF 2", ["We're Gonna Live Forever", "Made for This", "Resilience", "Botany Knowledge"]]].map(([n,p])=>[n,p.map(now)]),gb=n=>guard.find(b=>b[0]==n),bnew=()=>({vip:null,build:null,free:true,log:[]});
let bg=bnew(),sure=0;
try{const o=JSON.parse(localStorage.getItem('bodyguard')||'null');if(o&&Array.isArray(o.log)&&o.log.every(m=>m&&m.ch in sface)){const b=gb(o.build)?o.build:null;bg={vip:o.vip in sface?o.vip:null,build:b,free:!b||!!o.free,log:o.log.map(m=>({ch:m.ch,win:!!m.win,build:String(m.build||''),free:!!m.free}))}}}catch{}
const bkeep=()=>{try{localStorage.setItem('bodyguard',JSON.stringify(bg))}catch{toast('This browser won’t keep your run')}};
// One escape makes a survivor safe. Every death adds one more to that
const bneed=(n,l=bg.log)=>l.reduce((a,m)=>m.ch==n?a+(m.win?-1:1):a,1),bsafe=n=>bneed(n)<1;
// Undo and restart, the same on both challenges. Restarting asks once more
const acts=(d,n,ask,can)=>`<div class="bacts">${ask?`<button class="sm" data-${d}="no">Keep it</button><button class="sm yes" data-${d}="new">Delete this run</button>`:`${n?`<button class="sm bundo" data-${d}="undo">${I.undo}Undo</button>`:''}${can?`<button class="sm" data-${d}="ask">${I.again}Restart</button>`:''}`}</div>`;
const plural=(n,w)=>`${n} ${w}${n==1?'':'s'}`;
// Picking a VIP rolls the build. It then stays put until a VIP escapes, even if you change your mind about who
const broll=()=>{if(!bg.vip||!bg.free)return 0;bg.build=any(guard,[gb(bg.build)])[0];bg.free=false;bkeep();return 1};
const bdraw=()=>{const rolled=broll(),L=bg.log,all=Object.keys(sface),n0=all.length,v=bg.vip,b=bg.free?null:gb(bg.build),pic=n=>sp('surv',sface[n]),wins=L.filter(m=>m.win).length,need=v?bneed(v):0,ready=v&&b,
 owing=all.filter(n=>bneed(n)>1).sort((x,y)=>bneed(y)-bneed(x)),saved=all.filter(bsafe),todo=[...all].reverse().filter(n=>bneed(n)==1),debt=owing.reduce((s,n)=>s+bneed(n)-1,0),won=saved.length==n0,
 cell=n=>{const d=bneed(n);return `<button class="face sv${d<1?' safe':d>1?' owes':''}" data-vip="${esc(n)}"${d<1?' disabled':''} aria-pressed="${n==v}">${pic(n)}<b>${esc(n)}${d>1?`<small>Needs ${d} escapes</small>`:''}</b></button>`},
 group=(t,l,k)=>l.length?`<section class="bgrp ${k}"><h3>${t}<small>${l.length}</small></h3><div class="bcast">${l.map(cell).join('')}</div></section>`:'';
 $('bg').innerHTML=`<div class="btop"><h2>${saved.length}<small> of ${n0} safe</small></h2><div class="track" role="progressbar" aria-label="Survivors safe" aria-valuemin="0" aria-valuemax="${n0}" aria-valuenow="${saved.length}"><i style="width:${saved.length/n0*100}%"></i></div><dl><div><dt>Escapes</dt><dd>${wins}</dd></div><div><dt>Deaths</dt><dd>${L.length-wins}</dd></div><div${debt?' class="owed"':''}><dt>Life debt</dt><dd>${debt}</dd></div></dl></div>
<div class="bmain"><div class="bside">${won?`<div class="bend"><h2>Everyone is safe</h2><p>You got all ${n0} survivors out in ${L.length} matches.</p><button class="go" data-b="new">Start a new run</button></div>`:
`<div class="bvip sv${need>1?' owes':''}">${v?pic(v):`<i class="void">${I.plus}</i>`}<div><b>${esc(v||'Pick a VIP')}</b><small>${v?`${need>1?'<em class="debt">In life debt</em>':''}Needs ${plural(need,'escape')}`:''}</small></div></div>
<div class="bbox"><div class="bname"><h3>${b?esc(b[0]):'Your build'}</h3><button class="sm" data-b="all" aria-haspopup="dialog">All builds</button></div><div class="bperks${rolled?' new':''}">${(b?b[1]:[0,0,0,0]).map(p=>p?`<div>${pk(p)}<span>${esc(p)}</span></div>`:'<div><i class="hole">?</i></div>').join('')}</div><div class="bbtn"><button class="go live" data-b="win"${ready?'':' disabled'}>VIP escaped</button><button class="go" data-b="lose"${ready?'':' disabled'}>VIP died</button></div></div>`}
${L.length?acts('b',1,sure,!won):''}</div>
<div class="bboard"><div class="head"><h2>Survivors</h2><label class="find"><span class="sr">Find a survivor</span><input type="search" data-find placeholder="Find a survivor" autocomplete="off"></label></div>${group('In life debt',owing,'bdebt')}${group('Still to save',todo,'')}${group('Safe',saved,'bsaved')}</div></div>
${L.length?`<div class="head"><h2>Matches</h2></div><ol class="blist">${L.map((m,i)=>`<li class="${m.win?'':'bad'}"><span class="dim">${i+1}</span><span class="face sv">${pic(m.ch)}</span><span class="bw"><b>${esc(m.ch)}</b><small>${m.win?'Escaped':'Died, +1 life debt'}</small></span><span class="dim">${esc(m.build)}</span></li>`).reverse().join('')}</ol>`:''}`};
$('bg').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const{b:act,vip}=b.dataset;let q='';if(!act&&!vip)return;if(act=='all'){const now=bg.free?null:bg.build;$('abl').innerHTML=guard.map(([n,p])=>`<section class="${n==now?'got':''}"><h3>${esc(n)}${n==now?'<small>Your build</small>':''}</h3><div class="bperks">${p.map(x=>`<div>${pk(x)}<span>${esc(x)}</span></div>`).join('')}</div></section>`).join('');$('allb').showModal();$('allb').scrollTop=0;return}if(act!='ask')sure=0;
 if(vip){bg.vip=vip==bg.vip?null:vip;q=toPanel('bg',bg.vip,`[data-vip="${CSS.escape(vip)}"]`)}
 else if(act=='win'||act=='lose'){const m={ch:bg.vip,win:act=='win',build:bg.build,free:bg.free};bg.log.push(m);bg.vip=null;if(m.win)bg.free=true;const n=bneed(m.ch);toast(n<1?`${m.ch} is safe`:m.win?`${m.ch} needs ${plural(n,'more escape')}`:`${m.ch} is in life debt and needs ${n} escapes`,()=>{if(bg.log.at(-1)==m){bback();bkeep();bdraw()}});}
 else if(act=='undo')bback();
 else if(act=='ask'){sure=1;q='[data-b=new]'}
 else if(act=='new'){bg=bnew();scrollTo(0,0)}
 bkeep();bdraw();if(q)$('bg').querySelector(q)?.focus({preventScroll:true})};
$('abx').onclick=()=>$('allb').close();$('allb').onclick=e=>{if(e.target==$('allb'))$('allb').close()};
const bback=()=>{const m=bg.log.pop();if(m){bg.vip=m.ch;bg.build=gb(m.build)?m.build:null;bg.free=!bg.build}};
// Hardcore: one run per role, kept in this browser. Everything shown is worked out from the match log, so undo just drops the last match
const tiers=['Ash','Bronze','Silver','Gold','Iridescent'],num=['IV','III','II','I'],pipn=[3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],top85=pipn.reduce((a,b)=>a+b);
const hopt={slots:['Perk slots',{grade:'Start with one',zero:'Start with none',all:'All four'}],pool:['Perks allowed',{own:'Own and general',any:'Any perk'}],burn:['When you lose',{no:'Lose the character',yes:'Lose their perks too'}],
 loss:['You lose when',{any:'Anyone escapes',gate:'Someone uses a gate',three:'Under three kills'}],kit:[{s:'Items',k:'Add-ons'},{no:{s:'Only what you find',k:'None'},yes:'Any'}]};
// 'Start with one' is no longer offered, but runs already using it carry on
const hdef={s:{slots:'zero',pool:'own',burn:'no',kit:'no'},k:{slots:'all',pool:'any',burn:'no',loss:'any',kit:'no'}},say=(x,r)=>typeof x=='string'?x:x[r];
let hc={role:'s',s:null,k:null},hset0={s:{...hdef.s},k:{...hdef.k}},hpip=1,hsure=0;
const cast=r=>Object.keys(r=='k'?kface:sface),hgood=(o,r)=>o&&Array.isArray(o.log)&&o.log.every(m=>cast(r).includes(m.ch)&&m.pips>=0&&m.pips<3&&Array.isArray(m.perks))&&Array.isArray(o.perks)&&o.rules&&Object.keys(hdef[r]).every(k=>hopt[k][1][o.rules[k]]);
try{const o=JSON.parse(localStorage.getItem('hardcore')||'null');if(o)for(const r of['s','k'])if(o[r]){for(const m of[...(o[r].log||[]),o[r]])m.perks=(m.perks||[]).map(p=>p&&info[now(p)]?now(p):null);if(hgood(o[r],r))hc[r]={role:r,ch:cast(r).includes(o[r].ch)?o[r].ch:null,perks:[0,1,2,3].map(i=>o[r].perks[i]||null),log:o[r].log,rules:o[r].rules}}}catch{}
const hkeep=()=>{try{localStorage.setItem('hardcore',JSON.stringify(hc))}catch{toast('This browser won’t keep your run')}};
const grade=n=>{let g=0;while(g<19&&n>=pipn[g])n-=pipn[g++];return{g,pips:n,of:pipn[g]||0,tier:g>>2,name:tiers[g>>2]+' '+num[g%4]}};
const hstat=r=>{const pips=Math.min(top85,r.log.reduce((a,m)=>a+m.pips,0)),lost=r.log.filter(m=>!m.win),dead=lost.map(m=>m.ch),burnt=r.rules.burn=='yes'?lost.flatMap(m=>m.perks).filter(Boolean):[],g=grade(pips);
 return{pips,dead,burnt,g,slots:r.rules.slots=='all'?4:Math.min(4,g.tier+(r.rules.slots=='zero'?0:1)),left:cast(r.role).filter(x=>!dead.includes(x)),won:pips>=top85}};
// Works out which perks this run may use right now. The picker reads role, perks, adds and ok
const hrun=()=>{const r=hc[hc.role],z=hstat(r);return Object.assign(r,{adds:[],ok:p=>info[p][1]==r.role&&!z.burnt.includes(p)&&(r.rules.pool=='any'||info[p][0]==r.ch||info[p][0]=='General perk')})};
const htidy=r=>{hrun();const z=hstat(r);if(z.dead.includes(r.ch))r.ch=null;r.perks=r.perks.map((p,i)=>p&&i<z.slots&&r.ok(p)?p:null)};
const hset=(k,v)=>{hc[hc.role].perks[k[1]]=v;hkeep();$('picker').close();hdraw();$('hc').querySelector(`[data-hp=${k}]`)?.focus({preventScroll:true})};
// The game's own badge with the level inside, and pips as white shards with black dots for the ones still to earn
const badge=(g,c='')=>`<span class="gr ${c}" style="background-position:${(g.g==19?5:g.tier)*20}% ${hc.role=='k'?100:0}%" aria-hidden="true"><i>${num[g.g%4]}</i></span>`;
const pip='<svg class="pip" viewBox="0 0 20 36" aria-hidden="true"><path d="M10 0 17.500 22 10 36 2.500 22z" fill="#f4f4f2"/><path d="M10 0 17.500 22 10 36z" fill="#c9cacd"/><path d="M10 0 11 14 9 22 10 36M9 22 2.500 22M11 14l6.500 8" fill="none" stroke="#8d8f95" stroke-width=".8"/></svg>',nopip='<svg class="pip" viewBox="0 0 20 36" aria-hidden="true"><circle cx="10" cy="20" r="7.500" fill="#000" stroke="#5a5b64" stroke-width="1.500"/></svg>';
const hdraw=()=>{const R=hc.role,k=R=='k',who=k?'killer':'survivor',r=hc[R],pic=n=>k?face(n):sp('surv',sface[n]),fc=k?'face':'face sv',dl=(rows)=>`<dl>${rows.map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
 if(!r){const o=hset0[R];$('hc').innerHTML=`<div class="hsplit"><div class="art blue"><span class="scene"><img class="bl" src="hardcore-back.webp?v=ee070520" alt="" width="1300" height="780"><img class="br" src="hardcore-back.webp?v=ee070520" alt="" width="1300" height="780"><img class="fr" src="hardcore-front.webp?v=1a1e5661" alt="" width="1300" height="780"></span></div><div class="hstart"><h2>Your rules</h2>${Object.keys(hdef[R]).map(q=>`<fieldset><legend>${say(hopt[q][0],R)}</legend><div>${Object.entries(hopt[q][1]).filter(([v])=>v!='grade').map(([v,t])=>`<label><input type="radio" name="h-${q}" value="${v}"${o[q]==v?' checked':''}><span>${say(t,R)}</span></label>`).join('')}</div></fieldset>`).join('')}<button class="go" data-h="start">Start run</button></div></div>`;return}
 htidy(r);const z=hstat(r),g=z.g,out=!z.left.length&&!z.won,end=out||z.won,L=r.log,rl=r.rules;
 const yes=!k?'Escaped':rl.loss=='three'?'3 or 4 kills':rl.loss=='gate'?'No gate escapes':'No escapes',no=!k?'Died':rl.loss=='three'?'Under 3 kills':rl.loss=='gate'?'Gate escape':'Someone escaped';
 const cell=n=>{const d=z.dead.includes(n);return `<button class="${fc}${d?' safe':''}" data-pickc="${esc(n)}"${d||end?' disabled':''} aria-pressed="${n==r.ch}">${pic(n)}<b>${esc(n)}</b></button>`},group=(t,l,c)=>l.length?`<section class="bgrp ${c}"><h3>${t}<small>${l.length}</small></h3><div class="bcast">${l.map(cell).join('')}</div></section>`:'';
 $('hc').innerHTML=`<div class="hclimb t${g.tier}"><div class="hnow">${badge(g,'big')}<div><h2 class="hgrade">${g.name}</h2>${z.won?'':`<p class="pips" role="img" aria-label="${g.pips} of ${g.of} pips">${pip.repeat(g.pips)+nopip.repeat(g.of-g.pips)}</p>`}</div></div>
<div class="hpath">${dl([['Matches',L.length],['Lost',z.dead.length],['Left',z.left.length]])}<div class="road" role="progressbar" aria-label="Progress to Iridescent I" aria-valuemin="0" aria-valuemax="${top85}" aria-valuenow="${z.pips}"><i class="line"></i><i class="line fill" style="clip-path:inset(0 ${100-(g.g+(g.of?g.pips/g.of:0))/19*100}% 0 0)"></i>
${Array.from({length:20},(_,k)=>{const t=k>>2,m=k%4==0||k==19;return `<span class="stop t${t} ${k<g.g?'on':k==g.g?'cur':''}${m?' mark':''}" style="left:${k/19*100}%">${m&&k<19?`<b>${tiers[t]}</b>`:''}${m?badge({g:k,tier:t},'mid'):'<i class="dot"></i>'}<small>${num[k%4]}</small></span>`}).join('')}</div></div></div>
<div class="bmain"><div class="bside">${end?`<div class="bend"><h2>${z.won?'Iridescent I reached':'Run over'}</h2><p>${z.won?`${L.length} matches, ${z.dead.length} lost.`:`You got to ${g.name} in ${L.length} matches.`}</p><button class="go" data-h="new">Start a new run</button></div>`:
`<div class="bvip${k?'':' sv'}">${r.ch?pic(r.ch):`<i class="void">${I.plus}</i>`}<button class="sm hrand" data-h="rand">${I.dice}Random</button><div><b>${esc(r.ch||`Pick a ${who}`)}</b></div></div>
<div class="bbox"><div class="bname"><h3>Perks</h3>${z.slots?`<button class="sm" data-h="perks"${r.ch?'':' disabled'}>${I.dice}Random</button>`:''}</div>
<div class="bperks">${r.perks.map((p,i)=>i<z.slots?`<button data-hp="p${i}" aria-haspopup="dialog"${r.ch?'':' disabled'}>${p?pk(p):`<i class="hole">${I.plus}</i>`}<span>${esc(p||'Add')}</span></button>`:`<div class="shut"><i class="hole">${I.lock}</i><span>${tiers[rl.slots=='zero'?i+1:i]}</span></div>`).join('')}</div>
<div class="hpips"><b id="hpl">Pips</b><div class="seg" role="group" aria-labelledby="hpl">${[0,1,2].map(n=>`<button data-pips="${n}" aria-pressed="${n==hpip}"><span class="sr">${n}</span>${n?pip.repeat(n):nopip}</button>`).join('')}</div></div>
<div class="bbtn"><button class="go live" data-h="win"${r.ch?'':' disabled'}>${yes}</button><button class="go" data-h="lose"${r.ch?'':' disabled'}>${no}</button></div></div>`}
${acts('h',L.length,hsure,!end)}</div>
<div class="bboard"><div class="head"><h2>${k?'Killers':'Survivors'}</h2><label class="find"><span class="sr">Find a ${who}</span><input type="search" data-find placeholder="Find a ${who}" autocomplete="off"></label></div>${group('Alive',[...z.left].reverse(),'')}${group('Lost',z.dead,'bsaved hlost')}
${z.burnt.length?`<section class="bgrp"><h3>Perks lost<small>${z.burnt.length}</small></h3><div class="hburnt">${z.burnt.map(p=>`<button data-p="${esc(p)}" aria-label="${esc(p)}">${pk(p)}</button>`).join('')}</div></section>`:''}</div></div>
${L.length?'<div class="head"><h2>Matches</h2></div>':''}
${L.length?`<ol class="blist">${L.map((m,i)=>({m,i,g:grade(Math.min(top85,L.slice(0,i+1).reduce((a,x)=>a+x.pips,0)))})).reverse().map(({m,i,g})=>`<li class="${m.win?'':'bad'}"><span class="dim">${i+1}</span><span class="${fc}">${pic(m.ch)}</span><span class="bw"><b>${esc(m.ch)}</b><small>${m.win?k?'Survived':'Escaped':k?'Lost':'Died'}</small></span><span class="dim hgr">${m.pips?pip.repeat(m.pips):nopip}${badge(g)}${g.name}</span></li>`).join('')}</ol>`:''}
<div class="head"><h2>Your rules</h2></div><ul class="hrules">${Object.keys(hdef[R]).map(q=>`<li>${say(hopt[q][0],R)}<b>${say(hopt[q][1][rl[q]],R)}</b></li>`).join('')}</ul>`};
$('hc').addEventListener('change',e=>{const q=e.target.name?.slice(2);if(q in hopt)hset0[hc.role][q]=e.target.value});
$('hc').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const R=hc.role,r=hc[R],{h:act,hp,pickc,pips}=b.dataset;let q='';if(!act&&!hp&&!pickc&&pips==null)return;if(act!='ask')hsure=0;
 if(hp){hrun();choose(hp,r);return}
 if(pips!=null){hpip=+pips;$('hc').querySelectorAll('[data-pips]').forEach(x=>x.setAttribute('aria-pressed',x==b));return}
 if(pickc){r.ch=r.ch==pickc?null:pickc;q=toPanel('hc',r.ch,`[data-pickc="${CSS.escape(pickc)}"]`)}
 else if(act=='start'){hc[R]={role:R,ch:null,perks:[null,null,null,null],log:[],rules:{...hset0[R]}};scrollTo(0,0)}
 else if(act=='rand'){r.ch=any(hstat(r).left,[r.ch])||r.ch;q='[data-h=rand]'}
 else if(act=='perks'){hrun();const l=perks.filter(r.ok),n=hstat(r).slots,o=[];while(o.length<n&&o.length<l.length){const a=l.filter(p=>!o.includes(p)&&!(o.some(tires)&&tires(p)));if(!a.length)break;o.push(any(a))}r.perks=[0,1,2,3].map(i=>o[i]||null);q='[data-h=perks]'}
 else if(act=='win'||act=='lose'){const was=grade(hstat(r).pips).name,m={ch:r.ch,win:act=='win',pips:hpip,perks:[...r.perks]};r.log.push(m);htidy(r);const z=hstat(r);hpip=1;toast(!m.win?`${m.ch} is out. ${z.left.length} left`:z.g.name!=was?`You reached ${z.g.name}`:`${m.ch} lives on`,()=>{if(r.log.at(-1)==m){r.log.pop();r.ch=m.ch;r.perks=[...m.perks];hkeep();hdraw()}});q=m.win?'[data-h=win]':'[data-h=rand]'}
 else if(act=='undo'){const m=r.log.pop();if(m){r.ch=m.ch;r.perks=[...m.perks]}}
 else if(act=='ask'){hsure=1;q='[data-h=new]'}
 else if(act=='new'){hset0[R]={...r.rules};if(r.rules.slots=='grade')hset0[R].slots='zero';hc[R]=null;scrollTo(0,0)}
 hkeep();hdraw();if(q)$('hc').querySelector(q)?.focus({preventScroll:true})};
// Shared by both challenges: on small screens a pick jumps back up to the panel, and the search box filters the board
const toPanel=(id,on,sel)=>{if(on&&innerWidth<=900){scrollTo({top:$(id).querySelector('.bmain').getBoundingClientRect().top+scrollY-76,behavior:calm?'auto':'smooth'});return ''}return sel};
for(const id of['bg','hc','ws','ad','al'])$(id).addEventListener('input',e=>{if(!('find' in e.target.dataset))return;const q=norm(e.target.value);$(id).querySelectorAll('.bcast .face').forEach(x=>x.hidden=!norm(x.textContent).includes(q));$(id).querySelectorAll('.bgrp').forEach(x=>{const c=x.querySelector('.bcast');x.hidden=c?!c.querySelector('.face:not([hidden])'):!!q})});
// Bingo: a card for each role, kept in this browser. Squares: [task, perk whose picture it uses, how hard 1 to 3]
const btask={
s:[["Unhook two people", "Borrowed Time", 1], ["Heal two teammates", "We'll Make It", 1], ["Cleanse a totem", "Small Game", 1], ["Open an exit gate", "Wake Up!", 1], ["Stun the killer", "Smash Hit", 1], ["Hit three great skill checks", "Hyperfocus", 1], ["Lose the killer", "Lightweight", 1], ["Blind the killer", "Champion of Light", 1], ["Find a med-kit in a chest", "Pharmacy", 1], ["Search two chests", "Plunderer's Instinct", 1], ["Finish a generator on your own", "Technician", 1], ["Vault three windows in one chase", "Windows of Opportunity", 1], ["Finish two generators", "Deja Vu", 2], ["Unhook three times", "Kindred", 2], ["Take two hits for teammates", "Mettle of Man", 2], ["Escape with an item you found", "Ace in the Hole", 2], ["Cleanse a hex totem", "Detective's Hunch", 2], ["Pick two people up off the floor", "For the People", 2], ["Escape while injured", "Resilience", 2], ["Sabotage a hook during a carry", "Saboteur", 2], ["Stun the killer twice", "Any Means Necessary", 2], ["Run the killer for a whole generator", "Lithe", 2], ["Cleanse two totems", "Inner Strength", 2], ["Heal in your own boon", "Boon: Circle of Healing", 2], ["Trade hooks with a teammate", "Shoulder the Burden", 2], ["Lose the killer twice", "Dance With Me", 2], ["Unhook someone in the endgame", "Sprint Burst", 2], ["Hide in a locker as the killer walks by", "Quick & Quiet", 2], ["Escape through the hatch", "Left Behind", 3], ["Escape with no hooks", "Iron Will", 3], ["Get a flashlight save", "Background Player", 3], ["Get a pallet save", "Power Struggle", 3], ["Save someone with a flash grenade", "Flashbang", 3], ["All four escape", "Leader", 3], ["Wiggle free", "Boil Over", 3], ["Unhook yourself", "Deliverance", 3], ["Stun from a locker", "Head On", 3], ["Escape with no perks", "No Mither", 3], ["Be the only one to escape", "Down to the Last", 3], ["Finish three generators", "Prove Thyself", 3], ["Stun the killer four times", "Dead Hard", 3], ["Run the killer for two generators", "Balanced Landing", 3], ["Work on a generator with a teammate", "Bond", 1], ["Heal yourself fully", "Botany Knowledge", 1], ["Open a chest", "Appraisal", 1], ["Hit five good skill checks in a row", "Stake Out", 1], ["Drop a pallet in a chase", "Quick Gambit", 1], ["Sneak past the killer", "Urban Evasion", 1], ["Pick someone up off the floor", "Empathy", 1], ["Escape through an exit gate", "Adrenaline", 1], ["Hide from the killer in a chase", "Distortion", 1], ["Finish a generator with a toolbox", "Streetwise", 1], ["Get healed by a teammate", "Resurgence", 1], ["Finish a generator in the first three minutes", "Fast Track", 1], ["Unhook someone and heal them", "We're Gonna Live Forever", 2], ["Escape with someone you unhooked", "Babysitter", 2], ["Blind the killer twice", "Blast Mine", 2], ["Rescue someone on their second hook", "Reassurance", 2], ["Finish a generator while injured", "Bite the Bullet", 2], ["Drop five pallets", "Dramaturgy", 2], ["Escape after being hooked twice", "Decisive Strike", 3], ["Escape without being injured", "Lucky Break", 3], ["Unhook four different people", "Breakout", 3], ["Run the killer for three generators", "Overcome", 3]],
k:[["Get four hooks", "Barbecue & Chili", 1], ["Break three pallets", "Brutal Strength", 1], ["Damage three generators", "Pop Goes the Weasel", 1], ["Hit two people with your power", "Unnerving Presence", 1], ["Get a hit in the first minute", "Lethal Pursuer", 1], ["Hit someone at a window", "Bamboozle", 1], ["Hit someone over a pallet", "Enduring", 1], ["Injure all four survivors", "Sloppy Butcher", 1], ["Down someone beside a hook", "Agitation", 1], ["Chase two people off generators", "Discordance", 1], ["Get two kills", "Hex: Devour Hope", 1], ["Break a wall mid-chase", "Fire Up", 1], ["Hook all four survivors", "Nowhere to Hide", 2], ["Get eight hooks", "Scourge Hook: Pain Resonance", 2], ["Hook someone in the basement", "Territorial Imperative", 2], ["Down two people at once", "Infectious Fright", 2], ["Find someone in a locker", "Iron Maiden", 2], ["Close the hatch", "Remember Me", 2], ["Down someone in 20 seconds", "Keep Them Waiting", 2], ["Break six pallets", "Spirit Fury", 2], ["Keep a hex up all match", "Hex: Ruin", 2], ["Down someone who is Exposed", "Make your Choice", 2], ["Damage six generators", "Surge", 2], ["Get three kills", "Bitter Murmur", 2], ["Down the person who unhooked", "One-Track Mind", 2], ["Get stunned and still get the down", "Rancor", 2], ["Hook someone in the endgame", "No Way Out", 2], ["Get a mori", "Hex: Blood Favor", 2], ["Kill all four", "Hex: No One Escapes Death", 3], ["Get twelve hooks", "Hex: Fortune's Fool", 3], ["Win with no perks", "Nemesis", 3], ["Win with no add-ons", "Tinkerer", 3], ["Win with three generators left", "Corrupt Intervention", 3], ["Grab someone off a generator", "Insidious", 3], ["Grab someone out of a locker", "Darkness Revealed", 3], ["Hook everyone twice", "Grim Embrace", 3], ["Hook two people in the basement", "Scourge Hook: Monstrous Shrine", 3], ["Win damaging no generators", "Dead Man's Switch", 3], ["Win as a random killer", "Hysteria", 3], ["Nobody touches an exit gate", "Blood Warden", 3], ["Down three people at once", "Forced Hesitation", 3], ["Mori two people", "Rapid Brutality", 3], ["Get a hook before any generator is done", "Deadlock", 1], ["See someone's aura", "A Nurse's Calling", 1], ["Hit three different people", "Save the Best for Last", 1], ["Kick four generators", "Eruption", 1], ["Hit someone on a generator", "Gearhead", 1], ["Down someone in the open", "Spies from the Shadows", 1], ["Find a survivor in the first minute", "Whispers", 1], ["Interrupt a heal", "Thanatophobia", 1], ["Follow blood to a survivor", "Bloodhound", 1], ["Get two hooks before the first generator", "Dying Light", 1], ["Find someone cleansing a totem", "Hex: Haunted Ground", 1], ["Down the same survivor twice", "Monitor & Abuse", 1], ["Down someone from long range", "Coup de Grâce", 2], ["Carry someone without them wiggling free", "Iron Grasp", 2], ["Hook two people in a row", "Blood Echo", 2], ["Win with two generators left", "Hex: Undying", 2], ["Down someone holding a flashlight", "Lightborn", 2], ["Fully regress a generator", "Overcharge", 2], ["Hook everyone before the first generator", "Call of Brine", 3], ["Have three people on hooks at once", "Hex: Pentimento", 3], ["Win with four generators left", "Hex: Crowd Control", 3], ["Win without breaking a pallet", "Alien Instinct", 3]]};
// One letter per column. All five is a full house, and that is the bingo
const blines=[0,1,2,3,4].map(i=>[0,1,2,3,4].map(j=>j*5+i)),coldone=(t,i)=>blines[i].every(x=>t.includes(x));
// Any full row, column or diagonal is a bingo
const wlines=[...[0,1,2,3,4].map(i=>[0,1,2,3,4].map(j=>i*5+j)),...blines,[0,6,12,18,24],[4,8,12,16,20]],lined=t=>wlines.some(l=>l.every(x=>t.includes(x)));
// A player's colour is any hue on the wheel. The ones already at the table are kept clear of
const hue=(l=[])=>{for(let i=0;;i++){const k=Math.random()*360|0;if(i>200||l.every(x=>Math.abs((k-x+540)%360-180)>40))return k}},hues=[[0,.79,.155],[25,.68,.195],[50,.77,.165],[88,.89,.17],[145,.81,.2],[172,.88,.13],[205,.84,.13],[236,.75,.14],[262,.79,.155],[295,.79,.155],[325,.74,.2],[360,.79,.155]],
// Yellow needs to be light and red deep to look clean, so brightness follows the hue
tint=k=>{const i=Math.max(1,hues.findIndex(h=>h[0]>=k)),[a,l,c]=hues[i-1],[b,m,d]=hues[i],f=(k-a)/(b-a);return`oklch(${(l+(m-l)*f).toFixed(3)} ${(c+(d-c)*f).toFixed(3)} ${k})`},isHue=k=>Number.isInteger(k)&&k>=0&&k<360;
// Every card has 5 easy, 12 medium and 8 hard squares
// 100 cards for each side: 40 easy, 40 medium and 20 hard. The mix of easy, medium and hard squares on each kind of card
const BMIX={1:[15,8,2],2:[7,12,6],3:[3,10,12]},bcards={};
const bmake=r=>{let x=r=='k'?91:37;const rnd=()=>((x=Math.imul(x^x>>>15,2246822519)+1013904223|0)>>>0)/4294967296,L=[],seen=new Set();
 for(const[tier,n]of[[1,40],[2,40],[3,20]])for(let c=0;c<n;c++){let o,key,tries=0;do{o=[];BMIX[tier].forEach((cnt,lv)=>{const l=btask[r].filter(t=>t[2]==lv+1).map(t=>t[0]);for(let i=0;i<cnt;i++)o.push(l.splice(rnd()*l.length|0,1)[0])});key=[...o].sort().join('|')}while(seen.has(key)&&++tries<20);seen.add(key);for(let i=24;i;i--){const j=rnd()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}L.push({o,tier})}
 return L};
let blast={};const deal=r=>{const L=bcards[r]||(bcards[r]=bmake(r));let i;do i=Math.random()*L.length|0;while(L.length>1&&i===blast[r]);blast[r]=i;return{c:[...L[i].o],t:[],k:hue()}};
// Which kind of card this is, worked out from its squares
const btier=(r,c)=>{const lv=n=>btask[r].find(t=>t[0]==n)?.[2]||2,h=c.filter(n=>lv(n)==3).length,e=c.filter(n=>lv(n)==1).length;return h>=10?'Hard':e>=12?'Easy':'Medium'};
// A bingo is announced once per card, however often a square is ticked and unticked
const cheered=new Map(),level=b=>lined(b.t)?13:0,best=(key,was,now)=>{const top=Math.max(cheered.get(key)||0,level(was)),k=level(now);cheered.set(key,Math.max(top,k));return k>top?k:0};
let bn={role:'s',s:null,k:null,w:0},nsure=0,dealt=0,bwait=0,ninv=0,nfq='';const ninvited=new Set();
// Invite friends: they get it in their bell and can join with one click
const ninvRows=()=>{let F=[];try{F=flist.filter(f=>f.status=='accepted')}catch{}F=[...F].sort((a,b)=>ninvited.has(a.uid)-ninvited.has(b.uid)||a.name.localeCompare(b.name));const q=nfq.trim().toLowerCase();return F.length?F.map(f=>`<div class="ninvr" data-fn="${esc(f.name.toLowerCase())}"${q&&!f.name.toLowerCase().includes(q)?' hidden':''}><span class="fav">${fpic(f)}</span><b>${esc(f.name)}</b>${ninvited.has(f.uid)?'<span class="ninvok">Invited ✓</span>':`<button class="sm" data-inv="${esc(f.uid)}">Invite</button>`}</div>`).join(''):'<p class="nrule">No friends yet. Add them from your account menu with their friend code.</p>'},ninvBox=(sub)=>{let F=[];try{F=flist.filter(f=>f.status=='accepted')}catch{}const big=F.length>5;return `<div class="nsec"><p class="nlab">Invite friends${big?` <small>${F.length}</small>`:''}</p>${sub?`<p class="nsub">${sub}</p>`:''}${big?`<input id="nfq" class="nfq" type="search" placeholder="Search friends" autocomplete="off" aria-label="Search friends" value="${esc(nfq)}">`:''}<div class="nfr${big?' big':''}">${ninvRows()}</div><p class="nrule nfnone" hidden>No friends match that.</p></div>`};
try{const o=JSON.parse(localStorage.getItem('bingo')||'null');if(o)for(const r of['s','k']){const b=o[r];if(b&&Array.isArray(b.c)&&b.c.length==25&&b.c.every(x=>btask[r].some(t=>t[0]==x))&&Array.isArray(b.t))bn[r]={c:b.c,k:isHue(b.k)?b.k:hue(),t:[...new Set(b.t.filter(i=>i>=0&&i<25))]}}if(o?.role=='k')bn.role='k';bn.w=Math.max(0,o?.w|0)}catch{}
const nkeep=()=>{try{localStorage.setItem('bingo',JSON.stringify(bn))}catch{toast('This browser won’t keep your card')}},won5=b=>wlines.filter(l=>l.every(i=>b.t.includes(i)));
// Playing together. The room lives in our own Firebase database, scrambled with a key made from the room code. Everyone also keeps
// a full copy, and copies can be merged in any order
const online=true,site='https://dbdbuilds.pages.dev/#bingo',seats=4;
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join(''),isId=(x,n)=>typeof x=='string'&&x.length==n&&/^[A-Z2-9]+$/.test(x),tidy=n=>String(n).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,'').trim().slice(0,14);
// People the host removed can't come straight back with the same code
const kicked=()=>{try{const l=JSON.parse(localStorage.getItem('bingokicked')||'[]');return Array.isArray(l)?l:[]}catch{return[]}};let kick='',peek=0,slow=false,why='',room=null,ask='',joinCode='',link='off',here=[],myName='';
try{myName=tidy(localStorage.getItem('bingoname')||'')}catch{}
addEventListener('dbduser',()=>{const o=room?.s?.p[room.me];if(!o){if(!$('v-bingo').hidden)ndraw();return}const a=myPic();if((o.a||'')==a){ndraw();return}const n={...o,v:o.v+1};if(a)n.a=a;else delete n.a;room.s.p[room.me]=n;rkeep();net.push();ndraw()});
// What arrives is checked before it is used
const okCard=d=>d&&d.r in btask&&Array.isArray(d.c)&&d.c.length==25&&Number.isInteger(d.g)&&d.g>0&&isId(d.by,8)&&d.c.every(x=>btask[d.r].some(t=>t[0]==x))?{r:d.r,c:d.c.map(String),g:d.g,by:d.by}:null;
const okPic=u=>typeof u=='string'&&u.length<200&&/^https:\/\/cdn\.discordapp\.com\/(embed\/)?avatars\/[\w\/.-]+(\?size=\d+)?$/.test(u);
const myPic=()=>okPic(window.dbdUser?.pic)?window.dbdUser.pic:'';
const okP=o=>o&&tidy(o.n)&&Number.isFinite(o.j)&&Number.isInteger(o.v)&&Array.isArray(o.t)?{n:tidy(o.n),j:o.j,v:o.v,g:o.g|0,at:+o.at||0,out:!!o.out,...(o.x?{x:1}:{}),...(okPic(o.a)?{a:o.a}:{}),w:Math.min(9999,Math.max(0,o.w|0)),k:isHue(o.k)?o.k:Math.floor(o.j)%360,t:[...new Set(o.t.filter(i=>Number.isInteger(i)&&i>=0&&i<25))]}:null;
const okRoom=d=>{const c=okCard(d);if(!c||!d.p||typeof d.p!='object')return null;c.p={};for(const[id,o]of Object.entries(d.p).slice(0,24)){const p=okP(o);if(isId(id,8)&&p)c.p[id]=p}return c};
// Each tab remembers its own player, so two windows in one browser can be two people
let tabMe='';
const rkeep=()=>{try{const L=localStorage,S=sessionStorage;if(room){tabMe=room.me;L.setItem('bingoroom',JSON.stringify(room));S.setItem('bingoroom',JSON.stringify(room))}else{S.setItem('bingoroom','');if(JSON.parse(L.getItem('bingoroom')||'null')?.me==tabMe)L.removeItem('bingoroom')}}catch{}};
const mine_=()=>room.s.p[room.me],ticks=o=>room&&o.g==room.s.g?[...o.t]:[],crew=()=>{const used=[];return Object.entries(room.s.p).filter(([,o])=>!o.out).sort((a,b)=>a[1].j-b[1].j||(a[0]<b[0]?-1:1)).map(([id,o])=>{
 // Two people can pick close colours at the same moment. The later one is moved along, the same way on every screen
 let k=o.k;for(let i=0;i<9&&used.some(x=>Math.abs((k-x+540)%360-180)<25);i++)k=(k+40)%360;used.push(k);return{id,...o,k,col:tint(k),t:ticks(o),me:id==room.me,on:id==room.me||here.includes(id)}})};
// The host is whoever has been in the longest. If they have been away for 20 seconds, the next one can deal
const awayAt=new Map(),host=()=>{const l=crew();for(const x of l)if(x.on)awayAt.delete(x.id);else if(!awayAt.has(x.id))awayAt.set(x.id,Date.now());return(l.find(x=>x.on||Date.now()-awayAt.get(x.id)<2e4)||l[0])?.id};let dealer='';
// One room in the database: read it, listen for changes, write to it. Only plain web requests, so it works on most networks
const fire=(base,room,me,on)=>{const u=`${base}/bingo/${room}`,had=new Map(),b64=b=>btoa(String.fromCharCode(...b)),at=sub=>`${u}/${sub=='h'?'h-'+me:sub.replace('/','-')}.json`;let up=false,dead=false,first=true,es,live=0,made=0,tries=0,t,q=Promise.resolve();
 const one=(k,v)=>{if(typeof v!='string'||had.get(k)===v)return;had.set(k,v);const i=k.indexOf('-'),sub=k[0]=='h'?'h':i<0?k:k.slice(0,i)+'/'+k.slice(i+1);try{on('msg',sub,Uint8Array.from(atob(v),c=>c.charCodeAt(0)),!first)}catch{}},all=d=>{for(const k in d||{})one(k,d[k])};
 const listen=()=>{es?.close();made=Date.now();live=0;try{es=new EventSource(u+'.json')}catch{return}const e=es,got=m=>{if(e!=es||dead)return;live=Date.now();try{const{path,data}=JSON.parse(m.data);path=='/'?all(data):one(path.slice(1),data)}catch{}};e.addEventListener('put',got);e.addEventListener('patch',got);e.addEventListener('keep-alive',()=>{if(e==es)live=Date.now()});e.onerror=()=>{if(e==es)live=0}};
 // Until the live feed is known to work, ask every few seconds instead
 const loop=async()=>{clearTimeout(t);if(dead)return;if(!up||Date.now()-live>75e3){const c=new AbortController(),x=setTimeout(()=>c.abort(),12e3);try{const a=await fetch(u+'.json',{signal:c.signal,cache:'no-store'});if(!a.ok){why=a.status;throw 0}const d=await a.json();if(dead)return;all(d);first=false;tries=0;if(!up){up=true;on('up')}if(Date.now()-made>6e4)listen()}catch{if(dead)return;if(++tries>1&&up){up=false;on('down')}}clearTimeout(x)}clearTimeout(t);t=setTimeout(loop,up&&!tries?3e3:Math.min(3e4,2e3*2**tries))};loop();
 const line=f=>q=q.then(f).then(a=>{if(!a.ok)why=a.status;return a.ok},()=>{why='blocked';return false});
 return{web:1,has:{},wait:{},get up(){return up},wake(){tries=0;loop()},send(sub,b){return b.length?line(()=>fetch(at(sub),{method:'PUT',body:JSON.stringify(b64(b))})):0},clear(){line(()=>fetch(u+'.json',{method:'DELETE'}))},bye(b){if(up)navigator.sendBeacon(at('h')+'?x-http-method-override=PUT',JSON.stringify(b64(b)))},close(){dead=true;clearTimeout(t);clearTimeout(this.t);es?.close()}}};
const net=(()=>{let late=null,byeb=null,R=[],key=null,run=0,beat,seen=new Map(),began=0,settled=false,known=new Set();const hosts=()=>window.relayCfg||['https://dbd-bingo-e01a0-default-rtdb.firebaseio.com'];
 const enc=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),b=new Uint8Array(12+d.length);b.set(iv);b.set(d,12);return b},dec=async b=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))));
 const out=async(sub,o,keep,to)=>{if(!key)return;const L=to?[to]:R;for(const r of L)if(r.web)post(r,sub,o);try{const b=await enc(o);for(const r of L)if(!r.web)r.send(sub,b,keep)}catch{}};
 // Only write what the database doesn't already hold, a moment later in case there is more. "Still here" is written once a minute
 const slot=(sub,o)=>sub=='h'?['h'+o.id,o.off?'off':Math.floor((+o.t||0)/6e4)]:[sub,sub=='c'?o.g+o.by:o.v];
 const post=(r,sub,o)=>{if(!r.up||!room?.s?.p[room.me])return;const[a,v]=slot(sub,o);if(r.has[a]===v&&!r.wait[sub])return;r.wait[sub]=o;r.t??=setTimeout(()=>flush(r),350)};
 const flush=async r=>{r.t=null;const w=r.wait;r.wait={};for(const[sub,o]of Object.entries(w)){if(!R.includes(r))return;const[a,v]=slot(sub,o);if(r.has[a]===v)continue;r.has[a]=v;let ok=false;try{ok=await r.send(sub,await enc(o))}catch{}if(ok){why='';if(r.bad>1){r.bad=0;state()}r.bad=0}else if(R.includes(r)){r.bad=(r.bad||0)+1;state();delete r.has[a];r.wait[sub]??=o;r.t??=setTimeout(()=>flush(r),8e3)}}};
 const meOut=to=>{if(room?.s?.p[room.me])out('p/'+room.me,mine_(),1,to)},cardOut=to=>{if(room?.s){const{r,c,g,by}=room.s;out('c',{r,c,g,by},1,to)}},hi=(q,to)=>{if(room)out('h',{id:room.me,q,v:room.s?.p[room.me]?.v||0,g:room.s?.g||0,t:Date.now()},0,to)};let nag=0,asked=0;
 // Messages can get lost, so after each change say which version we are on. Anyone who is behind asks for it again
 const echo=()=>{clearTimeout(nag);nag=setTimeout(()=>hi(),600)};
 const push=()=>{cardOut();meOut();echo()};
 const state=()=>{const l=!room?'off':R.some(r=>r.up&&!(r.bad>1))?(room.s?'on':settled?'empty':'join'):room.s?room.first?'make':'wait':'join';if(l=='on')room.first=0;if(l=='empty'&&room?.inv){room.inv=0;quit('ended');return}if(l!=link){link=l;ndraw()}};
 const fresh=()=>{const t=Date.now(),h=[...seen].filter(([,x])=>t-x<16e4).map(([id])=>id);if(h.sort().join()!=here.join()){here=h;return true}return false};
 // Sit down once the card and the other players are known. A full room frees the spot of someone who has been gone a while
 const sit=()=>{if(!room?.s||room.s.p[room.me]||!settled)return;const p=room.s.p,on=Object.keys(p).filter(id=>!p[id].out);if(on.length>=seats){const gone=on.find(id=>!(Date.now()-seen.get(id)<16e4)&&Date.now()-p[id].at>3e5);if(!gone)return full();p[gone]={...p[gone],out:true,v:p[gone].v+1};out('p/'+gone,p[gone],1)}p[room.me]={n:myName,j:Date.now(),v:1,g:room.s.g,at:Date.now(),k:hue(crew().map(x=>x.k)),t:[],out:false,...(myPic()?{a:myPic()}:{})};dealt=1;rkeep();push();hi(1);state();ndraw()};
 const full=()=>{stop();room=null;rkeep();ask='full';joinCode='';history.replaceState(null,'','#bingo');dealt=1;ndraw()};
 const got=async(sub,b,n,r,at)=>{let d;try{if(!b.length)return;d=await dec(b)}catch{return}if(n!=run||!room||!d)return;if(r.web){const[a,v]=slot(sub,d);r.has[a]=v}const sat=()=>room.s?.p[room.me];let ch=false;
  if(sub=='h'){if(!isId(d.id,8))return;if(d.id==room.me){if(d.off)hi();return}if(d.off)seen.delete(d.id);else{const isNew=!seen.has(d.id);seen.set(d.id,Math.max(seen.get(d.id)||0,at?Date.now():Math.min(Date.now(),+d.t||0)));if(d.q&&sat())push();else if(isNew&&sat()){meOut();echo()}const old=room.s?.p[d.id];if(sat()&&(d.v>(old?.v||0)||d.g>room.s.g)&&Date.now()-asked>1200){asked=Date.now();hi(1)}}ch=fresh()}
  else if(sub=='c'){const c=okCard(d);if(!c)return;const s=room.s;if(!s){room.s={...c,p:room.wait||{}};delete room.wait;ch=true}else if(c.g>s.g||c.g==s.g&&c.by>s.by){Object.assign(s,c);nsure=0;dealt=1;ch=true;if(sat())toast('New card for everyone')}}
  else if(sub.startsWith('p/')){const id=sub.slice(2),o=okP(d);if(!isId(id,8)||!o)return;const P=room.s?room.s.p:room.wait??={};if(id==room.me){const m=P[id];if(m&&!m.out&&o.x){m.x=1;m.v=Math.max(m.v,o.v);try{localStorage.setItem('bingokicked',JSON.stringify([...kicked(),room.code].slice(-20)))}catch{}quit('kicked');return}if(m&&!m.out&&o.v>=m.v){if(o.out){m.v=o.v+1;m.j=Date.now();meOut();ch=true}else if(JSON.stringify(okP(m))!=JSON.stringify(o)){P[id]=o;ch=true}}}
   else if(!P[id]||o.v>P[id].v&&!P[id].x){if(!P[id]&&Object.keys(P).length>=24)return;const w=sat()?crew().find(x=>x.id==id):0;P[id]=o;ch=true;if(sat()&&settled){const x=crew().find(x=>x.id==id);if(x&&!w){if(!known.has(id)||w===undefined)toast(`${x.n} joined`)}else if(w&&!x)toast(`${w.n} ${o.x?'was kicked':'left'}`);else if(x&&w&&(x.w|0)>(w.w|0)){$('v-bingo').hidden?toast(`${x.n} got a bingo!`):party(x.n,x.col)}}known.add(id)}}
  // If two people take the last spot at once, the later one gives it up
  if(sat()&&!mine_().out&&crew().findIndex(x=>x.me)>=seats){const m=mine_();m.out=true;m.v++;meOut();return full()}
  if(ch){if(!sat())sit();rkeep();state();ndraw()}};
 const go=async()=>{const n=++run;slow=false;why='';clearTimeout(late);late=setTimeout(()=>{if(n==run&&room&&!R.some(r=>r.up&&!(r.bad>1))){slow=true;ndraw()}},2e4);for(const r of R)r.close();R=[];seen.clear();here=[];settled=false;if(!room)return;state();
  try{const t=new TextEncoder(),h=new Uint8Array(await crypto.subtle.digest('SHA-256',t.encode('jaq-dbd-bingo-room-'+room.code))),base=await crypto.subtle.importKey('raw',t.encode(room.code),'PBKDF2',false,['deriveKey']);const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:t.encode('jaq-dbd-bingo'),iterations:15e4},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);if(n!=run)return;key=k;
   const topic=[...h.slice(0,12)].map(x=>x.toString(16).padStart(2,'0')).join(''),bye=byeb=await enc({id:room.me,off:1});if(n!=run)return;
   R=hosts().map((u,i)=>{let q=Promise.resolve();const ear=(ev,sub,b,at)=>{q=q.then(()=>hear(ev,sub,b,at)).catch(()=>{})},hear=(ev,sub,b,at)=>{if(n!=run)return;if(ev=='msg')return got(sub,b,n,r,at);{if(ev=='up'){if(room.s?.p[room.me]){cardOut(r);meOut(r)}hi(1,r);setTimeout(()=>{if(n==run&&!settled){settled=true;sit();state();ndraw()}},1600)}state()}};const r=fire(u,topic,room.me,ear);return r})}catch{link='bad';ndraw();return}
  clearInterval(beat);beat=setInterval(()=>{if(n!=run)return clearInterval(beat);hi(room.s?0:1);if(fresh()||room.s&&host()!=dealer)ndraw()},25e3)};
 const stop=()=>{run++;clearInterval(beat);const a=R,s=room?.s,me=room?.me;R=[];if(s&&me){const alone=!Object.entries(s.p).some(([id,o])=>id!=me&&!o.out);
   // The last one out clears the table
   if(alone)for(const r of a)r.clear()}for(const r of a)r.close();link='off';here=[];settled=false;known.clear()};
 const leave=async()=>{ninvited.clear();nfq='';if(room?.s?.p[room.me]){const m=mine_(),me=room.me;m.out=true;m.v++;const a=R;try{const b=await enc(m),h=await enc({id:me,off:1});for(const r of a){r.send('p/'+me,b,1);r.send('h',h,0)}}catch{}}stop()};
 addEventListener('pagehide',()=>{if(room?.s?.p[room.me])for(const r of R)if(r.web){r.bye(byeb);r.has['h'+room.me]='off'}});const wake=()=>{if(room){if(link=='off')go();else for(const r of R)r.wake()}};document.addEventListener('visibilitychange',()=>{if(!document.hidden){wake();if(room)hi(1)}});addEventListener('online',wake);addEventListener('pageshow',e=>{if(e.persisted)wake()});
 const boot=id=>{const o=room.s.p[id];o.out=true;o.x=1;o.v++;o.at=Date.now();rkeep();out('p/'+id,o,1)};
 return{go,push,leave,kick:boot}})();
const roomLink=()=>location.href.split('#')[0]+'#bingo/'+room.code;
const enter=(code,s)=>{ask='';joinCode='';const me=rid(8);room={code,me,s:null};if(s){room.s={r:s.r,c:s.c,g:1,by:me,p:{[me]:{n:myName,j:Date.now(),v:1,g:1,at:Date.now(),k:hue(),t:[],out:false,...(myPic()?{a:myPic()}:{})}}};room.first=1}dealt=1;rkeep();peek=0;history.replaceState(null,'','#bingo');net.go();ndraw()};
const quit=w=>leave(w),leave=async why=>{await net.leave();room=null;kick='';ask=why||'';joinCode='';rkeep();if(location.hash.startsWith('#bingo'))history.replaceState(null,'','#bingo');dealt=1;ndraw()};
try{const o=JSON.parse((sessionStorage.getItem('bingoroom')??localStorage.getItem('bingoroom'))||'null'),s=o&&okRoom(o.s);if(online&&o&&isId(o.code,6)&&isId(o.me,8)&&s?.p[o.me]){room={code:o.code,me:o.me,s};rkeep()}}catch{}
// The address decides: #bingo/CODE opens that room
const nopen=async c=>{if(!online)return;c=(c||'').toUpperCase();if(isId(c,6)&&c!=room?.code){if(room)await leave();if(kicked().includes(c)){ask='kicked';history.replaceState(null,'','#bingo');dealt=1;ndraw();return}if(window.bjoin==c){window.bjoin='';const v=myName||tidy(window.dbdUser?.name||'');if(v){myName=v;try{localStorage.setItem('bingoname',v)}catch{}enter(c);if(room)room.inv=1;return}}history.replaceState(null,'','#bingo');joinCode=c;peek=0;ask='join';dealt=1;ndraw()}else if(room){history.replaceState(null,'','#bingo');if(link=='off')net.go()}};
const nside_=(n)=>{const nm=`<label class="nname"><span>Your name</span><input id="nname" maxlength="14" autocomplete="nickname" value="${esc(myName||tidy(window.dbdUser?.name||'').slice(0,14))}" placeholder="Name"></label>`;
 if(ask=='kicked')return '<h2>The host removed you</h2><button class="go" data-g="back">OK</button>';
 if(ask=='ended')return '<h2>That game has ended</h2><p>Everyone has left it. Ask your friend to invite you again.</p><button class="go" data-g="back">OK</button>';
 if(ask=='full')return '<h2>That room is full</h2><p>Up to 4 can play together.</p><button class="go" data-g="back">OK</button>';
 if(ask)return `<h2>Play with friends</h2><div class="nsec">${nm}<button class="go" data-g="make">Create a game</button></div><div class="nsec"><p class="nlab">Join with a code</p><div class="njoin"><input id="ncode" class="ncodein${peek?'':' mask'}" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(joinCode)}" placeholder="ABC234" aria-label="Game code"><button class="neye" data-g="show" aria-label="${peek?'Hide code':'Show code'}" title="${peek?'Hide code':'Show code'}">${svg(peek?'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.300 4M6.600 6.600C3.800 8.300 2 12 2 12s4 7 10 7a9.600 9.600 0 0 0 5.400-1.600M9.900 9.900a3 3 0 0 0 4.200 4.200"/>':'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>')}</button><button class="sm" data-g="join">Join</button></div></div>${joinCode?'<button class="nnot" data-g="back">Cancel</button>':''}`;
 if(!room)return online?'<button class="sm" data-g="friends">Play with friends</button>':!site?'':`<a class="sm" href="${site}" target="_blank" rel="noopener">Play with friends</a>`;return ''};
// Eleven colours and a dice for any other. The ones your friends have are greyed out
const picker=(now,l=[])=>`<div class="ncol"><span>Your colour</span><div role="group" aria-label="Your colour">${hues.slice(0,11).map(([k],i)=>{const off=l.some(x=>Math.abs((k-x+540)%360-180)<25);return`<button data-k="${k}" style="background:${tint(k)}" aria-label="Colour ${i+1}" aria-pressed="${k==now}"${off?' disabled':''}></button>`}).join('')}<button data-k="r" aria-label="Random colour" title="Random colour">${I.dice}</button></div></div>`;
const nroom=()=>{if(window.dbdUser&&window.dbdFr&&!nroom.f){nroom.f=1;fget().then(ndraw).catch(()=>{})}const s=room.s,st={on:'Connected',make:'Connecting…',wait:'Reconnecting…',join:'Joining…',empty:'Nobody is in that game yet. Check the code, or wait here.',bad:'Couldn’t connect',off:''}[link];const no=why&&link!='on'?`Can’t send to the game (${why}). Trying again…`:slow&&['make','wait','join'].includes(link)?'Can’t connect. Check your internet and refresh.':'';if(!s||!s.p[room.me])return `<div class="nbox"><h2>Joining</h2><p class="nst">${no?no:link=='empty'||link=='bad'?st:'Finding your friends…'}</p><button class="sm" data-g="leave">Leave</button></div>`;
 dealer=host();const l=crew().sort((a,b)=>(b.w|0)-(a.w|0)||b.t.length-a.t.length||a.j-b.j),top=l[0]&&(l[0].w|0)>0&&!(l[1]&&(l[1].w|0)==(l[0].w|0))?l[0].id:'';const boss=dealer==room.me;return `<div class="nbox"><p class="nst ${link}">${no||st}${link=='on'?`<span>${l.length} of ${seats}</span>`:''}</p>${s.c?.length==25?`<p class="ntier t-${btier(s.r,s.c).toLowerCase()}">${btier(s.r,s.c)} card</p>`:''}<ol class="ncrew">${l.map(x=>x.id==kick&&boss&&!x.me?`<li class="nkick"><b>Kick ${esc(x.n)}?</b><button data-g="kick" class="yes">Kick</button><button data-g="keep">Cancel</button></li>`:`<li class="${x.on?'':'off'}">${boss&&!x.me?`<button class="nx" data-kick="${x.id}" aria-label="Kick ${esc(x.n)}" title="Kick ${esc(x.n)}" style="--c:${x.col}"><span${x.a?' class="pic"':''}>${x.a?`<img src="${esc(x.a)}" alt="" referrerpolicy="no-referrer">`:esc([...x.n][0].toUpperCase())}</span></button>`:`<i style="background:${x.col}"${x.a?' class="pic"':''}>${x.a?`<img src="${esc(x.a)}" alt="" referrerpolicy="no-referrer">`:esc([...x.n][0].toUpperCase())}</i>`}<b>${esc(x.n)}${x.me?' <small>you</small>':''}</b><span class="nw" title="Bingos won">${x.w|0}<small>win${(x.w|0)==1?'':'s'}</small></span>${x.on?'':'<em>Away</em>'}</li>`).join('')}</ol>
<div class="nsec"><p class="nlab">Game code</p><div class="ncode2"><button class="npeek2" data-g="peek" aria-expanded="${!!peek}">${peek?`<b>${room.code}</b>`:'<span>Click to reveal</span>'}</button><button class="neye" data-g="copy" aria-label="Copy code" title="Copy code">${I.copy}</button><button class="neye" data-g="link" aria-label="Copy link" title="Copy invite link">${svg('<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>')}</button></div></div>${window.dbdUser?ninvBox():''}<div class="nsec">${picker(l.find(x=>x.me).k,l.filter(x=>!x.me).map(x=>x.k))}</div>${dealer==room.me&&nsure?`<div class="nsec"><p class="nsub">Deal everyone a new card?</p><div class="nrow2"><button class="go" data-g="new">${I.dice}New card</button><button class="sm" data-g="no">Keep it</button></div></div>`:`<div class="nrow2">${dealer==room.me?`<button class="sm" data-g="ask">${I.dice}New card</button>`:''}<button class="sm" data-g="leave">Leave</button></div>`}</div>`};
const ndraw=()=>{if($('v-bingo').hidden&&$('bn').firstChild)return;const R=room?.s?.p[room.me]?room.s:null,r=R?R.r:bn.role,typed=$('nname')?.value,typed2=$('ncode')?.value,el=document.activeElement,foc=$('bn').contains(el)?el.id?'#'+el.id:el.dataset.n!=null?`[data-n="${el.dataset.n}"]`:el.dataset.g?`[data-g=${el.dataset.g}]`:'':'';press('nside',r);$('nside').hidden=!!room;if(!room&&!ask)ask='pick';
 const b=R?{c:R.c,t:ticks(mine_())}:null,w=b?won5(b):[],hit=new Set(w.flat()),n=b?b.t.length:0,all=R?crew():[],col=R?all.find(x=>x.me)?.col:tint(b?.k??210);
 const who=(i,l=all.filter(x=>x.t.includes(i)))=>l.length?`<span class="nwho">${l.map(x=>`<i style="background:${x.col}" title="${esc(x.n)}"${x.a?' class="pic"':''}>${x.a?`<img src="${esc(x.a)}" alt="" referrerpolicy="no-referrer">`:esc([...x.n][0].toUpperCase())}</i>`).join('')}</span>`:'';
 const card=b?b.c.map((t,i)=>`<button class="nsq${b.t.includes(i)?' on':''}${hit.has(i)?' hit':''}" data-n="${i}" aria-pressed="${b.t.includes(i)}">${pk(btask[r].find(x=>x[0]==t)[1])}<span>${esc(t)}</span>${who(i)}</button>`).join(''):Array.from({length:25},()=>'<div class="nsq"></div>').join('')+(room?'':`<p class="nwait">Create or join a game to get your card</p>`);
 $('bn').innerHTML=`<div class="nmain ${r=='k'?'red':'blue'}"><div class="ncard${dealt?' new':''}" style="--pc:${col}"><div class="nhead${b&&lined(b.t)?' all':''}" aria-hidden="true">${[...'BINGO'].map((x,i)=>`<b style="--n:${i}">${x}</b>`).join('')}</div><div class="ngrid">${card}</div></div>
${room?nroom():ask?`<div class="nbox">${nside_()}</div>`:''}</div>`;dealt=0;if(typed&&$('nname'))$('nname').value=typed;if(typed2&&$('ncode'))$('ncode').value=typed2;if(foc)$('bn').querySelector(foc)?.focus({preventScroll:true})};
$('bn').addEventListener('input',e=>{if(e.target.id!='nfq')return;nfq=e.target.value;const q=nfq.trim().toLowerCase();let n=0;$('bn').querySelectorAll('.ninvr').forEach(r=>{const h=!!q&&!r.dataset.fn.includes(q);r.hidden=h;if(!h)n++});const z=$('bn').querySelector('.nfnone');if(z)z.hidden=!!n});
$('nside').onclick=e=>{const v=e.target.dataset.v;if(v&&v!=bn.role&&!room){bn.role=v;nsure=0;dealt=1;nkeep();ndraw()}};
$('bn').onkeydown=e=>{if(e.key=='Enter'&&e.target.tagName=='INPUT')$('bn').querySelector(e.target.id=='ncode'||$('ncode')?.value?'[data-g=join]':'[data-g=make]')?.click()};
// A win lights up B I N G O on the card, with a short note
const party=(name)=>{toast(name?`${name} got a bingo!`:'Bingo! That’s a win')};
const cheer=(had,b,key)=>{const k=best(key,had,b);if(k)party('',room?.s?crew().find(x=>x.me).col:tint(b.k??bn[bn.role].k))};
$('bn').onclick=e=>{const x=e.target.closest('button');if(!x)return;const{n,g,k,kick:who}=x.dataset;let q='';
 if(x.dataset.inv){const to=x.dataset.inv;if(!window.dbdInv)return;if(!room){const v=tidy($('nname')?.value||'');if(!v){toast('Type a name first');$('nname')?.focus();return}myName=v;try{localStorage.setItem('bingoname',v)}catch{}ninvited.clear();enter(rid(6),{r:bn.role,c:deal(bn.role).c})}x.disabled=true;dbdInv.send(to,room.code).then(()=>{ninvited.add(to);toast('Invite sent');ndraw()},err=>{console.warn(err);x.disabled=false;toast(/relation|does not exist|schema cache/i.test(err?.message||'')?'Invites need the latest Supabase setup':'Couldn’t send that invite')});return}

 if(g=='friends'||g=='back'){if(g=='back'&&joinCode)history.replaceState(null,'','#bingo');ask='pick';joinCode='';if(ask&&window.dbdFr)fget().then(()=>{if(ask)ndraw()}).catch(()=>{});ndraw();$('nname')?.focus();return}
 if(g=='make'||g=='join'){const v=tidy($('nname').value);if(!v){toast('Type a name first');$('nname').focus();return}myName=v;try{localStorage.setItem('bingoname',v)}catch{}if(g=='join'){const k=$('ncode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!isId(k,6)){toast('Type the 6 character code');$('ncode').focus();return}if(kicked().includes(k)){ask='kicked';ndraw();return}enter(k)}else enter(rid(6),{r:bn.role,c:deal(bn.role).c});return}
 if(g=='copy'||g=='link'){const l=g=='copy'?room.code:roomLink();(navigator.clipboard?.writeText(l)||Promise.reject()).then(()=>toast(g=='copy'?'Code copied':'Link copied'),()=>toast('Your browser blocked copying'));return}
 if(g=='peek'){peek=!peek;ndraw();return}
 if(g=='show'){peek=!peek;ndraw();return}
 if(g=='leave'){leave();return}
 if(room){const s=room.s;if(!s?.p[room.me])return;const m=mine_();m.at=Date.now();
  if(n!=null){if(bwait)return;const i=+n,t=ticks(m),had={t};m.t=t.includes(i)?t.filter(y=>y!=i):[...t,i];m.g=s.g;m.v++;if(!lined(had.t)&&lined(m.t)){m.w=(m.w|0)+1;cheer(had,{t:ticks(m)},room.code+s.g);const g0=s.g;bwait=1;setTimeout(()=>{bwait=0;if(!room?.s||room.s.g!=g0)return ndraw();const s=room.s,me=mine_();s.c=deal(s.r).c;s.g++;s.by=room.me;me.t=[];me.g=s.g;me.v++;dealt=1;rkeep();net.push();ndraw();toast('New card for everyone')},2600)}}
  else if(g=='ask'){nsure=1;q='[data-g=new]'}
  else if(g=='no'){nsure=0;q='[data-g=ask]'}
  else if(g=='new'){nsure=0;if(host()!=room.me)return ndraw();s.c=deal(s.r).c;s.g++;s.by=room.me;m.t=[];m.g=s.g;m.v++;dealt=1}
  else if(k){m.k=k=='r'?hue(crew().map(x=>x.k)):+k;m.v++;q=`[data-k="${k}"]`}
  rkeep();if(g!='ask'&&g!='no')net.push();ndraw();if(q)$('bn').querySelector(q)?.focus({preventScroll:true});return}
 ndraw()};
// The page to choose a challenge, with how far along each one is
const cdraw=()=>{const s=Object.keys(sface),n=s.filter(bsafe).length;$('cb').textContent=bg.log.length?`${n} of ${s.length} safe`:'By Zerbs. Get every survivor out alive';$('ch').textContent=hc.s?.log.length?`${hstat(hc.s).g.name}, ${hstat(hc.s).left.length} left`:'One life each, all the way to Iridescent I';const n5=['s','k'].map(r=>bn[r]?bn[r].t.length:0);$('cn').textContent=room?'You’re in a game':'Play with friends';
 const wb=['k','s'].map(r=>Math.max(0,...wcast(r).map(n=>wrun(r,n).best)));$('cw').textContent=ws.log.length?`Best streak: ${wb[0]} killer, ${wb[1]} survivor`:'How many wins in a row can you get?';
 $('ca').textContent=adg.got.length?`${adg.got.length} of ${wcast('k').length+wcast('s').length} adepts done`:'Win with only a character’s own perks';
 $('cl').textContent=alr?.log.length?`${lstat().at} of ${abc.length} killers passed`:'Every killer, A to Z, in order'};
// Home
// Two survivor builds and a killer build that change every day
let shown=-1;const today=()=>{const n=new Date(),d=Math.floor((n-n.getTimezoneOffset()*6e4)/864e5);if(d==shown)return;shown=d;const P=l=>l.filter(b=>b[2].includes('Meta')),B=P(builds),K=P(kall);const s1=B[d*37%B.length],s2=B[(d*37+33)%B.length],k1=K[d*131%K.length],k2=K.slice(d*131%K.length+1).concat(K).find(b=>b[5]!=k1[5])||K[(d*131+61)%K.length];
 // two survivor and two killer builds; survivor ones get a "Survivor" label where the killer's name goes
 $('htop').innerHTML=st([s1,k1,s2,k2].map(b=>b[5]?card(b):card(b).replace('<h3>','<span class="by sv">Survivor</span><h3>')));
 $('htop').querySelectorAll('.set button').forEach(b=>{const t=[...b.childNodes].filter(n=>n.nodeType==3);if(!t.length)return;const s=document.createElement('span');s.className='pl';s.textContent=t.map(n=>n.textContent).join('').replace(/\u00ad/g,'');t.forEach(n=>n.remove());b.append(s)});tfit()};
// perk names on the home cards stay on one line: each shrinks just enough to fit (never squashed)
const tfit=()=>{};
addEventListener('resize',()=>{clearTimeout(tfit.t);tfit.t=setTimeout(tfit,120)});document.fonts?.ready.then(tfit);addEventListener('hashchange',()=>setTimeout(tfit,50));today();
// New meta builds arrive in meta.json between site updates: survivor [name, perks, styles, item and add-ons, tip], killer the same plus the
// killer's name. "retired" lists builds that are no longer meta. Anything that doesn't check out is left alone
const four=(b,r)=>okb(b)&&b[1].length==4&&new Set(b[1]).size==4&&b[1].every(p=>info[p][1]==r)&&typeof b[4]=='string';
fetch('meta.json?t='+Date.now(),{cache:'no-store'}).then(q=>q.ok?q.json():0).then(d=>{if(!d)return;const old=new Set(d.retired||[]),set=(l,r,o)=>{const has=new Set(l.map(b=>b[0]+'|'+(b[5]||'')));for(const b of l)if(old.has(b[0])&&b[2].length>1)b[2]=b[2].filter(x=>x!='Meta');
 const ok=(o||[]).slice(0,120).map(b=>Array.isArray(b?.[1])?[b[0],b[1].map(now),...b.slice(2)]:b).filter(b=>four(b,r)&&(r=='s'||b[5])&&b[2].every(c=>c in(r=='k'?kcats:cats))&&!has.has(b[0]+'|'+(b[5]||'')));l.unshift(...ok);return ok.length};
 const n=set(builds,'s',d.survivor)+set(kall,'k',d.killer);if(n||old.size){kmixed();shown=-1;today();draw(1)}}).catch(()=>{});
$('hsurv').innerHTML=Object.keys(sface).reverse().map(sf).join('');
$('hkill').innerHTML=Object.keys(kface).reverse().map(kf).join('');
$('tg').innerHTML=face('The Huntress')+['Lethal Pursuer','Darkness Revealed'].map(pk).join('');

document.querySelectorAll('[data-by]').forEach(b=>{const l=$(b.dataset.of);b.onclick=()=>l.scrollBy({left:b.dataset.by*l.clientWidth*.8,behavior:calm?'auto':'smooth'})});
// Mouse wheel over a row of characters moves the row. At either end the page scrolls again after a short pause
for(const l of[$('sreel'),$('hkill'),$('hsurv')]){let to=0,mid=0,x=0,on=0,last=0,then=0;
 const stop=()=>{cancelAnimationFrame(on);on=0;l.classList.remove('moving')};
 // eases in and out by time, not by frame, and keeps its own fractional place
 const glide=t=>{const dt=Math.min(t-then,50);then=t;const k=calm?1:1-Math.exp(-dt/70);mid+=(to-mid)*k;x+=(mid-x)*k;if(Math.abs(to-x)<.4){l.scrollLeft=to;return stop()}l.scrollLeft=x;on=requestAnimationFrame(glide)};
 l.addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){stop();return}const max=l.scrollWidth-l.clientWidth;if(max<2)return;const from=on?to:l.scrollLeft,step=e.deltaY*(e.deltaMode==1?33:e.deltaMode==2?l.clientWidth*.8:1)*1.6,next=Math.max(0,Math.min(max,from+step));
  if(Math.abs(next-from)<1){if(on||e.timeStamp-last<350){e.preventDefault();last=e.timeStamp}return}
  e.preventDefault();last=e.timeStamp;to=next;if(!on){hide();x=mid=l.scrollLeft;then=performance.now();l.classList.add('moving');on=requestAnimationFrame(glide)}},{passive:false});
 l.addEventListener('pointerdown',stop)}
// Embers over the hero
const cv=$('embers'),cx=cv.getContext('2d');let em=[],seen=true,raf=0;
const size=()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight;em=Array.from({length:Math.min(70,cv.width/18|0)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,v:.25+Math.random()*.9,r:.6+Math.random()*1.7,a:Math.random()*7}))};
const burn=()=>{raf=0;if(!seen||$('v-home').hidden||document.hidden)return;cx.clearRect(0,0,cv.width,cv.height);for(const p of em){p.y-=p.v;p.a+=.03;p.x+=Math.sin(p.a)*.4;if(p.y<0){p.y=cv.height;p.x=Math.random()*cv.width}cx.globalAlpha=.35+.45*Math.abs(Math.sin(p.a));cx.fillStyle='#ff5a52';cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}raf=requestAnimationFrame(burn)};
const light=()=>{if(!calm&&!raf)raf=requestAnimationFrame(burn)};
const io=new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;light()});io.observe(cv);const ro=new ResizeObserver(()=>{if(cv.clientWidth)size();underline()});document.addEventListener('visibilitychange',light);
// Perk info: hover or focus shows it, click or tap keeps it open
let pinned=0,away,cur=null;
const hide=()=>{$('tip').hidden=true;pinned=0;cur=null};
const tip=(b,pin)=>{clearTimeout(away);const p=b.dataset.p,n=info[p]?blist[info[p][1]].filter(x=>x[1].includes(p)).length:0;const g=gown[b.dataset.a];if(!info[p]&&!g)return;pinned=pin;cur=b;const t=$('tip');($('who').open?$('who'):document.body).append(t);
 t.innerHTML=g?`<b>${esc(g[0][0])}</b><small>${rare[g[0][1]]} · ${esc(g[1])}</small><p>${esc(g[0][3])}</p>`:`<b>${esc(p)}</b><small>${esc(info[p][0])} · ${info[p][1]=='k'?'Killer':'Survivor'}</small><p>${esc(info[p][2])}</p>${was(p)[0]?`<p class="dim">Also known as ${esc(was(p)[0])}</p>`:''}${n?`<button class="go" data-go="${esc(p)}">See ${n} build${n==1?'':'s'}</button>`:''}`;t.hidden=false;
 const r=b.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';t.style.top=Math.max(8,r.bottom+h+10<innerHeight?r.bottom+8:r.top-h-8)+'px'};
// No perk info pop-ups on the challenge pages
const at=e=>{const b=e.target.closest?.('button[data-p],button[data-a]');return b&&!['challenges','bodyguard','hardcore','bingo','streaks','adept','alphabet'].includes(location.hash.slice(1).split('/')[0])?b:null};
// Hover only counts while the pointer is on the icon itself: inside the diamond for perks, the square for add-ons. Leaving it hides the info at once
const onIcon=(b,x,y)=>{if(b.closest('#v-perks'))return true;const i=b.querySelector('.sp,.letter');if(!i)return true;const r=i.getBoundingClientRect(),dx=Math.abs(x-(r.left+r.width/2))/(r.width/2),dy=Math.abs(y-(r.top+r.height/2))/(r.height/2);return b.dataset.p?dx+dy<=.9:dx<=1&&dy<=1};
let hv=0;document.addEventListener('pointermove',e=>{if(e.pointerType=='touch'||hv)return;hv=requestAnimationFrame(()=>{hv=0;const b=at(e),on=b&&onIcon(b,e.clientX,e.clientY);if(on){if(b!=cur)tip(b,0)}else if(cur&&!pinned)hide()})},{passive:true});
document.addEventListener('pointerleave',()=>{if(cur&&!pinned)hide()});
document.addEventListener('focusin',e=>{const b=at(e);if(b&&b.matches(':focus-visible'))tip(b,0)});
document.addEventListener('click',e=>{const g=e.target.dataset?.go,b=at(e),w=e.target.closest('[data-who]');if(g){hide();pick(g)}else if(w){hide();open(w.dataset.who)}else if(b)tip(b,1);else if(!e.target.closest('#tip'))hide()});
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('scroll',()=>{if(cur)hide()},{passive:true});
// Win streaks: one log for both roles, kept in this browser. Every streak is worked out from the log, so undo just drops the last match
const wcast=r=>Object.keys(r=='k'?kface:sface);
let ws={role:'k',ch:{k:null,s:null},log:[]},wsure=0;
try{const o=JSON.parse(localStorage.getItem('streaks')||'null');if(o&&Array.isArray(o.log)){ws.log=o.log.filter(m=>m&&(m.r=='k'||m.r=='s')&&wcast(m.r).includes(m.ch)).map(m=>({r:m.r,ch:m.ch,win:!!m.win}));ws.role=o.role=='s'?'s':'k';for(const r of['k','s'])ws.ch[r]=wcast(r).includes(o.ch?.[r])?o.ch[r]:null}}catch{}
const wkeep=()=>{try{localStorage.setItem('streaks',JSON.stringify(ws))}catch{toast('This browser won’t keep your streaks')}};
// cur = wins in a row right now, best = the longest ever, for one character
const wrun=(r,ch)=>{let cur=0,best=0,w=0,n=0;for(const m of ws.log)if(m.r==r&&(!ch||m.ch==ch)){n++;if(m.win){w++;cur++;best=Math.max(best,cur)}else cur=0}return{cur,best,w,n}};
const games=n=>`${n} match${n==1?'':'es'}`;
const wdraw=()=>{const R=ws.role,k=R=='k',who=k?'killer':'survivor',all=wcast(R),c=ws.ch[R],pic=n=>k?face(n):sp('surv',sface[n]),fc=k?'face':'face sv',L=ws.log.filter(m=>m.r==R),
 s=c?wrun(R,c):{cur:0,best:0,w:0,n:0},tot=wrun(R),runs=Object.fromEntries(all.map(n=>[n,wrun(R,n)])),hot=all.filter(n=>runs[n].cur>0).sort((a,b)=>runs[b].cur-runs[a].cur),top=all.filter(n=>runs[n].best>0).sort((a,b)=>runs[b].best-runs[a].best).slice(0,5),rest=all.filter(n=>!hot.includes(n)).reverse(),
 yes=k?'Win':'Escaped',no=k?'Loss':'Died',best=top[0]?runs[top[0]].best:0;
 press('wside',R);
 const cell=n=>`<button class="${fc}" data-wch="${esc(n)}" aria-pressed="${n==c}">${pic(n)}${runs[n].cur?`<em class="wsn" aria-label="${runs[n].cur} in a row">${runs[n].cur}</em>`:''}<b>${esc(n)}</b></button>`,
  group=(t,l)=>l.length?`<section class="bgrp"><h3>${t}<small>${l.length}</small></h3><div class="bcast">${l.map(cell).join('')}</div></section>`:'';
 // walk the log forwards so each loss knows which streak it ended
 const run={},rows=L.map((m,i)=>{const was=run[m.ch]||0;run[m.ch]=m.win?was+1:0;return{m,i,n:m.win?was+1:was}}).reverse().slice(0,40);
 $('ws').innerHTML=`<div class="btop"><h2>${best}<small> best ${who} streak${top[0]?`, ${esc(top[0])}`:''}</small></h2><dl><div><dt>Matches</dt><dd>${L.length}</dd></div><div><dt>Wins</dt><dd>${tot.w}</dd></div><div><dt>Win rate</dt><dd>${L.length?Math.round(tot.w/L.length*100)+'%':'–'}</dd></div></dl></div>
<div class="bmain"><div class="bside"><div class="bvip${k?'':' sv'}">${c?pic(c):`<i class="void">${I.plus}</i>`}<button class="sm hrand" data-w="rand">${I.dice}Random</button><div><b>${esc(c||`Pick a ${who}`)}</b><small>${c?`${s.w} wins from ${games(s.n)}`:''}</small></div></div>
<div class="bbox"><div class="wnow"><div><span>Wins in a row</span><b>${s.cur}</b></div><div><span>Best streak</span><b>${s.best}</b></div></div><p>${k?'You choose what counts as a win, like 3 or 4 kills. Stick to it.':'Escaping counts as a win, hatch included.'}</p>
<div class="bbtn"><button class="go live" data-w="win"${c?'':' disabled'}>${yes}</button><button class="go" data-w="lose"${c?'':' disabled'}>${no}</button></div></div>
${acts('w',L.length,wsure,L.length)}</div>
<div class="bboard"><div class="head"><h2>${k?'Killers':'Survivors'}</h2><label class="find"><span class="sr">Find a ${who}</span><input type="search" data-find placeholder="Find a ${who}" autocomplete="off"></label></div>
${top.length?`<section class="bgrp"><h3>Best streaks</h3><ol class="wtop">${top.map((n,i)=>`<li><span class="dim">${i+1}</span><span class="${fc}">${pic(n)}</span><b>${esc(n)}</b><em>${runs[n].best}</em></li>`).join('')}</ol></section>`:''}
${group('On a streak',hot)}${group(hot.length?'Everyone else':`All ${k?'killers':'survivors'}`,rest)}</div></div>
${rows.length?`<div class="head"><h2>Matches</h2></div><ol class="blist">${rows.map(({m,i,n})=>`<li class="${m.win?'':'bad'}"><span class="dim">${i+1}</span><span class="${fc}">${pic(m.ch)}</span><span class="bw"><b>${esc(m.ch)}</b><small>${m.win?yes:no}</small></span><span class="dim">${m.win?`${n} in a row`:n>1?`Streak of ${n} ended`:''}</span></li>`).join('')}</ol>`:''}`};
$('ws').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const R=ws.role,{w:act,wch}=b.dataset;let q='';if(!act&&!wch)return;if(act!='ask')wsure=0;
 if(wch){ws.ch[R]=wch==ws.ch[R]?null:wch;q=toPanel('ws',ws.ch[R],`[data-wch="${CSS.escape(wch)}"]`)}
 else if(act=='rand'){ws.ch[R]=any(wcast(R),[ws.ch[R]]);q='[data-w=rand]'}
 else if(act=='win'||act=='lose'){const ch=ws.ch[R],was=wrun(R,ch).cur,m={r:R,ch,win:act=='win'};ws.log.push(m);const z=wrun(R,ch);
  toast(m.win?(z.cur>1&&z.cur==z.best&&z.cur>was?`${z.cur} in a row, your best with ${ch}`:`${z.cur} in a row`):was>1?`Streak of ${was} ended`:'Loss logged',()=>{const i=ws.log.lastIndexOf(m);if(i>=0){ws.log.splice(i,1);wkeep();wdraw()}});q=`[data-w=${act}]`}
 else if(act=='undo'){const i=ws.log.map(m=>m.r).lastIndexOf(R);if(i>=0){ws.ch[R]=ws.log[i].ch;ws.log.splice(i,1)}}
 else if(act=='ask'){wsure=1;q='[data-w=new]'}
 else if(act=='new'){ws.log=ws.log.filter(m=>m.r!=R);scrollTo(0,0)}
 wkeep();wdraw();if(q)$('ws').querySelector(q)?.focus({preventScroll:true})};
$('wside').onclick=e=>{const b=e.target.closest('button');if(!b)return;ws.role=b.dataset.v;wsure=0;wkeep();wdraw();b.focus({preventScroll:true})};
// Adept hunter: win with only a character's own three perks. Kept in this browser, in the order you got them
// A few perks were made general when a character's licence changed, but they still count for that character's adept
const adeptExtra={'The Cenobite':['No Holds Barred']},own3=n=>[...perks.filter(p=>norm(info[p][0])==norm(n)),...(adeptExtra[n]||[]).filter(p=>info[p])];
let adg={role:'k',got:[],next:{k:null,s:null},show:'todo'},asure=0;
try{const o=JSON.parse(localStorage.getItem('adept')||'null');if(o&&Array.isArray(o.got)){adg.got=o.got.filter(x=>x&&(x.r=='k'||x.r=='s')&&wcast(x.r).includes(x.ch)).map(x=>({r:x.r,ch:x.ch,t:+x.t||0}));adg.role=o.role=='s'?'s':'k';adg.show=['todo','got','all'].includes(o.show)?o.show:'todo';for(const r of['k','s'])adg.next[r]=wcast(r).includes(o.next?.[r])?o.next[r]:null}}catch{}
const akeep=()=>{try{localStorage.setItem('adept',JSON.stringify(adg))}catch{toast('This browser won’t keep your adepts')}};
const adone=(r,n)=>adg.got.find(x=>x.r==r&&x.ch==n);
const adraw=()=>{const R=adg.role,k=R=='k',who=k?'killer':'survivor',all=wcast(R),pic=n=>k?face(n):sp('surv',sface[n]),fc=k?'face':'face sv',got=all.filter(n=>adone(R,n)),todo=all.filter(n=>!adone(R,n)),
 nk=wcast('k'),ns=wcast('s'),gk=nk.filter(n=>adone('k',n)).length,gs=ns.filter(n=>adone('s',n)).length,f=adg.show;
 if(!adg.next[R]&&todo.length){adg.next[R]=any(todo);akeep()}
 const c=adg.next[R],d=c&&adone(R,c),ps=c?own3(c):[];press('aside',R);
 const cell=n=>{const y=adone(R,n);return `<button class="${fc}${y?' got':''}" data-ach="${esc(n)}" aria-pressed="${n==c}">${pic(n)}${y?`<em class="atick" aria-label="Done">${I.tick}</em>`:''}<b>${esc(n)}</b></button>`},
  group=(t,l,cl='')=>l.length?`<section class="bgrp ${cl}"><h3>${t}<small>${l.length}</small></h3><div class="bcast">${l.map(cell).join('')}</div></section>`:'';
 $('ad').innerHTML=`<div class="btop"><h2>${got.length}<small> of ${all.length} ${who} adepts</small></h2><div class="track" role="progressbar" aria-label="${who} adepts done" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${got.length}"><i style="width:${got.length/all.length*100}%"></i></div><dl><div><dt>Killers</dt><dd>${gk}/${nk.length}</dd></div><div><dt>Survivors</dt><dd>${gs}/${ns.length}</dd></div></dl></div>
<div class="bmain"><div class="bside">${!todo.length&&!c?'':`<div class="bvip${k?'':' sv'}${d?' adid':''}">${c?pic(c):`<i class="void">${I.plus}</i>`}<button class="sm hrand" data-ad="rand">${I.dice}${todo.length?'Random':'Pick'}</button><div><b>${esc(c||`Pick a ${who}`)}</b><small>${d?`<em class="debt">Done</em>${d.t?new Date(d.t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):''}`:c?'Next adept':''}</small></div></div>
<div class="bbox"><div class="bname"><h3>Their perks</h3></div><div class="bperks three">${ps.map(p=>`<div>${pk(p)}<span>${esc(p)}</span></div>`).join('')}</div>
<p>${k?'Get a merciless victory using only these three perks.':'Escape using only these three perks.'}</p>
<div class="bbtn">${d?`<button class="go" data-ad="unget">Not done yet</button><button class="go live" data-ad="rand"${todo.length?'':' disabled'}>Next adept</button>`:`<button class="go live" data-ad="got"${c?'':' disabled'}>Got the adept</button><button class="go" data-ad="rand"${todo.length>1?'':' disabled'}>Skip</button>`}</div></div>`}
${!todo.length?`<div class="bend"><h2>Every ${who} adept</h2><p>All ${all.length} done. ${k?'Try the survivors next.':'Try the killers next.'}</p></div>`:''}
${acts('ad',got.length,asure,got.length)}</div>
<div class="bboard"><div class="head"><div class="chips" role="group" aria-label="Show">${[['todo','To do',todo.length],['got','Done',got.length],['all','All',all.length]].map(([v,t,n])=>`<button data-af="${v}" aria-pressed="${v==f}">${t}<small>${n}</small></button>`).join('')}</div><label class="find"><span class="sr">Find a ${who}</span><input type="search" data-find placeholder="Find a ${who}" autocomplete="off"></label></div>
${f!='got'?group('Still to get',[...todo].reverse()):''}${f!='todo'?group('Done',got,'bsaved'):''}${f=='got'&&!got.length?'<p class="dim">None yet. Press Got the adept when you get one.</p>':''}</div></div>`};
$('ad').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const R=adg.role,{ad:act,ach,af}=b.dataset;let q='';if(!act&&!ach&&!af)return;if(act!='ask')asure=0;
 const left=()=>wcast(R).filter(n=>!adone(R,n));
 if(ach){adg.next[R]=ach;q=toPanel('ad',1,`[data-ach="${CSS.escape(ach)}"]`)}
 else if(af){adg.show=af;q=`[data-af=${af}]`}
 else if(act=='rand'){const t=left();adg.next[R]=any(t.length?t:wcast(R),[adg.next[R]])||adg.next[R];q='[data-ad=rand]'}
 else if(act=='got'){const n=adg.next[R];if(n&&!adone(R,n)){const x={r:R,ch:n,t:Date.now()};adg.got.push(x);const t=left();adg.next[R]=t.length?any(t):null;
  toast(`${n} adept done`,()=>{adg.got=adg.got.filter(y=>y!=x);adg.next[R]=n;akeep();adraw()})}q='[data-ad=got]'}
 else if(act=='unget'){const n=adg.next[R];adg.got=adg.got.filter(x=>!(x.r==R&&x.ch==n));q='[data-ad=got]'}
 else if(act=='undo'){const i=adg.got.map(x=>x.r).lastIndexOf(R);if(i>=0){adg.next[R]=adg.got[i].ch;adg.got.splice(i,1)}}
 else if(act=='ask'){asure=1;q='[data-ad=new]'}
 else if(act=='new'){adg.got=adg.got.filter(x=>x.r!=R);adg.next[R]=null;scrollTo(0,0)}
 akeep();adraw();if(q)$('ad').querySelector(q)?.focus({preventScroll:true})};
$('aside').onclick=e=>{const b=e.target.closest('button');if(!b)return;adg.role=b.dataset.v;asure=0;akeep();adraw();b.focus({preventScroll:true})};
// Killer alphabet: every killer in A to Z order. Kept in this browser; where you are is worked out from the match log
const lname=n=>n.replace(/^The /,''),abc=Object.keys(kface).sort((a,b)=>norm(lname(a)).localeCompare(norm(lname(b)))),letter=n=>norm(lname(n))[0].toUpperCase();
const lopt={need:['To pass a killer',{3:'3 or 4 kills',4:'4 kills'}],fail:['When you fail',{retry:'Play that killer again',reset:'Back to the start'}]},ldef={need:'3',fail:'retry'};
let alr=null,lset0={...ldef},lsure=0;
try{const o=JSON.parse(localStorage.getItem('alphabet')||'null');if(o&&Array.isArray(o.log)&&o.rules&&lopt.need[1][o.rules.need]&&lopt.fail[1][o.rules.fail])alr={rules:{need:String(o.rules.need),fail:o.rules.fail},log:o.log.filter(m=>m&&abc.includes(m.ch)).map(m=>({ch:m.ch,win:!!m.win}))}}catch{}
const lkeep=()=>{try{localStorage.setItem('alphabet',JSON.stringify(alr))}catch{toast('This browser won’t keep your run')}};
const lstat=()=>{let at=0,far=0,tries=0;for(const m of alr.log){if(m.win){at++;tries=0}else{tries++;if(alr.rules.fail=='reset'){at=0;tries=0}}far=Math.max(far,at)}return{at,far,tries,won:at>=abc.length,lost:alr.log.filter(m=>!m.win).length}};
const ldraw=()=>{if(!alr){const o=lset0;$('al').innerHTML=`<div class="hstart lstart"><h2>Your rules</h2><p class="lead">Play every killer in order, from ${esc(lname(abc[0]))} to ${esc(lname(abc.at(-1)))}. Pass one to move on to the next.</p>${Object.keys(ldef).map(q=>`<fieldset><legend>${lopt[q][0]}</legend><div>${Object.entries(lopt[q][1]).map(([v,t])=>`<label><input type="radio" name="l-${q}" value="${v}"${o[q]==v?' checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('')}<button class="go" data-al="start">Start run</button></div>`;return}
 const z=lstat(),N=abc.length,c=z.won?null:abc[z.at],L=alr.log,rl=alr.rules,four=rl.need=='4',yes=four?'4 kills':'3 or 4 kills',no=four?'Under 4 kills':'Under 3 kills',groups={};
 abc.forEach((n,i)=>(groups[letter(n)]??=[]).push([n,i]));
 const stats=[['Matches',L.length],['Fails',z.lost]];if(rl.fail=='reset')stats.push(['Furthest',z.far]);
 $('al').innerHTML=`<div class="btop"><h2>${z.at}<small> of ${N} killers</small></h2><div class="track" role="progressbar" aria-label="Killers passed" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${z.at}"><i style="width:${z.at/N*100}%"></i></div><dl>${stats.map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl></div>
<div class="bmain"><div class="bside">${z.won?`<div class="bend"><h2>A to Z done</h2><p>All ${N} killers in ${games(L.length)}, with ${z.lost} fail${z.lost==1?'':'s'}.</p><button class="go" data-al="new">Start a new run</button></div>`:
`<div class="bvip"><span class="lbig" aria-hidden="true">${letter(c)}</span>${face(c)}<div><b>${esc(c)}</b><small>Killer ${z.at+1} of ${N}${z.tries?` · attempt ${z.tries+1}`:''}</small></div></div>
<div class="bbox"><p>${four?'Kill all four survivors':'Get three or four kills'} with ${esc(c)} to move on to ${z.at+1<N?esc(abc[z.at+1]):'the finish'}.${rl.fail=='reset'?' Fail and you go back to the start.':''}</p><div class="bbtn"><button class="go live" data-al="win">${yes}</button><button class="go" data-al="lose">${no}</button></div></div>`}
${acts('al',L.length,lsure,!z.won)}</div>
<div class="bboard"><div class="head"><h2>A to Z</h2><label class="find"><span class="sr">Find a killer</span><input type="search" data-find placeholder="Find a killer" autocomplete="off"></label></div>
<div class="lroad">${Object.entries(groups).map(([l,xs])=>`<section class="bgrp lgrp"><h3>${l}</h3><div class="bcast">${xs.map(([n,i])=>{const y=i<z.at,cur=i==z.at&&!z.won;return `<span class="face${y?' got':''}${cur?' lcur':''}" title="${esc(n)}">${face(n)}${y?`<em class="atick" aria-label="Passed">${I.tick}</em>`:''}<b>${esc(lname(n))}</b></span>`}).join('')}</div></section>`).join('')}</div></div></div>
${L.length?`<div class="head"><h2>Matches</h2></div><ol class="blist">${L.map((m,i)=>({m,i})).reverse().slice(0,40).map(({m,i})=>`<li class="${m.win?'':'bad'}"><span class="dim">${i+1}</span><span class="face">${face(m.ch)}</span><span class="bw"><b>${esc(m.ch)}</b><small>${m.win?yes:no}</small></span><span class="dim">${m.win?'Passed':rl.fail=='reset'?'Back to the start':'Play again'}</span></li>`).join('')}</ol>`:''}`};
$('al').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const {al:act}=b.dataset;if(!act)return;let q='';if(act!='ask')lsure=0;
 if(act=='start'){const r={};for(const k of Object.keys(ldef))r[k]=$('al').querySelector(`[name=l-${k}]:checked`)?.value||ldef[k];alr={rules:r,log:[]};lset0={...r};q='[data-al=win]'}
 else if(act=='win'||act=='lose'){const ch=abc[lstat().at],m={ch,win:act=='win'};alr.log.push(m);const z=lstat();
  toast(m.win?(z.won?'Every killer done':`Passed. Next up: ${abc[z.at]}`):alr.rules.fail=='reset'?'Back to the start':`Play ${ch} again`,()=>{if(alr?.log.at(-1)==m){alr.log.pop();lkeep();ldraw()}});q=`[data-al=${act}]`}
 else if(act=='undo')alr.log.pop();
 else if(act=='ask'){lsure=1;q='[data-al=new]'}
 else if(act=='new'){alr=null;scrollTo(0,0)}
 lkeep();ldraw();if(q)$('al').querySelector(q)?.focus({preventScroll:true})};
// Art for the three newer challenge tiles: a hero in front of a dimmed crowd, like the other tiles. Drawn from the portrait sheets
const tart=()=>{const who=n=>n in kface?face(n):n in sface?sp('surv',sface[n]):'',put=(n,c)=>who(n).replace('class="sp','class="'+c+' sp');
 // outer pair first, then the inner pair, hero last, so each sits in front of the one before
 const crowd=([h,a,b,c,d])=>put(a,'c1')+put(d,'c4')+put(b,'c2')+put(c,'c3')+put(h,'cx');
 $('art-ws').classList.add('hunt');$('art-ws').innerHTML=crowd(['The Ghost Face','The Oni','The Nurse','The Shape','The Pig']);
 const dw='Dwight Fairfield';$('art-ad').innerHTML=`<span class="aperks">${own3(dw).map(pk).join('')}</span>`+crowd([dw,'Jake Park','Nea Karlsson','The Wraith','The Trapper']);
 $('art-al').innerHTML=`<span class="ltr">A<span>B</span>C</span>`+crowd([abc[1],abc[0],abc[2],abc[3],abc[4]])};
// Friends work by request: add someone's code and they get a request to accept or decline. Needs Discord sign-in
let mtab='mine',fbuilds=[],flist=[],fbusy=false,fcodes=[],fretry=0,fsel='',frows=[];
try{fcodes=JSON.parse(localStorage.getItem('friends')||'[]').filter(c=>/^[A-Z2-9]{6}$/.test(c))}catch{}
const fkeep=()=>{try{localStorage.setItem('friends',JSON.stringify(fcodes))}catch{}};
const fclean=r=>({uid:r.user_id,code:r.code,name:String(r.name||'Player').slice(0,40),pic:okPic(r.avatar)?r.avatar:'',builds:(Array.isArray(r.builds)?r.builds:[]).slice(0,200).map(b=>Array.isArray(b?.[1])?[b[0],b[1].map(now),...b.slice(2)]:b).filter(b=>okb(b)&&/^[mg]\|/.test(bkey(b)))});
const fget=async()=>{if(!window.dbdFr){flist=[];fbuilds=[];return}
 if(fcodes.length){for(const c of fcodes){try{await dbdFr.request(c)}catch{}}fcodes=[];fkeep()} // codes added before requests existed become requests
 frows=await dbdFr.all();const ps=await dbdFr.profiles([...new Set(frows.map(r=>r.other))]);
 flist=frows.map(r=>{const p=ps.find(x=>x.user_id==r.other);return p?{...fclean(p),status:r.status,mine:r.mine}:null}).filter(Boolean);
 fbuilds=flist.filter(f=>f.status=='accepted').flatMap(f=>f.builds);window.nsoon?.()};
const fpic=f=>f.pic?`<img src="${esc(f.pic)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc([...f.name][0].toUpperCase())}</b>`;
const fdraw=async reload=>{press('mtmenu',mtab);mtLabel();$('fr').hidden=mtab!='friends';$('cmpane').hidden=mtab!='all';if(mtab=='all'){$('mlist').hidden=$('maker').hidden=true;return cmload(reload)}if(mtab!='friends'){$('mlist').hidden=!!ed;$('maker').hidden=!ed;if(reload&&window.dbdUser){await cmMine();if(mtab=='mine'&&!ed)mdraw()}return}$('mlist').hidden=$('maker').hidden=true;
 const u=window.dbdUser;
 if(!window.dbdFr||!u){$('fr').innerHTML=`<div class="none">Sign in with Discord to get your friend code and see the builds your friends have made.</div>`;return}
 if(reload&&!fbusy){fbusy=true;if(!flist.length)$('fr').innerHTML='<div class="none">Loading your friends…</div>';try{await fget()}catch(e){fbusy=false;console.warn(e);$('fr').innerHTML=`<div class="none">${/friend_requests/.test(e?.message||'')?'Friends need the latest SQL in Supabase.':cmErr(e)}</div>`;return}fbusy=false}
 if(!u.code&&reload&&window.dbdProfile&&!fretry){fretry=1;window.dbdProfile()}
 const friends=flist.filter(f=>f.status=='accepted'),inc=flist.filter(f=>f.status=='pending'&&!f.mine),out=flist.filter(f=>f.status=='pending'&&f.mine);
 if(!friends.some(f=>f.uid==fsel))fsel=friends[0]?.uid||'';const cur=friends.find(f=>f.uid==fsel);
 const row=(f,extra)=>`<div class="fitem${extra?' fpend':''}"${extra?'':` role="button" tabindex="0" data-fsel="${f.uid}" aria-pressed="${f.uid==fsel}"`}><span class="fav">${fpic(f)}</span><span class="fnm"><b>${esc(f.name)}</b><small>${extra||`${f.builds.length} build${f.builds.length==1?'':'s'}`}</small></span></div>`;
 $('fr').innerHTML=`<div class="fwrap"><aside class="fside">
  <button class="sm faddbtn" data-fopen>Add a friend</button>
  ${inc.length?`<div class="fgrp"><h3>Requests</h3>${inc.map(f=>`<div class="freq">${row(f,'Wants to be friends')}<div class="fbtn"><button class="go" data-fok="${f.uid}">Accept</button><button class="sm" data-fx="${f.uid}">Decline</button></div></div>`).join('')}</div>`:''}
  <div class="fgrp"><h3>Friends <small>${friends.length}</small></h3><div class="flist">${friends.map(f=>row(f)).join('')||'<p class="fnone">No friends yet.</p>'}</div></div>
  ${out.length?`<div class="fgrp"><h3>Sent</h3>${out.map(f=>`<div class="freq">${row(f,'Waiting for them to accept')}<div class="fbtn"><button class="sm" data-fx="${f.uid}">Cancel</button></div></div>`).join('')}</div>`:''}
 </aside><div class="fmain">${cur?`<header class="fhd"><span class="fav big">${fpic(cur)}</span><div><h2>${esc(cur.name)}</h2><small>${cur.builds.length} build${cur.builds.length==1?'':'s'} they made</small></div><button class="sm" data-fx="${cur.uid}" data-fxname="${esc(cur.name)}">Remove friend</button></header>
  <div class="grid">${cur.builds.length?st(cur.builds.map(b=>card(b,'','others'))):`<div class="none">${esc(cur.name)} hasn’t made any builds yet.</div>`}</div>`
  :`<div class="none fempty"><b>Add your friends</b>Press Add a friend and type their code to send them a request. Once they accept, their builds show up here.</div>`}</div></div>`};
const mtNames={all:'Yours',friends:'Friends',mine:'Yours'},mtShut=()=>{$('mtmenu').hidden=true;$('mtbtn').setAttribute('aria-expanded','false')},mtLabel=()=>{$('mtcur').textContent=mtNames[mtab]};
$('mtbtn').onclick=e=>{e.stopPropagation();const o=$('mtmenu').hidden;$('mtmenu').hidden=!o;$('mtbtn').setAttribute('aria-expanded',o)};
addEventListener('click',e=>{if(!e.target.closest('#mtab'))mtShut()});addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('mtmenu').hidden){mtShut();$('mtbtn').focus()}});
$('mtmenu').onclick=e=>{const v=e.target.closest('button')?.dataset.v;mtShut();if(v&&v!=mtab){mtab=v;history.replaceState(null,'',v=='all'?'#community':'#my-builds');if(v=='mine')edraw();fdraw(true);mycount()}};
const fmsg={nocode:'No one has that code',self:'That’s your own code',already:'You’re already friends',sent:'You’ve already sent them a request',accepted:'You’re now friends',requested:'Friend request sent'};
// Your friend code and Add a friend live in the account menu, next to Sign out
let fshow=false;const fmenu=()=>{const d=$('dfr'),u=window.dbdUser;if(!d||!u)return;if(!u.code&&window.dbdProfile&&!fretry){fretry=1;window.dbdProfile()}const keep=$('fin')?.value||'';
 d.innerHTML=`${cmMe()?`<a class="dlink" href="#u/${esc(cmMe())}" data-uprof>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')}View your profile${svg('<path d="M9 6l6 6-6 6"/>').replace('class="ic"','class="ic chev"')}</a>`:''}<a class="dlink" href="#my-builds" data-mylist>${svg('<rect x="3" y="3" width="7" height="7" rx="1.500"/><rect x="14" y="3" width="7" height="7" rx="1.500"/><rect x="3" y="14" width="7" height="7" rx="1.500"/><rect x="14" y="14" width="7" height="7" rx="1.500"/>')}Your builds${svg('<path d="M9 6l6 6-6 6"/>').replace('class="ic"','class="ic chev"')}</a><div class="dsec"><span class="dlab">Your friend code</span><div class="dcode"><button class="fcode${fshow&&u.code?'':' hid'}" data-freveal aria-label="${fshow?'Hide your code':'Show your code'}" title="${fshow?'Click to hide':'Click to reveal'}">${!u.code?'…':fshow?esc(u.code):'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>Click to reveal'}</button><button class="ib" data-fcopy title="Copy code" aria-label="Copy code">${I.copy}</button></div>${!u.code&&window.dbdProfileErr?`<small class="derr">Couldn’t get your code: ${esc(String(window.dbdProfileErr).slice(0,120))}</small>`:''}</div>
 <form class="dsec fadd" id="fadd"><label class="dlab" for="fin">Add a friend</label><div class="drow"><input id="fin" maxlength="6" placeholder="Enter their code" autocomplete="off" spellcheck="false" value="${esc(keep)}"><button class="go">Send</button></div></form>`};
window.dbdMenu=fmenu;addEventListener('dbduser',fmenu);fmenu();
document.addEventListener('click',e=>{if(e.target.closest('[data-uprof]')){const m=document.querySelector('#acct .dmenu');if(m)m.hidden=true;document.querySelector('#acct [data-open]')?.setAttribute('aria-expanded','false')}if(e.target.closest('#dfr [data-freveal]')){fshow=!fshow;setTimeout(()=>{fmenu();document.querySelector('#dfr [data-freveal]')?.focus()})}const c=e.target.closest('#dfr [data-fcopy]');if(c&&window.dbdUser?.code)(navigator.clipboard?.writeText(window.dbdUser.code)||Promise.reject()).then(()=>toast('Friend code copied'),()=>toast('Your browser blocked copying'));
 if(e.target.closest('[data-fopen]')){e.stopPropagation();const o=document.querySelector('#acct [data-open]'),m=document.querySelector('#acct .dmenu');if(o&&m){m.hidden=false;o.setAttribute('aria-expanded','true');$('fin')?.focus()}}},true);
document.addEventListener('submit',async e=>{if(e.target.id!='fadd')return;e.preventDefault();const c=$('fin').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!/^[A-Z2-9]{6}$/.test(c))return toast('Friend codes are 6 letters and numbers');
 try{const r=await dbdFr.request(c);toast(fmsg[r]||'Done');if(r=='requested'||r=='accepted'){$('fin').value='';await fget();if(!$('v-my-builds').hidden&&mtab=='friends')fdraw();nt_draw?.()}}catch(err){console.warn(err);toast(/friend_requests/.test(err?.message||'')?'Friends need the latest SQL in Supabase.':cmErr(err))}});
const fact=async(f,ok)=>{try{if(ok){await dbdFr.accept(f);toast('You’re now friends');nt_mark(f)}else await dbdFr.remove(f);await fget();if(!$('v-my-builds').hidden&&mtab=='friends')fdraw();nt_draw()}catch(err){console.warn(err);toast(cmErr(err))}};
$('fr').addEventListener('click',async e=>{const s=e.target.closest('[data-fsel]');if(s&&!e.target.closest('button')){fsel=s.dataset.fsel;return fdraw()}const b=e.target.closest('button');if(!b)return;
 if('fcopy'in b.dataset&&window.dbdUser?.code)(navigator.clipboard?.writeText(window.dbdUser.code)||Promise.reject()).then(()=>toast('Friend code copied'),()=>toast('Your browser blocked copying'));
 else if(b.dataset.fok)fact(b.dataset.fok,1);
 else if(b.dataset.fx){if(b.dataset.fxname&&b.textContent!='Sure?'){b.textContent='Sure?';return}fact(b.dataset.fx,0)}});
$('fr').addEventListener('keydown',e=>{const s=e.target.closest?.('[data-fsel]');if(s&&(e.key=='Enter'||e.key==' ')){e.preventDefault();fsel=s.dataset.fsel;fdraw()}});
addEventListener('dbduser',()=>{if(!$('v-my-builds').hidden&&mtab=='friends')fdraw(true)});
// Notifications (bell next to your account): friend requests, accepted requests, new codes, a friend's new public build,
// likes / comments / replies on your builds, and the weekly shrine. Each kind can be muted, or all of them.
const NT_KINDS=[['req','Friend requests'],['inv','Bingo invites'],['acc','Accepted requests'],['fb','New builds from friends'],['like','Likes on your builds'],['com','Comments on your builds'],['rep','Replies to you'],['code','New codes'],['shrine','Shrine reset']];
let nt_seen={c:null,f:null,t:null,s:null},nt_open=false,nt_T=0,nt_poll=0,nt_act={likes:[],coms:[],reps:[],fbs:[],invs:[]},nt_set=false,nt_mute={};
try{nt_seen={...nt_seen,...JSON.parse(localStorage.getItem('seen')||'{}')}}catch{}
try{nt_mute=JSON.parse(localStorage.getItem('notimute')||'{}')||{}}catch{}
const nt_keep=()=>{try{localStorage.setItem('seen',JSON.stringify(nt_seen))}catch{}};
const nt_muteSave=()=>{try{localStorage.setItem('notimute',JSON.stringify(nt_mute))}catch{}};
const nt_on=k=>!nt_mute.all&&!nt_mute[k];
const nt_mark=uid=>{nt_seen.f=[...new Set([...(nt_seen.f||[]),uid])];nt_keep()};
const nt_bname=id=>{for(const [k,i] of cmpub)if(i==id){const b=mine.find(x=>bkey(x)==k);if(b)return b[0]}return 'your build'};
const nt_snip=s=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>70?s.slice(0,68)+'…':s};
const nt_list=()=>{const L=[],acc=flist.filter(f=>f.status=='accepted'),live_=codes.length?live():[];
 if(nt_seen.f==null&&window.dbdUser&&frows){nt_seen.f=acc.map(f=>f.uid);nt_keep()}
 if(nt_seen.c==null&&live_.length){nt_seen.c=live_.map(c=>c[0]);nt_keep()} // first visit: only codes added from now on count as new
 if(nt_seen.s==null&&shrine.length){nt_seen.s=shrine.join('|');nt_keep()}
 if(nt_on('inv'))(nt_act.invs||[]).forEach(r=>L.push({k:'inv',r,at:r.created_at}));
 if(nt_on('req'))flist.filter(f=>f.status=='pending'&&!f.mine).forEach(f=>L.push({k:'req',f}));
 if(nt_on('acc'))acc.filter(f=>f.mine&&!(nt_seen.f||[]).includes(f.uid)).forEach(f=>L.push({k:'acc',f}));
 const repIds=new Set(nt_act.reps.map(r=>+r.id)),bad=x=>window.dbdBad?.(x.body);
 if(nt_on('rep'))nt_act.reps.filter(r=>!bad(r)).forEach(r=>L.push({k:'rep',r,at:r.created_at}));
 if(nt_on('com'))nt_act.coms.filter(r=>!repIds.has(+r.id)&&!bad(r)).forEach(r=>L.push({k:'com',r,at:r.created_at}));
 if(nt_on('like'))nt_act.likes.forEach(r=>L.push({k:'like',r,at:r.created_at}));
 if(nt_on('fb'))nt_act.fbs.forEach(r=>L.push({k:'fb',r,at:r.created_at}));
 if(nt_on('shrine')&&shrine.length&&nt_seen.s&&nt_seen.s!=shrine.join('|'))L.push({k:'shrine'});
 if(nt_on('code'))live_.filter(c=>nt_seen.c&&!nt_seen.c.includes(c[0])).forEach(c=>L.push({k:'code',c}));
 return L};
const nt_av=(pic,name)=>`<span class="fav">${okPic(pic)?`<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc([...String(name||'?')][0].toUpperCase())}</b>`}</span>`;
// Each notification: picture with a small badge for what happened, one line of text with the time on the right, then any quote or buttons
const NT_IC={like:['#ff5a6e','<path fill="currentColor" stroke="none" d="M12 21s-7.500-4.600-9.500-9.300C1.200 8.400 3.300 5 6.800 5c2 0 3.400 1.100 5.200 3 1.800-1.900 3.200-3 5.200-3 3.500 0 5.600 3.400 4.300 6.700C19.500 16.400 12 21 12 21Z"/>'],com:['#4ea3ff','<path d="M21 12a8 8 0 0 1-11.600 7.100L4 20l1-4.600A8 8 0 1 1 21 12Z"/>'],inv:['#b07cff','<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"/>'],fb:['#4fd18b','<path d="M12 5v14M5 12h14"/>'],req:['#ff9f43','<path d="M15 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9 10a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM19 8v6M22 11h-6"/>'],acc:['#4fd18b','<path d="M5 12.500l4.500 4.500L19 7"/>'],code:['#ffc53d','<path d="M20 12v8H4v-8M2 7h20v5H2zM12 20V7M12 7H7.500a2.500 2.500 0 1 1 0-5C11 2 12 7 12 7ZM12 7h4.500a2.500 2.500 0 1 0 0-5C13 2 12 7 12 7Z"/>'],shrine:['#ffc53d','<path d="M6 7h15l-1.500 9h-12zM6 7 5 3H2M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/>']};
const nt_when=t=>{const s=(Date.now()-Date.parse(t))/1e3;return !isFinite(s)?'':s<60?'now':s<3600?`${s/60|0}m`:s<86400?`${s/3600|0}h`:s<604800?`${s/86400|0}d`:new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'})};
const nt_item=x=>{const r=x.r?{...x.r,author:String(x.r.author||'Someone'),body:String(x.r.body||''),name:String(x.r.name||x.r.build?.[0]||'a build')}:null;
 const row=({k,av,text,sub,acts,href,at})=>{const [c,ic]=NT_IC[k]||NT_IC.com,inner=`<span class="nav">${av||`<span class="fav nplain">${svg(ic)}</span>`}</span><div class="nbody"><p class="ntop"><span>${text}</span>${at?`<time>${nt_when(at)}</time>`:''}</p>${sub?`<p class="nq">${sub}</p>`:''}${acts?`<div class="nacts">${acts}</div>`:''}</div>`;return href?`<a class="nrow nlink" href="${href}" data-nlink>${inner}</a>`:`<div class="nrow">${inner}</div>`};
 if(x.k=='inv'){const f=flist.find(y=>y.uid==r.from_id)||{name:'A friend'};return row({k:'inv',av:`<span class="fav">${fpic(f)}</span>`,text:`<b>${esc(f.name)}</b> invited you to play bingo`,at:r.created_at,acts:`<button class="go" data-ijoin="${+r.id}" data-code="${esc(r.code)}">Join game</button><button class="sm" data-ino="${+r.id}">Dismiss</button>`})}
 if(x.k=='code')return row({k:'code',text:`New code: <b>${esc(x.c[1])}</b>`,sub:`<code>${esc(x.c[0])}</code><button class="ncp" data-ncopy="${esc(x.c[0])}">Copy</button>`});
 if(x.k=='shrine')return row({k:'shrine',href:'#shrine',text:'<b>The shrine has reset</b>',sub:shrine.map(esc).join(', ')});
 if(x.k=='like')return row({k:'like',href:`#b/${+r.build_id}`,av:nt_av(r.avatar,r.author),text:`<b>${esc(r.author)}</b> liked <b>${esc(nt_bname(+r.build_id))}</b>`,at:x.at});
 if(x.k=='com')return row({k:'com',href:`#b/${+r.build_id}`,av:nt_av(r.avatar,r.author),text:`<b>${esc(r.author)}</b> commented on <b>${esc(nt_bname(+r.build_id))}</b>`,sub:`“${esc(nt_snip(r.body))}”`,at:x.at});
 if(x.k=='rep')return row({k:'com',href:`#b/${+r.build_id}`,av:nt_av(r.avatar,r.author),text:`<b>${esc(r.author)}</b> replied to you`,sub:`“${esc(nt_snip(r.body))}”`,at:x.at});
 if(x.k=='fb')return row({k:'fb',href:`#b/${+r.id}`,av:nt_av(r.avatar,r.author),text:`<b>${esc(r.author)}</b> shared a new build <b>${esc(r.name)}</b>`,at:x.at});
 return row({k:x.k=='req'?'req':'acc',av:`<span class="fav">${fpic(x.f)}</span>`,text:`<b>${esc(x.f.name)}</b> ${x.k=='req'?'wants to be friends':'accepted your friend request'}`,at:x.f.created_at,acts:x.k=='req'?`<button class="go" data-nok="${x.f.uid}">Accept</button><button class="sm" data-nno="${x.f.uid}">Decline</button>`:''})};
const nt_gear=svg('<circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.700 1.700 0 0 0 .300 1.800l.1.1a2 2 0 1 1-2.800 2.800l-.1-.1a1.700 1.700 0 0 0-1.800-.3 1.700 1.700 0 0 0-1 1.500V21a2 2 0 1 1-4 0v-.1a1.700 1.700 0 0 0-1.100-1.500 1.700 1.700 0 0 0-1.800.3l-.1.1a2 2 0 1 1-2.800-2.800l.1-.1a1.700 1.700 0 0 0 .3-1.800 1.700 1.700 0 0 0-1.500-1H3a2 2 0 1 1 0-4h.1a1.700 1.700 0 0 0 1.500-1.100 1.700 1.700 0 0 0-.3-1.800l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1a1.700 1.700 0 0 0 1.800.3H9a1.700 1.700 0 0 0 1-1.500V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 1 1.500 1.700 1.700 0 0 0 1.800-.3l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1a1.700 1.700 0 0 0-.3 1.800V9a1.700 1.700 0 0 0 1.500 1H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1Z"/>');
const nt_draw=()=>{const B=$('bell');if(!B)return;B.hidden=!window.dbdUser;if(B.hidden)return;const L=nt_list(),n=L.length,wasOpen=!!B.querySelector('.nmenu:not([hidden])'),off=!!nt_mute.all;
 const sw=(k,t,on,dis)=>`<label class="nsw${dis?' dis':''}"><span>${t}</span><input type="checkbox" data-nmute="${k}" ${on?'checked':''} ${dis?'disabled':''}><i></i></label>`;
 const body=nt_set?`<div class="nset"><p class="nsub">Turn off anything you don’t want to hear about. Friend requests still show in the Friends tab.</p>${sw('all','All notifications',!off)}<div class="nsets">${NT_KINDS.map(([k,t])=>sw(k,t,!nt_mute[k],off)).join('')}</div></div>`
  :off?'<p class="nnone">Notifications are muted. Press the cog to turn them back on.</p>':L.map(nt_item).join('')||'<p class="nnone">You’re all caught up.</p>';
 const H=`<button class="nbtn${off?' muted':''}" data-nb aria-expanded="${nt_open}" aria-label="Notifications${off?', muted':n?`, ${n} new`:''}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.500 7.500 2.500 7.500h-17S6 15 6 9Zm4 11a2 2 0 0 0 4 0"/>${off?'<path d="M3 3l18 18"/>':''}</svg>${n&&!off?`<span class="nbdg">${n>9?'9+':n}</span>`:''}</button>
 <div class="nmenu" ${nt_open?'':'hidden'}><div class="nhd"><h3>${nt_set?'Notification settings':'Notifications'}</h3><button class="ib" data-nset aria-pressed="${nt_set}" title="${nt_set?'Back':'Settings'}" aria-label="${nt_set?'Back to notifications':'Notification settings'}">${nt_set?svg('<path d="M15 5l-7 7 7 7"/>'):nt_gear}</button></div>${body}
 ${nt_set?'':'<a class="nall" href="#my-builds" data-ngo>See friends</a>'}</div>`;
 // only redraw when something changed, and don't replay the opening animation (that was the flicker)
 if(H==B.dataset.h)return;B.dataset.h=H;const f=document.activeElement&&B.contains(document.activeElement)?{...document.activeElement.dataset}:null;B.innerHTML=H;if(wasOpen)B.querySelector('.nmenu')?.classList.add('still');
 if(f){const s='nb'in f?'[data-nb]':'nset'in f?'[data-nset]':f.nmute?`[data-nmute="${f.nmute}"]`:'';if(s)B.querySelector(s)?.focus()}};
const nt_load=async()=>{if(!window.dbdUser||!window.dbdFr)return nt_draw();try{await fget()}catch(e){console.warn(e)}
 if(!nt_seen.t){nt_seen.t=new Date().toISOString();nt_keep()} // first visit: only things from now on
 if(window.dbdCom?.activity&&!nt_mute.all){try{const fr=flist.filter(f=>f.status=='accepted').map(f=>f.uid);nt_act={likes:[],coms:[],reps:[],fbs:[],invs:nt_act.invs||[],...await dbdCom.activity(nt_seen.t,[...cmpub.values()],fr)}}catch(e){console.warn(e)}}
 if(window.dbdInv&&nt_on('inv')){try{nt_act.invs=(await dbdInv.mine()).filter(r=>/^[A-Z2-9]{6}$/.test(r.code))}catch(e){console.warn(e)}}
 nt_draw()};
window.nsoon=()=>{clearTimeout(nt_T);nt_T=setTimeout(nt_draw,50)};
const nt_close=()=>{if(!nt_open)return;nt_open=false;nt_set=false;const L=nt_list();let t=nt_seen.t;
 L.forEach(x=>{if(x.k=='acc')nt_mark(x.f.uid);if(x.k=='code'){nt_seen.c=[...(nt_seen.c||[]),x.c[0]]}if(x.at&&x.at>t)t=x.at});
 nt_seen.t=t;if(shrine.length)nt_seen.s=shrine.join('|');nt_act={likes:[],coms:[],reps:[],fbs:[],invs:nt_act.invs||[]};nt_keep();nt_draw()};
document.addEventListener('click',async e=>{const B=$('bell');if(!B||B.hidden)return;if(!B.contains(e.target))return nt_close();
 if(e.target.closest('[data-nmute],.nsw'))return;const b=e.target.closest('button,a');if(!b)return;
 if('nb'in b.dataset){if(nt_open)return nt_close();nt_open=true;nt_draw();nt_load()}
 else if('nset'in b.dataset){nt_set=!nt_set;nt_draw()}
 else if('nlink'in b.dataset)setTimeout(nt_close);
 else if(b.dataset.ijoin){const id=+b.dataset.ijoin,c=b.dataset.code;nt_act.invs=nt_act.invs.filter(r=>+r.id!=id);dbdInv.remove(id).catch(()=>{});nt_close();window.bjoin=c;location.hash='#bingo/'+c}
 else if(b.dataset.ino){const id=+b.dataset.ino;nt_act.invs=nt_act.invs.filter(r=>+r.id!=id);dbdInv.remove(id).catch(()=>{});nt_draw()}
 else if(b.dataset.nok)fact(b.dataset.nok,1);else if(b.dataset.nno)fact(b.dataset.nno,0);
 else if(b.dataset.ncopy)(navigator.clipboard?.writeText(b.dataset.ncopy)||Promise.reject()).then(()=>toast('Code copied'),()=>toast('Your browser blocked copying'));
 else if('ngo'in b.dataset){e.preventDefault();mtab='friends';nt_close();if(location.hash=='#my-builds'){fdraw(true);mycount()}else location.hash='#my-builds'}});
document.addEventListener('change',e=>{const k=e.target.dataset?.nmute;if(!k)return;nt_mute[k]=!e.target.checked;if(!nt_mute[k])delete nt_mute[k];nt_muteSave();nt_draw();if(k=='all'&&!nt_mute.all)nt_load()});
addEventListener('keydown',e=>{if(e.key=='Escape')nt_close()});
// Bingo invites are checked every few seconds so they arrive quickly
let inv_poll=0;const invTick=async()=>{if(!window.dbdUser||!window.dbdInv||nt_mute.all||!nt_on('inv')||document.visibilityState!='visible')return;try{const l=(await dbdInv.mine()).filter(r=>/^[A-Z2-9]{6}$/.test(r.code)),was=(nt_act.invs||[]).map(r=>r.id).join();if(l.map(r=>r.id).join()!=was){nt_act.invs=l;nt_draw()}}catch{}};
addEventListener('dbduser',()=>{clearInterval(inv_poll);if(window.dbdUser)inv_poll=setInterval(invTick,8000)});
addEventListener('dbduser',()=>{try{nt_mute=JSON.parse(localStorage.getItem('notimute')||'{}')||{}}catch{}nt_load();clearInterval(nt_poll);if(window.dbdUser)nt_poll=setInterval(()=>{if(document.visibilityState=='visible')nt_load()},60000)});
// Community builds: shared by signed-in players (Supabase tables community_builds + build_likes). Anyone can browse.
// Your own builds (made in the maker, or saved from the generator) have a Public / Private switch.
let cmrole='',cmsort='top',cmq='',cmitems=[],cmliked=new Set(),cmbuilds=[],cmend=false,cmbusy=false,cmoff=0,cmqT=0,cmdelAsk=0,cmpub=new Map();
const cmup=svg('<path d="M7 10v11H4.500A1.500 1.500 0 0 1 3 19.500v-8A1.500 1.500 0 0 1 4.500 10H7Zm0 0 4-7.200A2 2 0 0 1 14.700 4.500L13.900 9H19a2 2 0 0 1 2 2.300l-1.200 7.500A2.500 2.500 0 0 1 17.300 21H7"/>'),cmcom=svg('<path d="M20 11.500a8 8 0 0 1-11.800 7L4 19.500l1-4A8 8 0 1 1 20 11.500Z"/>');
const cmErr=e=>{const c=e?.code||'',m=e?.message||'';return c=='BADWORDS'||/blocked words/.test(m)?'Keep it friendly: that has a word that isn’t allowed here.':c=='PGRST205'||c=='42P01'||/does not exist|schema cache/.test(m)?'Community isn’t switched on yet: the community SQL still needs running in Supabase.':c=='42501'||/permission|row-level/.test(m)?'Supabase refused that. Run the latest community SQL in Supabase.':/share limit reached/.test(m)?'You’ve reached the limit of 50 public builds.':'Couldn’t reach the community right now. Try again.'};
const cmclean=r=>{const raw=Array.isArray(r?.build)?r.build:null;if(!raw)return null;const b=[String(raw[0]).slice(0,40),Array.isArray(raw[1])?raw[1].map(now):raw[1],...raw.slice(2,8)];return okb(b)?{id:+r.id,uid:r.user_id,author:String(r.author||'Player').slice(0,40),pic:okPic(r.avatar)?r.avatar:'',score:r.score|0,coms:Math.max(0,r.comments|0),b}:null};
const cmMe=()=>window.dbdCom?.me?.()||null;
const cmcard=c=>card(c.b,'','others').replace('<article>',`<article class="cmc" data-cb="${c.id}" tabindex="0" aria-label="Open ${esc(c.b[0])}">`).replace(/<\/article>$/,`<footer class="cfoot"><a class="cby" href="#u/${esc(c.uid||'')}" title="See ${esc(c.author)}’s profile">${c.pic?`<img src="${esc(c.pic)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc([...c.author][0].toUpperCase())}</b>`}<span>${esc(c.author)}</span></a><span class="cstat" title="Likes">${cmup}${Math.max(0,c.score)}</span><span class="cstat" title="Comments">${cmcom}${c.coms}</span></footer></article>`);
const cmdraw=()=>{press('cmrole',cmrole);press('cmsort',cmsort);$('cmgrid').innerHTML=cmitems.length?st(cmitems.map(cmcard)):`<div class="none">${cmq?'No community builds match that.':'No community builds yet. Make one in the Mine tab and switch it to Public.'}</div>`;$('cmmore').hidden=cmend||!cmitems.length};
const cmload=async reset=>{if(!window.dbdCom||!window.dbdReady){$('cmgrid').innerHTML='<div class="none">Loading community builds…</div>';return}if(cmbusy)return;cmbusy=true;
 if(reset){cmitems=[];cmoff=0;cmend=false;$('cmgrid').innerHTML='<div class="none">Loading community builds…</div>';$('cmmore').hidden=true}
 try{const rows=await dbdCom.list({role:cmrole,sort:cmsort,q:cmq,from:cmoff,size:30});cmoff+=rows.length;cmend=rows.length<30;const add=rows.map(cmclean).filter(Boolean);cmitems=[...cmitems,...add];cmbuilds=cmitems.map(c=>c.b)}
 catch(e){cmbusy=false;console.warn(e);$('cmgrid').innerHTML=`<div class="none">${cmErr(e)}</div>`;return}
 cmbusy=false;cmdraw()};
// Which of my builds are public, and switching them
const cmCan=b=>{const k=bkey(b);return/^[mg]\|/.test(k)&&!fbuilds.some(x=>bkey(x)==k)&&!cmitems.some(c=>bkey(c.b)==k&&c.uid!=cmMe())};
const cmMine=async()=>{if(!window.dbdUser||!window.dbdCom){cmpub=new Map();return}try{cmpub=new Map((await dbdCom.mineKeys()).map(r=>[r.key,+r.id]))}catch(e){console.warn(e)}};
const cmSet=async(b,on)=>{const k=bkey(b);if(!window.dbdUser||!window.dbdCom){toast('Sign in with Discord to make builds public');return false}
 try{if(on){if(cmpub.has(k))await dbdCom.update(cmpub.get(k),b);else cmpub.set(k,await dbdCom.share(b))}else if(cmpub.has(k)){await dbdCom.remove(cmpub.get(k));cmpub.delete(k)}window.dbdProfile?.();return true}catch(e){console.warn(e);toast(cmErr(e));return false}};
$('mlist').addEventListener('click',async e=>{const b=e.target.closest('[data-vis]');if(!b||b.disabled)return;e.stopPropagation();const x=mine.find(m=>bkey(m)==b.dataset.vis);if(!x)return;const on=!cmpub.has(b.dataset.vis);
 b.disabled=true;b.setAttribute('aria-checked',on);b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Sharing…':'Hiding…';if(await cmSet(x,on))toast(on?'Public: it’s in Community builds now':'Private: taken down from Community');mdraw()},true);
$('maker').addEventListener('change',e=>{if(e.target.id=='epub'&&ed)ed.pub=e.target.checked});
$('cmrole').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v!=null&&v!=cmrole){cmrole=v;cmload(true)}};
$('cmsort').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v&&v!=cmsort){cmsort=v;cmload(true)}};
$('cmq').oninput=()=>{clearTimeout(cmqT);cmqT=setTimeout(()=>{const v=norm($('cmq').value.trim()).slice(0,40);if(v!=cmq){cmq=v;cmload(true)}},350)};
$('cmmore').onclick=()=>cmload();
$('grid').addEventListener('click',e=>{if(e.target.closest('button,a'))return;const a=e.target.closest('[data-cb]');if(a)location.hash='#b/'+a.dataset.cb});
$('grid').addEventListener('keydown',e=>{const a=e.target.closest?.('[data-cb]');if(a&&e.target==a&&(e.key=='Enter'||e.key==' ')){e.preventDefault();location.hash='#b/'+a.dataset.cb}});
$('cmgrid').addEventListener('click',e=>{if(e.target.closest('button,a'))return;const a=e.target.closest('[data-cb]');if(a)location.hash='#b/'+a.dataset.cb});
$('cmgrid').addEventListener('keydown',e=>{const a=e.target.closest?.('[data-cb]');if(a&&e.target==a&&(e.key=='Enter'||e.key==' ')){e.preventDefault();location.hash='#b/'+a.dataset.cb}});
addEventListener('dbdready',()=>{if(!$('v-my-builds').hidden)fdraw(true)});
addEventListener('dbduser',async()=>{await cmMine();if(!$('v-my-builds').hidden){if(mtab=='mine')mdraw();else fdraw(true)}});
// Profile page: #u/<user id>. Their public builds, totals, and a friend button. Anyone can see public builds;
// the friend button needs you signed in.
let upId='',upRows=[],upProf=null,upBusy=false;
const upPic=(pic,name)=>okPic(pic)?`<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc([...String(name||'?')][0].toUpperCase())}</b>`;
const upDraw=()=>{const el=$('up');if(!el)return;if(upBusy&&!upRows.length&&!upProf){el.innerHTML='<div class="none">Loading profile…</div>';return}
 const me=cmMe(),self=me&&me==upId,name=upProf?.name||upRows[0]?.author||'Player',pic=upProf?.avatar||upRows[0]?.pic||'';
 if(!upRows.length&&!upProf){el.innerHTML='<div class="none">This player hasn’t shared any public builds yet.</div>';return}
 const likes=upRows.reduce((s,r)=>s+Math.max(0,r.score),0),coms=upRows.reduce((s,r)=>s+r.coms,0),f=flist.find(x=>x.uid==upId);
 const btn=!window.dbdUser?'':self?'<a class="sm" href="#my-builds">Manage your builds</a>':f?.status=='accepted'?'<span class="upfr">✓ Friends</span>':f&&f.mine?'<span class="upfr">Request sent</span>':f?`<button class="go" data-nok="${esc(upId)}" data-uacc>Accept friend request</button>`:upProf?.code?'<button class="go" data-uadd>Add friend</button>':'';
 el.innerHTML=`<header class="uphd"><span class="upav">${upPic(pic,name)}</span><div class="upnm"><h1>${esc(name)}${self?' <small>(you)</small>':''}</h1>
  <p class="upst"><span><b>${upRows.length}</b> public build${upRows.length==1?'':'s'}</span><span>${cmup}<b>${likes}</b> like${likes==1?'':'s'}</span><span>${cmcom}<b>${coms}</b> comment${coms==1?'':'s'}</span></p></div><div class="upbtn">${btn}</div></header>
  <h2 class="uph2">Public builds</h2><div class="grid" id="upgrid">${upRows.length?st(upRows.map(cmcard)):`<div class="none">${self?'You haven’t made any builds public yet. Switch one to Public under Yours.':'No public builds yet.'}</div>`}</div>`};
const upLoad=async uid=>{upId=String(uid||'');upRows=[];upProf=null;if(!/^[0-9a-f-]{36}$/i.test(upId)){upBusy=false;return upDraw()}upBusy=true;upDraw();
 if(!window.dbdCom||!window.dbdReady)return;
 try{const [rows,prof]=await Promise.all([dbdCom.byUser(upId),dbdCom.profile(upId).catch(()=>null)]);if(uid!=upId)return;upRows=rows.map(cmclean).filter(Boolean);upProf=prof;upRows.forEach(c=>{if(!cmbuilds.some(x=>bkey(x)==bkey(c.b)))cmbuilds=[...cmbuilds,c.b]})}catch(e){console.warn(e);if(uid==upId){$('up').innerHTML=`<div class="none">${esc(cmErr(e))}</div>`;upBusy=false;return}}
 upBusy=false;upDraw()};
addEventListener('dbdready',()=>{if(!$('v-user').hidden)upLoad(upId)});addEventListener('dbduser',()=>{if(!$('v-user').hidden)upLoad(upId)});
$('up').addEventListener('click',async e=>{const b=e.target.closest('button');
 if(b&&'uadd'in b.dataset){b.disabled=true;try{const r=await dbdFr.request(upProf.code);toast(fmsg[r]||'Done');await fget();nt_draw()}catch(err){console.warn(err);toast(cmErr(err))}upDraw();return}
 if(b&&'uacc'in b.dataset){await fact(upId,1);upDraw();return}
 if(e.target.closest('button,a'))return;const a=e.target.closest('[data-cb]');if(a)location.hash='#b/'+a.dataset.cb});
$('up').addEventListener('keydown',e=>{const a=e.target.closest?.('[data-cb]');if(a&&e.target==a&&(e.key=='Enter'||e.key==' ')){e.preventDefault();location.hash='#b/'+a.dataset.cb}});
// Build page: #b/<id>. One community build, with votes, comments and share as image
let bpId=0,bpRow=null,bpVote=0,bpComs=[],bpBusy=false,bpDelAsk=0,bpReply=null;
const bpMap=m=>({id:+m.id,uid:m.user_id,author:String(m.author||'Player').slice(0,40),pic:okPic(m.avatar)?m.avatar:'',body:String(m.body||'').slice(0,500),at:m.created_at,reTo:m.reply_to||'',reId:+m.reply_id||0});
const ago=t=>{const s=(Date.now()-Date.parse(t))/1e3;return s<60?'just now':s<3600?`${s/60|0}m ago`:s<86400?`${s/3600|0}h ago`:s<2592000?`${s/86400|0}d ago`:new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
const bpPic=(pic,name,big)=>pic?`<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer"${big?' class="big"':''}>`:`<b${big?' class="big"':''}>${esc([...name][0].toUpperCase())}</b>`;
const bpraw=()=>{const c=bpRow;if(!c){$('bp').innerHTML=`<div class="none">${bpBusy?'Loading the build…':'This build isn’t here any more. It may have been taken down.'}</div>`;return}
 const me=cmMe(),own=c.uid&&c.uid==me;
 const lk=Math.max(0,c.score),nc=bpBusy?c.coms:bpComs.length,open=cmcard({...c,coms:nc}).replace(/ data-cb="[^"]*" tabindex="0" aria-label="[^"]*"/,'').replace('class="cmc"','class="cmc bpcard"').replace(/<div class="keep">[\s\S]*?<\/div>/,'').replace(/(<\/span><\/a>)<span class="cstat"[\s\S]*<\/footer>/,`$1<span class="mico"><button class="ib" data-pic="${esc(bkey(c.b))}" title="Share as a picture" aria-label="Share as a picture">${I.pic}</button><button class="ib n lk" data-vote="1" aria-pressed="${bpVote==1}" title="${bpVote==1?'Unlike':'Like'}" aria-label="${bpVote==1?'Unlike':'Like'}, ${lk}">${cmup}<span>${lk}</span></button><button class="ib n" data-bp="com" title="Comments" aria-label="Comments, ${nc}">${cmcom}<span>${nc}</span></button></span></footer>`);
 $('bp').innerHTML=`<div class="bpwrap"><div class="bpleft">${c.at?`<p class="bpwhen">Shared ${ago(c.at)}</p>`:''}${open}</div>
  <section class="bpcom"><h2>Comments <small>${bpComs.length}</small></h2>
  ${window.dbdUser?`${bpReply?`<p class="bpre">Replying to <b>${esc(bpReply.author)}</b><button class="lnk" data-unre aria-label="Cancel reply">Cancel</button></p>`:''}<form class="bpform" id="bpform"><textarea id="bptxt" maxlength="500" rows="2" placeholder="${bpReply?`Reply to ${esc(bpReply.author)}…`:'Add a comment…'}"></textarea><button class="go">${bpReply?'Reply':'Post'}</button></form>`:`<p class="dim">Sign in with Discord to comment and like.</p>`}
  <ol class="bplist">${bpComs.map(m=>`<li${m.id==bpReply?.id?' class="reon"':''}><a class="bpav" href="#u/${esc(m.uid)}" tabindex="-1">${bpPic(m.pic,m.author)}</a><div><p class="bpmeta"><a class="bpu" href="#u/${esc(m.uid)}">${esc(m.author)}</a>${m.uid==c.uid?'<em>Author</em>':''}<small>${ago(m.at)}</small>${window.dbdUser?`<button class="lnk bprep" data-re="${m.id}">Reply</button>`:''}${m.uid==me||own?`<button class="cdel${bpDelAsk==-m.id?' ask':''}" data-uncom="${m.id}" aria-label="${bpDelAsk==-m.id?'Press again to delete':'Delete comment'}" title="${bpDelAsk==-m.id?'Press again to delete':'Delete'}"><svg class="bin" viewBox="0 0 24 24" aria-hidden="true"><g class="lid"><path d="M4 6.5h16"/><path d="M9.5 6.5V4.5h5v2"/></g><path d="M6 6.5l1 13a1.5 1.5 0 0 0 1.5 1.4h7a1.5 1.5 0 0 0 1.5-1.4l1-13"/><path d="M10 10.5v6M14 10.5v6"/></svg>${bpDelAsk==-m.id?'<span>Delete?</span>':''}</button>`:''}</p>${m.reTo?`<p class="bpto">↳ to <a href="#u/${esc(m.reTo)}">@${esc((bpComs.find(x=>x.id==m.reId)||bpComs.find(x=>x.uid==m.reTo))?.author||'a comment')}</a></p>`:''}${window.dbdBad?.(m.body)?'<p class="dim"><i>Comment hidden for bad language.</i></p>':`<p>${esc(m.body)}</p>`}</div></li>`).join('')||'<li class="dim bpnone">No comments yet. Be the first.</li>'}</ol></section></div>`;bpHead();bpFit()};
// one line at the top of the card: Survivor/killer · build name · creator
const bpHead=()=>{const c=document.querySelector('.bpcard');if(!c)return;const h=document.createElement('div');h.className='bphead';[c.querySelector(':scope>.by'),c.querySelector(':scope>h3'),c.querySelector('.cby')].forEach(x=>x&&h.append(x));c.prepend(h)};
// show 6 comments, scroll for the rest
const bpFit=()=>{const l=document.querySelector('.bplist');if(!l)return;l.style.maxHeight='';const li=l.children;if(li.length>6){const t=l.getBoundingClientRect().top;l.style.maxHeight=Math.ceil(li[5].getBoundingClientRect().bottom-t+2)+'px';l.classList.add('scroll')}else l.classList.remove('scroll')};addEventListener('resize',()=>{if(!$('v-build').hidden)bpFit()});
const bpLoad=async id=>{bpId=id;bpRow=null;bpComs=[];bpReply=null;bpVote=0;bpDelAsk=0;bpBusy=true;bpraw();if(!window.dbdCom||!window.dbdReady)return;
 try{const r=await dbdCom.get(id);bpRow=r&&cmclean(r);if(bpRow){bpRow.at=r.created_at;if(!cmbuilds.some(x=>bkey(x)==bkey(bpRow.b)))cmbuilds=[...cmbuilds,bpRow.b];const [cs,v]=await Promise.all([dbdCom.comments(id),dbdCom.myVote(id)]);bpVote=v;bpComs=cs.map(bpMap)}}
 catch(e){console.warn(e);bpBusy=false;$('bp').innerHTML=`<div class="none">${cmErr(e)}</div>`;return}
 bpBusy=false;if(bpId==id)bpraw()};
$('bp').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!bpRow)return;const c=bpRow;
 if(b.dataset.vote){if(!window.dbdUser)return toast('Sign in with Discord to like builds');const v=+b.dataset.vote,nv=bpVote==v?0:v,old=bpVote;c.score+=nv-old;bpVote=nv;bpraw();
  try{await dbdCom.vote(c.id,nv)}catch(err){c.score-=nv-old;bpVote=old;bpraw();toast(cmErr(err))}}
  else if(b.dataset.re){const m=bpComs.find(x=>x.id==+b.dataset.re);if(m){bpReply={id:m.id,uid:m.uid,author:m.author};bpraw();const t=$('bptxt');t?.focus();t?.closest('.bpcom')?.scrollIntoView({block:'nearest',behavior:'smooth'})}}
 else if('unre'in b.dataset){bpReply=null;bpraw()}
 else if(b.dataset.uncom){const id=+b.dataset.uncom;if(bpDelAsk!=-id){bpDelAsk=-id;return bpraw()}bpDelAsk=0;try{await dbdCom.uncomment(id);bpComs=bpComs.filter(m=>m.id!=id);bpraw()}catch(err){bpraw();toast(cmErr(err))}}});
$('bp').addEventListener('submit',async e=>{e.preventDefault();const t=$('bptxt'),body=t.value.trim();if(!body)return t.focus();const btn=e.target.querySelector('button');btn.disabled=true;
 try{await dbdCom.comment(bpId,body.slice(0,500),bpReply);bpReply=null;bpComs=(await dbdCom.comments(bpId)).map(bpMap);bpraw()}
 catch(err){btn.disabled=false;toast(cmErr(err))}});
$('bp').addEventListener('keydown',e=>{if(e.target.id=='bptxt'&&e.key=='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.target.form.requestSubmit()}});
addEventListener('dbdready',()=>{if(!$('v-build').hidden)bpLoad(bpId)});
addEventListener('dbduser',()=>{if(!$('v-build').hidden&&bpId)bpLoad(bpId)});
// Pages
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const underline=()=>{const a=document.querySelector('nav [aria-current]');if(a)$('bar').style.transform=`translateX(${a.offsetLeft+17}px) scaleX(${Math.max(a.offsetWidth-34,1)/100})`};
let calmdown;
const show=()=>{hide();if($('who').open)$('who').close();if($('picker').open)$('picker').close();if($('pic').open)$('pic').close();if($('allb').open)$('allb').close();const [h,kn]=location.hash.slice(1).split('/'),was=bk+sk;bk=h=='builds'&&Object.keys(kbuilds).find(k=>slug(k)==kn)||'';sk=h=='builds'&&!bk&&Object.keys(sface).find(k=>slug(k)==kn)||'';if(bk+sk&&bk+sk!=was){side=bk?'k':'s';cat='';$('q').value=''}if(bk+sk!=was)draw();if(h=='community'){side=side||'s';cat='__c';bk=sk='';$('q').value='';history.replaceState(null,'','#builds');draw();cmAllLoad()}if(h=='my-builds'&&mtab=='all')mtab='mine';if(h=='builds')cmAllLoad();const v=h=='community'?'builds':h=='b'?'build':h=='u'?'user':h&&$('v-'+h)?h:'home';if(v=='user'&&kn!=upId)upLoad(kn);if(v=='build'&&+kn!=bpId)bpLoad(+kn);if(v=='my-builds'){if(mtab=='mine')edraw();fdraw(true)}if(v=='bodyguard')bdraw();if(v=='hardcore')hdraw();if(v=='streaks')wdraw();if(v=='adept')adraw();if(v=='alphabet')ldraw();if(v=='challenges')cdraw();if(v=='bingo')nopen(kn);else if(room){document.querySelector('.party')?.remove();if(room.s?.p[room.me])toast('You left the bingo game');leave()}if(v=='home')today();
 document.querySelectorAll('.view').forEach(x=>{x.hidden=x.id!='v-'+v;x.classList.toggle('in',!x.hidden)});if(v=='bingo'){dealt=1;ndraw()}clearTimeout(calmdown);calmdown=setTimeout(()=>$('v-'+v).classList.remove('in'),1100);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash=='#'+(['bodyguard','hardcore','bingo','streaks','adept','alphabet'].includes(v)?'challenges':v=='my-builds'||v=='build'||v=='user'?'builds':v)){a.setAttribute('aria-current','page');$('where').textContent=a.textContent}else a.removeAttribute('aria-current')});
 $('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false);underline();light()};
['grid','htop','hkill','hsurv','sreel','mine'].forEach(i=>$(i).classList.add('stag'));
addEventListener('hashchange',()=>{show();scrollTo(0,0)});
const start=d=>{if(d?.v==12){side=d.side;cat=d.cat;ps=d.ps;for(const i of['q','pq','cq'])$(i).value=d[i]||'';if(d.gen){gen=d.gen;gdraw()}if(d.ed)ed=d.ed}draw();plist();clist();show();ro.observe(cv);ro.observe($('nav'));document.fonts?.ready.then(underline)};
// Load the other icon sheets quietly once the page has settled, survivor gear first
addEventListener('load',()=>{if(navigator.connection?.saveData)return;const q=[15,14,...Array(14).keys()].map(n=>`addons-${n}.webp${ver('addons-'+n)}`),next=()=>{const f=q.shift();if(!f)return;const i=new Image();i.onload=i.onerror=next;i.src=f};setTimeout(()=>{next();next();next()},600)});
tart();
start();

// No zooming with Ctrl + scroll wheel, trackpad pinch, or Ctrl +/-/0 (the browser's own zoom menu still works)
addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','=','-','_','0'].includes(e.key))e.preventDefault()});
['gesturestart','gesturechange'].forEach(t=>addEventListener(t,e=>e.preventDefault(),{passive:false}));

document.addEventListener('click',e=>{const l=e.target.closest('[data-mylist]');if(l){mtab=l.dataset.mylist=='friends'?'friends':'mine';ed=null;mside='';yclose();if(location.hash=='#my-builds')show();return}
 if(e.target.closest('#ybtn')){const o=$('ymenu').hidden;$('ymenu').hidden=!o;$('ybtn').setAttribute('aria-expanded',o);return}
 if(!e.target.closest('#ydd'))yclose()},true);
const yclose=()=>{if($('ymenu')&&!$('ymenu').hidden){$('ymenu').hidden=true;$('ybtn').setAttribute('aria-expanded','false')}};
addEventListener('keydown',e=>{if(e.key=='Escape')yclose()});
}