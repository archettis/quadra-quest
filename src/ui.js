
/* ===================== ICÔNES ===================== */
const I={
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  flame:'<path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-3 2-4.2 2-6.5 2 1 3 2.5 3 4.5 1-2 1-5.5 0-8.5z"/>',
  gem:'<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M12 20 9 9l3-5 3 5-3 11"/>',
  heart:'<path d="M12 20s-7.5-4.6-9-9.2C1.9 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.4 2.9 4.3 6.3-1.5 4.6-9 9.2-9 9.2z"/>',
  map:'<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
  timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5M18.5 6.5l1.5-1.5"/>',
  trophy:'<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3.5 3.5 0 0 0 4 4.2M16 6h3.5a3.5 3.5 0 0 1-4 4.2M12 13.5V17M8 21h8M9.5 17h5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6.5 8-6.5s7 2.5 8 6.5"/>',
  bath:'<path d="M3 12h18v2.5a5.5 5.5 0 0 1-5.5 5.5h-7A5.5 5.5 0 0 1 3 14.5z"/><path d="M6 12V6.5a2.5 2.5 0 0 1 5 0M14.5 3.5c-1 1.2 1 2.3 0 3.5M18 3.5c-1 1.2 1 2.3 0 3.5"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8 7.5h8"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  cross:'<path d="M7 7l10 10M17 7 7 17"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  next:'<path d="M9 5l7 7-7 7"/>',
  crown:'<path d="M4 18h16l-1.5-10-4.5 4-2-6-2 6-4.5-4z"/>',
  bolt:'<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  swords:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  warn:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  backspace:'<path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  arrowup:'<path d="M12 19V5M5 12l7-7 7 7"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  hand:'<path d="M12 21c-4 0-6-3-6-6v-4a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v8c0 4-2 7-6 7z"/>'
};
const ic=(n,s=24,c='currentColor',lab)=>`<svg class="ico" ${lab?`role="img" aria-label="${lab}"`:'aria-hidden="true"'} width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
const solid=(n,s,c)=>`<svg class="ico" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round">${I[n]}</svg>`;
const heartsHTML=n=>`<span class="hearts" role="img" aria-label="${n} vie${n>1?'s':''} sur 3">${[0,1,2].map(i=>`<svg class="ico" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="${i<n?'#ff8f73':'none'}" stroke="#ff8f73" stroke-width="2">${I.heart}</svg>`).join('')}</span>`;
const pad2=n=>String(n).padStart(2,'0');

/* ===================== SAUVEGARDE ===================== */
const KEY='quadraquest.v2';
const GOAL=30;
const dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dkey(new Date());
const dayNum=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
function fresh(){return {v:2,name:'',xp:0,gems:20,owned:['yuzu'],sym:'Δ',sound:true,free:false,
  streak:{count:0,best:0,last:null,freezes:0},daily:{date:today(),xp:0},
  worlds:W.map(()=>({theory:false,trainings:0,best:0,boss:false})),mistakes:[],ach:{},gs:[],log:[],remind:'18:00',recapAt:today(),
  capy:{acc:{tete:'yuzu',yeux:null,cou:null,dos:null},decor:null,stage:0},facts:[],
  stats:{answered:0,correct:0,lessons:0,perfect:0,maxCombo:0,chronoBest:0,reviewFixed:0,survieBest:0,huntBest:0}}}
function merge(base,obj){if(!obj||typeof obj!=='object')return base;for(const k in base){if(!(k in obj))continue;if(base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k]))base[k]=merge(base[k],obj[k]);else base[k]=obj[k]}
  if(Array.isArray(obj.worlds)){const old=['camp','foret','grottes','pont','mine','circuit','vallee','labo'];base.worlds=W.map((w,i)=>{const o=obj.worlds.length===W.length?obj.worlds[i]:obj.worlds[old.indexOf(w.id)];return Object.assign({theory:false,trainings:0,best:0,boss:false},o||{})})}return base}
let storageOK=true;
function load(){try{localStorage.removeItem('quadraquest.v1');const raw=localStorage.getItem(KEY);if(raw)return merge(fresh(),JSON.parse(raw))}catch(e){storageOK=false}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){storageOK=false}}
let S=load();

/* ===================== RÉCOMPENSES ===================== */
const lvl=xp=>Math.floor(Math.sqrt(xp/25))+1;
const xpFor=l=>25*(l-1)*(l-1);
const TITLES=['Recrue','Mineur','Bâtisseur','Explorateur','Pilote','Survivant','Chasseur de Δ','Expert','Maître des paraboles','Légende'];
const title=l=>TITLES[Math.min(l,TITLES.length)-1].replace('Δ',D());
const bossCount=()=>S.worlds.filter(w=>w.boss).length;
const ACH=[
  ['first','flag','Premier pas','Termine ta première leçon',()=>S.stats.lessons>=1,5],
  ['perfect','sparkle','Sans faute','Termine une leçon sans aucune erreur',()=>S.stats.perfect>=1,10],
  ['combo5','bolt','Combo x5','5 bonnes réponses d’affilée',()=>S.stats.maxCombo>=5,5],
  ['combo10','bolt','Inarrêtable','10 bonnes réponses d’affilée',()=>S.stats.maxCombo>=10,15],
  ['streak3','flame','En feu','Série de 3 jours',()=>S.streak.best>=3,10],
  ['streak7','flame','Semaine de feu','Série de 7 jours',()=>S.streak.best>=7,25],
  ['w3','map','Explorateur','Bats 3 boss',()=>bossCount()>=3,15],
  ['delta','gem','Mineur de Δ','Bats le boss de la Mine du Δ',()=>S.worlds[5].boss,20],
  ['all','crown','Légende',`Bats les ${W.length} boss`,()=>bossCount()>=W.length,50],
  ['xp500','star','500 XP','Gagne 500 XP au total',()=>S.xp>=500,10],
  ['xp2000','star','2000 XP','Gagne 2000 XP au total',()=>S.xp>=2000,30],
  ['chrono10','timer','Pilote','10 bonnes réponses au chrono',()=>S.stats.chronoBest>=10,15],
  ['chrono20','timer','Turbo','20 bonnes réponses au chrono',()=>S.stats.chronoBest>=20,30],
  ['review10','shield','Revanche','Corrige 10 erreurs en révision',()=>S.stats.reviewFixed>=10,15]
];
const toastQ=[];let toastBusy=false;
function toast(icon,head,txt){toastQ.push([icon,head,txt]);if(!toastBusy)nextToast()}
function nextToast(){const t=toastQ.shift();const box=document.getElementById('toasts');if(!t){toastBusy=false;return}toastBusy=true;
  const el=document.createElement('div');el.className='toast';el.innerHTML=`<div class="ti">${ic(t[0],20)}</div><div><b>${t[1]}</b><span>${t[2]}</span></div>`;box.appendChild(el);
  setTimeout(()=>{el.remove();nextToast()},2600)}
function checkAch(){for(const [id,icn,n,d,c,r] of ACH){if(!S.ach[id]&&c()){S.ach[id]=Date.now();S.gems+=r;toast(icn,'Succès débloqué',`${n.replace('Δ',D())} · +${r} diamants`);snd('lvl')}}}
function checkStreakOnLoad(){const t=today();if(S.daily.date!==t)S.daily={date:t,xp:0};if(!S.streak.last||S.streak.count===0)return;
  const missed=dayNum(t)-dayNum(S.streak.last)-1;if(missed<=0)return;
  if(S.streak.freezes>=missed){S.streak.freezes-=missed;const y=new Date();y.setDate(y.getDate()-1);S.streak.last=dkey(y);setTimeout(()=>toast('shield','Bouclier utilisé','Ta série est sauvée.'),600)}
  else S.streak.count=0;save()}
