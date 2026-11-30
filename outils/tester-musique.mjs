/* =====================================================================
   TEST de la musique : js/musique.js, sources/musique.html, pupitre-musique.html, reglages.html › Musiques.

   Fabrique de courts fichiers WAV dans un dossier temporaire (rien n'est écrit dans l'overlay), les donne à la
   source comme si elles venaient de mes-reglages.js (window.MES_REGLAGES, injecté avant la page), et vérifie :
   ordre / hasard, musique désactivée sautée, fichier manquant sauté, ordres du pupitre (couper, relancer,
   suivante, couper une musique), reprise après une actualisation, pause quand OBS quitte la scène,
   musique coupée dans les réglages, fausse musique de ?test=1, la page du pupitre, la section Musiques des réglages.
   Capture : CAPTURES=<dossier> (la scène Cam seule avec la source Musique par-dessus, le pupitre, les réglages).

   Lecteur et pupitre COMMUNS (_modele/) : le test passe sur chaque overlay (plaque posée sur un cadre chez
   Mordethrhedan, plaque libre ailleurs), et vérifie aussi que reglages.html relève la durée de chaque musique.
   Utilisation (racine du dépôt) :   node outils/tester-musique.mjs [overlay…]   (sans nom : les 4)
   Nécessite : Microsoft Edge (ou NAVIGATEUR=<chemin d'un Chromium>).
   ===================================================================== */
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DEPOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dossiers = process.argv.slice(2).length ? process.argv.slice(2) : ['ambries', 'johnvongurt', 'mordethrhedan', 'patagrain'];
let RACINE = '', ID = '', ETAT = '', SOURCE = '';
const CAPTURES_RACINE = process.env.CAPTURES || '';
let CAPTURES = '';
const attendre = ms => new Promise(r => setTimeout(r, ms));

// ---------- Des WAV de test (bip doux, durée au choix), dans un dossier temporaire ----------
const TMP = mkdtempSync(join(tmpdir(), 'overlay-test-musique-'));
function wav(nom, secondes, freq) {
  const taux = 8000, n = Math.round(taux * secondes), d = Buffer.alloc(44 + n * 2);
  d.write('RIFF', 0); d.writeUInt32LE(36 + n * 2, 4); d.write('WAVEfmt ', 8); d.writeUInt32LE(16, 16); d.writeUInt16LE(1, 20); d.writeUInt16LE(1, 22);
  d.writeUInt32LE(taux, 24); d.writeUInt32LE(taux * 2, 28); d.writeUInt16LE(2, 32); d.writeUInt16LE(16, 34); d.write('data', 36); d.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) d.writeInt16LE(Math.round(Math.sin(2 * Math.PI * freq * i / taux) * 2000), 44 + i * 2);
  const f = join(TMP, nom); writeFileSync(f, d); return f;
}
const A = wav('test-a.wav', 1.2, 440), B = wav('test-b.wav', 1.2, 550), Cc = wav('test-c.wav', 1.2, 660), LONG = wav('test-long.wav', 8, 330);
const piste = (f, titre, active = true) => ({ active, titre, auteur: 'Test', fichier: f });

