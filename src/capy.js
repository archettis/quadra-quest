/* ===================== CAPYBARA ===================== */
const STAGES=[
  {id:0,name:'Bébé capybara',boss:0,k:.66,hs:.9,fur:['#c79a6b','#9c7048'],eye:5.2},
  {id:1,name:'Jeune capybara',boss:3,k:.84,hs:.95,fur:['#b98a5c','#8e6440'],eye:4.8},
  {id:2,name:'Capybara adulte',boss:7,k:1,hs:1,fur:['#ac7c50','#7f5634'],eye:4.5},
  {id:3,name:'Capybara légendaire',boss:12,k:1,hs:1,fur:['#c49250','#8a5a2a'],eye:4.5,gold:true}
];
const ACCS=[
  {id:'yuzu',slot:'tete',n:'Yuzu',d:'Le classique des bains japonais',p:0},
  {id:'gamer',slot:'tete',n:'Casque gamer',d:'Micro intégré pour les raids',p:30},
  {id:'pilote',slot:'tete',n:'Casque de pilote',d:'Pour les virages à 35 km/h',p:40},
  {id:'mineur',slot:'tete',n:'Casque de mineur',d:'Avec lampe frontale',p:30},
  {id:'explo',slot:'tete',n:'Chapeau d’explorateur',d:'Pour fouiller les ruines',p:30},
  {id:'couronne',slot:'tete',n:'Couronne',d:'Réservée aux légendes',p:0,boss:12},
  {id:'lunettes',slot:'yeux',n:'Lunettes de soleil',d:'Le style avant tout',p:20},
  {id:'echarpe',slot:'cou',n:'Écharpe',d:'Bien au chaud après le bain',p:20},
  {id:'medaille',slot:'cou',n:'Médaille d’or',d:'Pour les champions du chrono',p:35},
  {id:'cape',slot:'dos',n:'Cape de héros',d:'Flotte au vent',p:50},
  {id:'ailes',slot:'dos',n:'Ailes de dragon',d:'Débloquées par 6 boss vaincus',p:0,boss:6},
  {id:'ninja',slot:'tete',n:'Bandeau ninja',d:'Pour les missions discrètes',p:25},
  {id:'fleur',slot:'tete',n:'Fleur d’hibiscus',d:'Un parfum de vacances',p:25},
  {id:'toque',slot:'tete',n:'Toque de chef',d:'Il cuisine les équations',p:35},
  {id:'lauriers',slot:'tete',n:'Couronne de lauriers',d:'Débloquée par 3 boss vaincus',p:0,boss:3},
  {id:'plume',slot:'tete',n:'Plume de harpie',d:'Trophée de 5 boss vaincus',p:0,boss:5},
  {id:'monocle',slot:'yeux',n:'Monocle',d:'Pour lire les petites lignes',p:25},
  {id:'masque',slot:'yeux',n:'Masque de plongée',d:'Pour les bains profonds',p:30},
  {id:'visiere',slot:'yeux',n:'Visière futuriste',d:'Vision 2077',p:40},
  {id:'noeud',slot:'cou',n:'Nœud papillon',d:'Tenue de soirée',p:20},
  {id:'coquillages',slot:'cou',n:'Collier de coquillages',d:'Souvenir de plage',p:25},
  {id:'sac',slot:'dos',n:'Sac à dos',d:'Les affaires de la journée',p:35},
  {id:'bulle',slot:'dos',n:'Bulle de bain',d:'Il flotte, il savoure',p:45},
  {id:'sakura',slot:'decor',n:'Bain de sakura',d:'Eau rose et pétales',p:40},
  {id:'nuit',slot:'decor',n:'Bain de nuit',d:'Eau indigo, ambiance calme',p:40},
  {id:'jungle',slot:'decor',n:'Mare de la jungle',d:'Eau verte et fraîche',p:40},
  {id:'lave',slot:'decor',n:'Source de lave',d:'Eau orange, il aime la chaleur',p:60},
  {id:'neon',slot:'decor',n:'Bain néon',d:'Cyan électrique',p:60}
];
const SLOTS={tete:'Tête',yeux:'Yeux',cou:'Cou',dos:'Dos',decor:'Bain'};
let capyUid=0;
function accSVG(id,u){
  switch(id){
  case 'yuzu':return `<g><circle cx="20" cy="-47" r="12.5" fill="url(#yz${u})"/><circle cx="15" cy="-51" r="3" fill="#fff" opacity=".35"/><path d="M20,-59 q1,-4 3,-5" stroke="#5b3a1a" stroke-width="2" fill="none"/><path d="M22,-62 C30,-70 40,-66 38,-60 C32,-58 26,-58 22,-62 Z" fill="#4fb34a"/></g>`;
  case 'gamer':return `<g><path d="M-8,-26 C-4,-60 52,-62 56,-30" stroke="#22263a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-8,-26 C-4,-60 52,-62 56,-30" stroke="var(--accent)" stroke-width="2" fill="none"/><ellipse cx="2" cy="-22" rx="11" ry="13" fill="#22263a"/><ellipse cx="2" cy="-22" rx="7" ry="9" fill="var(--accent)" opacity=".85"/><path d="M6,-12 Q24,16 54,16" stroke="#22263a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="56" cy="16" r="4" fill="#22263a"/></g>`;
  case 'pilote':return `<g><path d="M-17,-2 C-18,-40 10,-52 38,-50 C60,-48 74,-34 76,-14 L76,-8 L36,-8 L30,-12 L-17,6 Z" fill="#e8453c"/><path d="M10,-49 C14,-30 14,-18 10,0" stroke="#fff" stroke-width="7" fill="none"/><path d="M26,-30 L76,-28 L76,-10 L30,-10 C24,-16 23,-24 26,-30 Z" fill="#1c2036"/><path d="M34,-26 L50,-26" stroke="#7fe3ff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
  case 'mineur':return `<g><path d="M-12,-24 C-10,-56 50,-58 60,-28 Z" fill="#ffcf3f"/><path d="M-16,-24 L64,-28" stroke="#e0a91c" stroke-width="5" stroke-linecap="round"/><path d="M22,-55 L22,-26" stroke="#e0a91c" stroke-width="4"/><circle cx="58" cy="-38" r="7" fill="#fffbe0" stroke="#8a6a10" stroke-width="2"/><path d="M64,-40 L96,-48 L96,-26 Z" fill="#fff6b0" opacity=".35"/></g>`;
  case 'explo':return `<g><ellipse cx="22" cy="-34" rx="44" ry="8" fill="#c99a5b"/><path d="M0,-35 C0,-62 44,-62 44,-35 Z" fill="#d9a55b"/><path d="M1,-40 L43,-40" stroke="#6b3f1e" stroke-width="5"/></g>`;
  case 'couronne':return `<g><path d="M2,-36 L4,-60 L14,-48 L23,-66 L32,-48 L42,-60 L44,-36 Z" fill="url(#gd${u})" stroke="#9c6b12" stroke-width="1.5" stroke-linejoin="round"/><circle cx="23" cy="-44" r="3.5" fill="#ff3b4f"/><circle cx="11" cy="-41" r="2.5" fill="#3fd6ff"/><circle cx="35" cy="-41" r="2.5" fill="#3fd6ff"/></g>`;
  case 'lunettes':return `<g><path d="M4,-30 L18,-22" stroke="#111" stroke-width="2.5"/><rect x="17" y="-28" width="27" height="14" rx="6" fill="#111"/><path d="M22,-25 L30,-25" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><path d="M44,-22 L54,-22" stroke="#111" stroke-width="3"/></g>`;
  case 'echarpe':return `<g transform="translate(-4 6)"><path d="M-19,2 C-8,12 8,14 16,8 L18,22 C6,30 -12,26 -22,16 Z" fill="#e8453c"/><path d="M-12,8 L-10,22 M0,12 L2,26 M10,11 L11,24" stroke="#ffd2cc" stroke-width="2.5"/><path d="M-6,20 L-14,48 L-2,49 L4,22 Z" fill="#d23a32"/></g>`;
  case 'medaille':return `<g transform="translate(-4 4)"><path d="M-14,4 L4,30 M18,8 L6,30" stroke="#3f7bff" stroke-width="5"/><circle cx="5" cy="36" r="9" fill="url(#gd${u})" stroke="#9c6b12" stroke-width="1.5"/><text x="5" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7a4e0a" font-family="sans-serif">1</text></g>`;
  case 'ninja':return `<g transform="translate(0 10)"><path d="M-14,-30 C8,-44 40,-44 60,-30" stroke="#d63a35" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-12,-31 C-24,-30 -30,-24 -34,-14 M-12,-31 C-24,-38 -32,-36 -38,-42" stroke="#d63a35" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-18" y="-37" width="9" height="12" rx="2" fill="#a52620"/></g>`;
  case 'fleur':return `<g transform="translate(10 -44)"><g fill="#ff6fa5"><circle cx="0" cy="-8" r="7"/><circle cx="8" cy="-3" r="7"/><circle cx="5" cy="7" r="7"/><circle cx="-5" cy="7" r="7"/><circle cx="-8" cy="-3" r="7"/></g><circle cx="0" cy="0" r="4" fill="#ffd257"/><path d="M0,0 L8,-12" stroke="#c0275f" stroke-width="2"/></g>`;
  case 'toque':return `<g><path d="M2,-36 L44,-36 L42,-50 L4,-50 Z" fill="#f5f5f5" stroke="#cfcfcf" stroke-width="1.5"/><circle cx="8" cy="-56" r="11" fill="#fff" stroke="#cfcfcf" stroke-width="1.5"/><circle cx="23" cy="-62" r="13" fill="#fff" stroke="#cfcfcf" stroke-width="1.5"/><circle cx="38" cy="-56" r="11" fill="#fff" stroke="#cfcfcf" stroke-width="1.5"/><rect x="2" y="-52" width="42" height="16" fill="#fff"/><path d="M2,-42 L44,-42" stroke="#e5e5e5" stroke-width="2"/></g>`;
  case 'lauriers':return `<g fill="#59b04a" stroke="#2f7a28" stroke-width="1"><ellipse cx="-6" cy="-32" rx="4" ry="9" transform="rotate(-50 -6 -32)"/><ellipse cx="0" cy="-42" rx="4" ry="9" transform="rotate(-25 0 -42)"/><ellipse cx="10" cy="-49" rx="4" ry="9" transform="rotate(-5 10 -49)"/><ellipse cx="24" cy="-51" rx="4" ry="9" transform="rotate(10 24 -51)"/><ellipse cx="37" cy="-48" rx="4" ry="9" transform="rotate(30 37 -48)"/><ellipse cx="47" cy="-40" rx="4" ry="9" transform="rotate(50 47 -40)"/></g>`;
  case 'plume':return `<g><path d="M14,-38 C0,-60 8,-84 30,-96 C32,-70 30,-52 20,-38 Z" fill="#3b3f4a" stroke="#1e2028" stroke-width="1.5"/><path d="M16,-40 C18,-62 24,-80 30,-94" stroke="#f0f0f0" stroke-width="2" fill="none"/><rect x="8" y="-42" width="22" height="7" rx="3" fill="#c8924a"/></g>`;
  case 'monocle':return `<g><circle cx="31" cy="-21" r="10" fill="#bfe8ff" fill-opacity=".25" stroke="#d9a62b" stroke-width="3"/><path d="M26,-14 C20,0 28,12 34,20" stroke="#d9a62b" stroke-width="1.5" fill="none"/></g>`;
  case 'masque':return `<g><path d="M-14,-24 L14,-22 M60,-22 L76,-26" stroke="#1b2a40" stroke-width="5" stroke-linecap="round"/><rect x="12" y="-32" width="46" height="22" rx="9" fill="#2a8fd0" fill-opacity=".55" stroke="#12304d" stroke-width="3.5"/><path d="M20,-28 L30,-28" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/></g>`;
  case 'visiere':return `<g><path d="M4,-30 L16,-24" stroke="#222" stroke-width="3"/><path d="M14,-31 H62 Q68,-31 66,-24 L62,-14 H18 Q12,-14 12,-22 Z" fill="#0fd9e8" fill-opacity=".75" stroke="#0a6f78" stroke-width="2.5"/><path d="M20,-26 H44" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/></g>`;
  case 'noeud':return `<g transform="translate(-6 8)"><path d="M6,12 L-12,2 L-12,22 Z M6,12 L24,2 L24,22 Z" fill="#e8453c" stroke="#9c231c" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="12" r="4.5" fill="#b8312a"/></g>`;
  case 'coquillages':return `<g transform="translate(-4 6)"><path d="M-18,2 C-8,16 10,16 18,6" stroke="#d9c7a6" stroke-width="2" fill="none"/><circle cx="-14" cy="6" r="4" fill="#fff4e0" stroke="#e0a09a" stroke-width="1.2"/><circle cx="-6" cy="12" r="4.5" fill="#ffd1cf" stroke="#e0a09a" stroke-width="1.2"/><circle cx="4" cy="14" r="5" fill="#fff4e0" stroke="#e0a09a" stroke-width="1.2"/><circle cx="13" cy="10" r="4.5" fill="#ffd1cf" stroke="#e0a09a" stroke-width="1.2"/></g>`;
  default:return '';
  }
}
function backSVG(id){
  if(id==='sac')return `<g><rect x="54" y="52" width="52" height="60" rx="13" fill="#e08a2c" stroke="#8a4f12" stroke-width="2.5"/><rect x="62" y="82" width="36" height="24" rx="7" fill="#c87020" stroke="#8a4f12" stroke-width="2"/><path d="M62,54 C64,40 96,40 98,54" fill="none" stroke="#8a4f12" stroke-width="4"/><path d="M106,60 C122,70 128,84 120,104" stroke="#8a4f12" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  if(id==='bulle')return `<g><ellipse cx="100" cy="82" rx="96" ry="76" fill="#bfe8ff" fill-opacity=".18" stroke="#bfe8ff" stroke-width="3" stroke-opacity=".6"/><path d="M38,40 C46,28 60,22 74,20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  if(id==='cape')return `<path d="M146,56 C120,42 70,42 40,60 C26,72 22,98 28,124 C46,108 80,100 112,96 C132,90 148,76 146,56 Z" fill="#7b3fe0"/><path d="M146,56 C120,42 70,42 40,60 C34,66 30,74 28,84 C52,70 100,64 146,64 Z" fill="#9a63ff" opacity=".6"/><circle cx="145" cy="60" r="5" fill="#ffc845"/>`;
  if(id==='ailes')return `<g><path d="M96,62 C88,22 60,0 26,2 C40,14 42,26 36,34 C50,32 56,40 54,50 C64,46 74,52 72,62 Z" fill="#e2552a" stroke="#8a2a10" stroke-width="2" stroke-linejoin="round"/><path d="M92,58 L44,16 M84,60 L46,40 M78,62 L58,52" stroke="#8a2a10" stroke-width="1.5" opacity=".7"/></g>`;
  return '';
}
function capySVG(opt={}){
  const st=STAGES[opt.stage??0],acc=opt.acc||{},u=++capyUid,k=st.k,hs=st.hs;
  const hx=110+(150-110)*k,hy=150+(62-150)*k;
  const T=`translate(110 150) scale(${k}) translate(-110 -150)`;
  const [f1,f2]=st.fur;
  const defs=`<defs><linearGradient id="fu${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient>
   <radialGradient id="yz${u}" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffd257"/><stop offset="1" stop-color="#f08a12"/></radialGradient>
   <linearGradient id="gd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#e0a21c"/></linearGradient>
   <radialGradient id="au${u}"><stop offset="0" stop-color="#ffd84a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>`;
  const aura=st.gold?`<circle cx="110" cy="92" r="96" fill="url(#au${u})"/><g fill="#ffe680" class="spark"><path d="M30,30 l3,8 8,3 -8,3 -3,8 -3,-8 -8,-3 8,-3z"/><path d="M190,40 l2,6 6,2 -6,2 -2,6 -2,-6 -6,-2 6,-2z"/><path d="M182,120 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2z"/></g>`:'';
  const dark=f2,leg=`#6b4529`;
  const body=`<g transform="${T}">
    <rect x="46" y="110" width="20" height="36" rx="9" fill="${leg}"/><rect x="138" y="112" width="16" height="33" rx="8" fill="${leg}"/>
    ${acc.dos==='ailes'?backSVG('ailes'):''}${acc.dos==='bulle'?backSVG('bulle'):''}
    <path d="M28,98 C26,66 58,48 104,48 C140,48 164,58 170,84 C174,108 158,130 120,134 C80,138 34,130 28,98 Z" fill="url(#fu${u})" ${st.gold?'stroke="#ffe680" stroke-width="1.6" stroke-opacity=".7"':''}/>
    <path d="M60,62 q6,-4 12,0 M86,56 q6,-4 12,0 M112,58 q6,-4 12,0 M74,76 q6,-4 12,0 M100,72 q6,-4 12,0 M48,82 q6,-4 12,0" stroke="${dark}" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
    ${acc.dos==='cape'?backSVG('cape'):''}${acc.dos==='sac'?backSVG('sac'):''}
    <rect x="62" y="116" width="22" height="32" rx="10" fill="${dark}"/><rect x="148" y="116" width="19" height="30" rx="9" fill="${dark}"/>
    <path d="M64,146 h18 M150,144 h15" stroke="#3d2614" stroke-width="3" stroke-linecap="round"/>
  </g>`;
  const head=`<g transform="translate(${hx} ${hy}) scale(${hs})">
    <g class="hd">
    <path d="M-14,-6 C-12,-30 8,-40 34,-38 C56,-36 70,-24 74,-6 C77,8 72,24 58,28 C40,32 6,30 -8,20 C-14,14 -15,4 -14,-6 Z" fill="url(#fu${u})" ${st.gold?'stroke="#ffe680" stroke-width="1.6" stroke-opacity=".7"':''}/>
    <path d="M50,-26 C64,-22 75,-10 75,2 C76,14 70,24 58,27 C50,18 46,-4 50,-26 Z" fill="${dark}" opacity=".45"/>
    <ellipse cx="3" cy="-33" rx="8" ry="7" fill="${leg}"/><ellipse cx="4" cy="-32" rx="4.5" ry="4" fill="#4a2e1a"/>
    <g class="eye"><ellipse cx="30" cy="-18" rx="${st.eye}" ry="${st.eye*.9}" fill="#1b120c"/><circle cx="${31.5}" cy="-19.5" r="1.4" fill="#fff"/></g>
    <path d="M${30-st.eye-1.5},-21 Q30,-${23+st.eye*.6} ${30+st.eye+1.5},-21" stroke="#3d2614" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="67" cy="-11" rx="3.2" ry="1.9" fill="#2a1a10" transform="rotate(-20 67 -11)"/>
    <path d="M58,15 Q65,19 72,12" stroke="#3d2614" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${acc.cou?accSVG(acc.cou,u):''}${acc.yeux?accSVG(acc.yeux,u):''}${acc.tete?accSVG(acc.tete,u):''}
    </g></g>`;
  const vb=opt.head?`${hx-26*hs} ${hy-74*hs} ${110*hs} ${110*hs}`:'-4 -14 240 184';
  return `<svg class="capy ${opt.anim?'anim':''} ${opt.head?'head':''}" viewBox="${vb}" role="img" aria-label="${st.name}">${defs}${opt.head?'':aura}<ellipse cx="110" cy="150" rx="${78*k}" ry="7" fill="#000" opacity=".25"/>${body}${head}</svg>`;
}

