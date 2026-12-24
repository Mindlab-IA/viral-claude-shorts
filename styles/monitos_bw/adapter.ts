// Monitos minimalistas black & white: HyperFrames (one canvas + GSAP). Same interface as every other style.
//   build(video): writes project/index.html + monitos.ts (the pieces) and the video's visuals.ts, stripped to .js with esbuild
//   It reuses the tools installed in styles/flat2d (HyperFrames, GSAP, esbuild): there is nothing extra to install.
//   It has its own project/ and preview port, so it never touches the preview of a flat2d video.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import type { Adapter, Plan, Words } from '../../core/types.ts';

const HERE = import.meta.dirname, PROJ = path.join(HERE, 'project'), FLAT = path.join(HERE, '..', 'flat2d'), PORT = 3006;
const WIN = process.platform === 'win32', HF = path.join(FLAT, 'node_modules', '.bin', WIN ? 'hyperframes.cmd' : 'hyperframes');
const hf = (args: string[], o: object = {}) => spawnSync(WIN ? `"${HF}"` : HF, args, { cwd: HERE, encoding: 'utf8', maxBuffer: 1 << 26, shell: WIN, ...o });
const esc = (s: unknown) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const toJs = (file: string): string => {
  const { transformSync } = createRequire(path.join(FLAT, 'package.json'))('esbuild');
  return transformSync(fs.readFileSync(file, 'utf8'), { loader: 'ts', target: 'es2022', sourcefile: path.basename(file) }).code;
};
// state of the background preview server for project/ (null if it isn't running)
const previewStatus = (): { port: number } | null => {
  const r = hf(['preview', 'project', '--status', '--json']);
  try { const s = JSON.parse(r.stdout.slice(r.stdout.indexOf('{'))).result; return s?.state === 'running' ? s : null; } catch { return null; }
};

const adapter: Adapter = {
  engine: 'HyperFrames (canvas + GSAP)',
  cutsOptional: true,   // una sola toma o con cortes: las dos valen, la revisión final no lo marca como error
  build(v) {
    if (!fs.existsSync(HF)) throw new Error('monitos_bw uses the tools of flat2d and they are not installed: run `npm install` inside styles/flat2d');
    const E: Plan = JSON.parse(fs.readFileSync(path.join(v, 'scenes.json'), 'utf8')), wf = path.join(v, 'words.json');
    const P: Words = fs.existsSync(wf) ? JSON.parse(fs.readFileSync(wf, 'utf8')) : { duration: E.duration, words: [] };   // no voice: a silent animation
    fs.mkdirSync(PROJ, { recursive: true });
    fs.copyFileSync(path.join(FLAT, 'node_modules', 'gsap', 'dist', 'gsap.min.js'), path.join(PROJ, 'gsap.min.js'));
    fs.writeFileSync(path.join(PROJ, 'monitos.js'), toJs(path.join(HERE, 'monitos.ts')));
    fs.writeFileSync(path.join(PROJ, 'visuals.js'), toJs(path.join(v, 'visuals.ts')));
    fs.rmSync(path.join(PROJ, 'assets'), { recursive: true, force: true });
    if (fs.existsSync(path.join(v, 'assets'))) fs.cpSync(path.join(v, 'assets'), path.join(PROJ, 'assets'), { recursive: true });
    // Montserrat comes with shorts-ia-pro (kit-pro/); without it, the system's sans-serif
    const font = path.join(HERE, '..', '..', 'kit-pro', 'kit', 'overlay', 'Montserrat.ttf'), hasFont = fs.existsSync(font);
    if (hasFont) fs.copyFileSync(font, path.join(PROJ, 'montserrat.ttf'));
    const voice = ['mix.wav', 'audio.wav'].find((f) => fs.existsSync(path.join(v, f)));
    fs.rmSync(path.join(PROJ, 'voice.wav'), { force: true });   // never the voice of another video
    if (voice) fs.copyFileSync(path.join(v, voice), path.join(PROJ, 'voice.wav'));   // to hear it in the preview; the final render remixes it
    const D = E.duration.toFixed(3);
    fs.writeFileSync(path.join(PROJ, 'index.html'), `<!doctype html>
<html lang="${esc(P.language || 'es')}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${esc(path.basename(v))} (monitos)</title>
    <script src="gsap.min.js"></script>
    <style>
      ${hasFont ? '@font-face { font-family: MN; src: url("montserrat.ttf"); font-weight: 100 900; }' : '@font-face { font-family: MN; src: local("Arial Bold"), local("Helvetica Neue Bold"), local("DejaVu Sans Bold"); }'}
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #020202; }
      #monitos { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${D}" data-width="1080" data-height="1920">
      <canvas id="monitos" width="1080" height="1920"></canvas>
${voice ? `      <audio id="voice" src="voice.wav" data-start="0" data-duration="${D}" data-track-index="9"></audio>` : ''}
    </div>
    <script>
      const SCENES = ${JSON.stringify(E)};
      const WORDS = ${JSON.stringify(P.words)};
    </script>
    <script src="monitos.js"></script>
    <script src="visuals.js"></script>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines.main = MN.monta();
    </script>
  </body>
</html>
`);
    return path.join(PROJ, 'index.html');
  },
  async frames(v, times, dir) {
    const tmp = path.join(dir, '_hf'); fs.rmSync(tmp, { recursive: true, force: true });
    const r = hf(['snapshot', 'project', '--at', times.join(','), '--no-end', '--output', WIN ? `"${tmp}"` : tmp]);
    if (r.status !== 0) throw new Error('snapshot failed:\n' + r.stdout + r.stderr);
    const pngs = fs.readdirSync(tmp).filter((f) => f.endsWith('.png')).sort();
    return pngs.map((f, i) => { const o = path.join(dir, `p${String(i + 1).padStart(2, '0')}.png`); fs.renameSync(path.join(tmp, f), o); return o; });
  },
  video(v) {
    const out = path.join(v, 'render', 'silent.mp4'); fs.mkdirSync(path.dirname(out), { recursive: true });
    const r = hf(['render', 'project', '--output', WIN ? `"${out}"` : out, '--fps', String(JSON.parse(fs.readFileSync(path.join(v, 'scenes.json'), 'utf8')).fps || 30), '--quality', 'high'], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('the render failed');
    return out;
  },
  texts() {
    console.log('\nTEXT: this style draws its few words on the canvas, so there is nothing to measure: check them in the storyboard');
    return null;
  },
  preview(v) {
    adapter.build(v);
    const running = previewStatus();
    if (running) return { url: `http://localhost:${running.port}`, started: false };
    const r = hf(['preview', 'project', '--background', '--port', String(PORT)]);
    if (r.status !== 0) throw new Error('the preview did not start:\n' + r.stdout + r.stderr);
    const port = previewStatus()?.port ?? PORT;
    return { url: `http://localhost:${port}`, started: true, note: port === PORT ? undefined : `port ${PORT} was busy (another program is using it), so the preview opened on ${port} instead` };
  },
  stopPreview() { hf(['preview', 'project', '--stop']); },
};
export default adapter;
