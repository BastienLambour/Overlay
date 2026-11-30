/* =====================================================================
   <NOM> — Ce que montre la page reglages.html : les réglages de config.js,
   rangés par écran, avec un libellé et une aide en français simple.
   GABARIT : clés standard de _modele/config.js. Ajoute les réglages propres au
   thème (couleur, fond…) et range-les par écran. Un réglage absent de config.js
   n'est pas affiché ; un réglage de config.js absent d'ici apparaît dans « Autres réglages ».
   Types : texte · twitch · nombre · case · liste (une ligne = un élément) ·
           paires (« A | B » par ligne) · choix · secret · heure · couleur · son
           · lignes (une liste d'objets en tableau éditable : colonnes, ＋/×, ▶ écouter, 📂 fichiers d'un dossier ; voir js/reglages.js › ligneHTML)
           (section « scenes: true » : le tableau des options des scènes, construit depuis config.js › options)
           (section « tableau: { lignes, colonnes } » : des réglages qui se répètent, en tableau ; lignes = [['cle.de.base', 'Nom affiché'], …],
            colonnes = [{ cle, type: 'case'|'nombre'|'texte'|'choix', label, min, max, large, options: [[valeur, libellé]…] }, …] ; chaque cellule = la clé « cle.de.base.<cle> »)
   Couleurs : section { ambiances: true } avec des champs type 'couleur' (cle 'couleurs.<variable>', defaut: '#…'),
             et ambiances: [{ nom, valeurs: { 'couleurs.accent': '#…', … } }] pour les boutons en un clic.
   Options : logo (image en haut), scripts / styles (chargés pour l'aperçu),
             apercuAlerte(type, { titre, nom, message }) → HTML d'une alerte aux couleurs de l'overlay
             apresApercu(boite) (facultatif) → lancé après le dessin des aperçus (ex. réduire un titre trop long, comme la vraie alerte)
   ===================================================================== */