function addXP(n){const t=today();if(S.daily.date!==t)S.daily={date:t,xp:0};const before=S.daily.xp,l0=lvl(S.xp);S.daily.xp+=n;S.xp+=n;logDay(0,0,n);
  if(before<GOAL&&S.daily.xp>=GOAL){U.ev.goal=true;const y=dayNum(t)-1;if(S.streak.last&&dayNum(S.streak.last)===y)S.streak.count++;else if(S.streak.last!==t)S.streak.count=1;S.streak.last=t;S.streak.best=Math.max(S.streak.best,S.streak.count);
    toast('flame','Bain du jour rempli',`Série : ${S.streak.count} jour${S.streak.count>1?'s':''}`)}
  const l1=lvl(S.xp);if(l1>l0){U.ev.lvl=true;S.gems+=10;toast('arrowup',`Niveau ${l1}`,`${title(l1)} · +10 diamants`);snd('lvl')}}
const factCard=i=>`<section class="fact"><div class="fact-h"><b>Le savais-tu ?</b><span>Capydex ${i+1}/${FACTS.length}</span></div><h4>${FACTS[i][0]}</h4><p>${FACTS[i][1]}</p></section>`;

/* ===================== SONS & EFFETS ===================== */
let AC=null;
function snd(type){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const seq={ok:[[660,.07],[990,.12]],bad:[[220,.14],[165,.2]],lvl:[[523,.09],[659,.09],[784,.09],[1047,.2]],tap:[[440,.025]]}[type];let t=AC.currentTime;
  for(const [f,d] of seq){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);t+=d*.9}}catch(e){}}
function buzz(){try{navigator.vibrate&&navigator.vibrate(110)}catch(e){}}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=document.getElementById('fx'),ctx=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
  const cols=['#ffab2e','#86e0b4','#ff8f73','#eef4ef','#3fa79c'];const ps=Array.from({length:80},()=>({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*.3,vx:(Math.random()-.5)*9,vy:-Math.random()*11-3,r:ri(4,8),c:pick(cols)}));
  let f=0;(function step(){ctx.clearRect(0,0,cv.width,cv.height);for(const p of ps){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}if(++f<110)requestAnimationFrame(step);else ctx.clearRect(0,0,cv.width,cv.height)})()}

/* ===================== ÉTAT D'INTERFACE ===================== */
let U={screen:S.name?'map':'welcome',tw:0,ti:0,modal:null,res:null,ev:{},openW:null,slot:'tete',dex:null};
let LS=null,timer=null;
const OK_MSG=['Bien joué','Exact','Propre','Facile pour toi','Bien vu','Nickel','Sans trembler'];
const BAD_MSG=['Raté. Ça arrive.','Le piège classique, il t’a eu','Aïe. Regarde la correction','Pas cette fois','Presque !'];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=sel=>document.querySelector(sel);
const worldOpen=i=>S.free||i===0||S.worlds[i-1].boss;
const curW=()=>{for(let i=0;i<W.length;i++)if(worldOpen(i)&&!S.worlds[i].boss)return i;let k=0;for(let i=0;i<W.length;i++)if(worldOpen(i))k=i;return k};
const starsOf=b=>b>=95?3:b>=75?2:1;

function capyBath(svg,w=230,wh=40,dc){dc=dc===undefined?S.capy.decor:dc;return `<div class="capyb ${dc?'dc-'+dc:''}" style="width:${w}px"><div class="basin" style="width:${Math.round(w*1.15)}px;height:${Math.round(w*.5)}px"></div><div class="cs">${svg}</div><div class="wat" style="width:${Math.round(w*1.1)}px;height:${wh}px;border-radius:0 0 ${w}px ${w}px / 0 0 ${wh}px ${wh}px"></div><div class="wtop" style="width:${Math.round(w*1.1)}px;bottom:${wh-12}px"></div></div>`}
function bathGauge(pct,big,small,size=78){const p=Math.max(0,Math.min(100,pct));return `<div class="bath" style="width:${size}px;height:${size}px" role="img" aria-label="${big} ${small}"><div class="lvl" style="height:${p}%"></div><div class="surf" style="bottom:calc(${p}% - 6px);${p<=0||p>=100?'display:none':''}"></div><div class="lab"><b style="font-size:${Math.round(size*.24)}px">${big}</b>${small}</div></div>`}

/* ===================== ÉCRANS ===================== */
function topBar(){const l=lvl(S.xp),lo=xpFor(l),hi=xpFor(l+1),pct=Math.round((S.xp-lo)/(hi-lo)*100),hot=S.daily.date===today()&&S.daily.xp>=GOAL;
  return `<header class="top"><button class="ava" data-a="nav" data-s="capy" aria-label="Mon capybara">${capyNow({head:true})}</button>
  <div class="lv"><div class="lv-row"><b>Niv. ${l}</b><span>${esc(S.name)} · ${title(l)}</span></div><div class="bar" role="img" aria-label="${pct} % du niveau"><i style="width:${pct}%"></i></div></div>
  <div class="cnt" style="color:${hot?'var(--coral)':'var(--muted)'}" title="Série de jours">${ic('flame',20)}<span>${S.streak.count}</span></div>
  <div class="cnt" style="color:var(--mint)" title="Diamants">${ic('gem',20)}<span>${S.gems}</span></div></header>`}
function navBar(){const it=[['map','map','Carte'],['chrono','timer','Jeux'],['capy','bath','Capy'],['profile','user','Profil']];
  const cur=U.screen==='dex'?'capy':U.screen;
  return `<nav class="nav" aria-label="Navigation">${it.map(([k,i,n])=>`<button class="${cur===k?'on':''}" data-a="nav" data-s="${k}" ${cur===k?'aria-current="page"':''}>${ic(i,24)}${n}</button>`).join('')}</nav>`}
const frame=(inner,top=true)=>`${top?topBar():''}<main class="scroll" id="sc">${inner}</main>${navBar()}`;

function resumeHTML(dx){const w=curW(),st=S.worlds[w],ev=dailyEvent();let what=!st.theory?'lire la théorie':st.trainings<1?'premier entraînement':!st.boss?(st.trainings<2?'un autre entraînement':`affronter ${BOSSES[w].n.toLowerCase()}`):'continuer';
  let h=`<button class="btn" data-a="resume" style="width:100%;justify-content:flex-start;gap:12px;text-align:left;padding:12px 18px">${ic('next',22)}<span style="display:flex;flex-direction:column;line-height:1.2"><b>Continuer</b><small style="font-weight:600;opacity:.8">${wName(w)} · ${what}</small></span></button>`;
  const hr=new Date().getHours();if(S.streak.count>0&&dx===0&&hr>=17)h+=`<div class="linkrow" style="color:var(--coral)">${ic('flame',20,'var(--coral)')}<span>Ta série de ${S.streak.count} jour${S.streak.count>1?'s':''} s’arrête ce soir. Un seul entraînement la sauve.</span></div>`;
  if(ev!==null)h+=`<div class="linkrow">${ic('bolt',20,'var(--yuzu)')}<span><b>Événement du jour</b> : XP ×2 en entraînement dans « ${wName(ev)} »</span></div>`;
  return h}
