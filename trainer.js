// Skill check trainer: normal generator checks, Merciless Storm and Decisive Strike.
// Sizes were measured from in-game frames: 13% of the circle in all, the first 3% of it great. Seconds per turn come from the Dead by Daylight Wiki.
{
const {pk}=DBD,$=i=>document.getElementById(i);
// kind: [name, great zone %, good zone %, seconds per turn, earliest and latest start in degrees, perk, about]
const kinds={r:['Normal',3,10,1.1,130,300,'','Checks at random while you repair'],
 m:['Merciless Storm',0,10,1.1,130,300,'Merciless Storm','Non-stop checks. One miss ends it'],
 d:['Decisive Strike',7,0,1.1,240,300,'Decisive Strike','One small zone, late in the turn']};
// Extra perks for generator checks. They stack
const mods={'Coulrophobia':'50% faster. In game, healing only','Unnerving Presence':'Zones are 60% smaller'};
const base={kind:'r',vol:70,size:130,on:''};
let S={...base};try{const o=JSON.parse(localStorage.getItem('trainer3')||'{}');for(const k in base)if(typeof o[k]==typeof base[k])S[k]=o[k];if(!kinds[S.kind])S.kind='r'}catch{}
const save=()=>{try{localStorage.setItem('trainer3',JSON.stringify(S))}catch{}};
const on=()=>S.on.split('|').filter(n=>mods[n]),has=n=>!ds()&&on().includes(n);
const storm=()=>S.kind=='m',ds=()=>S.kind=='d';
// Set-up. Kinds are pick-one, extra perks are switches
const card=(a,v,n,d,yes,pic,off)=>`<button class="mod ${a=='m'?'sw':''}" data-${a}="${v}" aria-pressed="${yes}"${off?' disabled':''}>${pic}<span><b>${n}</b><small>${d}</small></span><i></i></button>`;
const setup=()=>{const k=kinds[S.kind];
 $('tkind').innerHTML=Object.entries(kinds).map(([i,v])=>card('k',i,v[0],v[7],i==S.kind,v[6]?pk(v[6]):'<img class="sp" src="ic-gen.webp" alt="" width="192" height="192">')).join('');
 const hot=[k[6],...ds()?[]:on()].filter(Boolean);$('tperks').innerHTML=[0,1,2,3].map(i=>hot[i]?pk(hot[i]):'<i class="slot0"></i>').join('');
 $('tmods').innerHTML=Object.entries(mods).map(([n,d])=>card('m',n,n,ds()?'Not used here':d,has(n),pk(n),ds())).join('');
 for(const i of['vol','size'])$('t-'+i).value=S[i];$('o-vol').textContent=S.vol?S.vol+'%':'Off';$('o-size').textContent=S.size==100?'In game':S.size+'%';
 $('tbar').style.visibility=ds()?'hidden':'';save();fit();bar();preview()};
$('tkind').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k){end(1);S.kind=k;setup();$('tkind').querySelector(`[data-k=${k}]`).focus({preventScroll:true})}};
$('tmods').onclick=e=>{const n=e.target.closest('[data-m]')?.dataset.m;if(!n)return;end(1);const l=on();S.on=(l.includes(n)?l.filter(x=>x!=n):[...l,n]).join('|');setup();$('tmods').querySelector(`[data-m="${n}"]`).focus({preventScroll:true})};
for(const k of['vol','size'])$('t-'+k).oninput=e=>{S[k]=+e.target.value;setup();if(gain)gain.gain.value=S.vol/100};
// Sounds from the game
let ac,gain,buf={};
const audio=()=>{if(ac){ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A({latencyHint:'interactive'});gain=ac.createGain();gain.gain.value=S.vol/100;gain.connect(ac.destination);
 for(const n of['open','good','great','fail','slip','done'])fetch(`snd-${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>buf[n]=b).catch(()=>{})};
// Long echoes would pile up, so a new sound of the same kind fades out the last one
const live={};
const play=n=>{if(!ac||!S.vol||!buf[n])return;const old=live[n];if(old)old.g.gain.setTargetAtTime(0,ac.currentTime,.04);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[n];s.connect(g).connect(gain);s.start();live[n]={g}};
const hush=()=>{for(const n in live){live[n].g.gain.setTargetAtTime(0,ac.currentTime,.05);delete live[n]}};
// The dial. The needle and zones are drawn clockwise from 12
const rnd=(a,b)=>a+Math.random()*(b-a);
const P=d=>{const a=(d-90)*Math.PI/180;return(101*Math.cos(a)).toFixed(2)+' '+(101*Math.sin(a)).toFixed(2)},arc=(a,b)=>`M${P(a)}A101 101 0 ${b-a>180?1:0} 1 ${P(b)}`;
const paint=c=>{const e=c.from+c.gr+c.go;$('z-line').setAttribute('d',arc(c.from,e));$('z-cut').setAttribute('d',c.go?arc(c.from+c.gr+1,e-1.1):'');$('z-great').setAttribute('d',c.gr?arc(c.from,c.from+c.gr):'')};
const needle=a=>$('tneedle').setAttribute('transform',`rotate(${a})`);
let dia=230;const fit=()=>{const s=$('stage');dia=Math.max(150,s.clientHeight*.137*1.6)*S.size/100;dia=Math.min(dia,s.clientHeight*.62,s.clientWidth*.8);s.style.setProperty('--d',dia+'px')};
const show=v=>$('tdial').classList.toggle('show',v);
// State: idle, run, pause. pr is the bar, 0 to 100
let st='idle',ck=null,T={},pr=0,wait=0,next=null,hold=0,lastT=0,raf,best=0,first=true;try{best=+localStorage.getItem('best')||0}catch{}
const begins=()=>storm()?90:0,fill=90; // seconds for one survivor to repair a generator
const build=()=>{const [,g,o,sec,a,b]=kinds[S.kind],z=has('Unnerving Presence')?.4:1,gr=g*3.6*z,go=o*3.6*z;return{gr,go,from:rnd(a,Math.min(b,350-gr-go)),ms:sec*1000/(has('Coulrophobia')?1.5:1)}};
const preview=()=>{if(st!='idle'||!$('tsum').hidden)return;const c=build();c.from=ds()?262:235;paint(c);needle(ds()?200:160);show(true)};
const say=m=>$('tmsg').textContent=m;
const hud=()=>{for(const k of['great','good','miss','streak'])$('t'+k).textContent=T[k];$('tbest').textContent=best};
const note=(t,p,c='')=>{const l=document.createElement('li');l.className=c;l.textContent=t;if(p){const b=document.createElement('b');b.textContent=p;l.append(b)}$('tevents').prepend(l);while($('tevents').children.length>4)$('tevents').lastChild.remove();l.onanimationend=()=>l.remove();setTimeout(()=>l.remove(),1900)};
const bar=()=>{$('tprog').style.width=pr+'%';$('stage').classList.toggle('storm',st!='idle'&&storm())};
const rest=s=>{ck=null;next=null;wait=s};
// The gong sounds half a second before the dial. In a storm only the first check gets one
const cue=now=>{const c=build(),warn=!storm()||first;first=false;if(warn)play('open');c.at=now+(warn?500:0);next=c};
const loop=now=>{if(st!='run')return;const dt=lastT?Math.min(now-lastT,60):0;lastT=now;raf=requestAnimationFrame(loop);
 if(hold>0){hold-=dt;if(hold<=0){pr=begins();first=true;$('tbar').className='';say('');bar();rest(900)}return}
 if(!ds()&&(!storm()||ck||!first)){pr=Math.min(100,pr+dt/fill/10);bar();if(pr>=100){T.done++;show(false);play('done');note('Generator repaired','+1,250');say('Generator repaired');hold=3200;ck=next=null;return}}
 if(!ck&&!next&&(wait-=dt)<=0)cue(now);
 if(next&&now>=next.at){ck=next;next=null;ck.t=now;paint(ck);needle(0);show(true)}
 if(ck){const c=ck,a=(now-c.t)/c.ms*360;needle(a);if(a>c.from+c.gr+c.go+1)miss('Missed')}};
const after=()=>rest(storm()?90:rnd(1400,3200));
const miss=why=>{T.miss++;T.streak=0;show(false);play(ds()?'slip':'fail');note(why,'','bad');hud();
 if(ds()){say('The killer keeps hold of you');after();return}
 const s=$('stage');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');$('tbar').className='lost';setTimeout(()=>$('tbar').classList.remove('lost'),500);
 if(storm()){ck=next=null;hold=3000;say('The Entity blocks the generator');return}
 pr=Math.max(0,pr-10);bar();say('');after()};
const press=t=>{const c=ck;if(st!='run'||!c)return;const a=(Math.max(t,c.t)-c.t)/c.ms*360,d=a-c.from,aim=c.gr?c.gr/2:c.go/2,off=Math.round((d-aim)/360*c.ms),ms=Math.abs(off)+' ms';T.off.push(off);T.zone=[c.gr,c.go].map(v=>v/360*c.ms);if(d<0)return miss('Too early, '+ms);if(d>c.gr+c.go+1)return miss('Too late, '+ms);
 const g=c.gr>0&&d<=c.gr;show(false);play(g?'great':'good');T[g?'great':'good']++;T.streak++;T.run=Math.max(T.run,T.streak);note(ds()?'Decisive Strike':g?'Great skill check':'Good skill check',ds()?'':g?'+300':'+50');
 if(g&&!ds()){pr=Math.min(100,pr+1);$('tbar').className='fast';setTimeout(()=>$('tbar').classList.remove('fast'),300)}
 if(T.streak>best){best=T.streak;try{localStorage.setItem('best',best)}catch{}}hud();say(g||!off?'':ms+(off<0?' early':' late'));after()};
const ui=()=>{$('stage').dataset.st=st;$('tplay').textContent=st=='run'?'Pause':st=='pause'?'Resume':'Start';$('trestart').hidden=$('tfinish').hidden=st=='idle';$('tfull').textContent=isFull()?'Exit full screen':'Full screen'};
const fresh=()=>({great:0,good:0,miss:0,streak:0,run:0,done:0,off:[]});
const go=()=>{audio();st='run';lastT=0;document.activeElement?.blur();$('tsum').hidden=true;show(false);say('');ui();bar();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
const begin=()=>{T=fresh();hold=0;first=true;pr=begins();$('tbar').className='';$('tevents').innerHTML='';rest(900);hud();go()};
const pause=()=>{if(st!='run')return;cancelAnimationFrame(raf);st='pause';hush();show(false);rest(800);say('Paused');ui()};
const end=quiet=>{if(st=='idle'){if(quiet)$('tsum').hidden=true;return}cancelAnimationFrame(raf);st='idle';hush();ck=next=null;hold=0;show(false);say('');const n=T.great+T.good+T.miss;
 if(!quiet&&n){$('tsum').innerHTML=`<h2>Results</h2><dl>${[['Great',T.great],['Good',T.good],['Missed',T.miss],['Accuracy',Math.round((T.great+T.good)/n*100)+'%'],['Longest streak',T.run],ds()?['Checks',n]:['Generators',T.done]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${timing()}`;$('tsum').hidden=false}else $('tsum').hidden=true;
 pr=0;bar();ui();preview()};
$('tplay').onclick=()=>st=='run'?pause():st=='pause'?go():begin();$('trestart').onclick=begin;$('tfinish').onclick=()=>end();
// How far from the middle of the best zone each press landed. The white line is the typical press
const timing=()=>{const l=T.off;if(l.length<3)return '<p class="tver">Hit three or more checks to see your timing.</p>';
 const s=[...l].sort((a,b)=>a-b),m=Math.round((s[(s.length-1)>>1]+s[s.length>>1])/2),[g,o]=T.zone,w=g||o,R=200,x=v=>50+Math.max(-R,Math.min(R,v))/R*50,box=(a,b,c)=>`<i class="${c}" style="left:${x(a)}%;width:${x(b)-x(a)}%"></i>`;
 return `<p class="tver">${Math.abs(m)<=w/2?'Your timing is spot on.':`You usually press ${Math.abs(m)} ms too ${m<0?'early':'late'}.`}</p><div><div class="tline" role="img" aria-label="Each press compared with the middle of the ${g?'great':'good'} zone">${box(-w/2,w/2,'g')+(g&&o?box(w/2,w/2+o,''):'')}${l.map(v=>`<u style="left:${x(v)}%"></u>`).join('')}<u class="m" style="left:${x(m)}%"></u></div><div class="tends"><span>Early</span><span>Late</span></div></div>`};
// Full screen. If the browser refuses, fill the page instead
const isFull=()=>document.fullscreenElement==$('stage')||$('stage').classList.contains('fill');
const cover=v=>{$('stage').classList.toggle('fill',v);document.documentElement.classList.toggle('noscroll',v);ui()};
$('tfull').onclick=async()=>{if(document.fullscreenElement)return document.exitFullscreen();if(isFull())return cover(false);try{await $('stage').requestFullscreen({navigationUI:'hide'})}catch{cover(true)}};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)pause();ui()});
$('stage').addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;if(st=='run'){e.preventDefault();press(e.timeStamp)}});
const here=()=>!$('v-skill-checks').hidden;
addEventListener('keydown',e=>{if(!here())return;if(e.code=='Space'&&st=='run'){e.preventDefault();if(!e.repeat)press(e.timeStamp)}else if(e.key=='Escape'){if(st=='run')pause();else if($('stage').classList.contains('fill'))cover(false)}});
addEventListener('keyup',e=>{if(here()&&e.code=='Space'&&st=='run')e.preventDefault()});
addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>document.hidden&&pause());
new ResizeObserver(()=>{fit();preview()}).observe($('stage'));
DBD.leave=()=>{end(1);$('tsum').hidden=true;if($('stage').classList.contains('fill'))cover(false)};
T=fresh();hud();setup();ui();
}
