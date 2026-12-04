
import abcjs from 'abcjs';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header>
    <h1>ABCjs Music Studio</h1>
    <p>Write music using ABC notation.</p>
  </header>

  <main>
    <section class="editor">
      <h2>ABC Notation</h2>

      <textarea id="abc-editor" spellcheck="false">
X:1
T:My First Tune
C:My Music Studio
M:4/4
L:1/8
K:C
C D E F | G A B c |
c B A G | F E D C |
      </textarea>

      <div class="controls">
        <button id="render">Render Music</button>
        <button id="play">Play</button>
        <button id="stop">Stop</button>
        <button id="midi">Download MIDI</button>
      </div>
    </section>

    <section class="sheet">
      <h2>Sheet Music</h2>
      <div id="paper"></div>
    </section>
  </main>
`;

const editor = document.querySelector('#abc-editor');
const paper = document.querySelector('#paper');

let visualObj = null;
let synth = null;

function renderMusic() {
  stopMusic();

  visualObj = abcjs.renderAbc(
    paper,
    editor.value,
    {
      responsive: 'resize',
      staffwidth: 740,
      paddingtop: 15,
      paddingbottom: 15
    }
  )[0];
}

async function playMusic() {
  if (!visualObj) {
    renderMusic();
  }

  stopMusic();

  synth = new abcjs.synth.CreateSynth();

  try {
    await synth.init({
      visualObj: visualObj
    });

    await synth.prime();

    await synth.start();
  } catch (error) {
    console.error('Playback error:', error);
    alert('Could not play the music. Check the browser console.');
  }
}

function stopMusic() {
  if (synth) {
    synth.stop();
    synth = null;
  }
}

function downloadMidi() {
  // abcjs builds the MIDI file itself; 'binary' returns one Uint8Array per tune (X: block)
  const files = abcjs.synth.getMidiFile(editor.value, { midiOutputType: 'binary' });
  const titleMatch = editor.value.match(/^T:\s*(.+)$/m);
  const base = (titleMatch ? titleMatch[1] : 'lied')
    .trim().toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  files.forEach((bytes, i) => {
    const blob = new Blob([bytes], { type: 'audio/midi' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = files.length > 1 ? `${base}-${i + 1}.mid` : `${base}.mid`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

document.querySelector('#render')
  .addEventListener('click', renderMusic);

document.querySelector('#play')
  .addEventListener('click', playMusic);

document.querySelector('#stop')
  .addEventListener('click', stopMusic);

document.querySelector('#midi')
  .addEventListener('click', downloadMidi);

editor.addEventListener('input', renderMusic);

// Initial rendering
renderMusic();
