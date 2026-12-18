// Vérifie les générateurs d'exercices : 3000 tirages par type, réponses cohérentes, aucun NaN/undefined.
// Usage : node tests/math.test.js   (après node tools/build.js)
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const pure = html.split('// PURE-START')[1].split('// PURE-END')[0];
eval(pure + `global.G=G;global.W=W;global.makeQ=makeQ;global.checkAnswer=checkAnswer;global.parseNum=parseNum;`);
let errs = 0;
const bad = (g, m, q) => { if (errs++ < 15) console.log('ERR', g, m, q && JSON.stringify(q).slice(0, 300)); };
for (const g in G) {
  for (let i = 0; i < 3000; i++) {
    let q;
    try { q = makeQ(g); } catch (e) { bad(g, 'throw ' + e.message); break; }
    if (/undefined|NaN|Infinity|\[object/.test(JSON.stringify(q))) bad(g, 'bad token', q);
    if (q.k === 'mcq') {
      if (q.ch.length < 2 || q.ans < 0 || q.ans >= q.ch.length) bad(g, 'mcq', q);
      if (new Set(q.ch).size !== q.ch.length) bad(g, 'dup choice', q);
    }
    if (q.k === 'num' && typeof q.ans !== 'number') bad(g, 'num', q);
    if (q.k === 'set') {
      if (q.meta) {
        const { a, b, c } = q.meta;
        for (const x of q.ans) if (Math.abs(a * x * x + b * x + c) > 1e-6) bad(g, 'root wrong', q);
        const d = b * b - 4 * a * c, n = d > 0 ? 2 : d === 0 ? 1 : 0;
        if (new Set(q.ans.map(v => v.toFixed(9))).size !== n) bad(g, 'count', q);
      }
      const typed = q.ans.length ? q.ans.map(String).join(';') : '∅';
      if (!checkAnswer(q, typed)) bad(g, 'self-check fail ' + typed, q);
    }
    if (q.k === 'num' && !checkAnswer(q, String(q.ans))) bad(g, 'num self', q);
    if (q.k === 'set' && q.ver) {
      // chaque solution annoncée annule l'équation, et aucune autre fraction simple n'est solution
      for (const x of q.ans) { const r = q.ver(x); if (!(Math.abs(r) < 1e-9 + 1e-13 * Math.abs(x) ** 6)) bad(g, 'ver: ' + x + ' donne ' + r, q); }
      for (let d = 1; d <= 6; d++) for (let n = -30 * d; n <= 30 * d; n++) {
        const x = n / d; if (q.ans.some(v => Math.abs(v - x) < 1e-9)) continue;
        const r = q.ver(x); if (Number.isFinite(r) && Math.abs(r) < 1e-9 + 1e-15 * Math.abs(x) ** 6) { bad(g, 'ver: solution oubliée ' + x, q); n = 1e9; d = 7; }
      }
    }
  }
}
console.log(parseNum('−3/2'), parseNum('1,5'), parseNum('-0,5'), parseNum('abc'));
const strip = h => h.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<');
if (process.argv[2] === 'samples') for (const g of ['cp1','cp2','cp3','cp4','cp5','sp1','sp2','sp3','sp4','sp5','spm','fa1','fa2','fa3','fr1','fr2','fr3','fr4','fr5','fr6','fr7','bc1','bc2','bc3','bc4','dg1','dg2','dg3','hunt']) {
  const q = makeQ(g); console.log('\n== ' + g + ' [' + q.k + ']\n' + strip(q.p) + '\n-> ' + (q.k === 'mcq' ? strip(q.ch[q.ans]) : q.k === 'order' ? '(ordre)' : strip(q.ansH)) + '\n' + strip(q.ex).slice(0, 700)); }
console.log('erreurs :', errs);
process.exit(errs ? 1 : 0);
