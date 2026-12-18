/* ===================== THÉORIE ===================== */
const wName=i=>W[i].name.replace('Δ',D());
const TH=[
 [ {t:'Vérifie ton équipement',h:()=>`<p>Avant de partir en mission, trois outils doivent être bien rangés dans ton inventaire. Le premier : <b>le carré</b>.</p>
   <div class="formula">${M(`(${MI}3)<sup>2</sup> = (${MI}3) · (${MI}3) = 9`)}</div>
   <div class="formula">${M(`${MI}3<sup>2</sup> = ${MI}(3 · 3) = ${MI}9`)}</div>
   <div class="box trap"><b class="lab">Piège</b>Sans parenthèses, le carré ne touche que le 3. Quand tu remplaces ${X} par un nombre négatif, mets <b>toujours</b> des parenthèses.</div>
   <div class="box tip"><b class="lab">À retenir</b>Un nombre au carré n'est <b>jamais négatif</b>. Ça servira beaucoup plus tard !</div>`},
   {t:'Les identités remarquables',h:()=>`<p>Trois « recettes de craft » à connaître par cœur :</p>
   <div class="formula">${M('(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')}<br>${M(`(a ${MI} b)<sup>2</sup> = a<sup>2</sup> ${MI} 2ab + b<sup>2</sup>`)}<br>${M(`(a ${MI} b)(a + b) = a<sup>2</sup> ${MI} b<sup>2</sup>`)}</div>
   <p>Exemple : ${M(`(${L(1,4)})<sup>2</sup> = ${X2} + 2 · 4 · ${X} + 16 = ${P(1,8,16)}`)}</p>
   <div class="box trap"><b class="lab">Piège</b>${M(`(${L(1,4)})<sup>2</sup>`)} n'est <b>pas</b> ${M(P(1,0,16))}. Le double produit ${M('2ab')} est obligatoire.</div>`},
   {t:'Mettre en évidence',h:()=>`<p>Quand un même facteur est présent dans tous les termes, on le « sort » devant une parenthèse, comme un objet commun à tous les coffres.</p>
   <div class="formula">${M(`${P(3,6,0)} = 3${X}(${L(1,2)})`)}</div>
   <p>Pour vérifier, on redistribue : ${M(`3${X} · ${X} = 3${X2}`)} et ${M(`3${X} · 2 = 6${X}`)}. C'est bon !</p>
   <div class="box tip"><b class="lab">Astuce</b>Cette technique est l'arme secrète pour les équations où il manque le nombre seul (monde 3).</div>`}
 ],
 [ {t:'C’est quoi, le second degré ?',h:()=>`<p>Une équation du second degré, c'est une équation qu'on peut écrire comme ceci :</p>
   <div class="formula">${M(`<span class="co-a">a</span>${X2} + <span class="co-b">b</span>${X} + <span class="co-c">c</span> = 0`)}</div>
   <p>avec <b>a ≠ 0</b>. Le ${X2} est le boss de l'équation : s'il n'y en a pas, ce n'est pas le second degré.</p>
   <div class="box tip"><b class="lab">Le vocabulaire</b><span class="co-a">a</span> est le nombre devant ${X2}, <span class="co-b">b</span> le nombre devant ${X} et <span class="co-c">c</span> le nombre seul.</div>`},
   {t:'Repérer a, b et c',h:()=>`<div class="formula">${EQ(P(2,-5,3))}</div>
   <p style="text-align:center">${chips(2,-5,3)}</p>
   <div class="box trap"><b class="lab">Piège</b>Le signe fait partie du nombre ! Ici b vaut ${MI}5, pas 5.</div>
   <p>Si le ${X2} est seul, a vaut 1 : ${EQ(P(1,4,-1))} donne a = 1. Avec ${M(`${MI}${X2}`)}, a = ${MI}1.</p>
   <p>Si un terme manque, son coefficient vaut 0 : ${EQ(P(1,0,-9))} donne <b>b = 0</b>.</p>`},
   {t:'Remettre de l’ordre',h:()=>`<p>Parfois l'équation est en désordre :</p>
   <div class="formula">${EQ(poly([[7,0],[-1,2],[4,1]]))}<br>↓<br>${EQ(P(-1,4,7))}</div>
   <p>On range : d'abord ${X2}, puis ${X}, puis le nombre seul. Donc a = ${MI}1, b = 4, c = 7.</p>
   <p>Et s'il y a quelque chose à droite du « = », on ramène tout à gauche. Un terme qui change de côté <b>change de signe</b> :</p>
   <div class="formula">${EQ(X2,L(3,-2))}<br>↓<br>${EQ(P(1,-3,2))}</div>`}
 ],
 [ {t:'Il manque b : isole x²',h:()=>`<p>Quand il n'y a <b>pas de terme en ${X}</b> (b = 0), pas besoin de formule !</p>
   <ol class="steps"><li>${EQ(P(2,0,-18))}</li><li>On isole : ${M(`2${X2} = 18`)}</li><li>On divise par 2 : ${M(`${X2} = 9`)}</li><li>${M(`${X} = 3`)} ou ${M(`${X} = ${MI}3`)}</li></ol>
   <div class="box trap"><b class="lab">Piège</b>N'oublie pas la solution négative : ${M(`(${MI}3)<sup>2</sup> = 9`)} aussi ! ${setH([-3,3])}</div>`},
   {t:'Les cas spéciaux',h:()=>`<p>Si ${X2} doit être égal à un nombre <b>négatif</b>, c'est impossible : un carré n'est jamais négatif.</p>
   <div class="formula">${EQ(X2,`${MI}4`)} → ${setH([])}</div>
   <p>Le symbole <b>∅</b> veut dire « ensemble vide » : aucune solution. Tu as une touche ∅ sur le clavier de l'appli.</p>
   <div class="formula">${EQ(X2,'0')} → ${setH([0])}</div>`},
   {t:'Il manque c : mets x en évidence',h:()=>`<p>Quand il n'y a <b>pas de nombre seul</b> (c = 0), ${X} est dans chaque terme : on le sort.</p>
   <ol class="steps"><li>${EQ(P(1,-5,0))}</li><li>${EQ(`${X}(${L(1,-5)})`)}</li><li>${M(`${X} = 0`)} ou ${M(`${L(1,-5)} = 0`)}</li><li>${setH([0,5])}</li></ol>
   <div class="box trap"><b class="lab">Piège</b>Ne divise <b>jamais</b> par ${X} : tu perdrais la solution 0 !</div>`}
 ],
 [ {t:'La règle d’or',h:()=>`<div class="formula">Si ${M('A · B = 0')}<br>alors ${M('A = 0')} ou ${M('B = 0')}</div>
   <p>Pour qu'une multiplication donne 0, il faut qu'au moins un des facteurs vaille 0. Si tu fais ${M('7 · ? = 0')}, le « ? » vaut forcément 0.</p>
   <p>C'est la clé de presque toutes les équations du second degré : on essaie d'écrire l'équation comme un <b>produit égal à 0</b>.</p>`},
   {t:'En action',h:()=>`<ol class="steps"><li>${EQ(`(${L(1,-3)})(${L(1,5)})`)}</li><li>${M(`${L(1,-3)} = 0`)} ou ${M(`${L(1,5)} = 0`)}</li><li>${M(`${X} = 3`)} ou ${M(`${X} = ${MI}5`)}</li><li>${setH([3,-5])}</li></ol>
   <div class="box tip"><b class="lab">Astuce</b>Avec ${M(`(${X} ${MI} 3)`)}, la solution est 3 ; avec ${M(`(${X} + 5)`)}, c'est ${MI}5. On prend le <b>signe inverse</b>.</div>
   <p>Avec un nombre devant ${X} : ${M(`${L(2,-6)} = 0`)} → ${M(`2${X} = 6`)} → ${M(`${X} = 3`)}.</p>`},
   {t:'Attention au zéro',h:()=>`<div class="box trap"><b class="lab">Piège classique</b>${EQ(`(${L(1,-2)})(${L(1,1)})`,'6')}<br>On ne peut <b>pas</b> écrire « ${M(`${L(1,-2)} = 6`)} ou ${M(`${L(1,1)} = 6`)} ».</div>
   <p>La règle marche <b>uniquement avec 0</b>. Ici il faut développer, ramener le 6 à gauche, puis résoudre avec ${D()} (le monde suivant).</p>`}
 ],
 [ {t:'Discriminant ou réalisant ?',h:()=>`<p>Ton prof dit peut-être <b>discriminant</b> (symbole <b>Δ</b>, « delta ») ou <b>réalisant</b> (symbole <b>ρ</b>, « rhô »). C'est <b>exactement le même nombre</b>, seul le nom change d'un livre à l'autre.</p>
   <p>Choisis le symbole utilisé en classe (tu pourras le changer dans ton profil) :</p>
   <div class="symbtn"><button class="btn ghost ${SYM==='Δ'?'on':''}" data-a="setsym" data-v="Δ">Δ discriminant</button><button class="btn ghost ${SYM==='ρ'?'on':''}" data-a="setsym" data-v="ρ">ρ réalisant</button></div>`},
   {t:`Le détecteur ${D()}`,h:()=>`<div class="formula">${M(`${D()} = b<sup>2</sup> ${MI} 4ac`)}</div>
   <p>${D()}, c'est un détecteur de minerai : il te dit <b>combien de solutions</b> il y a, avant même de les chercher.</p>
   <p>Exemple : ${EQ(P(2,-3,-5))} ${chips(2,-3,-5)}</p>
   <div class="formula" style="font-size:20px">${M(`${D()} = (${MI}3)<sup>2</sup> ${MI} 4 · 2 · (${MI}5)`)}<br>${M(`${D()} = 9 + 40 = 49`)}</div>
   <div class="box tip"><b class="lab">Astuce</b>Mets toujours les nombres négatifs entre parenthèses. ${M(`${MI}4 · 2 · (${MI}5) = +40`)} : moins fois moins donne plus.</div>`},
   {t:'Le verdict',h:()=>`<div class="verdicts"><div class="verdict"><span class="pill p2">${D()} &gt; 0</span> 2 solutions</div><div class="verdict"><span class="pill p1">${D()} = 0</span> 1 seule solution</div><div class="verdict"><span class="pill p0">${D()} &lt; 0</span> aucune solution, S = ∅</div></div>
   <p>Joue avec les curseurs : change a, b et c et regarde le détecteur réagir.</p>`,w:true}
 ],
 [ {t:'La formule',h:()=>`<p>Quand ${D()} ≥ 0, cette formule donne les solutions de <b>n'importe quelle</b> équation du second degré :</p>
   <div class="formula">${M(`${X} = ${frE(`${MI}b ± √${D()}`,'2a')}`)}</div>
   <p>Le <b>±</b> veut dire : on fait deux tours de piste. Un tour avec <b>+</b> (ça donne ${X}<sub>1</sub>), un tour avec <b>${MI}</b> (ça donne ${X}<sub>2</sub>).</p>
   <div class="box trap"><b class="lab">Piège</b>La grande barre de fraction passe sous <b>tout</b> le haut : on divise ${M(`${MI}b ± √${D()}`)} en entier par 2a.</div>`},
   {t:'Un tour complet',h:()=>`<div class="formula">${EQ(P(1,-1,-6))}</div>
   <ol class="steps"><li>${chips(1,-1,-6)}</li><li>${M(`${D()} = (${MI}1)<sup>2</sup> ${MI} 4 · 1 · (${MI}6) = 1 + 24 = 25`)}</li><li>${D()} &gt; 0 : deux solutions. ${M(`√25 = 5`)}</li><li>${M(`${X}<sub>1</sub> = ${frE('1 + 5','2')} = 3`)} et ${M(`${X}<sub>2</sub> = ${frE(`1 ${MI} 5`,'2')} = ${MI}2`)}</li><li>${setH([-2,3])}</li></ol>`},
   {t:'Les cas particuliers',h:()=>`<p>Si <b>${D()} = 0</b>, le ± ne change rien : une seule solution ${M(`${X} = ${frE(`${MI}b`,'2a')}`)}.</p>
   <p>Si <b>${D()} &lt; 0</b>, stop ! Pas de racine d'un nombre négatif : ${setH([])}.</p>
   <div class="box tip"><b class="lab">Le replay</b>Pour vérifier une solution, remplace ${X} dans l'équation. Avec 3 : ${M(`3<sup>2</sup> ${MI} 3 ${MI} 6 = 0`)} ✔ La solution est bonne.</div>`}
 ],
 [ {t:'Une équation, une parabole',h:()=>`<p>Si tu dessines ${M(`y = a${X2} + b${X} + c`)}, tu obtiens une courbe en U : une <b>parabole</b>.</p>
   <p>Les solutions de ${M(`a${X2} + b${X} + c = 0`)} sont les endroits où la parabole <b>touche l'axe des ${X}</b> (là où y = 0). Les points jaunes sur le graphique.</p>
   <p>Bouge les curseurs et regarde les points apparaître ou disparaître.</p>`,w:true},
   {t:'Lire un graphique',h:()=>`<div class="verdicts"><div class="verdict"><span class="pill p2">2 points</span> ${D()} &gt; 0, deux solutions</div><div class="verdict"><span class="pill p1">1 point</span> ${D()} = 0, le sommet est sur l'axe</div><div class="verdict"><span class="pill p0">0 point</span> ${D()} &lt; 0, la courbe passe au-dessus ou en dessous</div></div>
   <p>Et le sens ? Il dépend seulement du signe de <b>a</b> : si a &gt; 0, la parabole est ouverte vers le haut (∪, un sourire) ; si a &lt; 0, vers le bas (∩).</p>`}
 ],
 [ {t:'La méthode du boss',h:()=>`<p>Un problème, c'est une équation déguisée en histoire. Quatre étapes pour la démasquer :</p>
   <ol class="steps"><li>Choisis l'inconnue : « ${X} = … ».</li><li>Traduis l'énoncé en équation.</li><li>Résous (avec ${D()} si besoin).</li><li>Vérifie que la réponse a du sens : une longueur ou un temps négatif, ça n'existe pas !</li></ol>`},
   {t:'Exemple : la base',h:()=>`<p>Une base rectangulaire a une longueur de 3 blocs de plus que sa largeur. Elle couvre 40 blocs. Quelle est sa largeur ?</p>
   <ol class="steps"><li>${X} = largeur, longueur = ${M(L(1,3))}</li><li>${M(`${X}(${L(1,3)}) = 40`)} → ${EQ(P(1,3,-40))}</li><li>${M(`${D()} = 9 + 160 = 169`)}, ${M('√169 = 13')} → ${M(`${X} = 5`)} ou ${M(`${X} = ${MI}8`)}</li><li>${MI}8 est impossible pour une largeur : <b>5 blocs</b>.</li></ol>`}
 ]
];

