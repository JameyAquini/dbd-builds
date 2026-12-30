{
// Picture fingerprints, so a changed picture is never shown from an old copy
const vers={"addons-0": "c5490165", "addons-1": "0a4e4c31", "addons-10": "887c76d9", "addons-11": "aefd2153", "addons-12": "13ee9563", "addons-13": "a085517d", "addons-14": "bb690e11", "addons-15": "b4e7da45", "addons-2": "780e6353", "addons-3": "7c7c6886", "addons-4": "402500c7", "addons-5": "b1be95a0", "addons-6": "bfff045f", "addons-7": "8db27f02", "addons-8": "258e2d1f", "addons-9": "9c547987", "ic-bp": "f5c1d485", "ic-crow": "75a22490", "ic-gen": "5bec239f", "ic-pup": "017859fb", "ic-shard": "02a7e8d7", "killers-hero": "6953d7c2", "killers": "e4e53f39", "perks": "474f8b5e", "shrine": "91e2dffe", "survivors": "98b086ab"},ver=f=>vers[f]?'?v='+vers[f]:'';
// Build styles. Builds themselves live in builds.js
const cats={Meta:'Popular',Beginner:'Beginner',Chase:'Chase',Heal:'Healing',Gen:'Gen Rush',Team:'Team play',Stealth:'Stealth',Endgame:'Endgame',Fun:'Fun'},kcats={Meta:'Popular',Chase:'Chase',Gen:'Gen slowdown',Info:'Auras and tracking',Stealth:'Stealth',Hex:'Hex',Heal:'Healing slowdown',Hook:'Hooks and carrying',Endgame:'Endgame'};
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
const svg=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,I={dice:svg('<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.800"/>'),again:svg('<path d="M20 11a8 8 0 0 0-14.300-4L3 9.500M3 4v5.500h5.500M4 13a8 8 0 0 0 14.300 4l2.700-2.500M21 20v-5.500h-5.500"/>'),lock:svg('<rect x="5" y="11" width="14" height="9.500" rx="2" fill="currentColor"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>'),free:svg('<rect x="5" y="11" width="14" height="9.500" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 7.600-1.700"/>'),undo:svg('<path d="M8 5 3.500 9.500 8 14M4 9.500h10a5.500 5.500 0 0 1 0 11h-3"/>'),copy:svg('<rect x="9" y="9" width="11.500" height="11.500" rx="2"/><path d="M5.500 15H4.500a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1H14a1 1 0 0 1 1 1v1"/>'),pic:svg('<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><path d="m4 17 5-5 4 4 2.500-2.500L20 18"/><circle cx="15.500" cy="9" r="1.200"/>'),pen:svg('<path d="m4 20 1-4.500L16.500 4 20 7.500 8.500 19 4 20ZM14 6.500l3.500 3.500"/>'),bin:svg('<path d="M4 6.500h16M9 6.500V4h6v2.500M6.500 6.500 7.500 20h9l1-13.500M10 10.500v6M14 10.500v6"/>'),tick:svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),plus:svg('<path d="M12 5v14M5 12h14"/>'),heart:svg('<path d="M12 20S3.500 15 3.500 9.200A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2.200C20.500 15 12 20 12 20Z"/>')};
// Saved builds stay in this browser. A build is [name, perks, styles, item and add-ons, tip, killer, survivor, id]; the last two only on builds you made or generated
const bkey=b=>b[7]||(b[5]||'s')+'|'+b[0],okb=b=>Array.isArray(b)&&typeof b[0]=='string'&&Array.isArray(b[1])&&b[1].length>0&&b[1].length<5&&b[1].every(p=>info[p])&&Array.isArray(b[2])&&Array.isArray(b[3])&&b[3].every(x=>gi(x))&&(!b[5]||killers[b[5]])&&(!b[6]||b[6]in sface);
let mine=[];try{mine=JSON.parse(localStorage.getItem('mybuilds')||'[]').map(b=>Array.isArray(b?.[1])?[b[0],b[1].map(now),...b.slice(2)]:b).filter(okb)}catch{}
const keepAll=()=>{try{localStorage.setItem('mybuilds',JSON.stringify(mine));return true}catch{toast('This browser would not save it');return false}};
const kept=k=>mine.some(b=>bkey(b)==k),heart=b=>{const k=bkey(b),y=kept(k);return `<button data-save="${esc(k)}" aria-pressed="${y}" aria-label="Save ${esc(b[0])}" title="${y?'Remove from My builds':'Save to My builds'}">${I.heart}</button>`};
const gone={},byKey=k=>mine.find(b=>bkey(b)==k)||gone[k]||builds.find(b=>bkey(b)==k)||kall.find(b=>bkey(b)==k);
const keep=(b,k=bkey(b))=>{if(kept(k)){gone[k]=mine.find(x=>bkey(x)==k);mine=mine.filter(x=>bkey(x)!=k);if(keepAll())toast('Removed from My builds')}else{mine=[b,...mine];if(keepAll())toast('Saved to My builds')}
 document.querySelectorAll('[data-save]').forEach(x=>{if(x.dataset.save==k){x.setAttribute('aria-pressed',kept(k));x.title=kept(k)?'Remove from My builds':'Save to My builds'}})};