function mapHTML(){
  const dx=S.daily.date===today()?S.daily.xp:0,left=Math.max(0,GOAL-dx);
  const open=U.openW??curW();
  const dailyTxt=left?`Encore ${left} XP pour remplir ton bain${S.streak.count?` et garder ta série de ${S.streak.count} jour${S.streak.count>1?'s':''}`:' et lancer ta série'}.`:'Ton bain est plein pour aujourd’hui. Tout ce que tu gagnes en plus compte quand même.';
  let h=`<div class="pad"><section class="daily">${bathGauge(dx/GOAL*100,Math.min(dx,GOAL),`sur ${GOAL} XP`)}<div><h2>Bain du jour</h2><p>${dailyTxt}</p></div></section>`;
  h+=resumeHTML(dx);
  if(S.mistakes.length)h+=`<button class="linkrow" data-a="review">${ic('bulb',20,'var(--yuzu)')}<span>Réviser mes ${S.mistakes.length} erreur${S.mistakes.length>1?'s':''}</span>${ic('next',18,'var(--muted)')}</button>`;
  W.forEach((w,i)=>{const st=S.worlds[i],ok=worldOpen(i),isOpen=ok&&open===i;
    const cls=!ok?'lock':st.boss?'done':i===curW()?'cur':'';
    let status='';
    if(!ok)status=`<span class="w-st" style="color:var(--muted)">${ic('lock',16)}Bats le boss précédent</span>`;
    else if(st.boss)status=`<span class="w-st" style="color:var(--mint)">${ic('crown',16)}Boss vaincu</span>`;
    else if(st.trainings)status=`<span class="w-st" style="color:var(--yuzu)">${'★'.repeat(starsOf(st.best))}${'☆'.repeat(3-starsOf(st.best))}</span>`;
    let acts='';
    if(isOpen){const canTr=st.theory||S.free,canBoss=st.trainings>0||S.free;
      acts=`<div class="w-acts">
        <button class="w-act" data-a="node" data-w="${i}" data-k="th">${ic('book',22,st.theory?'var(--mint)':'var(--ink)')}Théorie<small>${st.theory?'lue':'à lire d’abord'}</small></button>
        <button class="w-act ${canTr?'main':''}" data-a="node" data-w="${i}" data-k="tr" aria-disabled="${!canTr}">${ic('swords',22)}S'entraîner<small>${st.trainings?`${starsOf(st.best)} étoile${starsOf(st.best)>1?'s':''} sur 3`:canTr?'8 questions':'après la théorie'}</small></button>
        <button class="w-act" data-a="node" data-w="${i}" data-k="boss" aria-disabled="${!canBoss}">${ic('crown',22,'var(--coral)')}Boss<small>${st.boss?'vaincu':canBoss?'10 questions':'après 1 entraînement'}</small></button></div>`}
    h+=`<section class="world ${isOpen?'open':''} ${ok?'':'locked'}"><button class="w-head" data-a="wrow" data-w="${i}" aria-expanded="${isOpen}"><div class="w-num ${cls}">${pad2(i+1)}</div><div class="w-txt"><b>${wName(i)}</b><span>${W[i].sub.replace('Δ',D())}</span>${status}</div></button>${acts}</section>`});
  return h+'</div>'}

