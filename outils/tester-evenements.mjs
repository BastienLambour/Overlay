// Test de js/evenements.js (fichier commun) SANS navigateur ni vrai StreamElements :
// un faux WebSocket, un faux fetch (l'API des sessions) et un faux localStorage.
//
//   node outils/tester-evenements.mjs            → teste _modele/ et les 4 overlays
//   node outils/tester-evenements.mjs ambries    → un seul dossier
//
// Ce qu'on vérifie (bug « la barre reste sur cleaja89 », Ambries, 2026-11-26) :
//   1. au branchement, les DERNIERS noms (follow, abonné, don) sont lus chez StreamElements,
//      même si la page n'était pas ouverte quand ils sont arrivés ;
//   2. channel.session.update « subscriber-latest » / « follower-latest » met la barre à jour ;
//   3. une scène qui reçoit un nom le partage avec les autres scènes ouvertes (événement « storage »).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const dossiers = process.argv.slice(2).length ? process.argv.slice(2) : ['_modele', 'patagrain', 'johnvongurt', 'mordethrhedan', 'ambries'];
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const JETON = `${b64({ alg: 'HS256' })}.${b64({ channel: 'chaine-test' })}.signature`;
const attendre = ms => new Promise(r => setTimeout(r, ms));

// La réponse de GET kappa/v2/sessions/<chaîne> (format de StreamElements : data[clé])
const SESSION = {
  data: {
    'follower-total': { count: 120 }, 'subscriber-total': { count: 7 },
    'follower-latest': { name: 'Test_NouveauTemoin' },
    'subscriber-latest': { name: 'Test_NouvelAbonne', amount: 1, tier: '1000' },
    'tip-latest': { name: 'Test_Donateur', amount: 5 },
    'cheer-latest': { name: 'Test_Bits', amount: 100 },
  },
};

// Une page (une scène OBS) : son propre contexte JS, un localStorage PARTAGÉ entre les pages
function page(fichier, stockage, pages, jeton = JETON) {
  const sockets = [];
  const ecouteurs = {};
  class FauxWebSocket {
    constructor(url) { this.url = url; this.envoye = []; sockets.push(this); setTimeout(() => this.onopen && this.onopen(), 0); }
    send(t) {
      const m = JSON.parse(t); this.envoye.push(m);
      if (m.type === 'subscribe') setTimeout(() => this.recevoir({ type: 'response', data: { topic: m.data.topic } }), 0);
    }
    recevoir(m) { this.onmessage && this.onmessage({ data: JSON.stringify(m) }); }
    close() {}
  }
  const localStorage = {
    getItem: k => (k in stockage ? stockage[k] : null),
    setItem(k, v) {
      const ancien = stockage[k]; stockage[k] = String(v);
      // comme un navigateur : les AUTRES pages du même site reçoivent « storage »
      pages.filter(p => p !== ctx).forEach(p => (p.__ecouteurs.storage || []).forEach(fn => fn({ key: k, oldValue: ancien, newValue: String(v) })));
    },
  };
  const ctx = {
    window: {}, location: { search: '' }, localStorage, WebSocket: FauxWebSocket, console: { info() {}, debug() {}, error: console.error, log() {} },
    fetch: async url => {
      if (!/\/sessions\/chaine-test$/.test(url)) return { ok: false, status: 404 };
      return { ok: true, json: async () => JSON.parse(JSON.stringify(SESSION)) };
    },
    atob: s => Buffer.from(s, 'base64').toString('binary'),
    setTimeout, clearTimeout, URLSearchParams, Date, JSON, Math, Number, String, Object, Array, Promise, Error,
    addEventListener: (type, fn) => { (ecouteurs[type] = ecouteurs[type] || []).push(fn); },
    document: { body: null },
    __ecouteurs: ecouteurs, __sockets: sockets,
  };
  ctx.window = ctx;
  ctx.CONFIG = { id: 'test', streamelements: { actif: true, jeton }, objectif: { affiche: 'sub', sub: { cible: 10, depart: 0 } } };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(fichier, 'utf8') + '\n;this.Evenements = Evenements;', ctx, { filename: fichier });
  pages.push(ctx);
  return ctx;
}

let echecs = 0;
function verifier(nom, ok, detail = '') {
  console.log(`  ${ok ? '✅' : '❌'} ${nom}${ok ? '' : ' — ' + detail}`);
  if (!ok) echecs++;
}

for (const d of dossiers) {
  const fichier = join(racine, d, 'js', 'evenements.js');
  if (!existsSync(fichier)) { console.log(`${d} : pas de js/evenements.js`); continue; }
  console.log(`\n${d}/js/evenements.js`);

  // L'état laissé par une ancienne scène : « cleaja89 », retenu depuis longtemps
  const stockage = { 'overlay-test-etat': JSON.stringify({ abonne: 'cleaja89', follow: 'Ancien_Temoin', compteSub: 3, departSub: 0, synchro: 1 }) };
  const pages = [];

  // 1. La scène s'ouvre : elle doit lire les derniers noms chez StreamElements
  const A = page(fichier, stockage, pages);
  const vus = [];
  A.Evenements.ecouter((e, etat) => vus.push({ ...etat }));
  A.Evenements.demarrer();
  await attendre(50);
  const etatA = A.Evenements.etat();
  verifier('dernier abonné lu au branchement', etatA.abonne === 'Test_NouvelAbonne', `abonne = ${etatA.abonne}`);
  verifier('dernier follow lu au branchement', etatA.follow === 'Test_NouveauTemoin', `follow = ${etatA.follow}`);
  verifier('dernier don lu au branchement', etatA.soutien === 'Test_Donateur · 5,00 €', `soutien = ${etatA.soutien}`);
  verifier('compteur d\'abonnés toujours lu', etatA.compteSub === 7, `compteSub = ${etatA.compteSub}`);
  verifier('la barre a été prévenue', vus.some(v => v.abonne === 'Test_NouvelAbonne'), 'aucun appel avec le nouveau nom');

  // 2. Mise à jour de session (sans activité) : subscriber-latest
  const ws = A.__sockets[0];
  ws.recevoir({ type: 'message', topic: 'channel.session.update', data: { key: 'subscriber-latest', data: { name: 'Test_Abonne2', amount: 3 } } });
  verifier('subscriber-latest en direct', A.Evenements.etat().abonne === 'Test_Abonne2', `abonne = ${A.Evenements.etat().abonne}`);
  ws.recevoir({ type: 'message', topic: 'channel.session.update', data: { key: 'follower-latest', data: { name: 'Test_Temoin2' } } });
  verifier('follower-latest en direct', A.Evenements.etat().follow === 'Test_Temoin2', `follow = ${A.Evenements.etat().follow}`);

  // 3. Deux scènes ouvertes : B ne reçoit rien elle-même (pas de jeton), A reçoit un abonnement → B suit
  const B = page(fichier, stockage, pages, "");
  const vusB = [];
  B.Evenements.ecouter((e, etat) => vusB.push(etat.abonne));
  ws.recevoir({ type: 'message', topic: 'channel.activities', data: { type: 'subscriber', data: { username: 'test_abonne3', displayName: 'Test_Abonne3', amount: 1 } } });
  verifier('l\'autre scène reçoit le nouvel abonné', B.Evenements.etat().abonne === 'Test_Abonne3' && vusB.at(-1) === 'Test_Abonne3', `abonne de B = ${B.Evenements.etat().abonne}`);
}

console.log(echecs ? `\n❌ ${echecs} vérification(s) en échec` : '\n✅ Tout est bon');
process.exit(echecs ? 1 : 0);
