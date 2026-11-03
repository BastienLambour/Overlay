/* =====================================================================
   TABLE JDR — les cadres des personnages de la scène JDR, et leur état pendant la partie (FICHIER COMMUN).
   Rien ne vient d'internet : les personnages sont réglés dans reglages.html › Scène JDR (config.js › jdr.places),
   et l'état (PV, ressource, « à terre », « son tour ») se change dans le PUPITRE (pupitre-jdr.html, un dock d'OBS).
   Le pupitre et la scène partagent la mémoire du navigateur d'OBS (localStorage « overlay-<id>-jdr ») :
   la scène suit chaque changement (événement « storage », et un coup d'œil toutes les secondes en secours).

     TableJdr.places()                 → les places présentes, dans l'ordre : [{ place, nom, sous, joueur, pvMax, resMax }]
     TableJdr.barres()                 → { pv: true|false, ressource: true|false, nomRessource }
     TableJdr.etat()                   → { <place>: { pv, res, terre, tour } } (une place sans état = PV et ressource au maximum)
     TableJdr.changer(place, champs)   → change l'état d'une place (et le partage) ; TableJdr.tour(place|null) ; TableJdr.remettre()
     TableJdr.ecouter(rappel)          → rappel(etat) à chaque changement (d'ici ou du pupitre)
     TableJdr.cases(zone)              → la place de chaque cadre dans la zone { x, y, l, h } (largeur partagée, 420 px max, écart 16 px) :
                                         [{ place, nom, cadre, portrait, panneau }] en pixels de l'écran. Le PORTRAIT est une case
                                         TRANSPARENTE : l'image du personnage est une source Image d'OBS, posée SOUS l'overlay
                                         (la scène perce son décor à ces endroits ; ?apercu=1 en montre la position et la taille).
     TableJdr.dessiner(parent, zone)   → les cadres : le liseré du portrait (vide), le panneau (nom, sous-titre, barres), « son tour »,
                                         « à terre » ; redessinés tout seuls quand l'état change. Habillage : css/jdr.css (classes .tj-*).
   ?test=1 : une table de démonstration (si aucune place n'est réglée) et des PV qui bougent.
   ===================================================================== */
