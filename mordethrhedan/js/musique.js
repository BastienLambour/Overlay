/* =====================================================================
   MORDETHRHEDAN — La musique des scènes Démarrage, Pause, Fin et Cam seule (objet global `Musique`).

   • Jouée par sources/musique.html, ajoutée À L'IDENTIQUE dans ces 4 scènes (« Ajouter une source existante » dans
     OBS) : c'est la même page dans les 4, OBS ne la recharge pas en changeant de scène, la musique continue.
     Dans une autre scène (Jeu…) la source n'est plus « active » : la musique se met en pause, et reprend au retour.
   • La liste : config.js › musique (reglages.html › Musiques). Les fichiers sont dans le dossier musiques/.
   • Le pupitre (pupitre-musique.html, un dock d'OBS) parle à la source par la mémoire du navigateur d'OBS
     (localStorage) : « overlay-<id>-musique-pupitre » (ses ordres) et « overlay-<id>-musique-etat » (ce qui joue).
     Sans pupitre, c'est config.js qui décide. Le pupitre peut : lancer / couper, suivante, aléatoire, volume,
     couper une musique de la liste pour ce live.
   • Si la source est rechargée (actualisation par le script OBS après un réglage), elle reprend la même musique
     au même endroit (état de moins de 20 s).
   • La plaque : le titre, l'auteur, le temps et une barre de progression, dans le bas du grand cadre ; le trait du
     cadre s'y sépare en deux branches, au-dessus et au-dessous (maquette A choisie par Mordeth le 2026-11-27).
   • La durée : si le navigateur ne la connaît pas (certains MP3 dans OBS), le lecteur décode le fichier une fois et la
     garde (« overlay-<id>-musique-durees ») ; sinon la plaque affiche –:––.
   • ?muet=1 : sans le son (aperçu dans index.html).
   • ?test=1 sans musique lisible : une fausse musique (« Cristaux de minuit »), sans son, pour voir la plaque.
   ===================================================================== */
