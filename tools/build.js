// Assemble index.html à partir des morceaux de src/ (ordre important).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const parts = ['head.html', 'pure.js', 'theory.js', 'capy.js', 'extras.js', 'ui.js'];
const out = parts.map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('');
fs.writeFileSync(path.join(root, 'index.html'), out);
console.log('index.html écrit (' + Buffer.byteLength(out) + ' octets)');
