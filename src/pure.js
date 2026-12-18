/* ===================== PARTIE MATHS (pure) ===================== */
// PURE-START
let SYM='Δ';
const D=()=>SYM;
const MI='−';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const nz=(a,b)=>{let v;do{v=ri(a,b)}while(v===0);return v};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const s=n=>(n<0?MI:'')+Math.abs(n);
const pr=n=>n<0?'('+s(n)+')':String(n);
const V=(v='x')=>`<i>${v}</i>`;
const V2=(v='x')=>`<i>${v}</i><sup>2</sup>`;
const X=V(), X2=V2();
function term(c,d,first,v){if(!c)return'';const ac=Math.abs(c);let body=(d&&ac===1)?'':String(ac);body+=d===2?V2(v):d===1?V(v):'';return first?(c<0?MI:'')+body:' '+(c<0?MI:'+')+' '+body}
function poly(list,v='x'){let o='',f=true;for(const [c,d] of list){if(!c)continue;o+=term(c,d,f,v);f=false}return o||'0'}
const P=(a,b,c,v)=>poly([[a,2],[b,1],[c,0]],v);
const L=(a,b,v)=>poly([[a,1],[b,0]],v);
const M=h=>`<span class="m">${h}</span>`;
const EQ=(l,r='0')=>M(`${l} = ${r}`);
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
const frE=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
function fq(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(d===1)return s(n);return (n<0?MI:'')+frE(Math.abs(n),d)}
function setH(vals){
  const arr=[];
  for(const v of vals){const q=Array.isArray(v)?v:[v,1];const val=q[0]/q[1];if(!arr.some(o=>Math.abs(o.val-val)<1e-9))arr.push({q,val})}
  arr.sort((x,y)=>x.val-y.val);
  if(!arr.length)return M('S = ∅');
  return M('S = { '+arr.map(o=>fq(o.q[0],o.q[1])).join(' ; ')+' }');
}
const chips=(a,b,c)=>`<span class="chips"><span class="chip ca">a = ${s(a)}</span><span class="chip cb">b = ${s(b)}</span><span class="chip cc">c = ${s(c)}</span></span>`;
const isqrt=d=>Math.round(Math.sqrt(d));
function parseNum(str){
  str=String(str).replace(/−/g,'-').replace(/,/g,'.').replace(/\s/g,'');
  if(/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(str)){const [a,b]=str.split('/').map(Number);return b===0?NaN:a/b}
  if(/^-?\d+(\.\d+)?$/.test(str))return Number(str);
  return NaN;
}
function uniqVals(a){const o=[];for(const v of a)if(!o.some(x=>Math.abs(x-v)<1e-9))o.push(v);return o}
function checkAnswer(q,input){
  if(q.k==='num'){const v=parseNum(input);return !isNaN(v)&&Math.abs(v-q.ans)<1e-9}
  if(q.k==='set'){
    const t=uniqVals(q.ans);
    if(String(input).trim()==='∅')return t.length===0;
    const parts=String(input).split(';').map(x=>x.trim()).filter(Boolean);
    if(!parts.length)return false;
    const vals=parts.map(parseNum);
    if(vals.some(isNaN))return false;
    const u=uniqVals(vals);
    return u.length===t.length&&u.every(v=>t.some(x=>Math.abs(x-v)<1e-9));
  }
  return false;
}
function mcq(p,good,bads,ex,extra={}){
  const seen=new Set([good]);const ds=[];
  for(const b of bads){if(!seen.has(b)){seen.add(b);ds.push(b)}if(ds.length===3)break}
  const ch=shuffle([good,...ds]);
  return Object.assign({k:'mcq',p,ch,ans:ch.indexOf(good),ex},extra);
}
const tf=(p,truth,ex)=>({k:'mcq',p,ch:['Vrai','Faux'],ans:truth?0:1,ex,fixed:true});
const yesno=(p,truth,ex)=>({k:'mcq',p,ch:['Oui','Non'],ans:truth?0:1,ex,fixed:true});

/* ---------- générateurs d'équations ---------- */
function genPos(){
  if(Math.random()<.2){const p=nz(-5,5);let q;do{q=ri(-7,7)}while(q%2===0);return {a:2,b:-(2*p+q),c:p*q}}
  const a=pick([1,1,1,-1,2]);let p=nz(-6,6),q;do{q=nz(-6,6)}while(q===p);
  return {a,b:-a*(p+q),c:a*p*q};
}
function genZero(){const a=pick([1,1,-1,2]),p=nz(-6,6);return {a,b:-2*a*p,c:a*p*p}}
function genNeg(){
  const a=pick([1,1,2,-1]),b=ri(-5,5);
  const base=Math.floor(b*b/(4*Math.abs(a)))+ri(1,4);
  const c=a>0?base:-base;
  return {a,b,c};
}
function deltaLines(a,b,c){
  const d=b*b-4*a*c,fac=4*a*c;
  return `${M(`${D()} = b<sup>2</sup> ${MI} 4ac = ${pr(b)}<sup>2</sup> ${MI} 4 · ${pr(a)} · ${pr(c)}`)}<br>${M(`${D()} = ${b*b} ${fac>=0?MI:'+'} ${Math.abs(fac)} = ${s(d)}`)}`;
}
function solveQ({a,b,c}){
  const d=b*b-4*a*c;
  let ex=`${chips(a,b,c)}<br>${deltaLines(a,b,c)}<br>`;
  let ans,ansH;
  if(d<0){ans=[];ansH=setH([]);ex+=`${D()} &lt; 0 : <b>aucune solution</b>. On s'arrête là !<br>${ansH}`}
  else if(d===0){ans=[-b/(2*a)];ansH=setH([[-b,2*a]]);ex+=`${D()} = 0 : <b>une seule solution</b>.<br>${M(`${X}<sub>0</sub> = ${frE(`${MI}b`,'2a')} = ${frE(s(-b),2*a)} = ${fq(-b,2*a)}`)}<br>${ansH}`}
  else{
    const r=isqrt(d);
    ans=[(-b+r)/(2*a),(-b-r)/(2*a)];ansH=setH([[-b+r,2*a],[-b-r,2*a]]);
    ex+=`${D()} &gt; 0 : <b>deux solutions</b>. ${M(`√${D()} = √${d} = ${r}`)}<br>`+
      `${M(`${X}<sub>1</sub> = ${frE(`${s(-b)} + ${r}`,2*a)} = ${fq(-b+r,2*a)}`)}<br>`+
      `${M(`${X}<sub>2</sub> = ${frE(`${s(-b)} ${MI} ${r}`,2*a)} = ${fq(-b-r,2*a)}`)}<br>${ansH}`;
  }
  return {k:'set',p:`Résous : ${EQ(P(a,b,c))}`,ans,ansH,ex,meta:{a,b,c}};
}

/* ---------- graphique SVG ---------- */
function plotSVG(a,b,c,opt={}){
  const W=320,H=250,x0=-7,x1=7,y0=-8,y1=8;
  const sx=x=>(x-x0)/(x1-x0)*W, sy=y=>H-(y-y0)/(y1-y0)*H;
  let g='';
  for(let x=x0;x<=x1;x++)g+=`<line class="${x===0?'ax':'gr'}" x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}"/>`;
  for(let y=y0;y<=y1;y++)g+=`<line class="${y===0?'ax':'gr'}" x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}"/>`;
  for(let x=x0+1;x<x1;x++)if(x!==0)g+=`<text x="${sx(x)}" y="${sy(0)+13}" text-anchor="middle">${s(x)}</text>`;
  for(let y=y0+2;y<y1;y+=2)if(y!==0)g+=`<text x="${sx(0)-5}" y="${sy(y)+3.5}" text-anchor="end">${s(y)}</text>`;
  g+=`<text x="${W-6}" y="${sy(0)-6}" text-anchor="end" style="font-style:italic;font-size:13px">x</text>`;
  let d='',pen=false;
  for(let i=0;i<=280;i++){const x=x0+(x1-x0)*i/280,y=a*x*x+b*x+c;if(y<y0-2||y>y1+2){pen=false;continue}d+=(pen?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)+' ';pen=true}
  g+=`<path class="cv" d="${d}"/>`;
  if(opt.dots){const dd=b*b-4*a*c;if(dd>=0){const r=Math.sqrt(dd);for(const x of uniqVals([(-b+r)/(2*a),(-b-r)/(2*a)]))if(x>x0&&x<x1)g+=`<circle class="dot" cx="${sx(x)}" cy="${sy(0)}" r="6"/>`}}
  return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Parabole">${g}</svg>`;
}

/* ---------- banque d'exercices ---------- */
const NAMES=['Léo','Inès','Sam','Nora','Max','Lina','Noah','Jade'];
const G={};
/* Monde 1 : rappels */
G.sq=()=>{const k=ri(2,9),t=pick(['p','n','x']);
  if(t==='p')return {k:'num',p:`Calcule : ${M(`(${MI}${k})<sup>2</sup>`)}`,ans:k*k,ansH:M(String(k*k)),ex:`${M(`(${MI}${k})<sup>2</sup> = (${MI}${k}) · (${MI}${k}) = ${k*k}`)}<br>Moins fois moins donne plus : un carré n'est <b>jamais négatif</b>.`};
  if(t==='n')return {k:'num',p:`Calcule : ${M(`${MI}${k}<sup>2</sup>`)}`,ans:-k*k,ansH:M(s(-k*k)),ex:`Sans parenthèses, le carré ne touche que le ${k} :<br>${M(`${MI}${k}<sup>2</sup> = ${MI}(${k} · ${k}) = ${MI}${k*k}`)}<br>Compare avec ${M(`(${MI}${k})<sup>2</sup> = ${k*k}`)} : les parenthèses changent tout !`};
  return {k:'num',p:`Si ${M(`${X} = ${MI}${k}`)}, combien vaut ${M(X2)} ?`,ans:k*k,ansH:M(String(k*k)),ex:`On remplace ${X} par ${MI}${k} <b>avec des parenthèses</b> :<br>${M(`(${MI}${k})<sup>2</sup> = (${MI}${k}) · (${MI}${k}) = ${k*k}`)}`};
};
G.dev=()=>{const p=nz(-7,7),q=Math.abs(p),sg=p>0?'+':MI,good=P(1,2*p,p*p);
  return mcq(`Développe : ${M(`(${L(1,p)})<sup>2</sup>`)}`,M(good),[M(P(1,0,p*p)),M(P(1,p,p*p)),M(P(1,-2*p,p*p)),M(P(1,2*p,-p*p))],
  `On utilise ${M(`(a ${sg} b)<sup>2</sup> = a<sup>2</sup> ${sg} 2ab + b<sup>2</sup>`)} avec a = ${X} et b = ${q} :<br>${M(`${X2} ${sg} 2 · ${q} · ${X} + ${q}<sup>2</sup> = ${good}`)}<br><b>Piège :</b> ce n'est pas ${M(P(1,0,p*p))} ! Il ne faut pas oublier le double produit.`)};