function theoryHTML(){const w=U.tw,sl=TH[w],i=U.ti,sd=sl[i];
  return `<div class="screen"><div class="l-top"><button class="icon-btn" data-a="nav" data-s="map" aria-label="Fermer la théorie">${ic('close')}</button><div class="segs">${sl.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div></div>
  <div class="scroll" id="sc"><div class="l-body"><div class="tag">${pad2(w+1)} · ${wName(w)} · Théorie ${i+1}/${sl.length}</div><h1 class="th-title">${typeof sd.t==='function'?sd.t():sd.t}</h1><div class="th-body">${sd.h()}</div>${sd.w?labHTML():''}</div></div>
  <div class="l-foot"><div class="${i>0?'row2':''}">${i>0?`<button class="btn ghost" data-a="thPrev">Retour</button>`:''}${i<sl.length-1?`<button class="btn" data-a="thNext">Suivant</button>`:`<button class="btn" data-a="thDone">S'entraîner</button>`}</div></div></div>`}
const A_VALS=[-3,-2,-1,1,2,3];
function labHTML(){return `<div class="labo"><div class="lab-title">Labo : bouge les curseurs</div><div id="labPlot"></div><div class="lab-eq" id="labEq"></div><div class="sliders">
  <label class="sl" for="sl-a"><span class="chip ca">a</span><input type="range" id="sl-a" min="0" max="5" step="1" value="3"><output id="out-a"></output></label>
  <label class="sl" for="sl-b"><span class="chip cb">b</span><input type="range" id="sl-b" min="-6" max="6" step="1" value="-2"><output id="out-b"></output></label>
  <label class="sl" for="sl-c"><span class="chip cc">c</span><input type="range" id="sl-c" min="-6" max="6" step="1" value="-3"><output id="out-c"></output></label></div><div class="lab-res" id="labRes"></div></div>`}
function initLab(){const sa=$('#sl-a');if(!sa)return;const upd=()=>{const a=A_VALS[+sa.value],b=+$('#sl-b').value,c=+$('#sl-c').value,d=b*b-4*a*c;
  $('#out-a').textContent=s(a);$('#out-b').textContent=s(b);$('#out-c').textContent=s(c);
  $('#labPlot').innerHTML=plotSVG(a,b,c,{dots:true});$('#labEq').innerHTML=EQ(P(a,b,c));
  let res=`${M(`${D()} = ${pr(b)}<sup>2</sup> ${MI} 4 · ${pr(a)} · ${pr(c)} = ${s(d)}`)}<br>`;
  if(d>0){const r=Math.sqrt(d);const f=v=>(Math.round(v*100)/100).toString().replace('.',',').replace('-',MI);res+=`<span class="pill p2">2 solutions</span> ${M(`${X}<sub>1</sub> ≈ ${f((-b-r)/(2*a))}`)} et ${M(`${X}<sub>2</sub> ≈ ${f((-b+r)/(2*a))}`)}`}
  else if(d===0)res+=`<span class="pill p1">1 solution</span> ${M(`${X} = ${fq(-b,2*a)}`)}`;else res+=`<span class="pill p0">aucune solution</span>`;
  $('#labRes').innerHTML=res};['#sl-a','#sl-b','#sl-c'].forEach(id=>$(id).addEventListener('input',upd));upd()}

/* ---------- leçons ---------- */
function buildQueue(mode,w){
  if(mode==='train'){let list=[];while(list.length<8)list.push(...shuffle(W[w].gens));list=list.slice(0,8);
    if(w>0){list[7]=pick(W[ri(0,w-1)].gens);if(w>1)list[6]=pick(W[ri(0,w-1)].gens)}return shuffle(list)}
  if(mode==='boss'){let list=[];while(list.length<10)list.push(...shuffle(W[w].gens));return list.slice(0,10)}
  if(mode==='hunt')return Array(6).fill('hunt');
  if(mode==='review')return [...new Set(S.mistakes)].slice(0,8);
  return [];
}
function startLesson(mode,w){const q=buildQueue(mode,w);if(!q.length)return;
  LS={mode,w,queue:q.map(g=>({g,retry:false})),done:0,total:q.length,initial:q.length,firstOk:0,errors:0,combo:0,xp:0,hearts:3,requeues:0,cur:null,q:null,result:null,sel:null,input:'',order:[],n:0};
  nextQ();U.screen='lesson';render()}
function nextQ(){LS.cur=LS.queue.shift();LS.q=makeQ(LS.cur.g);LS.n++;resetAnswer()}
function resetAnswer(){LS.result=null;LS.sel=null;LS.input='';LS.order=[];if(LS.q.k==='order')LS.q.shuf=shuffle(LS.q.items.map((_,i)=>i))}
function chronoGens(){const g=[];W.forEach((w,i)=>{if(worldOpen(i))g.push(...w.gens.filter(x=>x!=='order'))});return g}
const RING_R=64,RING_C=2*Math.PI*RING_R;
function startSurvie(){LS={mode:'survie',lives:3,score:0,combo:0,wrong:[],paused:false,q:null,result:null,sel:null,input:'',order:[]};LS.q=makeQ(survieGens());resetAnswer();U.screen='lesson';render()}
function startChrono(){LS={mode:'chrono',time:90,max:90,lives:3,score:0,combo:0,wrong:[],paused:false,q:null,result:null,sel:null,input:'',order:[]};
  LS.q=makeQ(pick(chronoGens()));resetAnswer();U.screen='lesson';render();
  clearInterval(timer);timer=setInterval(()=>{if(!LS||LS.mode!=='chrono'){clearInterval(timer);return}if(LS.paused||U.modal)return;LS.time-=.1;
    const r=$('#tring'),n=$('#tnum');if(r)r.setAttribute('stroke-dasharray',`${(Math.max(0,LS.time)/LS.max*RING_C).toFixed(1)} ${RING_C.toFixed(1)}`);if(n)n.textContent=Math.max(0,Math.ceil(LS.time));if(LS.time<=0)finishChrono()},100)}

function canCheck(){const q=LS.q;if(q.k==='mcq')return LS.sel!==null;if(q.k==='order')return LS.order.length===q.items.length;return LS.input.trim().length>0}
const near=(a,b)=>Math.abs(a-b)<1e-9;
function diagnose(q,input){
  if(q.k==='set'){const t=uniqVals(q.ans);
    if(input.trim()==='∅')return t.length?`Il y a bien des solutions : regarde le signe de ${D()}.`:'';
    const v=input.split(';').map(x=>parseNum(x.trim())).filter(x=>!isNaN(x));const u=uniqVals(v);
    if(!t.length&&u.length)return q.negMsg||`Ici ${D()} est négatif : il n’y a aucune solution, la réponse était ∅.`;
    if(u.length&&u.length<t.length&&u.every(a=>t.some(b=>near(a,b))))return 'Il manque une solution : regarde s’il y en a une deuxième.';
    if(u.length===t.length&&u.every(a=>t.some(b=>near(Math.abs(a),Math.abs(b)))))return 'Les nombres sont bons, mais attention aux signes.';
  }
  if(q.k==='num'){const v=parseNum(input);if(!isNaN(v)&&q.ans!==0&&near(v,-q.ans))return 'Le nombre est bon, mais le signe est faux.'}
  return '';
}
function doCheck(){if(!LS||LS.result||!canCheck())return;const q=LS.q;let ok;
  if(q.k==='mcq')ok=LS.sel===q.ans;else if(q.k==='order')ok=LS.order.every((v,i)=>v===i);else ok=checkAnswer(q,LS.input);
  LS.result={ok,diag:ok?'':diagnose(q,LS.input)};S.stats.answered++;logAnswer(q.g,q.w,ok);
  if(ok){S.stats.correct++;LS.combo++;S.stats.maxCombo=Math.max(S.stats.maxCombo,LS.combo);snd('ok');if(REACT[LS.combo])toast('bath',REACT[LS.combo][0],REACT[LS.combo][1])}else{LS.combo=0;snd('bad');buzz()}
  if(isArc()){
    if(ok){LS.score++;if(LS.mode==='chrono')LS.time=Math.min(LS.max,LS.time+2);setTimeout(()=>{if(LS&&isArc()&&LS.result&&LS.result.ok)chronoNext()},700)}
    else{LS.lives--;LS.wrong.push(q);LS.paused=true}
  }else{
    let gain=0;
    if(ok){LS.done++;if(!LS.cur.retry)LS.firstOk++;gain=LS.cur.retry?5:10;if(LS.combo>=3)gain+=2;if(LS.mode==='train'&&LS.w===dailyEvent())gain*=2;LS.xp+=gain;
      if(LS.mode==='review'){const k=S.mistakes.indexOf(q.g);if(k>=0)S.mistakes.splice(k,1);S.stats.reviewFixed++}}
    else{LS.errors++;if(!S.mistakes.includes(q.g)){S.mistakes.push(q.g);if(S.mistakes.length>30)S.mistakes.shift()}
      if(LS.mode==='boss'){LS.hearts--;LS.done++}
      else if(LS.requeues<4){LS.queue.push({g:q.g,retry:true});LS.total++;LS.requeues++}else LS.done++}
    LS.result.gain=gain;
  }
  save();render();
  setTimeout(()=>{const f=document.querySelector('.sheet .btn');if(f)f.focus({preventScroll:true})},30)}
function doContinue(){if(!LS||!LS.result)return;
  if(isArc())return chronoNext();
  if(LS.mode==='boss'&&LS.hearts<=0)return finishLesson();
  if(!LS.queue.length)return finishLesson();
  nextQ();render()}
const isArc=()=>LS&&(LS.mode==='chrono'||LS.mode==='survie');
function survieGens(){const open=[];W.forEach((w,i)=>{if(worldOpen(i))open.push(i)});const lv=Math.min(open.length,1+Math.floor(LS.score/4));
  const wi=Math.random()<.55?open[lv-1]:open[ri(0,lv-1)];return pick(W[wi].gens.filter(x=>x!=='order'))}
function chronoNext(){if(LS.lives<=0)return finishChrono();LS.paused=false;LS.q=makeQ(LS.mode==='survie'?survieGens():pick(chronoGens()));resetAnswer();render()}
function finishLesson(){const L=LS,acc=Math.round(L.firstOk/L.initial*100);let xp=L.xp,gems=0,ttl,sub,stars=0,win=true;const ws=S.worlds[L.w];
  if(L.mode==='boss'){if(L.hearts>0){xp+=30;gems=10;ttl='Boss vaincu';const nx=L.w+1;sub=nx<W.length?`Le bassin ${pad2(nx+1)}, « ${wName(nx)} », est ouvert.`:'Tu as traversé les douze bassins. Respect.';ws.boss=true;U.openW=null}
    else{win=false;xp=Math.round(xp/2);ttl='Pas cette fois';sub='Tu y étais presque. Refais un entraînement, puis retente le boss.'}}
  else{xp+=10;gems=3;const perfect=L.errors===0;if(perfect){xp+=10;gems+=2;S.stats.perfect++}
    if(L.mode==='train'){ws.trainings++;ws.best=Math.max(ws.best,acc);stars=starsOf(acc)}
    if(L.mode==='hunt')S.stats.huntBest=Math.max(S.stats.huntBest,6-L.errors);
    ttl=perfect?'Sans faute':L.mode==='review'?'Révision terminée':L.mode==='hunt'?'Chasse terminée':'Leçon terminée';
    sub=L.mode==='review'?'Tes anciennes erreurs reculent.':(L.errors?`${L.errors} erreur${L.errors>1?'s':''} corrigée${L.errors>1?'s':''} en route.`:'Aucune erreur. Impressionnant.')}
  S.stats.lessons++;S.gems+=gems;addXP(xp);checkAch();
  let fact=null;if((L.mode==='boss'&&win)||U.ev.lvl||U.ev.goal||S.stats.lessons===1)fact=unlockFact();U.ev={};
  const nst=curStage();let evo=null;if(nst>S.capy.stage){S.capy.stage=nst;evo=nst}save();
  const chest=(L.mode==='boss'&&win)?openChest():'';
  U.res={ttl,sub,chest,stats:[[`+${xp}`,'XP','var(--yuzu)'],[`${acc} %`,'du premier coup','var(--ink)'],[`+${gems}`,'diamants','var(--mint)']],stars,win,fact};LS=null;U.screen='result';
  if(evo!==null)showEvolution(evo);render();if(win){confetti();snd('lvl')}}
function showEvolution(st){const f=unlockFact();
  U.modal={t:'Ton capybara évolue',p:`Il devient : <b style="color:var(--ink)">${STAGES[st].name}</b>.`,h:`${capyBath(capyNow({anim:true}),200,36)}${f!==null?factCard(f):''}`,b:[['Trop bien','modalClose','']]};setTimeout(()=>snd('lvl'),400)}
function finishChrono(){clearInterval(timer);const L=LS;if(!L)return;const sv=L.mode==='survie',kb=sv?'survieBest':'chronoBest',xp=L.score*(sv?3:4),best=L.score>S.stats[kb];S.stats[kb]=Math.max(S.stats[kb],L.score);
  const gems=Math.floor(L.score/(sv?6:5));S.gems+=gems;if(xp)addXP(xp);checkAch();const fact=(U.ev.lvl||U.ev.goal)?unlockFact():null;U.ev={};save();
  const extra=L.wrong.length?`<section class="fact"><div class="fact-h"><b>Tes erreurs, corrigées</b><span>${L.wrong.length}</span></div>${L.wrong.map(q=>`<details><summary>${q.p.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<div class="big">/g,' ').replace(/<\/div>/g,'')}</summary><div class="ex">Réponse : ${ansDisplay(q)}<br>${q.ex}</div></details>`).join('')}</section>`:'';
  const tot=L.score+L.wrong.length;
  U.res={ttl:best&&L.score?'Nouveau record':sv?'Fin de partie':'Temps écoulé',sub:`Record : ${S.stats[kb]} bonne${S.stats[kb]>1?'s':''} réponse${S.stats[kb]>1?'s':''}.`,stats:[[String(L.score),'bonnes réponses','var(--mint)'],[`+${xp}`,'XP','var(--yuzu)'],[tot?`${Math.round(L.score/tot*100)} %`:'0 %','de réussite','var(--ink)']],stars:0,win:best&&L.score>0,extra,fact};
  LS=null;U.screen='result';render();if(U.res.win)confetti()}
