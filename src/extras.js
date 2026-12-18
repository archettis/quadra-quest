/* ===================== EXTRAS : prédateurs, coffres, événement, stats, rappel ===================== */
/* Prédateurs réels du capybara, un par bassin (faits documentés, formulés avec prudence). */
const BOSSES=[
 {n:'Le caracara huppé',e:'🦅',f:'Un rapace des plaines. Chez le capybara, ce sont surtout les <b>petits</b> que les oiseaux de proie menacent : c’est pour ça que les adultes surveillent le ciel.'},
 {n:'Le renard crabier',e:'🦊',f:'Un canidé rusé d’Amérique du Sud. Les renards font partie des animaux qui s’attaquent aux <b>jeunes</b> capybaras.'},
 {n:'Le chien des buissons',e:'🐕',f:'Il chasse en meute. Face à des chiens sauvages, les capybaras se serrent en cercle : les petits au centre, les adultes tournés vers l’extérieur.'},
 {n:'L’ocelot',e:'🐈',f:'Un petit félin tacheté, excellent grimpeur et nageur. Trop petit pour un capybara adulte, il vise surtout les <b>jeunes</b>.'},
 {n:'La harpie féroce',e:'🦅',f:'Un des plus puissants rapaces du monde. Elle peut emporter de <b>jeunes</b> capybaras, mais pas un adulte.'},
 {n:'Le caïman à lunettes',e:'🐊',f:'Un crocodilien à dents très pointues, fréquent près des points d’eau où les capybaras viennent boire.'},
 {n:'Le puma',e:'🐆',f:'Il mange des capybaras, surtout là où le jaguar est moins présent. Il attaque par surprise, depuis l’affût.'},
 {n:'La meute de chiens errants',e:'🐕',f:'Des chiens sauvages ou errants peuvent attaquer un groupe. La réponse du groupe : former un cercle, adultes vers l’extérieur.'},
 {n:'L’anaconda vert',e:'🐍',f:'Il étouffe ses proies. Les <b>jeunes</b> et les capybaras de taille moyenne sont les plus exposés ; les tout-petits évitent l’eau où il rôde.'},
 {n:'Le caïman yacaré',e:'🐊',f:'Un caïman du Pantanal, la grande zone humide où vivent de nombreux capybaras. Rester groupés aide à repérer le danger.'},
 {n:'Le caïman noir',e:'🐊',f:'Il peut dépasser <b>4 mètres</b>. Il attaque par en dessous quand des capybaras entrent dans l’eau.'},
 {n:'Le jaguar',e:'🐆',f:'Le principal prédateur naturel du capybara adulte. Grand nageur, il le poursuit même dans l’eau. Le capybara peut rester sous l’eau jusqu’à <b>5 minutes</b> pour lui échapper.'}
];
const BOSS_STORY=['rôde près du camp','te guette depuis les roseaux','arrive en meute','sort de la forêt','plane au-dessus de la source','sort de l’eau','te suit depuis des heures','fait cercle autour de toi','glisse vers le bassin','affleure à la surface','surgit sous l’eau','est le maître de la rivière'];
const bossModalH=w=>{const b=BOSSES[w];return `<div style="text-align:center"><div style="font-size:64px;line-height:1.1" aria-hidden="true">${b.e}</div><div style="font-weight:800;font-size:19px;margin:4px 0">${b.n}</div><div class="muted small" style="margin-bottom:8px">${b.n} ${BOSS_STORY[w]}. Ton capybara est en danger !</div><div class="muted small" style="text-align:left;line-height:1.45">${b.f}</div></div>`};

/* Coffre du boss */
function openChest(){const r=Math.random();let txt,g=0,x=0;
  const free=ACCS.filter(a=>!a.boss&&!S.owned.includes(a.id)&&a.p<=50);
  if(r<.15&&S.streak.freezes<2){S.streak.freezes++;txt='Un <b>bouclier de série</b>'}
  else if(r<.35&&free.length){const a=pick(free);S.owned.push(a.id);txt=`L’accessoire <b>${a.n}</b>, déjà dans ta garde-robe`}
  else if(r<.6){x=ri(20,40);txt=`<b>${x} XP</b> bonus`}
  else{g=ri(8,25);txt=`<b>${g} diamants</b>`}
  S.gems+=g;if(x)addXP(x);save();
  return `<section class="fact"><div class="fact-h"><b>Coffre du boss</b><span>surprise</span></div><h4 style="margin:6px 0">Tu as trouvé :</h4><p style="margin:0">${txt}</p></section>`}

/* Événement du jour : XP doublé en entraînement sur un bassin tiré au sort chaque jour */
function dailyEvent(){const open=[];W.forEach((_,i)=>{if(worldOpen(i))open.push(i)});if(!open.length)return null;
  const k=dayNum(today());return open[(k*7+3)%open.length]}

/* Statistiques par bassin et journal des 14 derniers jours */
function logAnswer(g,w,ok){
  let e=S.gs.find(x=>x[0]===w);if(!e){e=[w,0,0];S.gs.push(e)}e[2]++;if(ok)e[1]++;
  logDay(1,ok?1:0,0)}
function logDay(q,ok,xp){const t=today();let e=S.log.find(x=>x[0]===t);if(!e){e=[t,0,0,0];S.log.push(e);while(S.log.length>14)S.log.shift()}e[1]+=q;e[2]+=ok;e[3]+=xp}
function weakSpot(){let best=null;S.gs.forEach(([w,ok,tot])=>{if(tot<6)return;const p=ok/tot;if(!best||p<best.p)best={w,p,tot,ok}});return best&&best.p<.85?best:null}
function weekStats(){const k=dayNum(today());const rows=S.log.filter(x=>k-dayNum(x[0])<7);
  return {q:rows.reduce((a,x)=>a+x[1],0),ok:rows.reduce((a,x)=>a+x[2],0),xp:rows.reduce((a,x)=>a+x[3],0),days:rows.filter(x=>x[1]>0).length}}

/* Rappel quotidien : fichier agenda récurrent (.ics), fiable sur Android */
function reminderICS(h,m){const p=n=>String(n).padStart(2,'0'),d=new Date(),ds=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
  const url=location.href.split('#')[0];
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Quadra Quest//FR','BEGIN:VEVENT','UID:quadra-quest-rappel@local',`DTSTAMP:${ds}T000000Z`,`DTSTART:${ds}T${p(h)}${p(m)}00`,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Quadra Quest : ton bain du jour',`DESCRIPTION:5 minutes pour garder ta série. ${url}`,`URL:${url}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Quadra Quest','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function downloadReminder(){const [h,m]=(S.remind||'18:00').split(':').map(Number);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([reminderICS(h,m)],{type:'text/calendar'}));a.download='quadra-quest-rappel.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

/* Réactions du capybara aux séries */
const REACT={5:['Série de 5','Ton capybara hoche la tête, impressionné.'],10:['Série de 10','Il fait des bulles de joie dans son bain.'],15:['Série de 15','Les prédateurs hésitent à s’approcher.'],20:['Série de 20','Légendaire. Le jaguar a changé de rivière.']};