G.fact=()=>{const k=ri(2,9);
  return mcq(`Factorise : ${M(P(1,0,-k*k))}`,M(`(${L(1,-k)})(${L(1,k)})`),[M(`(${L(1,-k)})<sup>2</sup>`),M(`(${L(1,k)})<sup>2</sup>`),M(`${X}(${L(1,-k*k)})`)],
  `C'est une différence de deux carrés : ${M(`a<sup>2</sup> ${MI} b<sup>2</sup> = (a ${MI} b)(a + b)`)}.<br>Ici ${M(`${k*k} = ${k}<sup>2</sup>`)}, donc ${M(`${P(1,0,-k*k)} = (${L(1,-k)})(${L(1,k)})`)}`)};
G.mev=()=>{const a=ri(1,5);let b;do{b=nz(-9,9)}while(gcd(a,b)!==1);
  const good=M(`${X}(${L(a,b)})`);
  const bads=[M(`${X}(${P(a,0,b)})`),M(`${X2}(${L(a,b)})`),a!==1?M(`${a}${X}(${L(1,b)})`):M(`${X}(${L(1,-b)})`),M(`${X2}(${L(1,b)})`)];
  return mcq(`Mets ${X} en évidence : ${M(P(a,b,0))}`,good,bads,
  `${X} est présent dans les deux termes : on le sort devant la parenthèse.<br>${M(`${P(a,b,0)} = ${good}`)}<br>Vérifie en redistribuant : ${M(`${X} · ${poly([[a,1]])} = ${poly([[a,2]])}`)} et ${M(`${X} · ${pr(b)} = ${poly([[b,1]])}`)} ✔`)};