let mside='';
const mdraw=()=>{const of=v=>mine.filter(b=>!v||(v=='k')==!!b[5]),l=of(mside);$('mside').innerHTML=[['','All'],['s','Survivor'],['k','Killer']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==mside}">${t}<small>${of(v).length}</small></button>`).join('');
 $('mine').innerHTML=st(l.map(b=>card(b,'','mine')))||`<div class="none">${mine.length?'Nothing saved here yet.':'No builds yet. Make your own, or press the heart on any build to keep it here.'}</div>`};
// Builds
let side='s',cat='',bk='',sk='';
const card=(b,q,solo)=>{const [n,ps,,k,tip,who]=b,my=solo=='mine',kc=!!who,g=k.map(x=>gi(x,kc?killers[who]:gear));return `<article>${my?'':`<div class="keep">${heart(b)}<button data-pic="${esc(bkey(b))}" aria-label="Share ${esc(n)} as a picture" title="Share as a picture">${I.pic}</button></div>`}${who&&(!solo||my)?`<a class="by" href="#builds/${slug(who)}">${esc(who)}</a>`:''}${b[6]&&my?`<a class="by" href="#builds/${slug(b[6])}">${esc(b[6])}</a>`:''}<h3>${esc(n)}</h3><p class="meta">${esc(tip)}</p><div class="set">${ps.map(p=>`<button data-p="${esc(p)}"${q&&norm(aka(p)).includes(q)?' class="hit"':''}>${pk(p)}${esc(p.split(' / ')[0].replace('Scourge Hook: ','').replace('Thanato','Thanato\u00ad'))}</button>`).join('')}</div><div class="kit">${g.length?g.map(adb).join(''):'<i class="no"></i>'.repeat(3)}<p>${kc?`<b>Add-ons</b>${k.map(esc).join(', ')||'Any will do'}`:g.length?`<b>${esc(k[0])}</b>${k.slice(1).map(esc).join(', ')||'No add-ons'}`:'<b>No item</b>Any will do'}</p></div>${my?`<div class="mbtns"><button class="sm" data-edit="${esc(bkey(b))}">${I.pen}Edit</button><button class="sm" data-pic="${esc(bkey(b))}">${I.pic}Share</button><button class="sm" data-drop="${esc(bkey(b))}">${I.bin}Remove</button></div>`:''}</article>`};
const kf=n=>`<a class="face" href="#builds/${slug(n)}">${face(n)}<b>${esc(n)}</b></a>`;
const sf=n=>`<a class="face sv" href="#builds/${slug(n)}">${sp('surv',sface[n])}<b>${esc(n)}</b></a>`,ownP=n=>perks.filter(p=>info[p][0]==n);
let limit=36,reel='';
// One build per killer, newest killer first, then everybody's second build, and so on
const kmix=Object.keys(kface).reverse().flatMap(k=>kall.filter(b=>b[5]==k).map((b,i)=>[i,b])).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const trip=(n,l)=>`<div class="trip">${l.map(p=>`<div>${pk(p)}<span><b>${esc(p)}</b><p>${esc(info[p][2])}</p></span></div>`).join('')}</div>`;
const draw=more=>{if(more!==1)limit=36;const q=norm($('q').value.trim()),kill=side=='k',one=bk||sk,own=one?ownP(one):[],uses=b=>b[1].filter(p=>own.includes(p)).length,all=bk?kall.filter(b=>b[5]==bk):sk?builds.filter(uses).sort((a,b)=>uses(b)-uses(a)):kill?kmix:builds;press('bside',side);
 const l=all.filter(b=>(!cat||b[2].includes(cat))&&(!q||[b[0],b[5]||'',...b[1].map(aka),...b[3]].some(x=>norm(x).includes(q)))),who=one?[]:Object.keys(kill?kface:sface).reverse().filter(n=>norm(n).includes(q));
 // the row of characters is only redrawn when it changes, so it keeps its place
 const now=side+q+one;$('sreel').hidden=!who.length;if(now!=reel){reel=now;$('sreel').innerHTML=who.map(kill?kf:sf).join('');$('sreel').scrollLeft=0;$('sreel').setAttribute('aria-label',kill?'Killers':'Survivors')}
 $('khead').hidden=!one;if(one)$('khead').innerHTML=`<div class="bio ${sk?'sv':''}"><div><a href="#builds" class="back">← All ${sk?'survivors':'killers'}</a><h2>${esc(one)}</h2></div>${sk?bust('surv',sface[sk]):bust('char',kface[bk])}</div>${trip(one,own)}${bk?`<details class="box2"><summary>All ${killers[bk].length} add-ons</summary><div class="adds">${killers[bk].map(a=>`<div>${ad(a)}<span>${esc(a[0])}<small>${rare[a[1]]||''}</small><em>${esc(a[3])}</em></span></div>`).join('')}</div></details>`:''}<h2 class="uses">${sk?`Builds with ${esc(sk)}’s perks`:`Builds for ${esc(bk.replace('The ','the '))}`}</h2>`;
 $('n').textContent=l.length+(l.length==1?' build':' builds');
 $('grid').innerHTML=st(l.slice(0,limit).map(b=>card(b,q,!!bk)))||'<div class="none">No builds match that search.<br><button class="go" id="reset">Show all builds</button></div>';
 $('more').hidden=l.length<=limit;$('more').textContent=`Show more (${l.length-limit} left)`;
 // the menu lists survivor styles or killer types, whichever side is showing
 const C=kill?kcats:cats;$('cat').innerHTML=[['','All builds'],...Object.entries(C)].map(([c,t])=>[c,t,all.filter(b=>!c||b[2].includes(c)).length]).filter(x=>x[2]||x[0]==cat).map(([c,t,n])=>`<option value="${c}">${t} (${n})</option>`).join('');$('cat').value=cat;$('cat').setAttribute('aria-label',kill?'Killer build type':'Survivor build style')};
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
fetch('codes.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(l=>{codes=l.filter(c=>Array.isArray(c)&&/^[A-Z0-9]{2,30}$/.test(c[0])&&typeof c[1]=='string'&&/^(\d{4}-\d\d-\d\d)?$/.test(c[2]||''));clist()}).catch(()=>{codeState='The codes couldn’t load. Refresh the page to try again.';clist()});
$('codelist').onclick=async e=>{const b=e.target.closest('[data-code]');if(!b)return;const c=b.dataset.code;try{await navigator.clipboard.writeText(c);b.classList.add('ok');b.lastElementChild.outerHTML=I.tick;setTimeout(()=>{b.classList.remove('ok');b.lastElementChild.outerHTML=I.copy},1800);toast(c+' copied')}catch{toast('Copy failed. The code is '+c)}};
let tm;const toast=(m,undo)=>{$('toast').textContent=m;if(undo){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{undo();$('toast').className=''};$('toast').append(b)}$('toast').className='on';clearTimeout(tm);tm=setTimeout(()=>$('toast').className='',undo?7000:2400)};
// Generator. Slots: c survivor, m killer or item, a0-a1 add-ons, p0-p3 perks
let gen=null,reels=[],past=[],slotk='';
const any=(l,not=[])=>{const a=l.filter(x=>!not.includes(x));return a[Math.random()*a.length|0]},locked=k=>gen.lock.includes(k),isK=(g=gen)=>g.role=='k';
const weigh=(l,f)=>{let t=0;const w=l.map(x=>t+=f(x)),r=Math.random()*t;return t?l[w.findIndex(x=>x>r)]:any(l)};
const mains=(g=gen)=>isK(g)?Object.keys(killers):items.flatMap(i=>i[0].map(x=>x[0])),addl=(g=gen)=>!g.main?[]:isK(g)?killers[g.main]:items.find(i=>gi(g.main,i[0]))[1],adds=(g=gen)=>addl(g).map(x=>x[0]),pool=(g=gen)=>perks.filter(p=>info[p][1]==g.role).sort((a,b)=>a.localeCompare(b));
// "Works together" leans on the builds list: this killer's builds (or the chosen survivor style) first, then perks often seen beside the ones already picked
const near=b=>isK()?b[5]==gen.main?6:.05:!gen.style||b[2].includes(gen.style)?1:.01,tires=p=>p!='Adrenaline'&&/Exhausts you|you Exhausted for/.test(info[p][2]);
const pickMain=not=>{const l=mains().filter(x=>x!=not);return isK()||!gen.fit?any(l):weigh(l,x=>builds.reduce((n,b)=>n+(b[3][0]==x?near(b):0),0))};
const pickAdd=not=>{const l=adds().filter(x=>!not.includes(x));return gen.fit?weigh(l,x=>.02+blist[gen.role].reduce((n,b)=>n+((!isK()||b[5]==gen.main)&&b[3].includes(x)?near(b):0),0)):any(l)};
const pickPerk=not=>{const l=pool().filter(p=>!not.includes(p));if(!gen.fit)return any(l);const have=gen.perks.filter(Boolean),s={},tr=have.some(tires);
 for(const b of blist[gen.role]){const w=near(b)*(1+5*b[1].filter(p=>have.includes(p)).length);for(const p of b[1])s[p]=(s[p]||0)+w}
 return weigh(l,p=>tr&&tires(p)?0:(s[p]||0)**1.5)};
const rollAdds=()=>{for(const i of[0,1])if(!locked('a'+i)||!adds().includes(gen.adds[i])){gen.lock=gen.lock.filter(k=>k!='a'+i);gen.adds[i]=null}for(const i of[0,1])gen.adds[i]??=pickAdd(gen.adds)||null};
const rollPerks=()=>{for(let i=0;i<4;i++)if(!locked('p'+i))gen.perks[i]=null;for(let i=0;i<4;i++)gen.perks[i]??=pickPerk(gen.perks)};
const save=()=>{past.push(JSON.stringify(gen));if(past.length>30)past.shift()};
const rollAll=()=>{if(!locked('c'))gen.ch=any(Object.keys(sface),[gen.ch]);if(!locked('m'))gen.main=pickMain(gen.main);rollAdds();rollPerks()};
const fresh=role=>{gen={role,fit:gen?gen.fit:true,style:'',main:null,ch:null,adds:[],perks:[],lock:[]};rollAll()};
const slot=(k,art,n,sub,p='')=>`<div class="slot s-${k[0]=='c'||k=='m'&&isK()?`${k} who${k=='c'?' sv':''}`:k[0]}${locked(k)?' locked':''}"><button class="hold" data-pick="${k}" data-slot="${k}" aria-haspopup="dialog">${art}<span><b>${esc(n)}</b><small>${esc(sub)}</small>${p&&`<em>${esc(info[p]?.[2]||p)}</em>`}</span></button><div class="acts"><button data-l="${k}" aria-pressed="${locked(k)}" aria-label="Lock ${esc(n)}" title="${locked(k)?'Unlock':'Lock'}">${locked(k)?I.lock:I.free}</button><button data-r="${k}" aria-label="Reroll ${esc(n)}" title="Reroll"${locked(k)?' disabled':''}>${I.again}</button></div></div>`;
const seg=(d,l,v,t)=>`<div class="seg" role="group" aria-label="${t}">${l.map(([x,n])=>`<button data-${d}="${x}" aria-pressed="${x==v}">${n}</button>`).join('')}</div>`;
const gdraw=msg=>{reels.forEach(clearInterval);reels=[];const g=gen,k=isK(),am=addl();
 $('gen').innerHTML=`<div class="gbar">${seg('role',[['k','Killer'],['s','Survivor']],g.role,'Role')}${seg('fit',[['1','Works together'],['0','Fully random']],g.fit?'1':'0','How perks are chosen')}<button class="go" data-roll>${I.dice}Roll build</button>${!k&&g.fit?`<div class="chips" role="group" aria-label="Style">${['',...Object.keys(cats)].map(c=>`<button data-style="${c}" aria-pressed="${c==g.style}">${cats[c]||'Any style'}</button>`).join('')}</div>`:''}</div>
<div class="lo">${k?slot('m',face(g.main),g.main,'Killer'):slot('c',sp('surv',sface[g.ch]),g.ch,'Survivor')}<div><div class="row g" style="--n:${k?2:3}">${k?'':slot('m',ad(gi(g.main)),g.main,'Item',gi(g.main)[3])}${g.adds.map((a,i)=>{const x=a&&gi(a,am);return x?slot('a'+i,ad(x),a,rare[x[1]],x[3]):`<div class="slot s-a off"><div class="hold"><i class="void"></i><span><b>No add-on</b><small>This item takes none</small></span></div></div>`}).join('')}</div>
<div class="row p" style="--n:4">${g.perks.map((p,i)=>slot('p'+i,pk(p),p,info[p][0],p)).join('')}</div></div></div>
<div class="done"><p role="status">${msg||'Click any part to change it.'}</p>${g.lock.length?`<button class="sm" data-act="clear">${I.free}Unlock all</button>`:''}<button class="sm" data-act="undo"${past.length?'':' disabled'}>${I.undo}Undo</button><button class="sm" data-act="copy">${I.copy}Copy text</button><button class="sm" data-act="pic">${I.pic}Share picture</button><button class="sm hs" data-act="save" data-save="${esc(bkey(current()))}" aria-pressed="${kept(bkey(current()))}">${I.heart}Save</button></div>`};
const current=()=>[(isK()?gen.main:gen.ch)+' build',[...gen.perks],[],isK()?[...gen.adds]:[gen.main,...gen.adds.filter(Boolean)],'Made in the generator.',isK()?gen.main:null,isK()?null:gen.ch,'g|'+[gen.main,isK()?'':gen.ch,...gen.adds,...gen.perks].join('|')];
// Slot-machine spin: flick through random pictures, then land on the real one
const spin=keys=>{if(calm)return;keys.forEach((k,i)=>{const el=$('gen').querySelector(`[data-slot=${k}] .sp`);if(!el)return;const end=el.style.backgroundPosition,kind=el.classList[1],n=kind=='perk'?perks.length:kind=='char'?45:kind=='surv'?Object.keys(sface).length:el.classList.contains('add15')?33:64;el.classList.add('roll');
 const t=setInterval(()=>el.style.backgroundPosition=pos(kind,1+Math.random()*(n-2)|0),65);reels.push(t);
 setTimeout(()=>{clearInterval(t);el.style.backgroundPosition=end;el.classList.remove('roll');el.classList.add('land')},380+i*110)})};
const setp=(k,v)=>{const i=+k[1];if(k=='c')gen.ch=v||any(Object.keys(sface),[gen.ch]);else if(k=='m'){gen.main=v||pickMain(gen.main);rollAdds()}else{const l=k[0]=='a'?gen.adds:gen.perks,was=l[i];if(!v)l[i]=null;l[i]=v||(k[0]=='a'?pickAdd:pickPerk)([...l,was])}};
const free=()=>[isK()?null:'c','m','a0','a1','p0','p1','p2','p3'].filter(k=>k&&!locked(k));
const roll=()=>{save();rollAll();gdraw('New build rolled.');spin(free())};
$('gen').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const {role,fit,style,l,r,act,pick:pk1}=b.dataset;let q='';
 if('roll'in b.dataset){roll();q='[data-roll]'}
 else if(role){if(role!=gen.role){save();fresh(role);gdraw();spin(free())}q=`[data-role=${role}]`}
 else if(fit){save();gen.fit=fit=='1';rollAll();gdraw(gen.fit?'Perks now come from builds that suit each other.':'Anything can turn up now.');spin(free());q=`[data-fit="${fit}"]`}
 else if(style!=null){save();gen.style=style;rollAll();gdraw();spin(free());q=`[data-style="${style}"]`}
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
$('picker').onclick=e=>{const b=e.target.closest('[data-v]');if(e.target==$('picker'))$('picker').close();if(b&&tgt!=gen){eset(slotk,b.dataset.v||null)}else if(b){save();setp(slotk,b.dataset.v);$('picker').close();gdraw('Updated.');$('gen').querySelector(`[data-pick=${slotk}]`).focus({preventScroll:true})}};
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
  x.fillStyle=v('--bg');x.fillRect(0,0,1200,630);let g=x.createRadialGradient(215,290,20,215,290,460);g.addColorStop(0,v('--glow'));g.addColorStop(1,v('--bg'));x.fillStyle=g;x.fillRect(0,0,1200,630);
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
 $('maker').innerHTML=`<p class="lead">${g.old?'Change anything you like, then save.':`Your own ${k?'killer':'survivor'} build. Press a slot to fill it.`}</p><div class="efields"><label>Name<input id="en" maxlength="40" autocomplete="off" placeholder="${k?'Orbital Huntress':'Late night looper'}" value="${esc(g.name)}"></label><label>Tip (optional)<input id="et" maxlength="110" autocomplete="off" placeholder="How do you play it?" value="${esc(g.tip)}"></label></div>
<div class="lo">${k?eslot('m',g.main&&face(g.main),g.main||'Choose a killer','Killer'):eslot('c',g.ch&&sp('surv',sface[g.ch]),g.ch||'Any survivor','Survivor')}<div><div class="row g" style="--n:${k?2:3}">${k?'':eslot('m',g.main&&ad(gi(g.main)),g.main||'Choose an item','Item',g.main&&gi(g.main)[3])}${g.adds.map((a,i)=>{const x=a&&gi(a,am);return eslot('a'+i,x&&ad(x),a||'Add-on',x?rare[x[1]]||'Add-on':g.main?am.length?'Empty':'This item takes none':k?'Pick a killer first':'Pick an item first',x?x[3]:'',!am.length)}).join('')}</div>
<div class="row p" style="--n:4">${g.perks.map((p,i)=>eslot('p'+i,p&&pk(p),p||'Add a perk',p?info[p][0]:'Empty',p)).join('')}</div></div></div>
<div class="efoot"><p id="em" role="status">${msg||''}</p><button class="sm" data-e="no">Cancel</button><button class="go" data-e="yes">Save build</button></div>`};
const eset=(k,v)=>{const i=k[1];if(k=='c')ed.ch=v;else if(k=='m'){ed.main=v;const ok=adds(ed);ed.adds=ed.adds.map(a=>ok.includes(a)?a:null)}else(k[0]=='a'?ed.adds:ed.perks)[i]=v;$('picker').close();edraw();$('maker').querySelector(`[data-ed=${k}]`).focus({preventScroll:true})};
const esave=()=>{const g=ed,k=isK(g),ps=g.perks.filter(Boolean),as=g.adds.filter(Boolean),bad=k&&!g.main?'Choose a killer first.':!ps.length?'Add at least one perk first.':'';if(bad){$('em').textContent=bad;return}
 const b=[g.name.trim()||(k?g.main:g.ch||'My survivor')+' build',ps,g.cs,k?as:g.main?[g.main,...as]:[],g.tip.trim(),k?g.main:null,k?null:g.ch,/^m\|/.test(g.old)?g.old:'m|'+Date.now().toString(36)];
 const at=mine.findIndex(x=>bkey(x)==g.old);if(at<0)mine=[b,...mine];else mine[at]=b;if(!keepAll())return;ed=null;mside='';edraw();toast('Build saved');scrollTo(0,0)};