const FACTS=[
 ['Le bain au yuzu','En 1982, au zoo d’Izu Shaboten au Japon, un soigneur remarque que les capybaras se blottissent dans une flaque d’eau chaude laissée par le nettoyage. Depuis, le zoo leur prépare des bains chauds chaque hiver. Au solstice d’hiver, on y fait flotter des <b>yuzus</b>, des agrumes japonais : c’est la tradition du <i>yuzu-yu</i>. Il arrive qu’un fruit se retrouve posé sur la tête d’un capybara, qui ne bronche pas. Les vidéos ont fait le tour d’internet !'],
 ['Le plus grand rongeur du monde','Le capybara est le plus grand rongeur vivant : jusqu’à environ <b>1,3 mètre</b> de long et plus de <b>60 kg</b>, autant qu’un adulte humain. Les femelles sont même un peu plus grandes que les mâles.'],
 ['Champion d’apnée','Un capybara peut rester <b>jusqu’à 5 minutes sous l’eau</b>. Quand un danger approche, il plonge et attend que ça passe.'],
 ['Périscope intégré','Ses yeux, ses oreilles et ses narines sont placés <b>tout en haut de la tête</b>, comme chez l’hippopotame. Il peut voir, entendre et respirer en gardant presque tout son corps caché sous l’eau.'],
 ['Pieds de nageur','Ses pattes sont <b>partiellement palmées</b>. Sur terre il marche, dans l’eau il pagaie comme un pro.'],
 ['Des dents qui ne s’arrêtent jamais','Comme tous les rongeurs, ses incisives <b>poussent toute sa vie</b>. Heureusement, brouter de l’herbe toute la journée les use au même rythme.'],
 ['Le petit-déjeuner… spécial','Le capybara <b>mange ses propres crottes</b>, surtout le matin. Dégoûtant ? C’est malin : l’herbe est difficile à digérer, et ses crottes contiennent des bactéries utiles. Il digère ainsi son repas deux fois.'],
 ['Gros appétit','Un capybara adulte avale entre <b>2,7 et 3,6 kg d’herbe par jour</b>. Imagine manger un grand sac de salade chaque jour !'],
 ['D’où vient son nom ?','« Capybara » vient de la langue <b>tupi</b>, parlée autrefois dans une grande partie du Brésil. Le mot signifie à peu près « <b>mangeur d’herbe</b> ».'],
 ['Le cochon d’eau','Son nom scientifique, <i>Hydrochoerus hydrochaeris</i>, vient du grec et veut dire « <b>cochon d’eau</b> »… deux fois ! Pourtant ce n’est pas du tout un cochon.'],
 ['Un cousin célèbre','Son plus proche parent est le <b>cochon d’Inde</b>. Le capybara, c’est un peu un cochon d’Inde géant qui sait nager.'],
 ['Toujours en bande','Les capybaras vivent en groupes de <b>10 à 20</b> en général, et parfois plus nombreux pendant la saison sèche.'],
 ['Alarme intégrée','Quand un capybara repère un danger, il pousse un <b>aboiement</b>. Tout le groupe file alors se réfugier dans l’eau.'],
 ['Il parle beaucoup','Aboiements, gazouillis, sifflements, ronronnements : les capybaras sont très bavards. Chaque son a un sens, comme prévenir d’un danger ou dire « je suis là ».'],
 ['Plus rapide qu’il n’en a l’air','Malgré ses petites pattes, un capybara peut atteindre <b>environ 35 km/h</b> en sprint.'],
 ['La sieste aquatique','Grâce à ses narines placées en haut de la tête, il peut <b>s’endormir dans l’eau</b>, juste le nez qui dépasse.'],
 ['Comme toi','Comme les humains (et les cochons d’Inde), le capybara ne fabrique pas sa propre <b>vitamine C</b>. Il doit la trouver dans son alimentation.'],
 ['La crèche des capybaras','Une femelle a en général entre <b>2 et 8 petits</b>. Les bébés peuvent être nourris par leur mère, mais aussi par d’autres femelles du groupe.'],
 ['L’ami de tout le monde','Le capybara est si calme qu’on le voit souvent tranquillement installé avec <b>d’autres espèces</b>, et même des oiseaux posés sur son dos. Une vraie star de la zénitude.'],
 ['Ses ennemis','Dans la nature, il doit se méfier surtout du <b>jaguar</b>, du <b>caïman</b> et de l’<b>anaconda</b>. Sa technique de survie : rester près de l’eau pour pouvoir plonger.'],
 ['Il mâche dans l’autre sens','Sa mâchoire ne bouge pas de gauche à droite comme la nôtre : il mâche <b>d’avant en arrière</b> pour broyer l’herbe.'],
 ['Un « poisson » à poils ?','D’après une histoire célèbre au Venezuela, des religieux auraient obtenu du Vatican, il y a quelques siècles, que le capybara soit considéré comme un <b>poisson</b>, pour pouvoir le manger pendant le Carême où la viande est interdite. Les récits ne s’accordent pas sur la date, mais la légende est restée.']
];
const stageFor=b=>{let r=0;STAGES.forEach(s=>{if(b>=s.boss)r=s.id});return r};
const curStage=()=>stageFor(bossCount());
const capyNow=(o={})=>capySVG(Object.assign({stage:curStage(),acc:S.capy.acc},o));
function unlockFact(){if(S.facts.length>=FACTS.length)return null;const i=S.facts.length;S.facts.push(i);save();return i}