G.tf1=()=>{const k=ri(2,9);const T=[
  [M(`(a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>`),false,`Faux ! ${M(`(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>`)}. N'oublie jamais le double produit 2ab.`],
  [M(`(${L(1,-k)})(${L(1,k)}) = ${P(1,0,-k*k)}`),true,`Vrai : c'est ${M(`(a ${MI} b)(a + b) = a<sup>2</sup> ${MI} b<sup>2</sup>`)} avec b = ${k}.`],
  [M(`(${MI}${k})<sup>2</sup> = ${MI}${k*k}`),false,`Faux : ${M(`(${MI}${k}) · (${MI}${k}) = ${k*k}`)}. Un carré n'est jamais négatif.`],
  [M(`(${L(1,k)})<sup>2</sup> = ${P(1,2*k,k*k)}`),true,`Vrai : ${M(`${X2} + 2 · ${k} · ${X} + ${k}<sup>2</sup> = ${P(1,2*k,k*k)}`)}`],
  [M(`${X} · ${X} = 2${X}`),false,`Faux : ${M(`${X} · ${X} = ${X2}`)}. Par contre ${M(`${X} + ${X} = 2${X}`)}.`],
  [M(`${P(k,k*k,0)} = ${k}${X}(${L(1,k)})`),true,`Vrai : on a mis ${M(k+X)} en évidence. Vérifie : ${M(`${k}${X} · ${X} = ${k}${X2}`)} et ${M(`${k}${X} · ${k} = ${k*k}${X}`)}.`]
];const [st,t,ex]=pick(T);return tf(`Vrai ou faux ?<div class="big">${st}</div>`,t,ex)};

/* Monde 2 : a, b, c */
function abcEx(a,b,c){let ex=`On compare avec la forme ${M(`a${X2} + b${X} + c = 0`)} :<br>${chips(a,b,c)}<br>Le signe devant un terme fait partie du nombre.`;
  if(Math.abs(a)===1)ex+=` ${M((a<0?MI:'')+X2)} veut dire ${M((a<0?MI:'')+'1'+X2)}.`;
  if(b===0||c===0)ex+=' Un terme absent a un coefficient égal à 0.';return ex}
G.abc=()=>{const a=nz(-6,6),b=ri(-9,9),c=ri(-9,9),w=pick(['a','b','c']),v={a,b,c}[w];
  return {k:'num',p:`Dans ${EQ(P(a,b,c))}, quelle est la valeur de <b class="co-${w}">${w}</b> ?`,ans:v,ansH:M(`${w} = ${s(v)}`),ex:abcEx(a,b,c)}};
G.abcMix=()=>{const a=nz(-6,6),b=nz(-9,9),c=nz(-9,9);const perm=pick([[1,0,2],[2,1,0],[2,0,1],[1,2,0],[0,2,1]]);const T=[[a,2],[b,1],[c,0]];
  const lhs=poly(perm.map(i=>T[i]));const w=pick(['a','b','c']),v={a,b,c}[w];
  return {k:'num',p:`Les termes sont en désordre : ${EQ(lhs)}<br>Quelle est la valeur de <b class="co-${w}">${w}</b> ?`,ans:v,ansH:M(`${w} = ${s(v)}`),
    ex:`On remet dans l'ordre (${X2}, puis ${X}, puis le nombre seul) :<br>${EQ(P(a,b,c))}<br>${abcEx(a,b,c)}`}};
G.is2=()=>{const n1=nz(2,9),n2=nz(-9,9),k=ri(2,30);const T=[
  [EQ(L(n1,n2)),false,`Il n'y a pas de ${X2} : c'est une équation du <b>premier</b> degré.`],
  [EQ(X2,String(k)),true,`Oui, il y a un ${X2} (ici a = 1, b = 0 et c = ${MI}${k}).`],
  [EQ(P(ri(1,5),n2,0)),true,`Oui : il y a un ${X2}. Que c = 0 ne pose aucun problème.`],
  [EQ(`${X}<sup>3</sup> ${MI} ${n1}${X}`),false,`Non : la plus grande puissance est ${M(`${X}<sup>3</sup>`)}, c'est le 3e degré.`],
  [EQ(`${X}(${L(1,n2)})`),true,`Oui : en développant, ${M(`${X} · ${X} = ${X2}`)} apparaît.`],
  [EQ(`${k} ${MI} ${X2}`),true,`Oui : a = ${MI}1, b = 0, c = ${k}.`]
];const [e,t,ex]=pick(T);return yesno(`Est-ce une équation du second degré ?<div class="big">${e}</div>`,t,ex)};
G.form=()=>{const a=ri(1,5),b=nz(-9,9),c=nz(-9,9);
  return mcq(`Écris sous la forme ${M(`a${X2} + b${X} + c = 0`)} :<div class="big">${EQ(P(a,0,c),poly([[b,1]]))}</div>`,EQ(P(a,-b,c)),[EQ(P(a,b,c)),EQ(P(a,-b,-c)),EQ(P(a,b,-c))],
  `On fait passer ${M(poly([[b,1]]))} à gauche : quand un terme change de membre, il <b>change de signe</b>.<br>${EQ(P(a,-b,c))}`)};

/* Monde 3 : équations incomplètes */
G.xsq=()=>{const t=Math.random();
  if(t<.65){const r=ri(1,12);return {k:'set',p:`Résous : ${EQ(X2,String(r*r))}`,ans:[r,-r],ansH:setH([-r,r]),ex:`Quel nombre au carré donne ${r*r} ? Il y en a <b>deux</b> : ${M(`${r}<sup>2</sup> = ${r*r}`)} et ${M(`(${MI}${r})<sup>2</sup> = ${r*r}`)}.<br>${setH([-r,r])}`}}
  if(t<.85){const k=ri(1,30);return {k:'set',p:`Résous : ${EQ(X2,s(-k))}`,ans:[],ansH:setH([]),ex:`Un carré n'est <b>jamais négatif</b> : aucun nombre au carré ne donne ${MI}${k}.<br>${setH([])} (aucune solution). Sur le clavier, c'est la touche ∅.`}}
  return {k:'set',p:`Résous : ${EQ(X2,'0')}`,ans:[0],ansH:setH([0]),ex:`Seul 0 au carré donne 0.<br>${setH([0])}`}};
G.axc=()=>{const a=ri(2,5),r=ri(1,6),c=a*r*r;
  if(Math.random()<.2)return {k:'set',p:`Résous : ${EQ(P(a,0,c))}`,ans:[],ansH:setH([]),ex:`On isole ${X2} : ${M(`${a}${X2} = ${MI}${c}`)}, donc ${M(`${X2} = ${MI}${c/a}`)}.<br>Un carré ne peut pas être négatif : ${setH([])}`};
  return {k:'set',p:`Résous : ${EQ(P(a,0,-c))}`,ans:[r,-r],ansH:setH([-r,r]),ex:`1. On isole ${X2} : ${M(`${a}${X2} = ${c}`)}<br>2. On divise par ${a} : ${M(`${X2} = ${r*r}`)}<br>3. Deux nombres au carré donnent ${r*r} : ${M(`${X} = ${r}`)} ou ${M(`${X} = ${MI}${r}`)}<br>${setH([-r,r])}`}};
G.axbx=()=>{const a=ri(1,4),m=nz(-9,9),b=a*m;
  return {k:'set',p:`Résous : ${EQ(P(a,b,0))}`,ans:[0,-m],ansH:setH([0,-m]),ex:`1. On met ${X} en évidence : ${EQ(`${X}(${L(a,b)})`)}<br>2. Produit nul : ${M(`${X} = 0`)} ou ${EQ(L(a,b))}<br>3. ${EQ(L(a,b))} donne ${M(`${X} = ${s(-m)}`)}<br>${setH([0,-m])}<br><b>Piège :</b> ne divise jamais par ${X}, tu perdrais la solution 0 !`}};
G.meth=()=>{const t=pick(['b0','c0','full']),a=ri(1,5);let e;
  if(t==='b0')e=P(a,0,nz(-20,20));else if(t==='c0')e=P(a,nz(-9,9),0);else e=P(a,nz(-9,9),nz(-9,9));
  const C=[`Isoler ${X2}, puis chercher les nombres dont le carré convient`,`Mettre ${X} en évidence, puis utiliser le produit nul`,`Calculer ${D()} = b<sup>2</sup> ${MI} 4ac, puis utiliser la formule`];
  const ex={b0:`Il n'y a pas de terme en ${X} (b = 0) : on isole ${X2}.`,c0:`Il n'y a pas de nombre seul (c = 0) : ${X} est dans chaque terme, on le met en évidence.`,full:`Les trois termes sont présents : on passe par ${D()}. C'est la méthode qui marche à tous les coups.`}[t];
  return {k:'mcq',p:`Quelle est la méthode la plus rapide pour résoudre ${EQ(e)} ?`,ch:C,ans:{b0:0,c0:1,full:2}[t],fixed:true,ex}};

/* Monde 4 : produit nul */
G.pn1=()=>{const p=nz(-9,9);let q;do{q=nz(-9,9)}while(q===p);
  return {k:'set',p:`Résous : ${EQ(`(${L(1,-p)})(${L(1,-q)})`)}`,ans:[p,q],ansH:setH([p,q]),ex:`Produit nul : un des deux facteurs vaut 0.<br>${EQ(L(1,-p))} → ${M(`${X} = ${s(p)}`)}<br>${EQ(L(1,-q))} → ${M(`${X} = ${s(q)}`)}<br>${setH([p,q])}<br><b>Astuce :</b> la solution a le signe <b>inverse</b> de celui dans la parenthèse.`}};
G.pn2=()=>{const m=ri(2,5);let n,q;
  do{if(Math.random()<.7)n=m*nz(-5,5);else{do{n=nz(-9,9)}while(n%m===0)}q=nz(-8,8)}while(Math.abs(n/m+q)<1e-9);
  return {k:'set',p:`Résous : ${EQ(`(${L(m,-n)})(${L(1,q)})`)}`,ans:[n/m,-q],ansH:setH([[n,m],-q]),
    ex:`${EQ(L(m,-n))} → ${M(`${m}${X} = ${s(n)}`)} → ${M(`${X} = ${frE(s(n),m)} = ${fq(n,m)}`)}<br>${EQ(L(1,q))} → ${M(`${X} = ${s(-q)}`)}<br>${setH([[n,m],-q])}`+(n%m?'<br>Une fraction est une réponse valable : tape-la avec la touche « / ».':'')}};
G.pn3=()=>{const p=nz(-9,9),k=pick([1,1,2,3]);const lhs=`${k===1?'':k}${X}(${L(1,-p)})`;
  return {k:'set',p:`Résous : ${EQ(lhs)}`,ans:[0,p],ansH:setH([0,p]),ex:`Les facteurs sont ${k===1?'':`${k}, `}${X} et ${M(`(${L(1,-p)})`)}.${k>1?` ${k} ne vaut jamais 0.`:''}<br>${M(`${X} = 0`)} ou ${EQ(L(1,-p))} → ${M(`${X} = ${s(p)}`)}<br>${setH([0,p])}<br>N'oublie pas la solution 0 !`}};
G.pntf=()=>{const p=ri(2,9),q=ri(1,9),k=ri(2,12);const T=[
  [`Si ${M('A · B = 0')}, alors ${M('A = 0')} ou ${M('B = 0')}.`,true,`Vrai : c'est la règle du produit nul. Pour qu'un produit fasse 0, un des facteurs doit valoir 0.`],
  [`${EQ(`(${L(1,-p)})(${L(1,q)})`,String(k))}, donc ${EQ(L(1,-p),String(k))} ou ${EQ(L(1,q),String(k))}.`,false,`Faux ! La règle du produit nul ne marche <b>qu'avec 0</b>. Ici il faut d'abord développer et tout ramener à gauche pour obtenir « = 0 ».`],
  [`${EQ(`(${L(1,-p)})(${L(1,p)})`)} a pour solutions ${p} et ${MI}${p}.`,true,`Vrai : ${M(`${X} ${MI} ${p} = 0`)} donne ${p} et ${M(`${X} + ${p} = 0`)} donne ${MI}${p}.`],
  [`${EQ(`(${L(1,p)})(${L(1,-q)})`)} a pour solutions ${p} et ${MI}${q}.`,false,`Faux : on prend le signe inverse. ${M(`${X} + ${p} = 0`)} donne ${M(`${X} = ${MI}${p}`)} et ${M(`${X} ${MI} ${q} = 0`)} donne ${M(`${X} = ${q}`)}.`],
  [`${EQ(`${X}(${L(1,-p)})`)} a une seule solution : ${p}.`,false,`Faux : ${M(`${X} = 0`)} est aussi une solution ! ${setH([0,p])}`]
];const [st,t,ex]=pick(T);return tf(`Vrai ou faux ?<div class="big">${st}</div>`,t,ex)};

/* Monde 5 : Δ */
G.dcalc=()=>{const a=nz(-4,4),b=ri(-9,9),c=nz(-9,9),d=b*b-4*a*c;
  return {k:'num',p:`Calcule ${D()} pour ${EQ(P(a,b,c))}`,ans:d,ansH:M(`${D()} = ${s(d)}`),ex:`${chips(a,b,c)}<br>${deltaLines(a,b,c)}<br><b>Astuce :</b> mets toujours les nombres négatifs entre parenthèses.`}};
const NB=['2 solutions','1 seule solution','Aucune solution'];
const nbIdx=d=>d>0?0:d===0?1:2;
const nbEx=d=>d>0?`${D()} &gt; 0 → <b>2 solutions</b>.`:d===0?`${D()} = 0 → <b>1 seule solution</b>.`:`${D()} &lt; 0 → <b>aucune solution</b> (S = ∅).`;
G.dnum=()=>{const t=pick([0,0,1,2,2]);const d=t===0?ri(1,80):t===1?0:-ri(1,80);
  return {k:'mcq',p:`Pour une équation, on a trouvé ${M(`${D()} = ${s(d)}`)}. Combien a-t-elle de solutions ?`,ch:NB,ans:nbIdx(d),fixed:true,ex:nbEx(d)+` Le signe de ${D()} suffit, pas besoin de calculer les solutions.`}};
G.dnum2=()=>{const E=pick([genPos,genZero,genNeg,genPos,genNeg])();const d=E.b*E.b-4*E.a*E.c;
  return {k:'mcq',p:`Combien de solutions a l'équation ${EQ(P(E.a,E.b,E.c))} ?`,ch:NB,ans:nbIdx(d),fixed:true,ex:`${chips(E.a,E.b,E.c)}<br>${deltaLines(E.a,E.b,E.c)}<br>${nbEx(d)}`,meta:E}};
G.derr=()=>{const nm=pick(NAMES),v=pick(['b','c']),a=ri(1,4);let b,c,shown;
  if(v==='b'){b=-ri(2,7);c=nz(-6,6);const fac=4*a*c;shown=`${M(`${D()} = ${pr(b)}<sup>2</sup> ${MI} 4 · ${a} · ${pr(c)} = ${MI}${b*b} ${fac>=0?MI:'+'} ${Math.abs(fac)} = ${s(-b*b-fac)}`)}`}
  else{c=-ri(2,9);b=nz(-7,7);const fac=Math.abs(4*a*c);shown=`${M(`${D()} = ${pr(b)}<sup>2</sup> ${MI} 4 · ${a} · ${pr(c)} = ${b*b} ${MI} ${fac} = ${s(b*b-fac)}`)}`}
  const errB=`${M(`${pr(b)}<sup>2</sup>`)} vaut ${b*b}, pas ${MI}${b*b}`;
  const errC=`${M(`${MI}4 · ${a} · ${pr(c)}`)} : il faut faire attention au signe de c`;
  const C=[errB,errC,`Il fallait calculer ${M('b<sup>2</sup> + 4ac')}`,`Il n'y a aucune erreur`];
  return {k:'mcq',p:`${nm} calcule ${D()} pour ${EQ(P(a,b,c))} et écrit :<div class="big">${shown}</div>Où est l'erreur ?`,ch:C,ans:v==='b'?0:1,fixed:true,
    ex:(v==='b'?`Un carré n'est jamais négatif : ${M(`${pr(b)}<sup>2</sup> = ${b*b}`)}.`:`c est négatif : ${M(`${MI}4 · ${a} · ${pr(c)} = +${Math.abs(4*a*c)}`)} (moins fois moins donne plus).`)+`<br>Le bon calcul :<br>${deltaLines(a,b,c)}`}};

/* Monde 6 : formule */
G.solve=()=>solveQ(genPos());
G.solve0=()=>solveQ(genZero());
G.solveNeg=()=>solveQ(genNeg());
G.order=()=>({k:'order',p:'Remets les étapes de la méthode complète dans le bon ordre',items:['Repérer a, b et c',`Calculer ${D()} = b<sup>2</sup> ${MI} 4ac`,`Regarder le signe de ${D()}`,`Calculer ${X}<sub>1</sub> et ${X}<sub>2</sub> avec la formule`,'Écrire l’ensemble des solutions S'],
  ex:`On repère d'abord a, b et c, puis on calcule ${D()}. Son signe dit combien il y a de solutions : s'il est négatif, on s'arrête. Sinon on applique la formule et on termine par S = { … }.`});
G.formula=()=>{const good=M(`${X} = ${frE(`${MI}b ± √${D()}`,'2a')}`);
  return mcq('Quelle est la bonne formule pour trouver les solutions ?',good,[M(`${X} = ${frE(`b ± √${D()}`,'2a')}`),M(`${X} = ${frE(`${MI}b ± ${D()}`,'2a')}`),M(`${X} = ${MI}b ± ${frE(`√${D()}`,'2a')}`),M(`${X} = ${frE(`${MI}b ± √${D()}`,'a')}`)],
  `La formule : ${good}<br>• le <b>${MI}b</b> : on prend l'opposé de b ;<br>• la <b>racine</b> de ${D()} ;<br>• et <b>tout</b> est divisé par <b>2a</b> (la grande barre passe sous tout le numérateur).`)};
G.x1=()=>{const a=pick([1,1,2]);let p=nz(-6,6),q;do{q=nz(-6,6)}while(q===p);const b=-a*(p+q),c=a*p*q,d=b*b-4*a*c,r=isqrt(d);
  return {k:'num',p:`Pour ${EQ(P(a,b,c))}, on a trouvé ${M(`${D()} = ${d}`)}.<br>Calcule ${M(`${X}<sub>1</sub> = ${frE(`${MI}b + √${D()}`,'2a')}`)}`,ans:(-b+r)/(2*a),ansH:M(`${X}<sub>1</sub> = ${fq(-b+r,2*a)}`),
    ex:`${chips(a,b,c)}<br>${M(`√${D()} = √${d} = ${r}`)}<br>${M(`${X}<sub>1</sub> = ${frE(`${MI}(${s(b)}) + ${r}`,`2 · ${a}`)} = ${frE(`${s(-b)} + ${r}`,2*a)} = ${fq(-b+r,2*a)}`)}`}};

/* Monde 7 : paraboles */
function genGraph(type){
  const a=pick([1,-1,.5,-.5]);
  if(type===2){let p,q;do{p=ri(-6,4);q=ri(p+2,Math.min(6,p+6))}while(Math.abs(a)*((q-p)/2)**2>8);return {a,b:-a*(p+q),c:a*p*q,r:[p,q]}}
  if(type===1){const h=ri(-5,5);return {a,b:-2*a*h,c:a*h*h,r:[h]}}
  const h=ri(-4,4),k=Math.sign(a)*ri(1,4);return {a,b:-2*a*h,c:a*h*h+k,r:[]};
}
G.gcount=()=>{const t=pick([2,2,1,0]),E=genGraph(t);
  return {k:'mcq',p:`Voici la parabole liée à une équation ${M(`a${X2} + b${X} + c = 0`)}. Combien a-t-elle de solutions ?${plotSVG(E.a,E.b,E.c)}`,ch:NB,ans:[2,1,0].indexOf(t),fixed:true,
    ex:`Les solutions sont les endroits où la parabole <b>touche l'axe des ${X}</b> (l'axe horizontal).<br>`+(t===2?`Ici elle le coupe en <b>2 points</b> (${s(E.r[0])} et ${s(E.r[1])}) : ${D()} &gt; 0.`:t===1?`Ici elle le touche en <b>1 seul point</b> (son sommet, en ${s(E.r[0])}) : ${D()} = 0.`:`Ici elle ne le touche <b>jamais</b> : ${D()} &lt; 0, aucune solution.`)+plotSVG(E.a,E.b,E.c,{dots:true})}};
G.groots=()=>{const E=genGraph(2);
  return {k:'set',p:`Lis sur le graphique les solutions de l'équation ${M(`a${X2} + b${X} + c = 0`)}${plotSVG(E.a,E.b,E.c)}`,ans:E.r,ansH:setH(E.r),
    ex:`La parabole coupe l'axe des ${X} en ${s(E.r[0])} et en ${s(E.r[1])}.<br>${setH(E.r)}${plotSVG(E.a,E.b,E.c,{dots:true})}`}};
G.gtf=()=>{const t=pick(['neg','zero','pos']);const C=[`ne touche jamais l'axe des ${X}`,`touche l'axe des ${X} en un seul point`,`coupe l'axe des ${X} en deux points`,`est forcément ouverte vers le bas`];
  const sign={neg:'&lt; 0',zero:'= 0',pos:'&gt; 0'}[t];
  return {k:'mcq',p:`Si ${M(`${D()} ${sign}`)}, la parabole…`,ch:C,ans:{neg:0,zero:1,pos:2}[t],fixed:true,
    ex:`${D()} ${sign} → ${['aucune solution','une seule solution','deux solutions'][{neg:0,zero:1,pos:2}[t]]}, donc la parabole ${C[{neg:0,zero:1,pos:2}[t]]}. Le sens d'ouverture dépend du signe de <b>a</b>, pas de ${D()}.`}};
G.gopen=()=>{const a=nz(-5,5),b=ri(-6,6),c=ri(-6,6);
  return {k:'mcq',p:`La parabole de ${M(`y = ${P(a,b,c)}`)} est ouverte…`,ch:['vers le haut (∪)','vers le bas (∩)'],ans:a>0?0:1,fixed:true,
    ex:`On regarde seulement le signe de <b>a</b> : ici a = ${s(a)}.<br>a &gt; 0 → ouverte vers le haut (∪, comme un sourire) ; a &lt; 0 → vers le bas (∩).`}};

/* Monde 8 : problèmes */
function probSolve(b,c,v='x'){const d=b*b-4*c,r=isqrt(d);return `${M(`${D()} = ${pr(b)}<sup>2</sup> ${MI} 4 · 1 · ${pr(c)} = ${d}`)} → ${M(`√${D()} = ${r}`)}<br>${M(`${V(v)} = ${frE(`${s(-b)} ± ${r}`,2)}`)} → ${M(`${V(v)} = ${fq(-b+r,2)}`)} ou ${M(`${V(v)} = ${fq(-b-r,2)}`)}`}
G.pbBase=()=>{const x=ri(3,12),d=ri(1,6),A=x*(x+d);
  return {k:'num',p:`Tu construis une base rectangulaire. Sa longueur a <b>${d} bloc${d>1?'s':''} de plus</b> que sa largeur et elle couvre <b>${A} blocs</b>. Quelle est sa largeur (en blocs) ?`,ans:x,ansH:M(`${x} blocs`),
    ex:`Inconnue : ${X} = la largeur. La longueur vaut ${M(L(1,d))}.<br>Aire = largeur × longueur : ${M(`${X}(${L(1,d)}) = ${A}`)} → ${EQ(P(1,d,-A))}<br>${probSolve(d,-A)}<br>Une largeur ne peut pas être négative : <b>${x} blocs</b>.`}};
G.pbCar=()=>{const t=ri(2,10),k=ri(1,8),Dd=t*t+k*t;
  return {k:'num',p:`Au départ d'une course, ta voiture a parcouru ${M(`d = ${P(1,k,0,'t')}`)} mètres après ${M(V('t'))} secondes. Au bout de combien de secondes a-t-elle parcouru <b>${Dd} m</b> ?`,ans:t,ansH:M(`${t} s`),
    ex:`On cherche ${M(V('t'))} tel que ${M(`${P(1,k,0,'t')} = ${Dd}`)} → ${EQ(P(1,k,-Dd,'t'))}<br>${probSolve(k,-Dd,'t')}<br>Un temps négatif n'a pas de sens : <b>${t} secondes</b>.`}};
G.pbFlare=()=>{const k=ri(4,12);
  return {k:'num',p:`Tu tires une fusée éclairante vers le ciel. Sa hauteur (en m) après ${M(V('t'))} secondes vaut ${M(`h = ${P(-1,k,0,'t')}`)}. Après combien de secondes retombe-t-elle au sol ?`,ans:k,ansH:M(`${k} s`),
    ex:`Au sol, la hauteur vaut 0 : ${EQ(P(-1,k,0,'t'))}<br>On met ${M(V('t'))} en évidence : ${EQ(`${V('t')}(${L(-1,k,'t')})`)}<br>${M(`${V('t')} = 0`)} (le départ) ou ${M(`${V('t')} = ${k}`)}<br>Elle retombe après <b>${k} secondes</b>.`}};
G.pbFlare2=()=>{let p,q;do{p=ri(1,7);q=ri(p+1,9)}while(p+q>14);const k=p+q,H=p*q;
  return {k:'set',p:`La hauteur (en m) d'une fusée éclairante après ${M(V('t'))} secondes vaut ${M(`h = ${P(-1,k,0,'t')}`)}. À quels moments est-elle à <b>${H} m</b> de haut ? (donne les deux)`,ans:[p,q],ansH:setH([p,q]),
    ex:`${M(`${P(-1,k,0,'t')} = ${H}`)} → ${EQ(P(-1,k,-H,'t'))}<br>On multiplie tout par ${MI}1 (plus simple) : ${EQ(P(1,-k,H,'t'))}<br>${probSolve(-k,H,'t')}<br>Deux moments : à <b>${p} s</b> en montant et à <b>${q} s</b> en redescendant.`}};
G.pbZomb=()=>{const n=ri(4,12),C=n*(n-1)/2;
  return {k:'num',p:`Dans un tournoi de survie, chaque joueur affronte chaque autre joueur une seule fois. Avec ${M(V('n'))} joueurs, il y a ${M(frE(`${V('n')}(${V('n')} ${MI} 1)`,2))} combats. Il y a eu <b>${C} combats</b>. Combien y avait-il de joueurs ?`,ans:n,ansH:M(`${n} joueurs`),
    ex:`${M(`${frE(`${V('n')}(${V('n')} ${MI} 1)`,2)} = ${C}`)} → ${M(`${V('n')}(${V('n')} ${MI} 1) = ${2*C}`)} → ${EQ(P(1,-1,-2*C,'n'))}<br>${probSolve(-1,-2*C,'n')}<br>Un nombre de joueurs est positif : <b>${n} joueurs</b>.`}};
G.pbNum=()=>{const n=ri(3,15),N=n*(n+1);
  return {k:'num',p:`Tu trouves deux coffres dont les numéros se suivent (par exemple 7 et 8). Le produit de leurs numéros vaut <b>${N}</b>. Quel est le plus petit numéro ?`,ans:n,ansH:M(String(n)),
    ex:`Inconnue : ${X} = le plus petit numéro, l'autre vaut ${M(L(1,1))}.<br>${M(`${X}(${L(1,1)}) = ${N}`)} → ${EQ(P(1,1,-N))}<br>${probSolve(1,-N)}<br>Un numéro de coffre est positif : <b>${n}</b> (et ${n+1}).`}};

/* ---------- aides pour les chapitres du cours ---------- */
function termE(c,e,first,v='x'){if(!c)return'';const ac=Math.abs(c);let body=(e&&ac===1)?'':String(ac);body+=e===0?'':e===1?V(v):`<i>${v}</i><sup>${e}</sup>`;return first?(c<0?MI:'')+body:' '+(c<0?MI:'+')+' '+body}
function polyE(list,v='x'){let o='',f=true;for(const [c,e] of list){if(!c)continue;o+=termE(c,e,f,v);f=false}return o||'0'}
const frQ=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const qAdd=(p,q)=>frQ(p[0]*q[1]+q[0]*p[1],p[1]*q[1]);
const qMul=(p,q)=>frQ(p[0]*q[0],p[1]*q[1]);
const qNeg=q=>[-q[0],q[1]];
const qv=q=>q[0]/q[1];
const qs=q=>fq(q[0],q[1]);
const uniqQ=a=>{const o=[];for(const q of a)if(!o.some(x=>x[0]===q[0]&&x[1]===q[1]))o.push(q);return o};
const lin=q=>{const [n,d]=q;return d===1?`(${L(1,-n)})`:`(${X} ${n>0?MI:'+'} ${frE(Math.abs(n),d)})`};
const aPre=a=>a===1?'':a===-1?MI:s(a);
const KX=k=>k===1?X:k+X;
const sub1=`${X}<sub>1</sub>`,sub2=`${X}<sub>2</sub>`;
/* résolution complète d'un trinôme, présentée comme au cours */
function quadSol(a,b,c,v='x'){
  const d=b*b-4*a*c,Vv=V(v);let roots,html=`${chips(a,b,c)}<br>${deltaLines(a,b,c)}<br>`;
  if(d<0){roots=[];html+=`${D()} &lt; 0 : <b>aucune solution</b>.`}
  else if(d===0){roots=[frQ(-b,2*a)];html+=`${D()} = 0 : <b>une seule solution</b>.<br>${M(`${Vv}<sub>0</sub> = ${frE(`${MI}b`,'2a')} = ${frE(s(-b),2*a)} = ${fq(-b,2*a)}`)}`}
  else{const r=isqrt(d);roots=[frQ(-b+r,2*a),frQ(-b-r,2*a)];
    html+=`${D()} &gt; 0 : <b>deux solutions</b>. ${M(`√${D()} = √${d} = ${r}`)}<br>`+
      `${M(`${Vv}<sub>1</sub> = ${frE(`${s(-b)} + ${r}`,2*a)} = ${fq(-b+r,2*a)}`)}<br>`+
      `${M(`${Vv}<sub>2</sub> = ${frE(`${s(-b)} ${MI} ${r}`,2*a)} = ${fq(-b-r,2*a)}`)}`}
  return {html,roots,d}}
const mkSet=(p,roots,ex,extra={})=>({k:'set',p,ans:roots.map(q=>Array.isArray(q)?q[0]/q[1]:q),ansH:setH(roots),ex,...extra});
/* trinôme à racines rationnelles : a(x − r1)(x − r2) */
function genRoots2(opt={}){
  for(let i=0;i<400;i++){
    const m1=opt.int?1:pick([1,1,1,2,3]),m2=opt.int?1:pick([1,1,2]),n1=nz(-7,7),n2=nz(-7,7),sg=pick([1,1,-1,2,-2]);
    const q1=frQ(n1,m1),q2=frQ(n2,m2);
    if(q1[0]===q2[0]&&q1[1]===q2[1])continue;
    const a=sg*m1*m2,b=-sg*(m1*n2+m2*n1),c=sg*n1*n2;
    if(Math.abs(a)>18||Math.abs(b)>40||Math.abs(c)>60)continue;
    return {a,b,c,r:[q1,q2]};
  }
  return {a:1,b:-1,c:-6,r:[[3,1],[-2,1]]};
}

/* Monde 5 : carrés parfaits */
function cpSteps(k,m,R){ // résout (kx + m)² = R
  const lhs=`(${L(k,m)})<sup>2</sup>`;
  if(R<0)return {html:`Un carré n'est <b>jamais négatif</b> : ${M(`${lhs} = ${s(R)}`)} est impossible.<br>${setH([])}`,roots:[]};
  if(R===0){const rt=[frQ(-m,k)];return {html:`Un carré est nul seulement si ce qu'il y a dedans est nul : ${EQ(L(k,m))}<br>${k===1?'':`${M(`${KX(k)} = ${s(-m)}`)}<br>`}${M(`${X} = ${fq(-m,k)}`)}<br>${setH(rt)}`,roots:rt}}
  const r=Math.round(Math.sqrt(R)),rt=[frQ(r-m,k),frQ(-r-m,k)];
  let h=`${M(`${L(k,m)} = ± √${R} = ± ${r}`)}<br>${M(`${L(k,m)} = ${r}`)} ou ${M(`${L(k,m)} = ${MI}${r}`)}<br>`;
  if(k===1)h+=`${M(`${X} = ${s(r-m)}`)} ou ${M(`${X} = ${s(-r-m)}`)}`;
  else h+=`${M(`${KX(k)} = ${s(r-m)}`)} ou ${M(`${KX(k)} = ${s(-r-m)}`)}<br>${M(`${X} = ${fq(r-m,k)}`)} ou ${M(`${X} = ${fq(-r-m,k)}`)}`;
  return {html:h+`<br>${setH(rt)}`,roots:rt}}
G.cp1=()=>{const k=pick([1,1,1,2,3]),m=nz(-9,9),mid=poly([[k*k,2],[2*k*m,1]]);
  return {k:'num',p:`Quel nombre faut-il ajouter pour obtenir un carré parfait ?<div class="big">${M(`${mid} + …`)}</div>`,ans:m*m,ansH:M(String(m*m)),
    ex:`Un carré parfait ressemble à ${M('(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')}.<br>Ici ${M(`a = ${KX(k)}`)} et le terme du milieu ${M(poly([[2*k*m,1]]))} est le double produit ${M(`2 · ${KX(k)} · b`)}, donc ${M(`b = ${s(m)}`)}.<br>Il manque ${M(`b<sup>2</sup> = ${pr(m)}<sup>2</sup> = ${m*m}`)}.<br>${M(`${P(k*k,2*k*m,m*m)} = (${L(k,m)})<sup>2</sup>`)}`}};
G.cp2=()=>{const k=pick([1,1,2,3]),m=nz(-9,9);
  return {k:'num',p:`Complète l'égalité avec le bon nombre (avec son signe) :<div class="big">${M(`${P(k*k,2*k*m,m*m)} = (${KX(k)} + ?)<sup>2</sup>`)}</div>`,ans:m,ansH:M(s(m)),
    ex:`Le terme du milieu ${M(poly([[2*k*m,1]]))} est ${M(`2 · ${KX(k)} · ?`)}, donc ${M(`? = ${s(m)}`)}.<br>${M(`${P(k*k,2*k*m,m*m)} = (${L(k,m)})<sup>2</sup>`)}<br>Le signe du nombre est celui du terme du milieu : ici ${m<0?'négatif, donc on écrit '+M(`(${L(k,m)})<sup>2</sup>`):'positif'}.`}};
G.cp3=()=>{const k=pick([1,1,2,3]),m=nz(-8,8),good=P(k*k,2*k*m,m*m);
  const bads=[P(k*k,2*k*m,m*m+pick([-3,-2,-1,1,2,3])),P(k*k,k*m,m*m),P(k*k,2*k*m,-m*m),P(k*k,2*k*m+pick([-2,2]),m*m)];
  return mcq(`Lequel de ces trinômes est un carré parfait ?`,M(good),bads.map(b=>M(b)),
    `Un carré parfait s'écrit ${M('(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')}.<br>Pour ${M(good)} : ${M(`a = ${KX(k)}`)}, ${M(`b = ${s(m)}`)}, le double produit ${M(`2 · ${KX(k)} · ${pr(m)} = ${poly([[2*k*m,1]])}`)} et ${M(`b<sup>2</sup> = ${m*m}`)} ✔<br>${M(`${good} = (${L(k,m)})<sup>2</sup>`)}`)};
G.cp4=()=>{const k=pick([1,1,2,3]),m=nz(-6,6),t=Math.random();
  const R=t<.7?pick([1,4,9,16,25,36,49]):t<.85?0:-pick([1,4,9]);
  const st=cpSteps(k,m,R);
  return mkSet(`Résous : ${M(`(${L(k,m)})<sup>2</sup> = ${s(R)}`)}`,st.roots,st.html,{negMsg:'Un carré n’est jamais négatif : la réponse était ∅.',ver:x=>(k*x+m)**2-R})};
G.cp5=()=>{const k=pick([1,1,2,3]),m=nz(-6,6),t=Math.random();
  const R=t<.75?pick([1,4,9,16,25]):t<.9?0:-pick([1,4,9]);
  const c=m*m-R,eq=P(k*k,2*k*m,c),st=cpSteps(k,m,R),sq=`(${L(k,m)})<sup>2</sup>`;
  const ex=`1. Dans ${M(eq)}, le terme en ${X2} vient de ${M(`(${KX(k)})<sup>2</sup>`)} et le terme en ${X} est le double produit ${M(`2 · ${KX(k)} · ${pr(m)} = ${poly([[2*k*m,1]])}`)} : on cherche donc ${M(sq)}.<br>`+
    `2. ${M(`${sq} = ${P(k*k,2*k*m,m*m)}`)} : il y a ${m*m} au lieu de ${c}, on corrige :<br>${EQ(R===0?sq:R>0?`${sq} ${MI} ${R}`:`${sq} + ${-R}`)}<br>`+
    `3. On isole le carré : ${EQ(sq,s(R))}<br>${st.html}`;
  return mkSet(`Résous en faisant apparaître un carré parfait : ${EQ(eq)}`,st.roots,ex,{negMsg:'Un carré n’est jamais négatif : la réponse était ∅.',ver:x=>k*k*x*x+2*k*m*x+c})};

/* Monde 9 : somme, produit, factorisation */
G.sp1=()=>{const E=Math.random()<.8?genRoots2():genZero(),{a,b,c}=E;
  return {k:'num',p:`${EQ(P(a,b,c))} a des solutions ${sub1} et ${sub2}. Sans la résoudre, calcule leur <b>somme</b> ${M(`S = ${sub1} + ${sub2}`)}.`,ans:-b/a,ansH:M(`S = ${fq(-b,a)}`),
    ex:`${chips(a,b,c)}<br>${M(`S = ${sub1} + ${sub2} = ${frE(`${MI}b`,'a')} = ${frE(s(-b),pr(a))} = ${fq(-b,a)}`)}<br><b>Astuce :</b> la somme est ${MI}b divisé par a, sans calculer ${D()}.`}};
G.sp2=()=>{const E=Math.random()<.8?genRoots2():genZero(),{a,b,c}=E;
  return {k:'num',p:`${EQ(P(a,b,c))} a des solutions ${sub1} et ${sub2}. Sans la résoudre, calcule leur <b>produit</b> ${M(`P = ${sub1} · ${sub2}`)}.`,ans:c/a,ansH:M(`P = ${fq(c,a)}`),
    ex:`${chips(a,b,c)}<br>${M(`P = ${sub1} · ${sub2} = ${frE('c','a')} = ${frE(s(c),pr(a))} = ${fq(c,a)}`)}<br><b>Astuce :</b> le produit est c divisé par a, sans calculer ${D()}.`}};
G.sp3=()=>{const imp=Math.random()<.2;let S0,P0;
  if(imp){S0=ri(-6,8);P0=Math.ceil(S0*S0/4)+ri(1,6)}else{const p=nz(-9,9),q=Math.random()<.12?p:nz(-9,9);S0=p+q;P0=p*q}
  const st=quadSol(1,-S0,P0);
  return mkSet(`Trouve deux nombres dont la <b>somme</b> vaut ${M(`S = ${s(S0)}`)} et le <b>produit</b> vaut ${M(`P = ${s(P0)}`)}. Si c'est impossible, réponds ∅.`,st.roots,
    `Ces deux nombres sont les solutions de ${EQ(`${X2} ${MI} S${X} + P`)}, c'est-à-dire de ${EQ(P(1,-S0,P0))}.<br>${st.html}<br>`+(st.roots.length?(st.roots.length===1?'Les deux nombres sont égaux.<br>':'')+setH(st.roots):`Aucun couple de nombres réels n'a cette somme et ce produit.<br>${setH([])}`),
    {ver:x=>x*x-S0*x+P0})};
G.sp4=()=>{const p=nz(-8,8);let q;do{q=nz(-8,8)}while(q===p);const S0=p+q,P0=p*q;
  return mkSet(`Devine les solutions <b>sans calculer ${D()}</b> : ${EQ(P(1,-S0,P0))}`,[p,q],
    `${chips(1,-S0,P0)}<br>${M(`S = ${frE(`${MI}b`,'a')} = ${s(S0)}`)} et ${M(`P = ${frE('c','a')} = ${s(P0)}`)}<br>On cherche deux nombres de somme ${s(S0)} et de produit ${s(P0)} : ${s(p)} et ${s(q)}.<br>Vérification : ${M(`${pr(p)} + ${pr(q)} = ${s(S0)}`)} ✔ et ${M(`${pr(p)} · ${pr(q)} = ${s(P0)}`)} ✔<br>${setH([p,q])}`,{ver:x=>x*x-S0*x+P0})};
G.sp5=()=>{const E=genRoots2(),{a,b,c}=E,[r1,r2]=E.r,good=Math.random()<.5;let c1=r1,c2=r2;
  if(!good){const t=pick(b!==0?[0,1,2]:[1,2]);if(t===0){c1=qNeg(r1);c2=qNeg(r2)}else if(t===1)c1=qNeg(r1);else c2=frQ(r2[0]+r2[1],r2[1])}
  const Sc=qAdd(c1,c2),Pc=qMul(c1,c2),Sr=frQ(-b,a),Pr=frQ(c,a),ok=Sc[0]===Sr[0]&&Sc[1]===Sr[1]&&Pc[0]===Pr[0]&&Pc[1]===Pr[1];
  return yesno(`Les nombres ${M(qs(c1))} et ${M(qs(c2))} sont-ils les solutions de ${EQ(P(a,b,c))} ? Vérifie avec la somme et le produit.`,ok,
    `${chips(a,b,c)}<br>Pour l'équation : ${M(`S = ${frE(`${MI}b`,'a')} = ${qs(Sr)}`)} et ${M(`P = ${frE('c','a')} = ${qs(Pr)}`)}<br>Pour les deux nombres proposés : somme ${M(qs(Sc))} et produit ${M(qs(Pc))}.<br>`+(ok?'Les deux coïncident : ce sont bien les solutions.':'Ça ne coïncide pas : ce ne sont pas les solutions.'))};
G.spm=()=>{const p0=nz(1,6),Q=pick([1,2,3]),R0=nz(-8,8),m0=nz(-5,5),t=pick(['sum0','prod','combo']);
  const eq=M(`${X2} ${MI} (${p0} + <i>m</i>)${X} + ${Q===1?'':Q}<i>m</i> ${R0<0?MI:'+'} ${Math.abs(R0)} = 0`);
  const mm='<i>m</i>',Sx=`${p0} + ${mm}`,Px=`${Q===1?'':Q}${mm} ${R0<0?MI:'+'} ${Math.abs(R0)}`;
  const note=`<br><span class="muted small">On suppose que l'équation a bien des solutions.</span>`;
  const head=`${chips3()}`;
  function chips3(){return `Pour ${eq} : ${M(`S = ${sub1} + ${sub2} = ${Sx}`)} et ${M(`P = ${sub1} · ${sub2} = ${Px}`)}.<br>`}
  if(t==='sum0')return {k:'num',p:`Soit ${eq}.<br>Détermine la valeur de ${M(mm)} pour que les solutions soient <b>opposées</b> : ${M(`${sub1} = ${MI}${sub2}`)}.`,ans:-p0,ansH:M(`${mm} = ${s(-p0)}`),
    ex:`${head}Deux nombres opposés ont une somme nulle : ${M(`S = 0`)}.<br>${M(`${Sx} = 0`)} → ${M(`${mm} = ${s(-p0)}`)}${note}`};
  if(t==='prod'){const K=Q*m0+R0;return {k:'num',p:`Soit ${eq}.<br>Détermine la valeur de ${M(mm)} pour que le <b>produit</b> des solutions vaille ${M(s(K))} : ${M(`${sub1}${sub2} = ${s(K)}`)}.`,ans:m0,ansH:M(`${mm} = ${s(m0)}`),
    ex:`${head}On veut ${M(`P = ${s(K)}`)} :<br>${M(`${Px} = ${s(K)}`)} → ${M(`${Q===1?'':Q}${mm} = ${s(K-R0)}`)} → ${M(`${mm} = ${s(m0)}`)}${note}`}}
  const K=2*(p0+m0)-3*(Q*m0+R0);
  return {k:'num',p:`Soit ${eq}.<br>Détermine la valeur de ${M(mm)} sachant que ${M(`2(${sub1} + ${sub2}) ${MI} 3${sub1}${sub2} = ${s(K)}`)}.`,ans:m0,ansH:M(`${mm} = ${s(m0)}`),
    ex:`${head}On remplace : ${M(`2(${Sx}) ${MI} 3(${Px}) = ${s(K)}`)}<br>On développe : ${M(`${2*p0} + 2${mm} ${MI} ${3*Q}${mm} ${3*R0<0?'+':MI} ${Math.abs(3*R0)} = ${s(K)}`)}<br>${M(`${s(2-3*Q)}${mm} = ${s(K-2*p0+3*R0)}`)} → ${M(`${mm} = ${s(m0)}`)}${note}`}};
G.fa1=()=>{const E=genRoots2(),{a,b,c}=E,st=quadSol(a,b,c),[x1,x2]=st.roots,fac=(q1,q2,aa=a)=>`${aPre(aa)}${lin(q1)}${lin(q2)}`;
  const good=fac(x1,x2),bads=[fac(qNeg(x1),qNeg(x2)),fac(x1,x2,1),fac(qNeg(x1),x2),fac(x1,x2,-a),fac(x1,x1)].filter(v=>v!==good);
  return mcq(`Factorise : ${M(P(a,b,c))}`,M(good),bads.map(v=>M(v)),
    `${st.html}<br>${M(`${P(a,b,c)} = a(${X} ${MI} ${sub1})(${X} ${MI} ${sub2}) = ${good}`)}<br><b>Rappel :</b> dans la parenthèse, on retranche la solution : une solution négative donne un « + ».`)};
G.fa2=()=>{const E=genZero(),{a,b,c}=E,p=-b/(2*a),st=quadSol(a,b,c),good=`${aPre(a)}(${L(1,-p)})<sup>2</sup>`;
  const bads=[`${aPre(a)}(${L(1,p)})<sup>2</sup>`,`${aPre(a)}(${L(1,-p)})(${L(1,p)})`,`${aPre(-a)}(${L(1,-p)})<sup>2</sup>`,`(${L(1,-p)})<sup>2</sup>`,`${aPre(a)}(${L(1,-p)})`].filter(v=>v!==good);
  return mcq(`Factorise : ${M(P(a,b,c))}`,M(good),bads.map(v=>M(v)),
    `${st.html}<br>${M(`${P(a,b,c)} = a(${X} ${MI} ${X}<sub>0</sub>)<sup>2</sup> = ${good}`)}<br>${D()} = 0 : une seule solution, donc un <b>carré</b>.`)};
G.fa3=()=>{const t=pick(['neg','neg','pos','zero']),E=t==='neg'?genNeg():t==='zero'?genZero():genPos(),{a,b,c}=E,d=b*b-4*a*c;
  return yesno(`Peut-on factoriser ${M(P(a,b,c))} dans ℝ ?`,d>=0,
    `${chips(a,b,c)}<br>${deltaLines(a,b,c)}<br>`+(d<0?`${D()} &lt; 0 : pas de solution, donc le trinôme est <b>non factorisable</b>.`:d===0?`${D()} = 0 : une solution ${M(`${X}<sub>0</sub> = ${fq(-b,2*a)}`)}, on peut écrire ${M(`a(${X} ${MI} ${X}<sub>0</sub>)<sup>2</sup>`)}.`:`${D()} &gt; 0 : deux solutions, donc on peut écrire ${M(`a(${X} ${MI} ${X}<sub>1</sub>)(${X} ${MI} ${X}<sub>2</sub>)`)}.`))};

/* Monde 10 : équations fractionnaires */
function genDen(){const t=pick(['lin','prod','tri','sq','tri']);
  if(t==='lin'){const m=pick([1,1,2,3]),n=nz(-9,9);return {t:L(m,n),roots:[frQ(-n,m)],f:x=>m*x+n,
    st:`${EQ(L(m,n))} → ${m===1?'':`${M(`${m}${X} = ${s(-n)}`)} → `}${M(`${X} = ${fq(-n,m)}`)}`}}
  if(t==='prod'){const p=nz(-8,8);let q;do{q=nz(-8,8)}while(q===-p);return {t:`(${L(1,-p)})(${L(1,q)})`,roots:[frQ(p,1),frQ(-q,1)],f:x=>(x-p)*(x+q),
    st:`Produit nul : ${M(`${L(1,-p)} = 0`)} ou ${M(`${L(1,q)} = 0`)} → ${M(`${X} = ${s(p)}`)} ou ${M(`${X} = ${s(-q)}`)}`}}
  if(t==='sq'){const k=ri(2,9);return {t:P(1,0,-k*k),roots:[frQ(-k,1),frQ(k,1)],f:x=>x*x-k*k,
    st:`${EQ(P(1,0,-k*k))} → ${M(`${X2} = ${k*k}`)} → ${M(`${X} = ${s(-k)}`)} ou ${M(`${X} = ${k}`)}`}}
  const E=genRoots2(),st=quadSol(E.a,E.b,E.c);return {t:P(E.a,E.b,E.c),roots:st.roots,f:x=>E.a*x*x+E.b*x+E.c,st:`On résout ${EQ(P(E.a,E.b,E.c))}<br>${st.html}`}}
const ceTxt=roots=>roots.map(q=>M(`${X} ≠ ${qs(q)}`)).join(' et ');
G.fr1=()=>{const one=Math.random()<.6,d1=genDen(),n1=pick([1,2,3,5,7]);let expr,roots,ex,f;
  if(one){expr=frE(n1,d1.t);roots=d1.roots;f=d1.f;ex=`Le dénominateur ne peut pas être nul.<br>${d1.st}`}
  else{const d2=genDen(),n2=pick([1,2,3,5,7]);expr=`${frE(n1,d1.t)} + ${frE(n2,d2.t)}`;roots=d1.roots.concat(d2.roots);f=x=>d1.f(x)*d2.f(x);
    ex=`Chaque dénominateur doit être différent de 0.<br><b>Premier dénominateur :</b> ${d1.st}<br><b>Second dénominateur :</b> ${d2.st}`}
  roots=uniqQ(roots);
  return {k:'set',p:`Pour quelles valeurs de ${X} cette expression n'existe-t-elle <b>pas</b> ? (les valeurs interdites, séparées par « ; »)<div class="big">${M(expr)}</div>`,ans:roots.map(qv),ansH:M(roots.map(q=>`${X} ≠ ${qs(q)}`).join(' et ')),
    ex:`${ex}<br>Conditions d'existence (CE) : ${ceTxt(roots)}`,ver:f}};
G.fr2=()=>{const r=nz(-6,6);let s1,t1;do{s1=nz(-6,6)}while(s1===r);do{t1=nz(-6,6)}while(t1===r||t1===s1);
  const good=M(frE(L(1,-s1),L(1,-t1)));
  const bads=[M(frE(L(1,-r),L(1,-t1))),M(frE(L(1,s1),L(1,t1))),M(frE(s(-s1),s(-t1))),M(frE(L(1,-t1),L(1,-s1)))];
  return mcq(`Simplifie : <div class="big">${M(frE(P(1,-(r+s1),r*s1),P(1,-(r+t1),r*t1)))}</div>`,good,bads,
    `On factorise en haut et en bas (deux nombres de somme ${s(r+s1)} et de produit ${s(r*s1)} : ${s(r)} et ${s(s1)} ; puis de somme ${s(r+t1)} et de produit ${s(r*t1)} : ${s(r)} et ${s(t1)}).<br>${M(`${frE(`(${L(1,-r)})(${L(1,-s1)})`,`(${L(1,-r)})(${L(1,-t1)})`)} = ${frE(L(1,-s1),L(1,-t1))}`)}<br>On simplifie le facteur commun ${M(`(${L(1,-r)})`)}, jamais les ${X} tout seuls !<br>Conditions d'existence : ${ceTxt([[r,1],[t1,1]])}`)};
G.fr3=()=>{const p=nz(-5,5);let q;do{q=nz(-5,5)}while(q===p);const A=nz(1,4),B=nz(1,4),trap=Math.random()<.2;let x0;
  if(trap)x0=pick([p,q]);else{do{x0=ri(-6,6)}while(x0===p||x0===q)}
  const Cc=(A+B)*x0-A*q-B*p,Ap=A===1?'':A,Bp=B===1?'':B;
  const ex=`<b>1. CE :</b> ${M(`${L(1,-p)} ≠ 0`)} → ${M(`${X} ≠ ${s(p)}`)} ; ${M(`${L(1,-q)} ≠ 0`)} → ${M(`${X} ≠ ${s(q)}`)}<br>`+
    `<b>2. Dénominateur commun</b> ${M(`(${L(1,-p)})(${L(1,-q)})`)} :<br>${EQ(`${Ap}(${L(1,-q)}) + ${Bp}(${L(1,-p)})`,s(Cc))}<br>`+
    `<b>3. Équation simple :</b> ${EQ(poly([[A+B,1],[-(A*q+B*p),0]]),s(Cc))} → ${M(`${A+B}${X} = ${s(Cc+A*q+B*p)}`)} → ${M(`${X} = ${s(x0)}`)}<br>`+
    `<b>4. Vérification :</b> `+(trap?`${s(x0)} est une valeur interdite : on la <b>rejette</b>.`:`${s(x0)} respecte les CE ✔`)+`<br><b>5.</b> ${setH(trap?[]:[x0])}`;
  return mkSet(`Résous dans ℝ, sans oublier les conditions d'existence :<div class="big">${M(`${frE(A,L(1,-p))} + ${frE(B,L(1,-q))} = ${frE(s(Cc),`(${L(1,-p)})(${L(1,-q)})`)}`)}</div>`,trap?[]:[x0],ex,
    {negMsg:'La valeur trouvée est interdite par les conditions d’existence : la réponse était ∅.',ver:x=>{if(x===p||x===q)return NaN;return A/(x-p)+B/(x-q)-Cc/((x-p)*(x-q))}})};
G.fr4=()=>{const c=[];for(let p=1;p<=6;p++)for(let r=p+1;r<=14;r++){const n=r*r-p*p;if(n%(2*p)===0)c.push([p,r,n/(2*p)])}
  const [p,r,N]=pick(c),st=quadSol(1,0,-r*r);
  return mkSet(`Résous dans ℝ :<div class="big">${M(`${frE(1,L(1,-p))} ${MI} ${frE(1,L(1,p))} = ${frE(1,N)}`)}</div>`,[-r,r],
    `<b>1. CE :</b> ${M(`${X} ≠ ${p}`)} et ${M(`${X} ≠ ${MI}${p}`)}<br>`+
    `<b>2. Dénominateur commun</b> ${M(`${N}(${L(1,-p)})(${L(1,p)})`)} :<br>${EQ(`${N}(${L(1,p)}) ${MI} ${N}(${L(1,-p)})`,`(${L(1,-p)})(${L(1,p)})`)} → ${EQ(String(2*p*N),P(1,0,-p*p))}<br>`+
    `<b>3. Équation simple :</b> ${EQ(P(1,0,-r*r))}<br>${st.html}<br><b>4. Vérification :</b> ${s(-r)} et ${r} sont différents de ${s(-p)} et ${p} ✔<br><b>5.</b> ${setH([-r,r])}`,{ver:x=>{if(x===p||x===-p)return NaN;return 1/(x-p)-1/(x+p)-1/N}})};
G.fr5=()=>{const p=ri(2,6),neg=Math.random()<.5,K=neg?4*p*p+2*p:4*p*p-2*p,cc=2*p*p-K,st=quadSol(2,-2,cc),bad=neg?-p:p,good=neg?p+1:1-p;
  return mkSet(`Résous dans ℝ :<div class="big">${M(`${frE(L(1,p),L(1,-p))} + ${frE(L(1,-p),L(1,p))} = ${frE(L(2,K),P(1,0,-p*p))}`)}</div>`,[good],
    `<b>1. CE :</b> ${M(`${P(1,0,-p*p)} = (${L(1,-p)})(${L(1,p)}) ≠ 0`)} → ${M(`${X} ≠ ${p}`)} et ${M(`${X} ≠ ${MI}${p}`)}<br>`+
    `<b>2. Dénominateur commun</b> ${M(`(${L(1,-p)})(${L(1,p)})`)} :<br>${EQ(`(${L(1,p)})<sup>2</sup> + (${L(1,-p)})<sup>2</sup>`,L(2,K))} → ${EQ(P(2,0,2*p*p),L(2,K))} → ${EQ(P(2,-2,cc))}<br>`+
    `<b>3. Équation simple :</b><br>${st.html}<br><b>4. Vérification :</b> ${s(bad)} est une valeur interdite : on la <b>rejette</b>. ${s(good)} convient ✔<br><b>5.</b> ${setH([good])}`,
    {ver:x=>{if(x===p||x===-p)return NaN;return (x+p)/(x-p)+(x-p)/(x+p)-(2*x+K)/(x*x-p*p)}})};
G.fr6=()=>({k:'order',p:'Remets les étapes de résolution d’une équation fractionnaire dans le bon ordre',
  items:['Écrire les conditions d’existence (CE)','Mettre toutes les fractions sur un dénominateur commun','Ramener à une équation plus simple et la résoudre','Vérifier que les solutions respectent les CE','Écrire l’ensemble des solutions S'],
  ex:`On commence par les CE (ce qui est interdit), car c'est elles qui décident à la fin quelles solutions on garde. Puis dénominateur commun, équation simple, vérification, et enfin S.`});
G.fr7=()=>{const p=nz(-6,6);let q;do{q=nz(-6,6)}while(q===p);const keep=Math.random()<.5;let v;
  if(keep){do{v=ri(-8,8)}while(v===p||v===q)}else v=pick([p,q]);
  return yesno(`Les conditions d'existence d'une équation sont ${M(`${X} ≠ ${s(p)}`)} et ${M(`${X} ≠ ${s(q)}`)}. En la résolvant, tu trouves ${M(`${X} = ${s(v)}`)}. Peux-tu garder cette solution ?`,keep,
    keep?`${s(v)} est différent de ${s(p)} et de ${s(q)} : il respecte les CE, tu le gardes.`:`${s(v)} est exactement une valeur interdite : on la <b>rejette</b>. C'est le piège des équations fractionnaires.`)};

/* Monde 11 : bicarrées et degré supérieur */
G.bc1=()=>{const a=pick([1,1,2,3]),b=nz(-9,9),c=nz(-9,9),good=EQ(polyE([[a,2],[b,1],[c,0]],'t'));
  return mcq(`On pose ${M('t = <i>x</i><sup>2</sup>')} dans ${EQ(polyE([[a,4],[b,2],[c,0]]))}. Quelle équation obtient-on ?`,good,
    [EQ(polyE([[a,4],[b,2],[c,0]],'t')),EQ(polyE([[a,2],[b,2],[c,0]],'t')),EQ(polyE([[a,1],[b,1],[c,0]],'t'))],
    `${M('<i>x</i><sup>4</sup> = (<i>x</i><sup>2</sup>)<sup>2</sup> = t<sup>2</sup>')} et ${M('<i>x</i><sup>2</sup> = t')}.<br>On obtient ${good}, une équation du <b>second degré</b> en t, avec ${M('t ≥ 0')}.`)};
G.bc2=()=>{const pat=pick(['p','p','n','n','z','neg','q']);let a=pick([1,1,1,2]),ts,b,c;
  if(pat==='q'){const r=ri(1,4);a=4;b=-(4*r*r+1);c=r*r;ts=[[r*r,1],[1,4]]}
  else{let t1,t2;
    if(pat==='p'){const r1=ri(1,5);let r2;do{r2=ri(1,5)}while(r2===r1);t1=r1*r1;t2=r2*r2}
    else if(pat==='n'){t1=ri(1,5)**2;t2=-ri(1,9)}
    else if(pat==='z'){t1=ri(1,5)**2;t2=0}
    else{t1=-ri(1,9);do{t2=-ri(1,9)}while(t2===t1)}
    b=-a*(t1+t2);c=a*t1*t2;ts=[[t1,1],[t2,1]]}
  const st=quadSol(a,b,c,'t'),xs=[];let txt='';
  st.roots.forEach((q,i)=>{const T=M(`t = ${qs(q)}`);
    if(q[0]<0)txt+=`${T} : ${M(`${X2} = ${qs(q)}`)} est impossible (un carré n'est jamais négatif).<br>`;
    else if(q[0]===0){xs.push([0,1]);txt+=`${T} : ${M(`${X2} = 0`)} → ${M(`${X} = 0`)}<br>`}
    else{const rn=Math.round(Math.sqrt(q[0])),rd=Math.round(Math.sqrt(q[1]));xs.push([rn,rd],[-rn,rd]);txt+=`${T} : ${M(`${X2} = ${qs(q)}`)} → ${M(`${X} = ± √${qs(q)} = ± ${fq(rn,rd)}`)}<br>`}});
  const roots=uniqQ(xs);
  return mkSet(`Résous : ${EQ(polyE([[a,4],[b,2],[c,0]]))}`,roots,
    `1. On pose ${M(`t = ${X2}`)} avec ${M('t ≥ 0')}.<br>2. ${EQ(polyE([[a,2],[b,1],[c,0]],'t'))}<br>3. ${st.html}<br>4. On revient à ${X} :<br>${txt}5. ${setH(roots)}`,
    {negMsg:'Les valeurs de t sont négatives : x² = t est impossible, la réponse était ∅.',ver:x=>a*x**4+b*x*x+c})};
G.bc3=()=>{const v=pick([pick([1,4,9,16,25]),pick([1,4,9,16,25]),0,-pick([1,4,9])]);
  return {k:'mcq',p:`Pour une équation bicarrée, tu as posé ${M('t = <i>x</i><sup>2</sup>')} et trouvé ${M(`t = ${s(v)}`)}. Combien de solutions donne cette valeur de t pour ${X} ?`,ch:NB,ans:v>0?0:v===0?1:2,fixed:true,
    ex:v>0?`${M(`${X2} = ${v}`)} → ${M(`${X} = ± ${Math.sqrt(v)}`)} : <b>deux</b> solutions.`:v===0?`${M(`${X2} = 0`)} → ${M(`${X} = 0`)} : <b>une seule</b> solution.`:`${M(`${X2} = ${s(v)}`)} est impossible : <b>aucune</b> solution. Un carré n'est jamais négatif.`}};
G.bc4=()=>{const e=pick([2,2,3]),b=nz(-9,9),c=nz(-9,9),good=M(`t = <i>x</i><sup>${e}</sup>`);
  return mcq(`Quel changement de variable simplifie ${EQ(polyE([[1,2*e],[b,e],[c,0]]))} ?`,good,[M(`t = <i>x</i><sup>${2*e}</sup>`),M('t = <i>x</i>'),M(`t = <i>x</i><sup>${e+1}</sup>`)],
    `Les exposants sont ${2*e} et ${e}, et ${2*e} = 2 × ${e}. Avec ${good}, on a ${M(`<i>x</i><sup>${2*e}</sup> = t<sup>2</sup>`)} et on obtient ${EQ(polyE([[1,2],[b,1],[c,0]],'t'))} : une équation du second degré.`)};
G.dg1=()=>{const p=nz(-6,6);let q;do{q=nz(-6,6)}while(q===p);const a=pick([1,1,2]),b=-a*(p+q),c=a*p*q,st=quadSol(a,b,c),roots=[[0,1],...st.roots];
  return mkSet(`Résous : ${EQ(polyE([[a,3],[b,2],[c,1]]))}`,roots,
    `1. On met ${X} en évidence : ${EQ(`${X}(${P(a,b,c)})`)}<br>2. Produit nul : ${M(`${X} = 0`)} ou ${EQ(P(a,b,c))}<br>3. Pour le trinôme :<br>${st.html}<br>4. ${setH(roots)}<br><b>Piège :</b> ne divise pas par ${X}, tu perdrais la solution 0 !`,{ver:x=>a*x**3+b*x*x+c*x})};
G.dg2=()=>{if(Math.random()<.5){const k=ri(2,4),m=ri(2,4),n=nz(-9,9),p=nz(-8,8),roots=uniqQ([[0,1],frQ(-n,m),[p,1]]);
    return mkSet(`Résous : ${EQ(`${k}${X}(${L(m,n)})(${P(1,-p,0)})`)}`,roots,
      `Produit nul : un des facteurs vaut 0 (le ${k} ne vaut jamais 0).<br>${M(`${X} = 0`)}<br>${EQ(L(m,n))} → ${M(`${X} = ${fq(-n,m)}`)}<br>${EQ(P(1,-p,0))} → ${EQ(`${X}(${L(1,-p)})`)} → ${M(`${X} = 0`)} ou ${M(`${X} = ${s(p)}`)}<br>${setH(roots)}`,
      {ver:x=>k*x*(m*x+n)*(x*x-p*x)})}
  const r=nz(-6,6),p=nz(-6,6);let q;do{q=nz(-6,6)}while(q===p);const st=quadSol(1,-(p+q),p*q),roots=uniqQ([[r,1],...st.roots]);
  return mkSet(`Résous : ${EQ(`(${L(1,-r)})(${P(1,-(p+q),p*q)})`)}`,roots,
    `Produit nul :<br>${EQ(L(1,-r))} → ${M(`${X} = ${s(r)}`)}<br>${EQ(P(1,-(p+q),p*q))} :<br>${st.html}<br>${setH(roots)}`,{ver:x=>(x-r)*(x*x-(p+q)*x+p*q)})};
G.dg3=()=>{const cubes=[-27,-8,-1,1,8,27];const t1=pick(cubes);let t2;do{t2=pick(cubes)}while(t2===t1);const b=-(t1+t2),c=t1*t2,st=quadSol(1,b,c,'t'),cb=t=>Math.round(Math.cbrt(t)),roots=[cb(t1),cb(t2)];
  return mkSet(`Résous : ${EQ(polyE([[1,6],[b,3],[c,0]]))}`,roots,
    `1. On pose ${M(`t = ${X}<sup>3</sup>`)} : ${M(`${X}<sup>6</sup> = t<sup>2</sup>`)}.<br>2. ${EQ(polyE([[1,2],[b,1],[c,0]],'t'))}<br>3. ${st.html}<br>4. ${M(`${X}<sup>3</sup> = ${s(t1)}`)} → ${M(`${X} = ${s(cb(t1))}`)} et ${M(`${X}<sup>3</sup> = ${s(t2)}`)} → ${M(`${X} = ${s(cb(t2))}`)}<br>${setH(roots)}<br><b>Attention :</b> ici t peut être négatif, car on sait calculer une racine cubique d'un nombre négatif (contrairement à la racine carrée).`,
    {ver:x=>x**6+b*x**3+c})};

/* Chasse à l'erreur : la copie d'un élève contient une seule ligne fausse */
G.hunt=()=>{let E;do{E=genPos()}while(!E.b||!E.c);const {a,b,c}=E,d=b*b-4*a*c,r=isqrt(d),x1=frQ(-b+r,2*a),x2=frQ(-b-r,2*a);
  const t=ri(0,5),sgn=n=>n<0?`(${n})`:String(n);
  const L=[
    `a = ${s(a)}, b = ${s(b)}, c = ${s(c)}`,
    M(`${D()} = ${pr(b)}<sup>2</sup> ${MI} 4 · ${pr(a)} · ${pr(c)}`),
    M(`${D()} = ${d}`),
    M(`${sub1} = ${frE(`${s(-b)} + ${r}`,2*a)} = ${fq(-b+r,2*a)}`),
    M(`${sub2} = ${frE(`${s(-b)} ${MI} ${r}`,2*a)} = ${fq(-b-r,2*a)}`),
    setH([x1,x2])];
  const why=[
    `Ligne 1 : le signe fait partie du coefficient. Ici <b>b = ${s(b)}</b>, pas ${s(-b)}.`,
    `Ligne 2 : la formule est ${M(`${D()} = b<sup>2</sup> ${MI} 4ac`)}, avec un <b>moins</b> devant 4ac, pas un plus.`,
    `Ligne 3 : l'addition est fausse. ${M(`${pr(b)}<sup>2</sup> ${MI} 4 · ${pr(a)} · ${pr(c)} = ${d}`)}.`,
    `Ligne 4 : la formule commence par <b>${MI}b</b> : ${M(`${sub1} = ${frE(`${MI}b + √${D()}`,'2a')}`)}. Ici ${MI}b = ${s(-b)}.`,
    `Ligne 5 : on divise par <b>2a</b> = ${2*a}, pas par a. Le dénominateur de la formule est 2a.`,
    `Ligne 6 : il y a <b>deux</b> solutions (${D()} &gt; 0), pas une seule.`];
  if(t===0)L[0]=`a = ${s(a)}, b = ${s(-b)}, c = ${s(c)}`;
  if(t===1)L[1]=M(`${D()} = ${pr(b)}<sup>2</sup> + 4 · ${pr(a)} · ${pr(c)}`);
  if(t===2){let w=d+pick([-6,-4,-2,2,4,6,8]);if(w===d)w=d+2;L[2]=M(`${D()} = ${w}`)}
  if(t===3)L[3]=M(`${sub1} = ${frE(`${s(b)} + ${r}`,2*a)} = ${fq(b+r,2*a)}`);
  if(t===4)L[4]=M(`${sub2} = ${frE(`${s(-b)} ${MI} ${r}`,a)} = ${fq(-b-r,a)}`);
  if(t===5)L[5]=setH([x1]);
  const lines=L.map((l,i)=>`<b>${i+1}.</b> ${l}`);
  return {k:'mcq',p:`Un élève a résolu ${EQ(P(a,b,c))}. <b>Une seule ligne</b> de sa copie est fausse. Laquelle ?`,ch:lines,ans:t,fixed:true,
    ex:`${why[t]}<br><br>La bonne résolution :<br>${chips(a,b,c)}<br>${deltaLines(a,b,c)}<br>${M(`${sub1} = ${fq(-b+r,2*a)}`)} et ${M(`${sub2} = ${fq(-b-r,2*a)}`)} → ${setH([x1,x2])}`}};
const W=[
  {id:'camp',name:'Camp de base',sub:'Les rappels indispensables',icon:'⛺',color:'#6cc24a',gens:['sq','dev','fact','mev','tf1']},
  {id:'foret',name:'Forêt des coefficients',sub:'Reconnaître a, b et c',icon:'🌲',color:'#38c48b',gens:['abc','abcMix','is2','form']},
  {id:'grottes',name:'Grottes incomplètes',sub:'Quand il manque un terme',icon:'🦇',color:'#a4adc2',gens:['xsq','axc','axbx','meth']},
  {id:'pont',name:'Pont du produit nul',sub:'La règle A · B = 0',icon:'🌉',color:'#d79a5c',gens:['pn1','pn2','pn3','pntf']},
  {id:'carres',name:'Source des carrés parfaits',sub:'Compléter le carré',icon:'♨️',color:'#f2b84b',gens:['cp1','cp2','cp3','cp4','cp4','cp5','cp5']},
  {id:'mine',name:'Mine du Δ',sub:'Le détecteur de solutions',icon:'💎',color:'#4fd8e0',gens:['dcalc','dnum','dnum2','derr']},
  {id:'circuit',name:'Circuit de la formule',sub:'Résoudre n’importe quelle équation',icon:'🏁',color:'#ff7a45',gens:['solve','solve','solve0','solveNeg','order','formula','x1','hunt']},
  {id:'vallee',name:'Vallée des paraboles',sub:'Voir les solutions sur un graphique',icon:'⛰️',color:'#7aa8ff',gens:['gcount','groots','gtf','gopen']},
  {id:'racines',name:'Atelier des racines',sub:'Somme, produit et factorisation',icon:'🛠️',color:'#e07bb0',gens:['sp1','sp2','sp3','sp4','sp5','spm','fa1','fa1','fa2','fa3']},
  {id:'fractions',name:'Marais des fractions',sub:'Conditions d’existence',icon:'🐸',color:'#7bd88f',gens:['fr1','fr2','fr3','fr3','fr4','fr5','fr6','fr7']},
  {id:'bicarrees',name:'Tour des bicarrées',sub:'Poser t = x² et monter en degré',icon:'🗼',color:'#8f9bff',gens:['bc1','bc2','bc2','bc3','bc4','dg1','dg2','dg3']},
  {id:'labo',name:'Labo infecté',sub:'Problèmes : le boss final',icon:'☣️',color:'#b97cff',gens:['pbBase','pbCar','pbFlare','pbFlare2','pbZomb','pbNum']}
];
const GEN_WORLD={};W.forEach((w,i)=>w.gens.forEach(g=>GEN_WORLD[g]=i));
function makeQ(g){const q=G[g]();q.g=g;q.w=GEN_WORLD[g];return q}
// PURE-END
