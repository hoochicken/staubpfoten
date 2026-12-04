// Convert ABC files to MIDI with abcjs.
// Usage (in the container):  node scripts/abc2midi.mjs notes/kadettenlied.js [more files...]
// Writes midi/<name>.mid (one file per X: tune; suffix -2, -3 ... if a file has several).
import abcjs from 'abcjs';
import fs from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: node scripts/abc2midi.mjs <file.abc|file.js> [...]');
  process.exit(1);
}

fs.mkdirSync('midi', { recursive: true });

for (const file of files) {
  const abc = fs.readFileSync(file, 'utf8');
  const tunes = abcjs.synth.getMidiFile(abc, { midiOutputType: 'binary' });
  const base = path.basename(file).replace(/(\.abs)?\.(js|abc)$/i, '');
  tunes.forEach((bytes, i) => {
    const out = path.join('midi', tunes.length > 1 ? `${base}-${i + 1}.mid` : `${base}.mid`);
    fs.writeFileSync(out, Buffer.from(bytes));
    console.log(`${file} -> ${out}`);
  });
}