// ---------- Edge piloté (même méthode que outils/capturer.mjs) ----------
const EDGE = [process.env.NAVIGATEUR, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe']
  .find(p => p && existsSync(p));
if (!EDGE) { console.error('Microsoft Edge introuvable.'); process.exit(1); }
const PORT = 9343;
const profil = mkdtempSync(join(tmpdir(), 'overlay-test-musique-profil-'));
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--allow-file-access-from-files',
  '--autoplay-policy=no-user-gesture-required', '--mute-audio',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
let cible;
for (let i = 0; i < 50 && !cible; i++) { await attendre(200); try { cible = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === 'page'); } catch {} }
if (!cible) { console.error('Impossible de piloter Edge.'); edge.kill(); process.exit(1); }
const ws = new WebSocket(cible.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0;
const attentes = new Map(), ecouteurs = [];
ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); } else ecouteurs.forEach(f => f(m)); });
const cdp = (method, params = {}) => new Promise((ok, ko) => { const n = ++id; attentes.set(n, m => m.error ? ko(new Error(m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluer = async expr => { const r = await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
const erreurs = [], journal = [];
ecouteurs.push(m => {
  if (m.method === 'Runtime.exceptionThrown') erreurs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled') journal.push(m.params.args.map(a => a.value ?? a.description ?? '').join(' '));
});
let script = null;
const url = (page, q = '') => pathToFileURL(join(RACINE, page)).href + q;
const joues = () => journal.filter(l => l.startsWith('[Musique] joue')).map(l => l.split(' ')[2]);
// Attend que la condition soit vraie (au plus max ms) : un premier chargement d'Edge peut être lent
const attendreQue = async (fn, max = 8000) => { const fin = Date.now() + max; while (Date.now() < fin && !(await fn())) await attendre(100); };
const nomCourt = f => f && f.split(/[\\/]/).pop();
const PLAQUE = `(() => { const g = document.querySelector('.mu-groupe'); return { visible: !!g && g.classList.contains('visible'),
  titre: (document.querySelector('.mu-titre') || {}).textContent || '', temps: (document.querySelector('.mu-temps') || {}).textContent || '' }; })()`;
const commander = o => evaluer(`Musique.commander(${JSON.stringify(o)}), true`);

// Ouvre une adresse ; musique = ce que mes-reglages.js donnerait (mesReglages : tout le fichier) ; le vrai mes-reglages.js
// d'un overlay (réglages perso de l'utilisateur, sur son disque) est ignoré : ses réglages ne faussent pas le test ; vider = mémoire du navigateur remise à zéro ;
// avant = du code lancé avant les scripts de la page
async function aller(adr, opts = {}) {
  if (script) await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: script });
  const src = `(() => { ${opts.vider !== false ? 'try { localStorage.clear(); } catch (e) {}' : ''}
    Object.defineProperty(window, 'MES_REGLAGES', { value: ${JSON.stringify(opts.mesReglages || (opts.musique ? { id: ID, musique: opts.musique } : { id: ID }))}, writable: false });
    ${opts.avant || ''} })()`;
  script = (await cdp('Page.addScriptToEvaluateOnNewDocument', { source: src })).identifier;
  erreurs.length = 0; journal.length = 0;
  const charge = new Promise(r => { const f = m => { if (m.method === 'Page.loadEventFired') { ecouteurs.splice(ecouteurs.indexOf(f), 1); r(); } }; ecouteurs.push(f); });
  await cdp('Page.navigate', { url: adr });
  await charge; await attendre(300);
}

let rates = 0;
async function scenario(nom, fn) {
  let ok = false, detail = '';
  try { const r = await fn(); ok = r === true; if (!ok) detail = typeof r === 'string' ? r : JSON.stringify(r); }
  catch (e) { detail = e.message; }
  if (erreurs.length) { ok = false; detail += ' | erreurs JS : ' + erreurs.join(' | '); }
  if (!ok) rates++;
  console.log(`  ${ok ? '✓' : '✗'} ${nom}${ok ? '' : `\n      ${detail}\n      journal : ${journal.slice(-8).join(' / ')}`}`);
}
for (const dossier of dossiers) {
RACINE = join(DEPOT, dossier);
ID = (/id:\s*"([^"]+)"/.exec(readFileSync(join(RACINE, 'config.js'), 'utf8')) || [])[1];
ETAT = `JSON.parse(localStorage.getItem('overlay-${ID}-musique-etat') || '{}')`;
SOURCE = url('sources/musique.html');
CAPTURES = CAPTURES_RACINE ? join(CAPTURES_RACINE, dossier) : '';
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });
console.log(`
=== ${dossier} ===
sources/musique.html`);

await scenario('Dans l\'ordre : la musique désactivée est sautée, la liste reboucle', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(A, 'Alpha'), piste(B, 'Bravo', false), piste(Cc, 'Charlie')] } });
  const p = await evaluer(PLAQUE);
  await attendreQue(() => joues().length >= 3);
  const j = joues().map(nomCourt);
  return (p.visible && p.titre === 'Alpha' && j.slice(0, 3).join(',') === 'test-a.wav,test-c.wav,test-a.wav') || { plaque: p, joues: j };
});
await scenario('Au hasard : les 3 premières sont 3 musiques différentes', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: true, liste: [piste(A, 'Alpha'), piste(B, 'Bravo'), piste(Cc, 'Charlie')] } });
  await attendreQue(() => joues().length >= 3);
  const j = joues().map(nomCourt).slice(0, 3);
  return (j.length === 3 && new Set(j).size === 3) || { joues: j };
});
await scenario('La musique avance vraiment, et la plaque affiche le temps', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue')] } });
  await attendre(1600);
  const t = await evaluer(`document.querySelector('audio') ? 0 : 0`);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  return (e.position > 0.8 && e.lecture === true && /^0:01 \/ 0:08$/.test(p.temps)) || { etat: e, plaque: p };
});
await scenario('Pupitre : couper (plaque cachée), relancer, suivante', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue'), piste(Cc, 'Charlie')] } });
  await attendre(800);
  await commander({ lecture: false }); await attendre(800);
  const coupee = await evaluer(ETAT), pc = await evaluer(PLAQUE);
  await commander({ lecture: true }); await attendre(800);
  const relancee = await evaluer(ETAT);
  await commander({ suivante: 1 }); await attendre(500);
  const apres = await evaluer(ETAT);
  return (coupee.lecture === false && !pc.visible && relancee.lecture === true && nomCourt(relancee.fichier) === 'test-long.wav'
    && nomCourt(apres.fichier) === 'test-c.wav') || { coupee, pc, relancee, apres };
});
await scenario('Pupitre : une musique coupée en direct est quittée tout de suite', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue'), piste(Cc, 'Charlie')] } });
  await attendre(600);
  await commander({ coupees: [LONG] }); await attendre(600);
  const e = await evaluer(ETAT);
  return nomCourt(e.fichier) === 'test-c.wav' || e;
});
await scenario('Un fichier introuvable est sauté', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(join(TMP, 'absent.mp3'), 'Absent'), piste(LONG, 'Longue')] } });
  await attendre(1200);
  const e = await evaluer(ETAT);
  return (nomCourt(e.fichier) === 'test-long.wav' && e.lecture) || e;
});
await scenario('Après une actualisation (réglage changé), elle reprend la même musique au même endroit', async () => {
  const musique = { actif: true, aleatoire: true, liste: [piste(LONG, 'Longue'), piste(A, 'Alpha'), piste(B, 'Bravo')] };
  await aller(SOURCE, { musique, avant: `localStorage.setItem('overlay-${ID}-musique-etat', JSON.stringify({ fichier: ${JSON.stringify(LONG)}, position: 3, lecture: true, maj: Date.now() }))` });
  await attendre(700);
  const e = await evaluer(ETAT);
  return (nomCourt(e.fichier) === 'test-long.wav' && e.position >= 3) || e;
});
await scenario('OBS quitte la scène : pause ; retour : reprise', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue')] } });
  await attendre(700);
  const avant = await evaluer(`(${ETAT}).position`);
  await evaluer(`dispatchEvent(new CustomEvent('obsSourceActiveChanged', { detail: { active: false } })), true`);
  await attendre(1500);                                            // 1,5 s hors de la scène : la musique ne doit pas avancer
  await evaluer(`dispatchEvent(new CustomEvent('obsSourceActiveChanged', { detail: { active: true } })), true`); await attendre(300);
  const e1 = await evaluer(ETAT); await attendre(700);
  const e2 = await evaluer(ETAT);
  // Reprise près de l'endroit quitté (pas 1,5 s plus loin), puis elle avance de nouveau
  return (e1.position - avant < 0.9 && e2.lecture === true && e2.position > e1.position + 0.3) || { avant, e1, e2 };
});
await scenario('Musique coupée dans les réglages : rien ne joue, pas de plaque', async () => {
  await aller(SOURCE, { musique: { actif: false, aleatoire: false, liste: [piste(LONG, 'Longue')] } });
  await attendre(800);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  return (!e.fichier && !p.visible) || { e, p };
});
await scenario('?test=1 sans musique : la fausse musique « Cristaux de minuit » s\'affiche', async () => {
  await aller(SOURCE + '?test=1', { musique: { actif: true, liste: [] } });
  await attendre(1300);
  const p = await evaluer(PLAQUE);
  return (p.visible && p.titre === 'Cristaux de minuit' && /^0:01 \/ 3:05$/.test(p.temps)) || p;
});
// Durée et position imposées au lecteur : window.__duree et window.__position (si définies) remplacent celles du fichier
const FAUX_TEMPS = `(() => { const P = HTMLMediaElement.prototype, d = Object.getOwnPropertyDescriptor(P, 'duration'), c = Object.getOwnPropertyDescriptor(P, 'currentTime');
  Object.defineProperty(P, 'duration', { configurable: true, get() { return window.__duree !== undefined ? window.__duree : d.get.call(this); } });
  Object.defineProperty(P, 'currentTime', { configurable: true, get() { return window.__position !== undefined ? window.__position : c.get.call(this); }, set(v) { c.set.call(this, v); } }); })();`;