$('pn').onclick=()=>eset(slotk,null);
$('maker').addEventListener('input',e=>{if(e.target.id=='en')ed.name=e.target.value;if(e.target.id=='et')ed.tip=e.target.value});
$('maker').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {ed:k,e:act}=b.dataset;if(k)choose(k,ed);else if(act=='no'){ed=null;edraw()}else if(act=='yes')esave()};
$('mlist').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {make,edit,drop,v}=b.dataset;if(make)eopen(make);else if(v!=null){mside=v;mdraw()}else if(edit)eopen('',byKey(edit));
 else if(drop){const at=mine.findIndex(x=>bkey(x)==drop),x=mine[at];mine=mine.filter(y=>y!=x);if(keepAll())toast(`Removed ${x[0]}`,()=>{mine.splice(at,0,x);keepAll();mdraw()});mdraw()}};
// Home
// Two survivor builds and a killer build that change every day
let shown=-1;const today=()=>{const n=new Date(),d=Math.floor((n-n.getTimezoneOffset()*6e4)/864e5);if(d==shown)return;shown=d;const P=l=>l.filter(b=>b[2].includes('Meta')),B=P(builds),K=P(kall);$('htop').innerHTML=st([B[d*37%B.length],K[d*131%K.length],B[(d*37+33)%B.length]].map(b=>card(b)))};today();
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
const at=e=>e.target.closest?.('button[data-p],button[data-a]');
document.addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;const b=at(e);if(b){if(b!=cur)tip(b,0)}else if(e.target.closest('#tip'))clearTimeout(away);else if(cur&&!pinned){clearTimeout(away);away=setTimeout(hide,180)}});
document.addEventListener('focusin',e=>{const b=at(e);if(b&&b.matches(':focus-visible'))tip(b,0)});
document.addEventListener('click',e=>{const g=e.target.dataset?.go,b=at(e),w=e.target.closest('[data-who]');if(g){hide();pick(g)}else if(w){hide();open(w.dataset.who)}else if(b)tip(b,1);else if(!e.target.closest('#tip'))hide()});
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('scroll',()=>{if(cur)hide()},{passive:true});
// Pages
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const underline=()=>{const a=document.querySelector('nav [aria-current]');if(a)$('bar').style.transform=`translateX(${a.offsetLeft+17}px) scaleX(${Math.max(a.offsetWidth-34,1)/100})`};
let calmdown;
const show=()=>{hide();if($('who').open)$('who').close();if($('picker').open)$('picker').close();if($('pic').open)$('pic').close();const [h,kn]=location.hash.slice(1).split('/'),was=bk+sk;bk=h=='builds'&&Object.keys(kbuilds).find(k=>slug(k)==kn)||'';sk=h=='builds'&&!bk&&Object.keys(sface).find(k=>slug(k)==kn)||'';if(bk+sk&&bk+sk!=was){side=bk?'k':'s';cat='';$('q').value=''}if(bk+sk!=was)draw();const v=h&&$('v-'+h)?h:'home';if(v=='my-builds')edraw();if(v=='home')today();
 document.querySelectorAll('.view').forEach(x=>{x.hidden=x.id!='v-'+v;x.classList.toggle('in',!x.hidden)});clearTimeout(calmdown);calmdown=setTimeout(()=>$('v-'+v).classList.remove('in'),1100);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash=='#'+v){a.setAttribute('aria-current','page');$('where').textContent=a.textContent}else a.removeAttribute('aria-current')});
 $('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false);underline();light()};
['grid','htop','hkill','hsurv','sreel','mine'].forEach(i=>$(i).classList.add('stag'));
addEventListener('hashchange',()=>{show();scrollTo(0,0)});
const start=d=>{if(d?.v==11){side=d.side;cat=d.cat;ps=d.ps;for(const i of['q','pq','cq'])$(i).value=d[i]||'';if(d.gen){gen=d.gen;gdraw()}if(d.ed)ed=d.ed}draw();plist();clist();show();ro.observe(cv);ro.observe($('nav'));document.fonts?.ready.then(underline)};
// Load the other icon sheets quietly once the page has settled, survivor gear first
addEventListener('load',()=>{if(navigator.connection?.saveData)return;const q=[15,14,...Array(14).keys()].map(n=>`addons-${n}.webp${ver('addons-'+n)}`),next=()=>{const f=q.shift();if(!f)return;const i=new Image();i.onload=i.onerror=next;i.src=f};setTimeout(()=>{next();next();next()},600)});
start();
}