window.Musique = (() => {
  const C = window.CONFIG || {};
  const M = C.musique || {};
  const ID = C.id || 'overlay';
  const CLE_PUPITRE = `overlay-${ID}-musique-pupitre`, CLE_ETAT = `overlay-${ID}-musique-etat`;
  const params = new URLSearchParams(location.search);
  const TEST = params.has('test');
  const RACINE = new URL('../', (document.currentScript && document.currentScript.src) || location.href);   // le dossier de l'overlay
  const adresse = f => /^[a-z]:[\\/]/i.test(f) ? 'file:///' + f.replace(/\\/g, '/') : /^[a-z]+:\/\//i.test(f) ? f : new URL(f.replace(/\\/g, '/'), RACINE).href;
  const nomDe = f => String(f).split(/[\\/]/).pop().replace(/\.[^.]+$/, '').replace(/_+/g, ' ');
  const journal = (...m) => console.log('[Musique]', ...m);

  // ---------- Mémoire partagée avec le pupitre ----------
  const lireCle = cle => { try { return JSON.parse(localStorage.getItem(cle) || '{}') || {}; } catch { return {}; } };
  const ecrireCle = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch { /* mémoire indisponible */ } };
  const pupitre = () => lireCle(CLE_PUPITRE);
  function commander(changement) {                              // utilisé par le pupitre
    const p = { ...pupitre(), ...changement };
    Object.keys(p).forEach(k => { if (p[k] === null) delete p[k]; });
    ecrireCle(CLE_PUPITRE, p);
    return p;
  }
  const etat = () => lireCle(CLE_ETAT);

  // ---------- La liste et les réglages en vigueur (le pupitre passe avant config.js) ----------
  const liste = () => (Array.isArray(M.liste) ? M.liste : []).filter(m => m && m.fichier)
    .map(m => ({ ...m, fichier: String(m.fichier).trim(), titre: String(m.titre || '').trim() || nomDe(m.fichier), auteur: String(m.auteur || '').trim() }));
  const reglages = (p = pupitre()) => ({
    lecture: p.lecture ?? (M.actif !== false),
    aleatoire: p.aleatoire ?? (M.aleatoire !== false),
    volume: Math.max(0, Math.min(1, Number(p.volume ?? M.volume ?? 0.5))),
    coupees: Array.isArray(p.coupees) ? p.coupees : [],
  });
  const jouables = (r = reglages()) => liste().filter(m => m.active !== false && !r.coupees.includes(m.fichier));
  const temps = s => { s = Number.isFinite(s) ? Math.max(0, Math.floor(s)) : 0; return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  // ---------- La plaque, dans le bas du grand cadre ----------
  // Lucide « music »
  const NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  function plaque(ecran, cadre, E = 5) {
    const ep = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--epaisseur')) || 5;
    const yl = cadre.y + cadre.h + E - ep / 2;                   // milieu du trait du bas du cadre
    const demi = 24, courbe = 20;                                // demi-hauteur de la plaque, longueur d'une courbe de branche
    const yHaut = yl - demi, yBas = yl + demi, centre = cadre.x + cadre.l / 2, largeurMax = cadre.l - 240;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'mu-branche'); svg.setAttribute('viewBox', '0 0 1920 1080');
    const boite = document.createElement('div');
    boite.className = 'mu-plaque';
    boite.innerHTML = `${NOTE}<span class="mu-temps"></span><b><span class="mu-titre"></span><i class="mu-auteur"></i></b><div class="mu-barre"><i></i></div>`;
    const groupe = document.createElement('div');
    groupe.className = 'mu-groupe';
    groupe.append(svg, boite);
    ecran.appendChild(groupe);
    const $ = s => boite.querySelector(s);
    // Quelques pixels de plus que le texte : un arrondi de mesure ne mange jamais la fin du titre
    const MARGE = 8;
    function dessiner() {
      boite.style.width = 'auto';
      const largeur = Math.min(boite.scrollWidth + MARGE, largeurMax);
      const G = Math.round(centre - largeur / 2 - 2 * courbe), D = Math.round(centre + largeur / 2 + 2 * courbe);
      Object.assign(boite.style, { left: (G + 2 * courbe) + 'px', width: largeur + 'px', top: (yHaut + ep / 2) + 'px', height: (yBas - yHaut - ep) + 'px' });
      const branche = y => `M${G},${yl} C${G + courbe},${yl} ${G + courbe},${y} ${G + 2 * courbe},${y} H${D - 2 * courbe} C${D - courbe},${y} ${D - courbe},${yl} ${D},${yl}`;
      const plein = `${branche(yHaut)} C${D - courbe},${yl} ${D - courbe},${yBas} ${D - 2 * courbe},${yBas} H${G + 2 * courbe} C${G + courbe},${yBas} ${G + courbe},${yl} ${G},${yl} Z`;
      svg.innerHTML = `<path class="mu-plein" d="${plein}"/>` + [yHaut, yBas].map(y => `<path class="mu-sombre" d="${branche(y)}"/>`).join('')
        + [yHaut, yBas].map(y => `<path class="mu-neon" d="${branche(y)}"/>`).join('');
    }
    // Les chiffres de la police n'ont pas tous la même largeur (un « 1 » fait la moitié d'un « 9 ») :
    // pendant une musique, la case du temps ne fait que s'élargir, et la plaque suit. Le titre ne bouge plus à chaque seconde.
    function caserTemps(texte, depuisZero) {
      const t = $('.mu-temps');
      if (depuisZero) t.style.minWidth = '';
      t.textContent = texte;
      const largeur = t.offsetWidth + 1;
      if (!depuisZero && largeur <= parseFloat(t.style.minWidth || 0) + 1) return;
      t.style.minWidth = largeur + 'px';
      dessiner();
    }
    let duree = 0;
    return {
      montrer(m) {
        $('.mu-titre').textContent = m.titre;
        $('.mu-auteur').textContent = m.auteur ? ` · ${m.auteur}` : '';
        caserTemps(`0:00 / ${m.duree ? temps(m.duree) : '–:––'}`, true);
        groupe.classList.add('visible');
      },
      cacher() { groupe.classList.remove('visible'); },
      progression(position, d) {
        // Le navigateur dit parfois que la durée est « infinie » (certains MP3) : on l'ignore et on affiche –:––
        if (Number.isFinite(d) && d > 0 && Math.abs(d - duree) > 0.5) { duree = d; }
        const texte = `${temps(position)} / ${duree ? temps(duree) : '–:––'}`;
        const t = $('.mu-temps'); if (t.textContent !== texte) caserTemps(texte, false);
        $('.mu-barre i').style.transform = `scaleX(${duree ? Math.min(1, position / duree) : 0})`;
      },
      remettre() { duree = 0; },
    };
  }

  // ---------- Le lecteur (dans sources/musique.html) ----------
  function lecteur(ecran, cadre, E) {
    const vue = plaque(ecran, cadre, E);
    const audio = new Audio();
    audio.preload = 'auto';
    if (params.has('muet')) audio.muted = true;                     // ?muet=1 : sans le son (aperçu de la vitrine)
    let courant = null, sac = [], erreurs = 0, actif = true, dernierOrdre = JSON.stringify(pupitre()), vuSuivante = pupitre().suivante || 0;
    let faux = null;                                              // ?test=1 sans musique : { debut, duree }

    // La suivante : au hasard (un « sac » mélangé, sans rejouer la même juste après) ou dans l'ordre de la liste
    function prochaine(r = reglages()) {
      const j = jouables(r);
      if (!j.length) return null;
      if (!r.aleatoire) {
        const i = courant ? j.findIndex(m => m.fichier === courant.fichier) : -1;
        if (i >= 0) return j[(i + 1) % j.length];
        const iListe = courant ? liste().findIndex(m => m.fichier === courant.fichier) : -1;   // la musique en cours a été retirée
        return j.find(m => liste().findIndex(x => x.fichier === m.fichier) > iListe) || j[0];
      }
      sac = sac.filter(f => j.some(m => m.fichier === f));
      if (!sac.length) {
        sac = j.map(m => m.fichier);
        for (let i = sac.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [sac[i], sac[k]] = [sac[k], sac[i]]; }
        if (sac.length > 1 && courant && sac[0] === courant.fichier) sac.push(sac.shift());
      }
      const f = sac.shift();
      return j.find(m => m.fichier === f);
    }

    // La durée : celle du navigateur ; sinon (certains MP3 dans OBS, durée « infinie ») le lecteur décode le fichier une
    // fois, à 8 000 Hz pour rester léger, et garde le résultat dans la mémoire du navigateur (« overlay-<id>-musique-durees »)
    // Si le décodage échoue (sa raison est montrée au pupitre), la durée est retenue à la fin de la première écoute complète.
    const CLE_DUREES = `overlay-${ID}-musique-durees`, enCalcul = new Set(), raisons = {};
    const retenirDuree = (m, d) => ecrireCle(CLE_DUREES, { ...lireCle(CLE_DUREES), [m.fichier]: Math.round(d * 10) / 10 });
    function dureeDe(m) {
      if (Number.isFinite(audio.duration) && audio.duration > 0) return audio.duration;
      const d = m && lireCle(CLE_DUREES)[m.fichier];
      if (Number.isFinite(d) && d > 0) return d;
      if (m && m.fichier && audio.readyState >= 1) calculerDuree(m);
      return 0;
    }
    async function calculerDuree(m) {
      if (enCalcul.has(m.fichier)) return;
      enCalcul.add(m.fichier);
      try {
        const r = await fetch(adresse(m.fichier));
        if (!r.ok) throw new Error(`réponse ${r.status}`);
        const son = await new OfflineAudioContext(1, 1, 8000).decodeAudioData(await r.arrayBuffer());
        retenirDuree(m, son.duration);
        journal('durée calculée', m.fichier, temps(son.duration));
      } catch (e) { raisons[m.fichier] = String(e.message || e); journal('durée introuvable', m.fichier, '—', raisons[m.fichier]); }
    }

    function jouer(m, depart = 0) {
      courant = m; faux = null;
      vue.remettre();
      journal('joue', m.fichier, depart ? `à ${temps(depart)}` : '');
      audio.src = adresse(m.fichier);
      audio.volume = reglages().volume;
      if (depart > 0) audio.addEventListener('loadedmetadata', () => { if (depart < audio.duration - 1) audio.currentTime = depart; }, { once: true });
      vue.montrer(m);
      lancer();
    }
    function lancer() {
      if (!actif || !reglages().lecture || !courant) return;
      audio.play().catch(e => { if (e.name === 'NotAllowedError') journal('le navigateur attend un clic pour jouer (dans OBS, ça part tout seul)'); });
    }
    function suivante() {
      const m = prochaine();
      if (m) return jouer(m);
      courant = null; audio.removeAttribute('src'); audio.load();
      if (TEST) return demo();
      vue.cacher();
    }
    function arreter() { audio.pause(); vue.cacher(); }
    // ?test=1 sans musique lisible : une fausse musique pour voir la plaque
    function demo() {
      faux = { debut: Date.now(), duree: 185 };
      courant = { fichier: '', titre: 'Cristaux de minuit', auteur: 'Synthwave Lab', duree: 185 };
      vue.montrer(courant);
    }

    audio.addEventListener('ended', () => {
      if (courant && courant.fichier && !dureeDe(courant) && audio.currentTime > 0.5) { retenirDuree(courant, audio.currentTime); journal('durée retenue en fin d\'écoute', courant.fichier, temps(audio.currentTime)); }
    });
    audio.addEventListener('ended', suivante);
    audio.addEventListener('playing', () => { erreurs = 0; });
    audio.addEventListener('error', () => {
      if (!courant || !audio.getAttribute('src')) return;
      erreurs++;
      journal('impossible de lire', courant.fichier, '— la suivante');
      if (erreurs >= jouables().length) { journal('aucune musique lisible : vérifie les fichiers (reglages.html › Musiques › ▶)'); courant = null; return TEST ? demo() : vue.cacher(); }
      setTimeout(suivante, 300);
    });

    // OBS : la source n'est « active » que dans la scène à l'écran ; ailleurs on met en pause
    addEventListener('obsSourceActiveChanged', e => {
      actif = !!(e.detail && e.detail.active);
      journal(actif ? 'scène active : lecture' : 'scène quittée : pause');
      if (!actif) return audio.pause();
      // Reprendre là où en est la musique (une autre copie de la source a pu jouer entre-temps)
      const s = etat();
      if (s.fichier && s.maj > dernierEcrit && courant && s.fichier !== courant.fichier) {
        const m = jouables().find(x => x.fichier === s.fichier);
        if (m) return jouer(m, s.position + (s.lecture ? (Date.now() - s.maj) / 1000 : 0));
      }
      lancer();
    });

    // Les ordres du pupitre (événement « storage », et un coup d'œil toutes les demi-secondes en secours)
    function ordres() {
      const brut = JSON.stringify(pupitre());
      if (brut === dernierOrdre) return;
      const avant = JSON.parse(dernierOrdre), p = JSON.parse(brut), r = reglages(p);
      dernierOrdre = brut;
      audio.volume = r.volume;
      if ((p.suivante || 0) !== vuSuivante) { vuSuivante = p.suivante || 0; if (r.lecture) return suivante(); }
      if (!r.lecture) return arreter();
      if ((avant.aleatoire ?? null) !== (p.aleatoire ?? null)) sac = [];
      if (courant && courant.fichier && !jouables(r).some(m => m.fichier === courant.fichier)) return suivante();   // musique coupée
      if (!courant || faux) return suivante();
      if (audio.paused) { vue.montrer(courant); lancer(); }
    }
    addEventListener('storage', e => { if (e.key === CLE_PUPITRE) ordres(); });

    // Toutes les 250 ms : la plaque, et l'état pour le pupitre (seulement par la copie active)
    let dernierEcrit = 0;
    setInterval(() => {
      ordres();
      if (faux) { const pos = ((Date.now() - faux.debut) / 1000) % faux.duree; vue.progression(pos, faux.duree); }
      else if (courant) vue.progression(audio.currentTime, dureeDe(courant));
      if (!actif) return;
      dernierEcrit = Date.now();
      ecrireCle(CLE_ETAT, courant && !faux
        ? { fichier: courant.fichier, titre: courant.titre, auteur: courant.auteur, position: audio.currentTime, duree: dureeDe(courant), dureeNote: raisons[courant.fichier] || '', lecture: !audio.paused, maj: dernierEcrit }
        : { fichier: '', lecture: false, maj: dernierEcrit, test: !!faux });
    }, 250);

    // Démarrage : reprendre la musique d'avant une actualisation (moins de 20 s), sinon la première
    const r = reglages();
    if (!r.lecture) { journal('musique coupée (réglages ou pupitre)'); vue.cacher(); }
    else {
      const s = etat(), m = s.fichier && Date.now() - (s.maj || 0) < 20000 && jouables(r).find(x => x.fichier === s.fichier);
      if (m) jouer(m, (s.position || 0) + (s.lecture ? (Date.now() - s.maj) / 1000 : 0));
      else suivante();
    }
    // Un navigateur ordinaire attend un clic avant de jouer un son (pas OBS) : un clic n'importe où relance
    addEventListener('click', lancer);
    return { audio, suivante, courant: () => courant };
  }

  return { lecteur, plaque, liste, jouables, reglages, pupitre, commander, etat, temps, adresse, CLE_PUPITRE, CLE_ETAT };
})();