function ansDisplay(q){if(q.k==='mcq')return q.ch[q.ans];if(q.k==='order')return '<ol style="margin:4px 0;padding-left:22px">'+q.items.map(t=>`<li>${t}</li>`).join('')+'</ol>';return q.ansH}
function splitPrompt(p){if(/<svg|<div|<br/.test(p))return null;
  const m=p.match(/^([^<]*?)\s*(<span class="m">[\s\S]*<\/span>)\s*(\?)?\s*$/);if(!m)return null;
  if((m[2].match(/<span class="m">/g)||[]).length!==1)return null;
  return {lead:m[1].trim()+(m[3]?' ?':''),eq:m[2]}}
const prettyInput=t=>esc(t).replace(/-/g,MI).replace(/;/g,' ; ');

function answerArea(q,L,R){
  if(q.k==='mcq')return `<div class="choices">${q.ch.map((c,i)=>{let cl='';if(R){if(i===q.ans&&(R.ok||L.mode!=='chrono'||true))cl='right';else if(i===L.sel)cl='wrong'}else if(i===L.sel)cl='sel';
      return `<button class="choice ${cl}" data-a="choose" data-i="${i}" ${R?'disabled':''}><span class="k">${'ABCDEF'[i]}</span><span>${c}</span></button>`}).join('')}</div>`;
  if(q.k==='order'){const pool=q.shuf.filter(i=>!L.order.includes(i));
    return `<div class="slots">${L.order.length?L.order.map((i,j)=>`<button class="tile" data-a="untile" data-i="${i}" ${R?'disabled':''}><span class="n">${j+1}</span><span>${q.items[i]}</span></button>`).join(''):'<span class="muted small" style="text-align:center;padding:8px">Touche les étapes dans l’ordre</span>'}</div>
      <div class="tiles">${pool.map(i=>`<button class="tile" data-a="tile" data-i="${i}" ${R?'disabled':''}><span>${q.items[i]}</span></button>`).join('')}</div>`}
  const set=q.k==='set',v=L.input;let disp;
  if(!v)disp=`<span class="ph">${set?'S = { … }':'?'}</span>`;else if(v==='∅')disp='S = ∅';else disp=set?`S = { ${prettyInput(v)} }`:prettyInput(v);
  if(!R&&v)disp=disp.replace(/ \}$/,'<span class="caret"></span> }');if(!R&&v&&!set)disp+='<span class="caret"></span>';
  let mark='';if(R)mark=R.ok?ic('check',24,'var(--mint)'):ic('cross',24,'var(--coral)');
  const bonus=R&&R.ok&&L.mode==='chrono'?'<span class="bonus">+2 s</span>':'';
  const keys=['7','8','9','⌫','4','5','6','-','1','2','3','/','0',',',';','∅'];
  return `<div class="field ${R?(R.ok?'right':'wrong'):'act'}" aria-live="polite">${mark}<span>${disp}</span>${bonus}</div><div class="hint">${set?'« ; » sépare les solutions · ∅ si aucune':'Fraction avec « / », virgule acceptée'}</div>
    <div class="keypad">${keys.map(k=>{const dis=R||(!set&&(k===';'||k==='∅'));const lab=k==='⌫'?ic('backspace',24,'currentColor','Effacer'):k==='-'?MI:k;return `<button class="key ${/[0-9]/.test(k)||k==='⌫'?'':'op'}" data-a="key" data-v="${k}" ${dis?'disabled':''} ${k==='⌫'?'aria-label="Effacer"':''}>${lab}</button>`}).join('')}</div>`}

function promptHTML(q){const sp=splitPrompt(q.p);return sp?`${sp.lead?`<div class="lead">${sp.lead}</div>`:''}<div class="eqbox">${sp.eq}</div>`:`<div class="prompt">${q.p}</div>`}

function lessonHTML(){const L=LS,q=L.q,R=L.result;
  if(isArc())return chronoPlayHTML();
  let top;
  if(L.mode==='boss')top=`<div class="boss-band"><div class="l-top"><button class="icon-btn" data-a="quit" aria-label="Abandonner le boss" style="color:#d9a99c">${ic('close')}</button><div class="pbar"><i style="width:${Math.round(L.done/L.total*100)}%"></i></div>${heartsHTML(L.hearts)}</div><h1>${BOSSES[L.w].e} ${BOSSES[L.w].n}</h1><div class="sub">${wName(L.w)} · question ${L.n} sur ${L.total}</div></div>`;
  else top=`<div class="l-top"><button class="icon-btn" data-a="quit" aria-label="Quitter la leçon">${ic('close')}</button><div class="pbar"><i style="width:${Math.round(L.done/L.total*100)}%"></i></div>${L.combo>=3?`<span class="combo" aria-label="Combo ${L.combo}">x${L.combo}</span>`:''}</div>`;
  const tag=L.cur&&L.cur.retry?`<div class="tag" style="color:var(--yuzu)">On réessaie avec d’autres nombres</div>`:L.mode==='boss'?'':L.mode==='review'?'<div class="tag">Révision de tes erreurs</div>':`<div class="tag">${pad2(q.w+1)} · ${wName(q.w)}</div>`;
  let foot;
  if(!R)foot=`<div class="l-foot"><button class="btn ${L.mode==='boss'?'coral':''}" data-a="check" ${canCheck()?'':'disabled'}>Vérifier</button></div>`;
  else if(R.ok)foot=`<section class="sheet ok" aria-live="polite"><h3>${pick(OK_MSG)}</h3>${R.gain?`<div class="xp">+${R.gain} XP${L.combo>=3?` · combo x${L.combo}`:''}</div>`:''}<details><summary>Voir la correction</summary><div class="ex">${q.ex}</div></details><button class="btn mint" data-a="cont">Continuer</button></section>`;
  else foot=`<section class="sheet bad" aria-live="polite"><h3>${pick(BAD_MSG)}</h3><div class="ans">Bonne réponse : <b>${ansDisplay(q)}</b></div><div class="ex">${q.ex}${R.diag?`<br><span class="diag">${R.diag}</span>`:''}</div>${L.mode==='train'||L.mode==='review'?`<div class="note">${ic('refresh',18)}Ce type de question reviendra à la fin, avec d’autres nombres.</div>`:''}<button class="btn coral" data-a="cont">J'ai compris</button></section>`;
  return `<div class="screen">${top}<div class="scroll" id="sc"><div class="l-body" ${R?'style="opacity:.6"':''}>${tag}${promptHTML(q)}${answerArea(q,L,R)}</div></div>${foot}</div>`}

function chronoPlayHTML(){const L=LS,q=L.q,R=L.result,sv=L.mode==='survie';
  const dash=`${(Math.max(0,L.time)/L.max*RING_C).toFixed(1)} ${RING_C.toFixed(1)}`;
  let foot;
  if(!R)foot=`<div class="l-foot"><button class="btn" data-a="check" ${canCheck()?'':'disabled'}>Vérifier</button></div>`;
  else if(R.ok)foot=`<div class="l-foot"><button class="btn mint" disabled style="background:var(--mint);color:#0b2a1c">${sv?'+1':'+1 · +2 s'}</button></div>`;
  else foot=`<section class="sheet bad"><h3>Raté</h3><div class="ans">Bonne réponse : <b>${ansDisplay(q)}</b></div><div class="note">${ic('timer',18)}${sv?'La correction complète t’attend à la fin.':'Le chrono est en pause. La correction complète t’attend à la fin.'}</div><button class="btn coral" data-a="cont">${L.lives>0?'Suivant':'Voir mon score'}</button></section>`;
  return `<div class="screen"><div class="l-top"><button class="icon-btn" data-a="quit" aria-label="Quitter le chrono">${ic('close')}</button><div class="tag" style="flex:1">${sv?'Survie':'Défi chrono'}</div></div>
  <div class="scroll" id="sc"><div class="l-body" style="padding-top:0">
   <div class="chr">${sv?`<div class="ring"><div class="lab"><b>${Math.min(W.length,1+Math.floor(L.score/4))}</b><span>niveau</span></div></div>`:`<div class="ring"><svg aria-hidden="true" width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="${RING_R}" fill="none" stroke="#18433f" stroke-width="12"/><circle id="tring" cx="75" cy="75" r="${RING_R}" fill="none" stroke="#ffab2e" stroke-width="12" stroke-linecap="round" stroke-dasharray="${dash}" transform="rotate(-90 75 75)"/></svg><div class="lab"><b id="tnum">${Math.ceil(L.time)}</b><span>secondes</span></div></div>`}
   <div class="chr-side"><div style="display:flex;flex-direction:column;align-items:flex-end"><b>${L.score}</b><span>bonnes réponses</span></div>${heartsHTML(Math.max(0,L.lives))}<span>Record : ${S.stats[sv?'survieBest':'chronoBest']}</span></div></div>
   ${promptHTML(q)}${answerArea(q,L,R)}</div></div>${foot}</div>`}

