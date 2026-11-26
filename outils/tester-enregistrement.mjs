/* =====================================================================
   TEST du bouton « Enregistrer » de reglages.html (js/reglages.js, FICHIER COMMUN).

   Le bug (signalé par Mordethrhedan le 2026-11-24) : après une mise à jour de Chrome, la page n'enregistrait
   plus rien et n'ouvrait plus la fenêtre de choix du dossier. La page garde le dossier de l'overlay
   (IndexedDB) ; quand Chrome ne le reconnaît plus (autorisation perdue, poignée invalide), l'ancien code
   échouait à chaque clic sans jamais oublier ce dossier, ou téléchargeait le fichier en silence.

   On ne peut pas piloter la vraie fenêtre de Chrome : on ouvre reglages.html dans Edge (sans fenêtre, en file://
   comme chez le streamer) et on remplace l'accès aux fichiers (showDirectoryPicker, poignées, IndexedDB) par un
   faux, qui imite les refus de Chrome. Chaque scénario dit ce que la page doit faire.

   Utilisation (racine du dépôt) :   node outils/tester-enregistrement.mjs [overlay…]
   (par défaut : les overlays dont js/reglages.js est identique à celui de _modele/)
   CAPTURES=<dossier> : une capture PNG par scénario (preuve visuelle du message affiché).
   Nécessite : Microsoft Edge (ou NAVIGATEUR=<chemin d'un Chromium>).
   ===================================================================== */
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, existsSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const modele = readFileSync(join(RACINE, '_modele/js/reglages.js'), 'utf8');
const overlays = process.argv.slice(2).length ? process.argv.slice(2)
  : readdirSync(RACINE).filter(d => existsSync(join(RACINE, d, 'reglages.html')) && existsSync(join(RACINE, d, 'config.js'))
      && readFileSync(join(RACINE, d, 'js/reglages.js'), 'utf8') === modele);

// ---------- Le faux accès aux fichiers, injecté avant les scripts de la page ----------
// S = { configTexte, retenu: null | { permis, accord, queryJette, lectureRefusee, ecritureRefusee }, sansPicker }
function faux(S) {
  const journal = window.__journal = [];
  let activation = false;                       // le « geste de l'utilisateur » de Chrome : un clic, consommé par une fenêtre ou une question
  document.addEventListener('click', () => { activation = true; }, true);
  const refus = (m, n) => new DOMException(m, n);
  function dossier(nom, o = {}) {
    const fichiers = { 'config.js': S.configTexte };
    return { kind: 'directory', name: nom, fichiers,
      async queryPermission() { journal.push(nom + ':query'); if (o.queryJette) throw refus('poignée invalide', 'InvalidStateError'); return o.permis || 'granted'; },
      async requestPermission() { journal.push(nom + ':request'); if (!activation) throw refus('User activation is required to request permissions.', 'SecurityError'); activation = false; return o.accord || 'granted'; },
      async getFileHandle(n, opt = {}) {
        journal.push(nom + ':get ' + n);
        if (o.lectureRefusee) throw refus('The request is not allowed by the user agent or the platform in the current context.', 'NotAllowedError');
        if (!(n in fichiers) && !opt.create) throw refus('absent', 'NotFoundError');
        return { kind: 'file', name: n,
          async getFile() { return new Blob([fichiers[n] || '']); },
          async createWritable() {
            if (o.ecritureRefusee) throw refus('The request is not allowed by the user agent or the platform in the current context.', 'NotAllowedError');
            let t = ''; return { async write(x) { t += x; }, async close() { fichiers[n] = t; journal.push(nom + ':ecrit ' + n); } };
          } };
      } };
  }
  if (!S.sansPicker) window.showDirectoryPicker = async () => {
    journal.push('picker');
    if (!activation) throw refus('Must be handling a user gesture to show a file picker.', 'SecurityError');
    activation = false;
    return (window.__choisi = dossier('choisi'));
  };
  else delete window.showDirectoryPicker;
  // IndexedDB en mémoire (une poignée de fichier ne se recopie pas dans une vraie base hors d'un vrai choix)
  const memoire = new Map();
  if (S.retenu) memoire.set('dossier', (window.__retenu = dossier('retenu', S.retenu)));
  window.__memoire = memoire;
  const demande = fn => { const r = {}; setTimeout(() => { try { r.result = fn(); r.onsuccess && r.onsuccess(); } catch (e) { r.error = e; r.onerror && r.onerror(e); } }); return r; };
  const base = { createObjectStore() {}, transaction() { return { objectStore() { return {
    get: k => demande(() => memoire.get(k)), put: (v, k) => demande(() => { memoire.set(k, v); }), delete: k => demande(() => { memoire.delete(k); }) }; } }; } };
  Object.defineProperty(window, 'indexedDB', { configurable: true, value: { open() { return demande(() => base); } } });
  // Le téléchargement de secours (lien <a download>) : noté, pas fait
  HTMLAnchorElement.prototype.click = function () { if (this.download) journal.push('telechargement ' + this.download); };
}

