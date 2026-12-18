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
  }
}
console.log(parseNum('−3/2'), parseNum('1,5'), parseNum('-0,5'), parseNum('abc'));
console.log('erreurs :', errs);
process.exit(errs ? 1 : 0);