function resultHTML(){const R=U.res;
  return `<div class="screen"><div class="scroll"><div class="result">
  ${R.stars?`<div class="stars" role="img" aria-label="${R.stars} étoiles sur 3">${[1,2,3].map(i=>solid('star',40,i<=R.stars?'#ffab2e':'#18433f')).join('')}</div>`:''}
  <h1 class="res-title">${R.ttl}</h1><div class="res-sub">${R.sub}</div>
  <div style="margin:4px 0 8px">${capyBath(capyNow({anim:true}),190,34)}</div>
  <div class="res-stats">${R.stats.map(([v,l,c])=>`<div><b style="color:${c}">${v}</b><span>${l}</span></div>`).join('')}</div>
  ${R.chest||''}${R.fact!=null?factCard(R.fact):''}${R.extra||''}
  <div style="margin-top:auto;padding-top:6px"><button class="btn" data-a="nav" data-s="map">Continuer</button></div></div></div></div>`}

function chronoHTML(){const huntOk=S.free||worldOpen(6);
  const card=(icn,t,d,rec,a,ok=true,lock='')=>`<section class="rules" style="gap:10px"><div style="align-items:center;gap:10px">${icn}<b style="font-size:19px">${t}</b></div><div class="muted small" style="display:block;line-height:1.45">${d}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="muted small">${ok?rec:lock}</span><button class="btn sm" data-a="${a}" ${ok?'':'disabled'}>Jouer</button></div></section>`;
  return frame(`<div class="pad" style="gap:14px;padding-top:8px"><h2 style="font-size:28px">Jeux</h2>`+
   card(ic('timer',24,'var(--yuzu)'),'Défi chrono','90 secondes. +2 s par bonne réponse, 3 erreurs max.',`Record : ${S.stats.chronoBest}`,'startChrono',chronoGens().length>0)+
   card(ic('heart',24,'var(--coral)'),'Survie','Sans chrono, 3 vies. Plus tu réponds juste, plus on monte de bassin.',`Record : ${S.stats.survieBest}`,'startSurvie')+
   card(ic('bulb',24,'var(--mint)'),'Chasse à l’erreur','La copie d’un élève contient une ligne fausse. Trouve-la. 6 copies par partie.',`Meilleur : ${S.stats.huntBest}/6`,'startHunt',huntOk,'Débloque le Circuit de la formule')+
   `</div>`)}

function capyHTML(){const st=curStage(),nx=STAGES[st+1],bc=bossCount();
  const short=['Bébé','Jeune','Adulte','Légende'];
  const evo=STAGES.map(s=>`<div class="${s.id<=st?'':'off'}">${capySVG({stage:s.id,acc:{}})}${s.id<=st?short[s.id]:`${short[s.id]} · ${s.boss} boss`}</div>`).join('');
  const sub=nx?`${STAGES[st].name} · prochaine évolution à ${nx.boss} boss`:`${STAGES[st].name} · évolution maximale`;
  const prog=nx?Math.round((bc-STAGES[st].boss)/(nx.boss-STAGES[st].boss)*100):100;
  const sl=U.slot;
  const items=ACCS.filter(a=>a.slot===sl).map(a=>{const own=S.owned.includes(a.id),eq=S.capy.acc[sl]===a.id,locked=a.boss&&bc<a.boss&&!own;
    const lab=eq?`${ic('check',14)}Équipé`:own?'Équiper':locked?`${ic('lock',14)}${a.boss} boss`:a.boss?'Débloquer':`<span class="price" style="display:flex;align-items:center;gap:4px">${ic('gem',14)}${a.p}</span>`;
    const head=sl==='tete'||sl==='yeux';
    const pic=sl==='decor'?`<span class="pic wide"><span class="swatch">${capyBath(capySVG({stage:st,acc:{},head:true}),46,12,a.id)}</span></span>`:`<span class="pic ${head?'':'wide'}">${capySVG({stage:st,acc:{[sl]:a.id},head})}</span>`;
    return `<button class="item ${eq?'eq':''} ${locked?'lock':''}" data-a="acc" data-id="${a.id}" aria-pressed="${eq}">${pic}<span>${a.n}</span><span class="st">${lab}</span></button>`}).join('');
  return frame(`<div class="pad" style="gap:16px">
   <section class="hero">${capyBath(capyNow({anim:true}),200,38)}<div class="nm"><b>${esc(S.name)}</b><span>${sub}</span></div><div class="evo">${evo}</div><div class="bar"><i style="width:${prog}%"></i></div></section>
   <div class="sec"><h2>Garde-robe</h2><button class="textlink" data-a="nav" data-s="dex">Capydex ${S.facts.length}/${FACTS.length}</button></div>
   <div class="tabs" role="tablist">${Object.entries(SLOTS).map(([k,l])=>`<button role="tab" aria-selected="${k===sl}" class="${k===sl?'on':''}" data-a="slot" data-v="${k}">${l}</button>`).join('')}</div>
   <div class="grid3">${items}</div>
   <p class="muted small" style="margin:0">Touche un accessoire équipé pour l’enlever. Les diamants se gagnent en leçon, aux boss, aux montées de niveau et avec les succès.</p>
   <section class="shield">${ic('shield',28,'var(--yuzu)')}<div><b>Bouclier de série</b><span class="muted small">Protège ta série si tu oublies un jour. ${S.streak.freezes}/2</span></div><button class="btn sm" data-a="freeze" ${S.streak.freezes>=2?'disabled':''}>${ic('gem',16)}25</button></section></div>`)}

function dexHTML(){const open=U.dex;
  const rows=FACTS.map((f,i)=>{if(!S.facts.includes(i))return `<div class="dex-row off"><span class="n">${pad2(i+1)}</span><span class="t">À découvrir</span>${ic('lock',18,'var(--dim)')}</div>`;
    if(open===i)return `<div class="dex-open"><button class="dex-row" style="box-shadow:none;padding:0" data-a="dex" data-i="${i}" aria-expanded="true"><span class="n">${pad2(i+1)}</span><span class="t">${f[0]}</span>${ic('close',18,'var(--muted)')}</button><p>${f[1]}</p></div>`;
    return `<button class="dex-row" data-a="dex" data-i="${i}" aria-expanded="false"><span class="n">${pad2(i+1)}</span><span class="t">${f[0]}</span>${ic('next',18,'var(--muted)')}</button>`}).join('');
  return `<div class="l-top"><button class="icon-btn" data-a="nav" data-s="capy" aria-label="Retour" style="color:var(--ink)">${ic('back')}</button><h1 style="font-size:24px;flex:1">Capydex</h1><span style="font-family:var(--font-display);font-size:18px;color:var(--yuzu)">${S.facts.length} / ${FACTS.length}</span></div>
  <main class="scroll" id="sc"><div class="pad" style="gap:4px"><p class="muted" style="margin:0 6px 12px;font-size:15px;line-height:1.5">Une anecdote se débloque quand tu montes de niveau, remplis ton bain du jour ou bats un boss.</p>${rows}</div></main>${navBar()}`}