window.ReglagesChamps = {
  // logo: 'assets/logo.svg',                 // image en haut de la page (si l'overlay a un logo)
  // Pour l'aperçu des alertes au vrai style de l'overlay (voir apercuAlerte en bas)
  scripts: ['js/commun.js', 'js/son.js'],   // son.js : pour le bouton ▶ des sons
  styles: ['css/composants.css'],

  // Ambiances en un clic (section Couleurs) : les couleurs non citées reviennent à celles du thème
  ambiances: [
    { nom: '🎃 Halloween', valeurs: { 'couleurs.accent': '#FF7A1A', 'couleurs.fond': '#140B1A' } },
    { nom: '🎄 Noël', valeurs: { 'couleurs.accent': '#D63A3A', 'couleurs.fond': '#0E2317' } },
    { nom: '↺ Couleurs d\'origine', valeurs: { 'couleurs.accent': '', 'couleurs.fond': '' } },
  ],
  sections: [
    { titre: 'La chaîne', icone: '📺', champs: [
      { cle: 'nomChaine', type: 'texte', label: 'Nom affiché sur l\'overlay' },
      { cle: 'chaineTwitch', type: 'twitch', label: 'Identifiant Twitch', aide: 'Celui de l\'adresse twitch.tv/…, en minuscules. Sert à lire le chat (aucun mot de passe).' },
    ] },
    { titre: 'Options des scènes', icone: '🎬', scenes: true, aide: 'Ce qui s\'affiche dans chaque scène (allumé = affiché). C\'est comme les options de l\'adresse (?cam=…, ?chat=0…), mais réglé une fois pour toutes ; une option écrite dans l\'adresse d\'une source passe avant.', champs: [
      { cle: 'afficherZones', type: 'case', label: 'Afficher la taille et la position des zones (webcam, contenu, jeu)', aide: 'À cocher le temps de placer la webcam et le jeu dans OBS, puis à décocher.' },
    ] },
    { titre: 'Couleurs', icone: '🎨', ambiances: true, aide: 'Choisis une ambiance en un clic, ou change une couleur à la main. ↺ = la couleur d\'origine.', champs: [
      { cle: 'couleurs.accent', type: 'couleur', label: 'Couleur principale', defaut: '#FF9F1C' },
      { cle: 'couleurs.fond', type: 'couleur', label: 'Fond', defaut: '#101418' },
    ] },
    { titre: 'Démarrage', icone: '⏳', champs: [
      { cle: 'demarrage.titre', type: 'texte', label: 'Titre' },
      { cle: 'demarrage.minutes', type: 'nombre', label: 'Compte à rebours (minutes)', min: 0 },
      { cle: 'demarrage.heure', type: 'heure', label: '… ou heure fixe', aide: 'Si elle est remplie, elle passe avant les minutes (ex. 20:30 : le compteur arrive à zéro à 20 h 30). Vide = compte à rebours en minutes.' },
      { cle: 'demarrage.texteFin', type: 'texte', label: 'Quand le compteur arrive à zéro' },
    ] },
    { titre: 'Pause', icone: '☕', champs: [
      { cle: 'pause.titre', type: 'texte', label: 'Titre' },
    ] },
    { titre: 'Fin', icone: '👋', champs: [
      { cle: 'fin.titre', type: 'texte', label: 'Titre' },
    ] },
    { titre: 'Musiques', icone: '🎵', aide: 'La musique des scènes Démarrage, Pause, Fin et Cam seule (source sources/musique.html, la même dans les 4 : elle continue d’une scène à l’autre). Mets tes fichiers (mp3, ogg, wav, m4a) dans le dossier musiques/ de l’overlay, puis « Ajouter les fichiers du dossier musiques/ » : la durée de chaque musique se relève toute seule. Pendant le live, le pupitre (pupitre-musique.html, un dock d’OBS) lance, coupe et passe à la suivante.', champs: [
      { cle: 'musique.actif', type: 'case', label: 'Jouer la musique', aide: 'Décoché = pas de musique (le pupitre peut aussi la lancer ou la couper en direct).' },
      { cle: 'musique.aleatoire', type: 'case', label: 'Au hasard', aide: 'Décoché = dans l’ordre de la liste ci-dessous.' },
      { cle: 'musique.volume', type: 'nombre', label: 'Volume (de 0 à 1)', min: 0, max: 1, pas: 0.05, aide: '0,5 = à moitié. Se règle aussi dans le pupitre et dans le mixeur d’OBS.' },
      { cle: 'musique.liste', type: 'lignes', label: 'Les musiques', aide: 'Une ligne par musique. « Jouée » éteint = sautée. Le titre et l’auteur sont ceux affichés dans la plaque, écris-les comme tu veux. La durée se relève toute seule. ▶ pour écouter, × pour retirer de la liste (le fichier reste dans le dossier).',
        colonnes: [
          { cle: 'active', type: 'case', label: 'Jouée' },
          { cle: 'titre', label: 'Titre affiché', exemple: 'Cristaux de minuit' },
          { cle: 'auteur', label: 'Auteur', exemple: 'Synthwave Lab' },
          { cle: 'fichier', label: 'Fichier', exemple: 'musiques/ma-musique.mp3', large: true, aide: 'Le chemin depuis le dossier de l’overlay, ex. musiques/ma-musique.mp3' },
        ],
        nouvelle: { active: true }, ecouter: 'fichier', duree: 'duree', dossier: 'musiques', extensions: ['mp3', 'ogg', 'wav', 'm4a', 'flac', 'opus'] },
      { cle: 'musique.plaque.x', type: 'nombre', label: 'Plaque : milieu (X)', min: 0, max: 1920, avance: true, aide: 'En pixels depuis la gauche de l’écran (1920 de large). 960 = au centre. Dans OBS, tu peux aussi déplacer la source scène par scène.' },
      { cle: 'musique.plaque.y', type: 'nombre', label: 'Plaque : hauteur (Y)', min: 0, max: 1080, avance: true, aide: 'Le milieu de la plaque, en pixels depuis le haut de l’écran (1080 de haut).' },
      { cle: 'musique.plaque.largeurMax', type: 'nombre', label: 'Plaque : largeur maximale', min: 300, max: 1900, avance: true, aide: 'Un titre plus long est coupé par « … ».' },
    ] },
    { titre: 'Le chat', icone: '💬', champs: [
      { cle: 'chat.titre', type: 'texte', label: 'Titre de la carte du chat' },
      { cle: 'chat.maxMessages', type: 'nombre', label: 'Nombre de messages affichés', min: 1 },
      { cle: 'chat.masquerCommandes', type: 'case', label: 'Cacher les commandes (messages qui commencent par « ! »)' },
      { cle: 'chat.ignorer', type: 'liste', label: 'Comptes cachés (les bots)', aide: 'Un pseudo par ligne.' },
    ] },
    { titre: 'Objectif', icone: '🎯', champs: [
      { cle: 'objectif.affiche', type: 'choix', label: 'Ce que la barre affiche', options: [['follow', 'Les followers'], ['sub', 'Les abonnés']], aide: 'Change quand tu veux : les deux compteurs tournent toujours, la barre est tout de suite juste.' },
      { cle: 'objectif.automatique', type: 'case', label: 'Les vrais nombres de la chaîne, depuis StreamElements', aide: 'Lus au branchement, puis à chaque nouveau follow ou abonnement. Décoché : compté à la main, depuis « nombre de départ ».' },
      { cle: 'objectif.follow.titre', type: 'texte', label: 'Followers : nom de l\'objectif' },
      { cle: 'objectif.follow.cible', type: 'nombre', label: 'Followers : objectif à atteindre', min: 1 },
      { cle: 'objectif.follow.depart', type: 'nombre', label: 'Followers : nombre de départ', min: 0, aide: 'Seulement sans StreamElements (ou avant sa première réponse). Le changer remet ce compteur à cette valeur.' },
      { cle: 'objectif.sub.titre', type: 'texte', label: 'Abonnés : nom de l\'objectif' },
      { cle: 'objectif.sub.cible', type: 'nombre', label: 'Abonnés : objectif à atteindre', min: 1 },
      { cle: 'objectif.sub.depart', type: 'nombre', label: 'Abonnés : nombre de départ', min: 0, aide: 'Seulement sans StreamElements (ou avant sa première réponse). Le changer remet ce compteur à cette valeur.' },
    ] },
    { titre: 'Bandeau d\'infos', icone: '📰', aide: 'La barre en bas des scènes : décoche ce que tu ne veux pas voir.', champs: [
      { cle: 'bandeau.follow', type: 'case', label: 'Dernier follow' },
      { cle: 'bandeau.abonne', type: 'case', label: 'Dernier abonné', aide: 'Seulement si ta chaîne est affiliée ou partenaire.' },
      { cle: 'bandeau.soutien', type: 'case', label: 'Dernier don ou bits', aide: 'Décoche si tu ne reçois ni dons ni bits.' },
      { cle: 'bandeau.objectif', type: 'case', label: 'L\'objectif et sa mini-jauge' },
    ] },
    { titre: 'Alertes', icone: '🔔', alertes: true, champs: [
      { cle: 'alertes.duree', type: 'nombre', label: 'Durée d\'affichage (secondes)', min: 2 },
      { cle: 'alertes.son', type: 'case', label: 'Son des alertes' },
      { cle: 'alertes.volume', type: 'nombre', label: 'Volume (de 0 à 1)', min: 0, max: 1, pas: 0.05 },
      { cle: 'alertes.anonyme', type: 'texte', label: 'Nom quand Twitch ne donne pas le destinataire d\'un cadeau' },
    ] },
    { titre: 'Sons des alertes', icone: '🔊', sons: true, aide: 'Chaque alerte a son propre son, pour la reconnaître à l\'oreille en jouant. ▶ pour écouter. Laisse vide pour garder le son de l\'overlay, écris « aucun » pour ne rien jouer, ou mets ton propre fichier (mp3, wav, ogg) dans le dossier sons/ et écris son nom : sons/follow.mp3.', champs: [] },
    { titre: 'StreamElements (alertes, bandeau, objectif)', icone: '🔌', aide: 'Le lien entre ta chaîne Twitch et l\'overlay, par internet : rien à installer. Le jeton est un SECRET : il reste dans mes-reglages.js, sur ton PC (jamais dans les mises à jour). Ne le montre pas en live.', champs: [
      { cle: 'streamelements.actif', type: 'case', label: 'Se connecter à StreamElements' },
      { cle: 'streamelements.jeton', type: 'secret', label: 'Ton jeton StreamElements (JWT Token)', aide: 'streamelements.com › ton avatar en haut à droite › ta chaîne › « Afficher les secrets » › copie le JWT Token, colle-le ici (tuto, section 6).' },
    ] },
    { titre: 'Kit de chaîne Twitch', icone: '📺', aide: 'Les textes des images de ta chaîne Twitch (ouvre chaine/kit.html pour les voir). Après un changement, refais les images : OBS › Outils › Scripts › « Refaire les images du kit Twitch ».', champs: [
      { cle: 'chaine.slogan', type: 'texte', label: 'Slogan (bannière de profil)' },
      { cle: 'chaine.horsLigne', type: 'texte', label: 'Texte de l\'écran hors-ligne' },
      { cle: 'chaine.dons.titre', type: 'texte', label: 'Page de dons StreamElements : titre' },
      { cle: 'chaine.dons.texte', type: 'texte', label: 'Page de dons StreamElements : petite phrase' },
      { cle: 'chaine.panneaux', type: 'liste', label: 'Panneaux de bio', aide: 'Un titre par ligne, dans l’ordre de ta chaîne. Un nom de réseau (Discord, YouTube, TikTok, Instagram, X (Twitter), Twitch, Kick, Bluesky), « Mes sites » ou « Mes créations » prend son logo : retire ceux que tu n’utilises pas.' },
      { cle: 'chaine.planning', type: 'paires', planning: true, label: 'Planning (panneau de bio)', aide: 'Une ligne par jour : « Mercredi | 20h30 », ou avec le jeu : « Mercredi | 20h30 | Minecraft ». Rempli, le panneau Planning affiche ta semaine ; vide, il garde juste son titre.' },
    ] },
    // Scène JDR (FACULTATIVE : seulement si l'overlay a scenes/jdr.html ; sinon retirer cette section et config.js › jdr)
    { titre: 'Scène JDR (CodexVTT)', icone: '🎲', aide: 'La scène des parties de jeu de rôle (scenes/jdr.html) : le décor, le nom de la campagne, le chat, un trou pour la capture de la table de jeu, et les cadres des personnages. Les PV et la ressource en cours se changent pendant la partie dans le pupitre (pupitre-jdr.html, un dock d’OBS : voir TUTO-JDR).', champs: [
      { cle: 'jdr.titre', type: 'texte', label: 'Nom de la campagne', aide: 'Affiché en haut à droite, au-dessus du chat.' },
      { cle: 'jdr.barres.pv', type: 'case', label: 'Barre de PV sur les cadres', aide: 'Pour les personnages qui ont un maximum de PV dans le tableau ci-dessous.' },
      { cle: 'jdr.barres.ressource', type: 'case', label: 'Une 2e barre (ressource)', aide: 'Mana, ki, énergie… : pour les personnages qui ont un maximum de ressource.' },
      { cle: 'jdr.barres.nomRessource', type: 'texte', label: 'Nom de la ressource', aide: 'Écrit sur la 2e barre, ex. Mana.' },
    ] },
    { titre: 'Scène JDR : les personnages', icone: '🧙', aide: 'Un cadre par ligne cochée « Présent », dans cet ordre. PV max et Ressource max : 0 = pas de barre pour lui. Le portrait est une case vide : dans OBS, pose l’image du personnage dessous (scenes/jdr.html?apercu=1 donne sa place exacte, voir TUTO-JDR).', tableau: {
      lignes: [['jdr.places.mj', '👑 Maître du jeu'], ['jdr.places.p1', 'Place 1'], ['jdr.places.p2', 'Place 2'], ['jdr.places.p3', 'Place 3'],
        ['jdr.places.p4', 'Place 4'], ['jdr.places.p5', 'Place 5'], ['jdr.places.p6', 'Place 6']],
      colonnes: [
        { cle: 'present', type: 'case', label: 'Présent' },
        { cle: 'nom', type: 'texte', label: 'Nom' },
        { cle: 'sous', type: 'texte', label: 'Sous-titre' },
        { cle: 'joueur', type: 'texte', label: 'Joué par' },
        { cle: 'pv', type: 'nombre', label: 'PV max', min: 0 },
        { cle: 'ressource', type: 'nombre', label: 'Ressource max', min: 0 },
      ],
    }, champs: [] },
    { titre: 'Mises à jour', icone: '🔄', aide: 'D\'où l\'overlay se met à jour : bouton « Mettre à jour l\'overlay » du script OBS (outils/actualiser-obs.lua), ou double-clic sur mettre-a-jour.cmd. Tes réglages (mes-reglages.js) ne sont jamais remplacés ; l\'ancienne version est gardée dans sauvegardes.', champs: [
      { cle: 'miseAJour.adresse', type: 'texte', label: 'Adresse du serveur des overlays', aide: 'Ex. https://overlays.bastien-lambour.fr (celle de la page de téléchargement). À ne changer que si on te le dit.' },
    ] },
    { titre: 'Mode test', icone: '🧪', champs: [
      { cle: 'test.noms', type: 'liste', label: 'Pseudos des fausses alertes (?test=1)', aide: 'Un pseudo par ligne.' },
    ] },
  ],

  tests: [
    ['🔔 Alertes', 'sources/alertes.html?test=1'],
    ['⏳ Démarrage', 'scenes/demarrage.html?test=1'],
    ['☕ Pause', 'scenes/pause.html?test=1'],
    ['💬 Cam seule', 'scenes/cam-seule.html?test=1'],
    ['🖥 Contenu', 'scenes/contenu.html?test=1'],
    ['🎮 Jeu', 'scenes/jeu.html?test=1'],
    ['👋 Fin', 'scenes/fin.html?test=1'],
  ],

  // Aperçu d'une alerte dans reglages.html : reprendre le HTML de sources/alertes.html (mêmes classes, mêmes icônes),
  // réduit avec zoom. Sans cette fonction, la page affiche une carte générique.
  apercuAlerte(type, { titre, nom, message }) {
    const e = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return `<div class="alerte" style="position:relative;zoom:.42;width:100%">
      <div class="alerte-titre">${e(titre)}</div><div class="alerte-nom">${e(nom)}</div><div class="alerte-msg">${e(message)}</div></div>`;
  },
};