// Après les clics : ce qui s'est passé
const BILAN = `(() => ({ journal: window.__journal, statut: document.getElementById('rg-statut').textContent,
  ecritChoisi: !!(window.__choisi && window.__choisi.fichiers['mes-reglages.js']),
  ecritRetenu: !!(window.__retenu && window.__retenu.fichiers['mes-reglages.js']),
  garde: window.__memoire.get('dossier') ? window.__memoire.get('dossier').name : null }))()`;

const SCENARIOS = [
  { nom: 'Premier enregistrement : la page demande le dossier et écrit dedans', retenu: null, clics: 1,
    attendu: r => r.ecritChoisi && r.garde === 'choisi' && r.journal.includes('picker') },
  { nom: 'Dossier retenu valide : écrit dedans, sans redemander', retenu: {}, clics: 1,
    attendu: r => r.ecritRetenu && !r.journal.includes('picker') },
  { nom: 'BUG — dossier retenu que Chrome ne reconnaît plus (la poignée lève une erreur) : la page redemande le dossier', retenu: { queryJette: true }, clics: 1,
    attendu: r => r.ecritChoisi && r.garde === 'choisi' },
  { nom: 'BUG — Chrome refuse l\'écriture dans le dossier retenu : la page redemande le dossier (pas de téléchargement en silence)', retenu: { ecritureRefusee: true }, clics: 1,
    attendu: r => r.ecritChoisi && r.garde === 'choisi' && !r.journal.some(l => l.startsWith('telechargement')) },
  { nom: 'BUG — Chrome refuse la lecture du dossier retenu : la page redemande le dossier', retenu: { lectureRefusee: true }, clics: 1,
    attendu: r => r.ecritChoisi && r.garde === 'choisi' },
  { nom: 'Accès au dossier retenu refusé à la question de Chrome : la page l\'oublie, dit de recliquer, et le 2e clic demande le dossier', retenu: { permis: 'prompt', accord: 'denied' }, clics: 2,
    attendu: r => r.ecritChoisi && r.garde === 'choisi' && !r.journal.some(l => l.startsWith('telechargement')) },
  { nom: 'Navigateur sans accès aux fichiers (Firefox) : mes-reglages.js est téléchargé', retenu: null, sansPicker: true, clics: 1,
    attendu: r => r.journal.includes('telechargement mes-reglages.js') },
];