function statsHTML(){const wk=weekStats(),wsp=weakSpot();const pc=wk.q?Math.round(wk.ok/wk.q*100):0;
  let h=`<section class="rules" style="gap:10px"><b style="font-size:18px">Ta semaine</b>`;
  if(!wk.q)h+=`<div class="muted small" style="display:block">Rien cette semaine. Le bain est froid.</div>`;
  else h+=`<div class="muted small" style="display:block;line-height:1.5"><b style="color:var(--ink)">${wk.q}</b> questions · <b style="color:var(--ink)">${pc} %</b> de réussite · <b style="color:var(--ink)">${wk.xp}</b> XP · <b style="color:var(--ink)">${wk.days}</b> jour${wk.days>1?'s':''} actif${wk.days>1?'s':''} sur 7</div>`;
  if(wsp)h+=`<div style="display:block;line-height:1.45"><b style="color:var(--coral)">Point faible :</b> ${wName(wsp.w)}<br><span class="muted small">${Math.round(wsp.p*100)} % de réussite sur ${wsp.tot} questions.</span></div><button class="btn sm" data-a="weakGo" data-w="${wsp.w}">S’entraîner là-dessus</button>`;
  else if(S.gs.some(x=>x[2]>=6))h+=`<div class="muted small" style="display:block">Aucun point faible repéré : tout est au-dessus de 85 %. Reste méfiant sur les signes.</div>`;
  return h+'</section>'}
function profileHTML(){const acc=S.stats.answered?Math.round(S.stats.correct/S.stats.answered*100):0;const got=ACH.filter(a=>S.ach[a[0]]).length;
  const seg=(a,opts,cur)=>`<div class="seg">${opts.map(([v,l])=>`<button class="${cur===v?'on':''}" data-a="${a}" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
  return frame(`<div class="pad" style="gap:18px">
   <div class="stats"><div><b style="color:var(--yuzu)">${S.xp}</b><span>XP au total</span></div><div><b>${acc} %</b><span>réussite</span></div><div><b style="color:var(--coral)">${bossCount()}/${W.length}</b><span>boss vaincus</span></div></div>
   ${statsHTML()}
   <section style="display:flex;flex-direction:column;gap:12px"><div class="sec"><h2>Succès</h2><span class="muted" style="font-weight:700">${got} / ${ACH.length}</span></div>
    <div class="medals">${ACH.map(([id,icn,n,d,,r],i)=>`<button class="medal ${S.ach[id]?'':'off'}" data-a="ach" data-i="${i}"><span class="c">${ic(icn,24)}</span>${n.replace('Δ',D())}</button>`).join('')}</div></section>
   <section><h2 style="font-size:20px;margin-bottom:4px">Réglages</h2>
    <div class="set"><div class="t"><b>Notation</b><span>Le symbole de ton prof</span></div>${seg('setsym',[['Δ','Δ'],['ρ','ρ']],SYM)}</div>
    <div class="set"><div class="t"><b>Sons</b><span>Bruitages courts</span></div>${seg('sound',[['1','Oui'],['0','Non']],S.sound?'1':'0')}</div>
    <div class="set"><div class="t"><b>Mode libre</b><span>Tous les bassins ouverts</span></div>${seg('free',[['1','Oui'],['0','Non']],S.free?'1':'0')}</div>
    <div class="set"><div class="t"><b>Rappel quotidien</b><span>Ajoute-le à ton agenda</span></div><span style="display:flex;gap:8px;align-items:center"><input type="time" id="remindT" value="${S.remind||'18:00'}" style="background:var(--panel-2);color:var(--ink);border:0;border-radius:10px;padding:8px;font:inherit" aria-label="Heure du rappel"><button class="icon-btn" style="background:var(--panel-2);color:var(--ink)" data-a="remindDl" aria-label="Ajouter le rappel à l’agenda">${ic('flag',20)}</button></span></div>
    <div class="set"><div class="t"><b>Sauvegarde</b><span>Copie ton code dans une note</span></div><button class="icon-btn" style="background:var(--panel-2);color:var(--ink)" data-a="copySave" aria-label="Copier le code de sauvegarde">${ic('copy',20)}</button></div></section>
   <details><summary>Restaurer une sauvegarde</summary><div style="display:flex;flex-direction:column;gap:10px;margin-top:10px"><label for="restoreTxt" class="muted small">Colle ton code ici</label><textarea id="restoreTxt" placeholder="Code de sauvegarde"></textarea><button class="btn ghost" data-a="restore">Restaurer</button></div></details>
   ${storageOK?'':'<p class="small" style="color:var(--coral);margin:0">Ce navigateur bloque l’enregistrement : copie ton code avant de fermer.</p>'}
   <p class="muted small" style="margin:0"><b style="color:var(--ink)">Sur ton téléphone :</b> iPhone, dans Safari, bouton Partager puis « Sur l’écran d’accueil ». Android, dans Chrome, menu ⋮ puis « Ajouter à l’écran d’accueil ».</p>
   <button class="btn ghost" data-a="reset" style="color:var(--coral)">Tout recommencer à zéro</button></div>`)}

function welcomeHTML(){return `<form class="welcome" id="welcomeForm"><div><div class="logo">QUADRA<span>QUEST</span></div></div>
  <p style="margin:0;font-size:19px;line-height:1.45;max-width:30ch">Douze bassins à traverser. Un capybara qui grandit avec toi. Et les équations du second degré, enfin claires.</p>
  <div style="margin:6px 0 10px">${capyBath(capySVG({stage:0,acc:{tete:'yuzu'},anim:true}),220,38)}</div>
  <div style="display:flex;flex-direction:column;gap:8px;margin-top:auto"><label for="nm" style="font-weight:700;font-size:15px">Ton pseudo</label><input type="text" id="nm" maxlength="18" autocomplete="off" value="Capybara"></div>
  <button class="btn" type="submit">Entrer dans le bain</button><p class="muted small" style="margin:-8px 0 0;text-align:center">Ta progression reste sur ce téléphone.</p></form>`}

function modalHTML(){const m=U.modal;if(!m)return '';return `<div class="modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(m.t)}"><h3>${m.t}</h3>${m.p?`<p>${m.p}</p>`:''}${m.h||''}<div class="${m.b.length>1?'row2':''}">${m.b.map(([l,a,c])=>`<button class="btn ${c||''}" data-a="${a}">${l}</button>`).join('')}</div></div></div>`}

function render(){SYM=S.sym||'Δ';const app=$('#app');const prev=render.last,sc=$('#sc');const top=sc&&prev===U.screen&&U.screen!=='theory'?sc.scrollTop:0;let h;
  switch(U.screen){case 'welcome':h=welcomeHTML();break;case 'theory':h=theoryHTML();break;case 'lesson':h=lessonHTML();break;case 'result':h=resultHTML();break;
    case 'chrono':h=chronoHTML();break;case 'capy':h=capyHTML();break;case 'dex':h=dexHTML();break;case 'profile':h=profileHTML();break;default:h=frame(mapHTML())}
  app.innerHTML=h+modalHTML();render.last=U.screen;const nsc=$('#sc');if(nsc&&top)nsc.scrollTop=top;if(U.screen==='theory')initLab()}