await scenario('Durée « infinie » pour le navigateur (certains MP3 dans OBS) : le lecteur la calcule (0:08) et s\'en souvient', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue')] }, avant: FAUX_TEMPS + 'window.__duree = Infinity;' });
  await attendreQue(async () => /\/ 0:08$/.test((await evaluer(PLAQUE)).temps) && Math.round((await evaluer(ETAT)).duree) === 8, 5000);
  await attendre(300);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  const memoire = await evaluer(`JSON.parse(localStorage.getItem('overlay-${ID}-musique-durees') || '{}')`);
  return (/^0:0\d \/ 0:08$/.test(p.temps) && Math.round(e.duree) === 8 && Math.round(memoire[LONG]) === 8) || { etat: e, plaque: p, memoire };
});
await scenario('Durée impossible à trouver : « –:–– », jamais Infinity ni NaN', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(LONG, 'Longue')] },
    avant: FAUX_TEMPS + 'window.__duree = Infinity; window.fetch = () => Promise.reject(new Error("fichier illisible (test)"));' });
  await attendre(1300);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  return (/^0:0\d \/ –:––$/.test(p.temps) && e.duree === 0 && /illisible/.test(e.dureeNote || '')) || { etat: e, plaque: p };
});
await scenario('Durée impossible à calculer : retenue à la fin d\'une écoute complète, affichée dès la suivante', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [piste(A, 'Alpha')] },
    avant: FAUX_TEMPS + 'window.__duree = Infinity; window.fetch = () => Promise.reject(new Error("fichier illisible (test)"));' });
  await attendreQue(async () => /\/ 0:01$/.test((await evaluer(PLAQUE)).temps) && (await evaluer(ETAT)).duree > 1, 6000);
  await attendre(300);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  const memoire = await evaluer(`JSON.parse(localStorage.getItem('overlay-${ID}-musique-durees') || '{}')`);
  return (joues().length >= 2 && Math.abs(memoire[A] - 1.2) < 0.3 && /\/ 0:01$/.test(p.temps) && e.duree > 1) || { joues: joues().length, memoire, etat: e, plaque: p };
});
await scenario('Durée notée avec la musique (par reglages.html) : affichée dès la 1re écoute, même quand OBS ne la connaît pas', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [{ ...piste(LONG, 'Longue'), duree: 488 }] },
    avant: FAUX_TEMPS + 'window.__duree = Infinity; window.fetch = () => Promise.reject(new Error("fichier illisible (test)"));' });
  await attendre(700);
  const e = await evaluer(ETAT), p = await evaluer(PLAQUE);
  return (/\/ 8:08$/.test(p.temps) && e.duree === 488) || { etat: e, plaque: p };
});
await scenario('Le temps qui s\'élargit (1:50 → 9:39, chiffres de largeurs différentes) ne sort pas de la plaque et ne mange pas le titre', async () => {
  await aller(SOURCE, { musique: { actif: true, aleatoire: false, liste: [{ ...piste(LONG, 'Endless (ft. Emi Evans)'), auteur: 'Aragami 2' }] },
    avant: FAUX_TEMPS + 'window.__duree = 599; window.__position = 1;' });
  await attendre(800);
  const mesure = `(() => { const pl = document.querySelector('.mu-plaque').getBoundingClientRect(), t = document.querySelector('.mu-temps').getBoundingClientRect(),
    b = document.querySelector('.mu-plaque b'); return { temps: document.querySelector('.mu-temps').textContent, dansLaPlaque: t.right <= pl.right && b.getBoundingClientRect().right <= pl.right,
    titreEntier: b.scrollWidth <= b.clientWidth, gaucheTitre: Math.round(b.getBoundingClientRect().left) }; })()`;
  const res = [];
  for (const pos of [110, 351, 365, 579, 128]) {
    await evaluer(`window.__position = ${pos}, true`); await attendre(400); res.push(await evaluer(mesure));
    if (CAPTURES) {   // la plaque seule, à chaque temps
      const r = await evaluer(`(({ x, y, width, height }) => ({ x, y, width, height }))(document.querySelector('.mu-plaque').getBoundingClientRect())`);
      const { data } = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: r.x - 90, y: r.y - 20, width: r.width + 180, height: r.height + 40, scale: 1 } });
      writeFileSync(join(CAPTURES, `plaque-${pos}.png`), Buffer.from(data, 'base64'));
    }
  }
  return (res.every(r => r.dansLaPlaque && r.titreEntier) && new Set(res.map(r => r.gaucheTitre)).size <= 2) || res;
});