const TableJdr = (() => {
  const C = window.CONFIG || {};
  const J = C.jdr || {};
  const params = new URLSearchParams(location.search);
  const DEMO = params.has('test') || params.has('demo');
  const CLE = `overlay-${C.id || 'overlay'}-jdr`;
  const ORDRE = ['mj', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  const nombre = v => Math.max(0, Math.round(Number(v) || 0));

  function places() {
    const P = J.places || {};
    let liste = ORDRE.map(place => ({ place, ...(P[place] || {}) })).filter(p => p.present)
      .map(p => ({
        place: p.place,
        // (anciens réglages de Patagrain : perso = le nom, titre = le sous-titre)
        nom: String(p.nom || (p.perso && !/^[a-z-]+$/.test(p.perso) ? p.perso : '') || '').trim(),
        sous: String(p.sous ?? p.titre ?? '').trim(),
        joueur: String(p.joueur || '').trim(),
        pvMax: nombre(p.pv), resMax: nombre(p.ressource),
      })).filter(p => p.nom);
    if (DEMO && liste.length <= 1) liste = [
      ...liste,
      { place: 'p1', nom: 'Kenai', sous: 'Le gardien', joueur: 'Léa', pvMax: 20, resMax: 5 },
      { place: 'p2', nom: 'Namerya', sous: "L'ondine", joueur: 'Max', pvMax: 24, resMax: 8 },
      { place: 'p3', nom: 'Zokhran', sous: 'Le poète', joueur: 'Sam', pvMax: 28, resMax: 3 },
      { place: 'p4', nom: 'Trayss', sous: 'Héritage des brumes', joueur: 'Noé', pvMax: 32, resMax: 6 },
    ].filter((p, i, t) => t.findIndex(q => q.place === p.place) === i);
    // démo : des PV et une ressource pour voir les barres, même si la table réglée n'en a pas encore
    if (DEMO) liste = liste.map((p, i) => p.place === 'mj' ? p : { ...p, pvMax: p.pvMax || 20 + i * 4, resMax: p.resMax || 3 + i });
    return liste;
  }

  const barres = () => {
    const B = J.barres || {};
    return { pv: B.pv !== false, ressource: B.ressource === true, nomRessource: String(B.nomRessource || 'Ressource') };
  };

  // ---------- l'état de la partie (partagé par la mémoire du navigateur) ----------
  let memoire = {};
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE) || '{}') || {}; } catch { return {}; } };
  const ecrire = e => { try { localStorage.setItem(CLE, JSON.stringify(e)); } catch { /* mémoire indisponible : l'état reste sur cette page */ } };
  if (!DEMO) memoire = lire();

  function etat() {
    const e = {};
    places().forEach(p => {
      const s = memoire[p.place] || {};
      const pv = s.pv == null ? p.pvMax : Math.min(p.pvMax || s.pv, Math.max(0, s.pv));
      const res = s.res == null ? p.resMax : Math.min(p.resMax || s.res, Math.max(0, s.res));
      e[p.place] = { pv, res, terre: !!s.terre || (p.pvMax > 0 && pv <= 0), tour: !!s.tour };
    });
    return e;
  }

  const rappels = [];
  const prevenir = () => { const e = etat(); rappels.forEach(r => { try { r(e); } catch (x) { console.error('[TableJdr]', x); } }); };
  function changer(place, champs) {
    memoire = { ...memoire, [place]: { ...(memoire[place] || {}), ...champs } };
    if (!DEMO) ecrire(memoire);
    prevenir();
  }
  function tour(place) {
    Object.keys({ ...memoire, ...Object.fromEntries(places().map(p => [p.place, 1])) }).forEach(k => {
      memoire[k] = { ...(memoire[k] || {}), tour: k === place };
    });
    if (!DEMO) ecrire(memoire);
    prevenir();
  }
  function remettre() { memoire = {}; if (!DEMO) ecrire(memoire); prevenir(); }
  function ecouter(rappel) { rappels.push(rappel); rappel(etat()); }

  // le pupitre change la mémoire : la scène suit (événement « storage », sinon un coup d'œil chaque seconde)
  if (!DEMO) {
    let vu = JSON.stringify(memoire);
    const verifier = () => { const t = JSON.stringify(lire()); if (t !== vu) { vu = t; memoire = JSON.parse(t); prevenir(); } };
    addEventListener('storage', e => { if (e.key === CLE) verifier(); });
    setInterval(verifier, 1000);
  }

  // ---------- les cases : où va chaque cadre, et son portrait (une case transparente pour une source Image d'OBS) ----------
  function cases(z) {
    const liste = places(), n = liste.length; if (!n) return [];
    const ecart = 16, l = Math.min(420, (z.l - ecart * (n - 1)) / n), pl = Math.round(Math.min(z.h * .75, l * .4));
    return liste.map((p, i) => {
      const x = Math.round(z.x + i * (l + ecart)), L = Math.round(l);
      return { place: p.place, nom: p.nom, cadre: { x, y: z.y, l: L, h: z.h }, portrait: { x, y: z.y, l: pl, h: z.h },
        panneau: { x: x + pl + 8, y: z.y, l: L - pl - 8, h: z.h } };
    });
  }

  // ---------- les cadres ----------
  const echapper = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TEINTES = ['#4F7CAC', '#2F7A4F', '#8E3A3A', '#7A5A9C', '#B07A2E', '#2E8A8A', '#9C4F7A', '#5E6E8C'];
  const teinte = nom => TEINTES[[...String(nom)].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 9973, 7) % TEINTES.length];

  function dessiner(parent, z) {
    const boite = document.createElement('div');
    boite.className = 'tj-rang';
    Object.assign(boite.style, { position: 'absolute', left: z.x + 'px', top: z.y + 'px', width: z.l + 'px', height: z.h + 'px' });
    parent.appendChild(boite);
    const cartes = {};
    let avant = {};
    const construire = () => {
      boite.innerHTML = '';
      const liste = places(), B = barres(), K = cases(z);
      liste.forEach((p, i) => {
        const k = K[i], el = document.createElement('div');
        el.className = 'tj-carte' + (p.place === 'mj' ? ' tj-mj' : '');
        el.dataset.place = p.place;
        Object.assign(el.style, { position: 'absolute', left: (k.cadre.x - z.x) + 'px', top: 0, width: k.cadre.l + 'px', height: z.h + 'px', fontSize: z.h / 10 + 'px' });
        el.style.setProperty('--c', teinte(p.nom));
        el.style.setProperty('--pl', k.portrait.l + 'px');
        const barre = (cl, max) => max > 0 ? `<div class="tj-barre ${cl}"><span class="tj-jauge"><i></i></span><b></b></div>` : '';
        // le portrait : une case VIDE (l'image est une source d'OBS posée dessous) ; seul son liseré est dessiné
        el.innerHTML = `<div class="tj-portrait"></div>
          <div class="tj-panneau"><div class="tj-nom">${echapper(p.nom)}</div>
            <div class="tj-sous">${echapper([p.sous, p.joueur].filter(Boolean).join(' · '))}</div>
            ${B.pv ? barre('tj-pv', p.pvMax) : ''}${B.ressource ? barre('tj-res', p.resMax) : ''}</div>
          <span class="tj-tag tj-tour">Son tour</span><span class="tj-tag tj-terre">À terre</span>`;
        boite.appendChild(el);
        cartes[p.place] = { el, p };
      });
      // le nom rétrécit (jusqu'à 45 %) au lieu d'être coupé ; refait quand les polices sont chargées (elles changent la largeur)
      const ajuster = () => boite.querySelectorAll('.tj-nom').forEach(e => {
        e.style.fontSize = '';
        const depart = parseFloat(getComputedStyle(e).fontSize);
        for (let f = depart; e.scrollWidth > e.clientWidth && f > depart * .45; f -= .5) e.style.fontSize = f + 'px';
      });
      requestAnimationFrame(ajuster);
      if (document.fonts) document.fonts.ready.then(ajuster);
    };
    const peindre = e => {
      const B = barres();
      Object.values(cartes).forEach(({ el, p }) => {
        const s = e[p.place]; if (!s) return;
        const jauge = (cl, v, max, nom) => {
          const b = el.querySelector('.' + cl); if (!b) return;
          b.querySelector('i').style.width = (max > 0 ? Math.max(0, v / max * 100) : 0) + '%';
          b.querySelector('b').textContent = `${nom ? nom + ' ' : ''}${v} / ${max}`;
          b.classList.toggle('bas', max > 0 && v <= max / 3);
        };
        jauge('tj-pv', s.pv, p.pvMax, 'PV');
        jauge('tj-res', s.res, p.resMax, B.nomRessource);
        el.classList.toggle('a-terre', s.terre);
        el.classList.toggle('son-tour', s.tour);
        // un coup ou un soin : le chiffre qui monte, le portrait qui s'éclaire
        const a = avant[p.place];
        if (a && a.pv !== s.pv) {
          const d = s.pv - a.pv, c = document.createElement('div');
          c.className = 'tj-coup ' + (d < 0 ? 'blesse' : 'soin');
          c.textContent = (d > 0 ? '+' : '') + d;
          el.appendChild(c); setTimeout(() => c.remove(), 1600);
          el.classList.remove('touche', 'soigne'); void el.offsetWidth; el.classList.add(d < 0 ? 'touche' : 'soigne');
        }
      });
      avant = e;
    };
    construire();
    ecouter(peindre);
    if (DEMO) {                                                    // démo : des coups et des soins au hasard, le tour qui passe
      let n = 0;
      setInterval(() => {
        const liste = places().filter(p => p.pvMax > 0); if (!liste.length) return;
        const p = liste[n++ % liste.length], s = etat()[p.place];
        changer(p.place, { pv: Math.max(0, Math.min(p.pvMax, s.pv + (Math.random() < .7 ? -(1 + Math.floor(Math.random() * 6)) : 3))) });
        tour(liste[n % liste.length].place);
      }, 3000);
    }
    return { boite, construire };
  }

  // ?apercu=1 : sur chaque portrait, le nom, la taille et la position de la source Image à poser dans OBS
  function etiquettes(parent, z) {
    if (params.get('apercu') !== '1') return;
    cases(z).forEach(k => {
      const e = document.createElement('div'), r = k.portrait;
      Object.assign(e.style, { position: 'absolute', left: r.x + 'px', top: r.y + 'px', width: r.l + 'px', height: r.h + 'px', zIndex: 30,
        display: 'grid', placeContent: 'center', textAlign: 'center', font: '600 13px/1.35 system-ui, sans-serif', color: '#fff',
        background: 'rgba(40, 46, 58, .78)', outline: '2px dashed rgba(255, 255, 255, .7)', outlineOffset: '-6px' });
      e.innerHTML = `<b>${echapper(k.nom)}</b><span>${r.l} × ${r.h}</span><span>x ${r.x} · y ${r.y}</span>`;
      parent.appendChild(e);
    });
  }

  return { places, barres, etat, changer, tour, remettre, ecouter, cases, dessiner, etiquettes, CLE };
})();