/* ===================== ACTIONS ===================== */
function act(a,d){
  switch(a){
  case 'nav':U.screen=d.s;U.modal=null;if(d.s==='dex')U.dex=null;render();if(d.s!=='dex'&&$('#sc'))$('#sc').scrollTop=0;break;
  case 'wrow':{const w=+d.w;if(!worldOpen(w)){toast('lock','Bassin fermé',`Bats d’abord le boss de « ${wName(w-1)} ».`);break}U.openW=(U.openW??curW())===w?-1:w;render();break}
  case 'node':{const w=+d.w,k=d.k,st=S.worlds[w];
    if(k==='th'){U.tw=w;U.ti=0;U.screen='theory';render()}
    else if(k==='tr'){if(!st.theory&&!S.free){toast('book','Théorie d’abord','Lis la théorie de ce bassin, ça prend deux minutes.');break}startLesson('train',w)}
    else{if(!st.trainings&&!S.free){toast('swords','Pas encore','Fais au moins un entraînement avant le boss.');break}
      U.modal={t:`Boss · ${BOSSES[w].n}`,p:'10 questions, 3 vies, pas de seconde chance sur une question ratée. Bats-le pour ouvrir le bassin suivant.',h:bossModalH(w),b:[['Plus tard','modalClose','ghost'],['Combattre','bossGo','coral']]};U.bossW=w;render()}
    break}
  case 'bossGo':U.modal=null;startLesson('boss',U.bossW);break;
  case 'modalClose':U.modal=null;render();break;
  case 'welcomeGo':U.modal=null;render();toast('book','Première mission','Ouvre la théorie du Camp de base.');break;
  case 'review':startLesson('review',0);break;
  case 'thNext':U.ti++;render();$('#sc')&&($('#sc').scrollTop=0);break;
  case 'thPrev':U.ti--;render();$('#sc')&&($('#sc').scrollTop=0);break;
  case 'thDone':{const st=S.worlds[U.tw];if(!st.theory){st.theory=true;addXP(5);save()}startLesson('train',U.tw);break}
  case 'setsym':S.sym=d.v;SYM=d.v;save();render();break;
  case 'sound':S.sound=d.v==='1';save();render();break;
  case 'free':S.free=d.v==='1';save();render();break;
  case 'choose':if(LS&&!LS.result){LS.sel=+d.i;snd('tap');render()}break;
  case 'key':if(LS&&!LS.result)keyIn(d.v);break;
  case 'tile':if(LS&&!LS.result){LS.order.push(+d.i);snd('tap');render()}break;
  case 'untile':if(LS&&!LS.result){LS.order=LS.order.filter(x=>x!==+d.i);render()}break;
  case 'check':doCheck();break;
  case 'cont':doContinue();break;
  case 'quit':U.modal={t:'Quitter ?',p:LS&&isArc()?'Ta partie sera perdue.':'Tu perds la progression de cette leçon, XP compris.',b:[['Continuer','modalClose','ghost'],['Quitter','quitYes','coral']]};render();break;
  case 'quitYes':clearInterval(timer);LS=null;U.modal=null;U.screen='map';render();break;
  case 'startChrono':startChrono();break;
  case 'startSurvie':startSurvie();break;
  case 'startHunt':startLesson('hunt',6);break;
  case 'weakGo':startLesson('train',+d.w);break;
  case 'remindDl':downloadReminder();toast('flag','Rappel prêt','Ouvre le fichier téléchargé pour l’ajouter à ton agenda.');break;
  case 'resume':{const w=curW(),st=S.worlds[w];if(!st.theory&&!S.free)act('node',{w,k:'th'});else if(st.trainings<1&&!S.free)startLesson('train',w);else if(!st.boss&&st.trainings>=2)act('node',{w,k:'boss'});else startLesson('train',w);break}
  case 'slot':U.slot=d.v;render();break;
  case 'acc':accAct(d.id);break;
  case 'freeze':if(S.gems<25){toast('gem','Pas assez de diamants','Il t’en faut 25.');break}if(S.streak.freezes>=2)break;S.gems-=25;S.streak.freezes++;toast('shield','Bouclier acheté',`Tu en as ${S.streak.freezes}/2.`);save();render();break;
  case 'dex':U.dex=U.dex===+d.i?null:+d.i;render();break;
  case 'ach':{const x=ACH[+d.i];toast(x[1],x[2].replace('Δ',D()),S.ach[x[0]]?'Débloqué':`${x[3].replace('Δ',D())} · +${x[5]} diamants`);break}
  case 'copySave':{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));const fb=()=>{const t=$('#restoreTxt');if(t){t.value=code;t.closest('details').open=true}toast('copy','Copie impossible','Le code est dans la case « Restaurer » : copie-le à la main.')};
    try{navigator.clipboard.writeText(code).then(()=>toast('copy','Code copié','Colle-le dans une note pour le garder.'),fb)}catch(e){fb()}break}
  case 'restore':{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#restoreTxt').value.trim()))));if(typeof o.xp!=='number')throw 0;S=merge(fresh(),o);save();toast('check','Progression restaurée',`Bon retour, ${esc(S.name)}.`);U.screen='map';render()}catch(e){toast('warn','Code invalide','Vérifie que tu as collé le code en entier.')}break}
  case 'reset':U.modal={t:'Tout recommencer ?',p:'XP, diamants, succès, capybara et progression seront effacés. Copie ton code de sauvegarde avant si tu veux pouvoir revenir en arrière.',b:[['Annuler','modalClose','ghost'],['Effacer','resetYes','coral']]};render();break;
  case 'resetYes':S=fresh();save();U={screen:'welcome',tw:0,ti:0,modal:null,res:null,ev:{},openW:null,slot:'tete',dex:null};render();break;
  }
}
function keyIn(k){let v=LS.input;if(k==='⌫'){v=v==='∅'?'':v.slice(0,-1)}else if(k==='∅'){v='∅'}else{if(v==='∅')v='';if(v.length<24)v+=k}LS.input=v;snd('tap');render()}
function accAct(id){const a=ACCS.find(x=>x.id===id);if(!a)return;
  if(S.capy.acc[a.slot]===id){S.capy.acc[a.slot]=null;save();render();return}
  if(!S.owned.includes(id)){if(a.boss&&bossCount()<a.boss){toast('lock','Accessoire légendaire',`Bats ${a.boss} boss pour débloquer : ${a.n}.`);return}
    if(S.gems<a.p){toast('gem','Pas assez de diamants',`Il t’en faut ${a.p}.`);return}S.gems-=a.p;S.owned.push(id);snd('lvl');toast('check',a.boss?'Légendaire débloqué':'Acheté',`${a.n} équipé.`)}
  S.capy.acc[a.slot]=id;save();render()}

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;if(t.getAttribute('aria-disabled')==='true'&&t.dataset.a!=='node')return;act(t.dataset.a,t.dataset)});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='remindT'&&e.target.value){S.remind=e.target.value;save()}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='welcomeForm'){const n=$('#nm').value.trim();S.name=n||'Capybara';const f=unlockFact();save();U.screen='map';
  U.modal={t:`Bienvenue, ${esc(S.name)}`,p:'Voici ton compagnon. Il grandira chaque fois que tu battras des boss. Et ce fruit sur sa tête ? Il y a une histoire.',h:`${capyBath(capyNow({anim:true}),190,34)}${factCard(f)}`,b:[['C’est parti','welcomeGo','']]};render()}});
document.addEventListener('keydown',e=>{if(U.modal||!LS||U.screen!=='lesson')return;if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;const q=LS.q,k=e.key;
  if(k==='Enter'){e.preventDefault();LS.result?(isArc()&&LS.result.ok?null:doContinue()):doCheck();return}
  if(LS.result)return;
  if(q.k==='mcq'&&/^[1-9]$/.test(k)&&+k<=q.ch.length){LS.sel=+k-1;render();return}
  if(q.k==='num'||q.k==='set'){if(/^[0-9]$/.test(k))keyIn(k);else if(k==='-')keyIn('-');else if(k==='/')keyIn('/');else if(k===','||k==='.')keyIn(',');else if(k===';'&&q.k==='set')keyIn(';');else if(k==='Backspace'){e.preventDefault();keyIn('⌫')}}});

function start(data){if(!storageOK&&data&&data.S)S=merge(fresh(),data.S);U.screen=S.name?'map':'welcome';checkStreakOnLoad();
  try{if(S.name&&dayNum(today())-dayNum(S.recapAt||today())>=7){const wk=weekStats(),wsp=weakSpot();S.recapAt=today();save();
    if(wk.q)U.modal={t:'Ta semaine',p:`${wk.q} questions, ${Math.round(wk.ok/wk.q*100)} % de réussite, ${wk.xp} XP, ${wk.days} jour${wk.days>1?'s':''} actif${wk.days>1?'s':''}.${wsp?` Point faible : ${wName(wsp.w)}.`:' Pas de point faible repéré.'}`,b:[['OK','modalClose','']]}}}catch(e){}
  render()}
try{window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>({S}))}catch(e){}
(window.claude&&window.claude.hot&&window.claude.hot.ready)?window.claude.hot.ready(start):start((window.claude&&window.claude.hot&&window.claude.hot.data)||{});
</script>
<script>if("serviceWorker"in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});</script>
</body>
</html>