// ---------- La scène Cam seule avec la source Musique par-dessus (capture) ----------
if (CAPTURES) for (const scene of ['demarrage', 'pause', 'fin', 'cam-seule']) {
  const montage = join(TMP, 'montage.html');   // la scène, et la source Musique par-dessus, comme dans OBS
  writeFileSync(montage, `<!DOCTYPE html><body style="margin:0;background:#000">` + [url(`scenes/${scene}.html`, '?test=1'), url('sources/musique.html', '?test=1')]
    .map(u => `<iframe src="${u}" style="position:absolute;inset:0;width:1920px;height:1080px;border:0" allowtransparency="true"></iframe>`).join(''));
  await aller(pathToFileURL(montage).href, { musique: { actif: true, liste: [] } });
  await attendre(3000);
  const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(CAPTURES, `scene-${scene}-avec-musique.png`), Buffer.from(data, 'base64'));
}

// ---------- Le pupitre ----------
console.log('pupitre-musique.html');
await scenario('Le pupitre affiche la liste et écrit ses ordres', async () => {
  await aller(url('pupitre-musique.html'), { musique: { actif: true, aleatoire: true, volume: 0.5, liste: [piste(A, 'Alpha'), piste(B, 'Bravo', false), piste(Cc, 'Charlie')] } });
  await cdp('Emulation.setDeviceMetricsOverride', { width: 360, height: 640, deviceScaleFactor: 1, mobile: false });
  const n = await evaluer(`document.querySelectorAll('#liste li[data-i]').length`);
  await evaluer(`document.getElementById('lecture').click(); document.getElementById('aleatoire').click(); document.querySelector('#liste li[data-i="2"] .bascule').click(); true`);
  const p = await evaluer(`Musique.pupitre()`);
  const off = await evaluer(`[...document.querySelectorAll('#liste li.off')].map(li => li.dataset.i).join(',')`);
  if (CAPTURES) { await evaluer(`Musique.commander({ lecture: true }), true`); await attendre(600);
    const { data } = await cdp('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(CAPTURES, 'pupitre-musique.png'), Buffer.from(data, 'base64')); }
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  return (n === 3 && p.lecture === false && p.aleatoire === false && p.coupees.length === 1 && off === '1,2') || { n, p, off };
});

// ---------- reglages.html › Musiques ----------
console.log('reglages.html › Musiques');
const FAUX_DOSSIER = `window.showDirectoryPicker = async () => ({ kind: 'directory', name: '${dossier}',
  async queryPermission() { return 'granted'; }, async requestPermission() { return 'granted'; },
  async getFileHandle(n) { if (n !== 'config.js') throw new DOMException('absent', 'NotFoundError'); return { async getFile() { return new Blob([${JSON.stringify(readFileSync(join(RACINE, 'config.js'), 'utf8'))}]); } }; },
  async getDirectoryHandle(n) { if (n !== 'musiques') throw new DOMException('absent', 'NotFoundError');
    return { async *entries() { for (const f of ['b_deuxieme.mp3', 'a-premiere.ogg', 'LISEZMOI.txt']) yield [f, { kind: 'file' }]; } }; } });
  HTMLAnchorElement.prototype.click = function () { if (this.download) fetch(this.href).then(r => r.text()).then(t => { window.__telecharge = t; }); };`;
await scenario('Section Musiques : ajouter les fichiers du dossier, titres, enregistrer', async () => {
  await aller(url('reglages.html'), { avant: FAUX_DOSSIER });
  const titre = await evaluer(`[...document.querySelectorAll('.rg-section h2')].some(h => /Musiques/.test(h.textContent))`);
  await evaluer(`document.querySelector('.rg-ligne-dossier').click(), true`); await attendre(500);
  const lignes = await evaluer(`[...document.querySelectorAll('.rg-lignes tbody tr')].map(tr => [...tr.querySelectorAll('input[type=text]')].map(i => i.value).join('|'))`);
  if (CAPTURES) { await evaluer(`document.querySelector('.rg-lignes').scrollIntoView({ block: 'center' }), true`); await attendre(300);
    const { data } = await cdp('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(CAPTURES, 'reglages-musiques.png'), Buffer.from(data, 'base64')); }
  // Retirer la 2e ligne, écrire un auteur, enregistrer (sans accès au dossier : téléchargement intercepté)
  await evaluer(`delete window.showDirectoryPicker; document.querySelectorAll('.rg-lignes tbody tr')[1].querySelector('.rg-ligne-retirer').click();
    const i = document.querySelector('.rg-lignes tbody tr [data-col="auteur"]'); i.value = 'Un auteur'; i.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('rg-enregistrer').click(); true`);
  await attendre(600);
  const texte = await evaluer(`window.__telecharge || ''`);
  const w = {}; Function('window', texte)(w);
  const l = ((w.MES_REGLAGES || {}).musique || {}).liste || [];
  return titre && lignes.join(' / ') === 'a-premiere||musiques/a-premiere.ogg / b deuxieme||musiques/b_deuxieme.mp3'
    && l.length === 1 && l[0].fichier === 'musiques/a-premiere.ogg' && l[0].auteur === 'Un auteur' && l[0].active === true
    || { titre, lignes, liste: l, texte: texte.slice(0, 300) };
});

await scenario('Durée relevée toute seule pour une musique déjà dans la liste, puis enregistrée', async () => {
  await aller(url('reglages.html'), { avant: FAUX_DOSSIER, mesReglages: { id: ID, musique: { liste: [piste(LONG, 'Longue'), piste(join(TMP, 'absente.mp3'), 'Absente')] } } });
  await attendreQue(async () => await evaluer(`[...document.querySelectorAll('.rg-lignes .rg-duree')].every(td => td.textContent !== '…')`), 8000);
  const cases = await evaluer(`[...document.querySelectorAll('.rg-lignes .rg-duree')].map(td => td.textContent)`);
  const message = await evaluer(`document.querySelector('.rg-lignes-message').textContent`);
  await evaluer(`delete window.showDirectoryPicker; document.getElementById('rg-enregistrer').click(); true`);
  await attendreQue(async () => !!(await evaluer(`window.__telecharge || ''`)), 3000);
  const texte = await evaluer(`window.__telecharge || ''`);
  const w = {}; Function('window', texte)(w);
  const l = ((w.MES_REGLAGES || {}).musique || {}).liste || [];
  return (cases.join(',') === '0:08,?' && /Durée relevée pour 1 fichier/.test(message) && l.length === 2 && l[0].duree === 8 && l[1].duree === undefined)
    || { cases, message, liste: l };
});
}   // fin de la boucle des overlays

ws.close(); edge.kill(); await attendre(500);
try { rmSync(profil, { recursive: true, force: true }); rmSync(TMP, { recursive: true, force: true }); } catch {}
console.log(rates ? `\n✗ ${rates} scénario(s) raté(s).` : '\n✓ Tous les scénarios passent.');
process.exit(rates ? 1 : 0);