// ---------- Edge piloté (même méthode que outils/capturer.mjs) ----------
const EDGE = [process.env.NAVIGATEUR, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe']
  .find(p => p && existsSync(p));
if (!EDGE) { console.error('Microsoft Edge introuvable.'); process.exit(1); }
const CAPTURES = process.env.CAPTURES || '';   // CAPTURES=<dossier> : une capture PNG de la page à la fin de chaque scénario
if (CAPTURES) mkdirSync(CAPTURES, { recursive: true });
const attendre = ms => new Promise(r => setTimeout(r, ms));
const PORT = 9341;
const profil = mkdtempSync(join(tmpdir(), 'overlay-test-reglages-'));
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--allow-file-access-from-files', '--window-size=1400,800', 'about:blank'], { stdio: 'ignore' });
let cible;
for (let i = 0; i < 50 && !cible; i++) {
  await attendre(200);
  try { cible = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === 'page'); } catch {}
}
if (!cible) { console.error('Impossible de piloter Edge.'); edge.kill(); process.exit(1); }
const ws = new WebSocket(cible.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0;
const attentes = new Map(), ecouteurs = [];
ws.addEventListener('message', ev => {
  const m = JSON.parse(ev.data);
  if (m.id && attentes.has(m.id)) { attentes.get(m.id)(m); attentes.delete(m.id); } else ecouteurs.forEach(f => f(m));
});
const cdp = (method, params = {}) => new Promise((ok, ko) => {
  const n = ++id; attentes.set(n, m => m.error ? ko(new Error(m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluer = async expr => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
await cdp('Page.enable'); await cdp('Runtime.enable');
const erreurs = [];
ecouteurs.push(m => { if (m.method === 'Runtime.exceptionThrown') erreurs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });

let rates = 0, script = null;
for (const overlay of overlays) {
  console.log(`\n${overlay}/reglages.html`);
  const configTexte = readFileSync(join(RACINE, overlay, 'config.js'), 'utf8');
  for (const sc of SCENARIOS) {
    if (script) await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: script });
    const S = { configTexte, retenu: sc.retenu, sansPicker: !!sc.sansPicker };
    script = (await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `(${faux})(${JSON.stringify(S)})` })).identifier;
    erreurs.length = 0;
    const charge = new Promise(r => { const f = m => { if (m.method === 'Page.loadEventFired') { ecouteurs.splice(ecouteurs.indexOf(f), 1); r(); } }; ecouteurs.push(f); });
    await cdp('Page.navigate', { url: pathToFileURL(join(RACINE, overlay, 'reglages.html')).href });
    await charge; await attendre(400);
    // Un réglage changé (le nom de la chaîne), comme le ferait le streamer
    const pret = await evaluer(`(() => { const c = document.querySelector('[data-cle="nomChaine"] input') || [...document.querySelectorAll('#rg-formulaire input[type=text]')][0];
      if (!c) return false; c.value = 'Test ' + Date.now(); c.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
    if (!pret) { console.log('  ✗ aucun champ texte trouvé dans le formulaire'); rates++; continue; }
    for (let i = 0; i < sc.clics; i++) {
      await evaluer(`document.getElementById('rg-enregistrer').click()`); await attendre(500);
      if (CAPTURES) {                               // la page après chaque clic, avec le message affiché au streamer (barre du bas)
        const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
        writeFileSync(join(CAPTURES, `${overlay.replace(/\W/g, '')}-scenario${SCENARIOS.indexOf(sc) + 1}-clic${i + 1}.png`), Buffer.from(data, 'base64'));
      }
    }
    const r = await evaluer(BILAN);
    const ok = sc.attendu(r) && !erreurs.length;
    if (!ok) rates++;
    console.log(`  ${ok ? '✓' : '✗'} ${sc.nom}`);
    if (!ok) console.log(`      journal : ${r.journal.join(' · ')}\n      message : ${r.statut}${erreurs.length ? '\n      erreurs : ' + erreurs.join(' | ') : ''}`);
  }
}
ws.close(); edge.kill(); await attendre(500);
try { rmSync(profil, { recursive: true, force: true }); } catch {}
console.log(rates ? `\n✗ ${rates} scénario(s) raté(s).` : '\n✓ Tous les scénarios passent.');
process.exit(rates ? 1 : 0);
