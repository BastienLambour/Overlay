/* =====================================================================
   JOHN VON GURT — Ce que montre la page reglages.html : les réglages de
   config.js, rangés par écran, avec un libellé et une aide en français simple.
   Un réglage absent d'ici apparaît quand même, dans « Autres réglages ».
   Types : texte · twitch · nombre · case · liste (une ligne = un élément) ·
           paires (« A | B » par ligne) · choix · secret · heure · couleur · son
           (champ « avance: true » : rangé dans « Réglages avancés », replié) · (section « scenes: true » : le tableau des options des scènes, construit depuis config.js › options)
   ===================================================================== */
window.ReglagesChamps = {
  // Pour l'aperçu des alertes aux couleurs de l'overlay (icônes et styles des vraies alertes)
  scripts: ['js/commun.js', 'js/son.js'],   // son.js : pour le bouton ▶ des sons
  styles: ['css/composants.css'],
  // Colonnes en plus dans le tableau des options des scènes (clé de config.js › options → titre)
  elements: { coins: '🖼️ Cadre écran', cadre: '🖼️ Cadre écran' },

  // Ambiances en un clic (section Couleurs) : chacune règle les 9 couleurs ; '' = la couleur d'origine du thème
  ambiances: [
    { nom: '❄️ Bleu glace', valeurs: { 'couleurs.accent': '#4CC9F0', 'couleurs.flamme': '#B8F0FF', 'couleurs.trait': '#E4F1FA', 'couleurs.doux': '#7A8FA3', 'couleurs.fond': '#08101A', 'couleurs.fond-2': '#0E1926', 'couleurs.coque': '#101C2A', 'couleurs.ok': '#5BD69A', 'couleurs.alerte': '#FF4D4D' } },
    { nom: '💚 Vert terminal', valeurs: { 'couleurs.accent': '#39FF88', 'couleurs.flamme': '#C8FFD9', 'couleurs.trait': '#DFF5E6', 'couleurs.doux': '#6B8A75', 'couleurs.fond': '#050A07', 'couleurs.fond-2': '#0A130D', 'couleurs.coque': '#0E1A12', 'couleurs.ok': '#7CFFB2', 'couleurs.alerte': '#FF5C5C' } },
    { nom: '🌌 Violet nébuleuse', valeurs: { 'couleurs.accent': '#B388FF', 'couleurs.flamme': '#F0D9FF', 'couleurs.trait': '#EEE8F8', 'couleurs.doux': '#8A7FA0', 'couleurs.fond': '#0D0A16', 'couleurs.fond-2': '#150F22', 'couleurs.coque': '#1A1329', 'couleurs.ok': '#5BD69A', 'couleurs.alerte': '#FF4D4D' } },
    { nom: '🔴 Rouge Mars', valeurs: { 'couleurs.accent': '#FF5A36', 'couleurs.flamme': '#FFC48A', 'couleurs.trait': '#F3E7E2', 'couleurs.doux': '#94807A', 'couleurs.fond': '#120A09', 'couleurs.fond-2': '#1B0F0D', 'couleurs.coque': '#211311', 'couleurs.ok': '#5BD69A', 'couleurs.alerte': '#FFD23F' } },
    { nom: '💗 Rose néon', valeurs: { 'couleurs.accent': '#FF4FA3', 'couleurs.flamme': '#FFC2E2', 'couleurs.trait': '#F6E9F2', 'couleurs.doux': '#8F7FA0', 'couleurs.fond': '#0E0912', 'couleurs.fond-2': '#170F1D', 'couleurs.coque': '#1D1325', 'couleurs.ok': '#5BD69A', 'couleurs.alerte': '#FF4D4D' } },
    { nom: '☀️ Clair', valeurs: { 'couleurs.accent': '#E07B00', 'couleurs.flamme': '#FFE08A', 'couleurs.trait': '#1D242B', 'couleurs.doux': '#6F7880', 'couleurs.fond': '#E4E6E1', 'couleurs.fond-2': '#D8DBD5', 'couleurs.coque': '#EEF0EC', 'couleurs.ok': '#2E9E6B', 'couleurs.alerte': '#E03A3A' } },
    { nom: '🎃 Halloween', valeurs: { 'couleurs.accent': '#FF6A00', 'couleurs.flamme': '#B57CFF', 'couleurs.trait': '#F3E8FF', 'couleurs.doux': '', 'couleurs.fond': '#0E0812', 'couleurs.fond-2': '#180D1E', 'couleurs.coque': '', 'couleurs.ok': '', 'couleurs.alerte': '' } },
    { nom: '🎄 Noël', valeurs: { 'couleurs.accent': '#E63946', 'couleurs.flamme': '#F5C542', 'couleurs.trait': '#EEF6EF', 'couleurs.doux': '', 'couleurs.fond': '#06130C', 'couleurs.fond-2': '#0C1F14', 'couleurs.coque': '', 'couleurs.ok': '', 'couleurs.alerte': '' } },
    { nom: '↺ Couleurs d’origine (orange)', valeurs: { 'couleurs.accent': '', 'couleurs.flamme': '', 'couleurs.trait': '', 'couleurs.doux': '', 'couleurs.fond': '', 'couleurs.fond-2': '', 'couleurs.coque': '', 'couleurs.ok': '', 'couleurs.alerte': '' } },
  ],

  sections: [
    { titre: 'La chaîne', icone: '🚀', champs: [
      { cle: 'nomChaine', type: 'texte', label: 'Nom affiché sur l\'overlay' },
      { cle: 'chaineTwitch', type: 'twitch', label: 'Identifiant Twitch', aide: 'Celui de l\'adresse twitch.tv/…, en minuscules. Sert à lire le chat (aucun mot de passe).' },
      { cle: 'scenes.grade', type: 'texte', label: 'Ton grade', aide: 'Affiché sous la cam : « John Von Gurt — Commandant ».' },
      { cle: 'scenes.statutEnDirect', type: 'texte', label: 'Statut pendant le live' },
    ] },
    { titre: 'Options des scènes', icone: '🎬', scenes: true, aide: 'Ce qui s\'affiche dans chaque scène (allumé = affiché). C\'est comme les options de l\'adresse (?cam=…, ?chat=0…), mais réglé une fois pour toutes ; une option écrite dans l\'adresse d\'une source passe avant.', champs: [
      { cle: 'afficherZones', type: 'case', label: 'Afficher la taille et la position des zones (webcam, contenu, jeu)', aide: 'À cocher le temps de placer la webcam et le jeu dans OBS, puis à décocher.' },
    ] },
    { titre: 'Sons (démarrage et fin)', icone: '🔊', aide: 'Bruits de fusée et musique des scènes « démarrage » et « fin » (dans OBS, coche « Contrôler l\'audio via OBS » sur la source de la scène). Ta voix du compte à rebours : dépose tes fichiers 15.mp3 … 1.mp3 et 0.mp3 dans assets/audio/voix/ (un fichier absent = silence).', champs: [
      { cle: 'audio.actif', type: 'case', label: 'Activer les sons', aide: 'Décoché : aucun son dans les scènes « démarrage » et « fin ».' },
      { cle: 'audio.volume', type: 'nombre', label: 'Volume général', min: 0, max: 1, pas: 0.05, aide: 'De 0 (silence) à 1 (maximum).' },
      { cle: 'audio.voixVolume', type: 'nombre', label: 'Volume de ta voix', min: 0, max: 1, pas: 0.05, aide: 'Pour tes annonces du compte à rebours. De 0 à 1, multiplié par le volume général.' },
      { cle: 'audio.reperes', type: 'liste', avance: true, label: 'Annonces avant T-15 s', aide: 'Une ligne par son : « secondes restantes | fichier ». Ex. « 60 » joue assets/audio/voix/60.mp3 à T-60 s ; « 30 | sons/ouverture.mp3 » joue ce fichier à T-30 s. Un repère n\'est joué que si le compte à rebours est assez long.' },
      { cle: 'audio.volumes.preparation', type: 'nombre', avance: true, label: 'Pas de tir (ambiance)', min: 0, pas: 0.05, aide: '1 = comme livré.' },
      { cle: 'audio.volumes.chauffe', type: 'nombre', avance: true, label: 'Moteurs qui chauffent', min: 0, pas: 0.05 },
      { cle: 'audio.volumes.decollage', type: 'nombre', avance: true, label: 'Décollage', min: 0, pas: 0.05 },
      { cle: 'audio.volumes.propulseur', type: 'nombre', avance: true, label: 'Propulseur en vol', min: 0, pas: 0.05 },
      { cle: 'audio.volumes.atterrissage', type: 'nombre', avance: true, label: 'Atterrissage', min: 0, pas: 0.05 },
      { cle: 'audio.volumes.musique', type: 'nombre', avance: true, label: 'Musique de fin', min: 0, pas: 0.05 },
    ] },
    { titre: 'Couleurs', icone: '🎨', ambiances: true, aide: 'Choisis une ambiance en un clic, ou change une couleur à la main. ↺ = la couleur d\'origine.', champs: [
      { cle: 'couleurs.accent', type: 'couleur', label: 'Accent (orange « attention »)', defaut: '#FF9F1C' },
      { cle: 'couleurs.flamme', type: 'couleur', label: 'Flamme de la fusée', defaut: '#FFE08A' },
      { cle: 'couleurs.fond', type: 'couleur', label: 'Fond', defaut: '#0B0E13' },
      { cle: 'couleurs.fond-2', type: 'couleur', label: 'Fond des cadres', defaut: '#11151C' },
      { cle: 'couleurs.trait', type: 'couleur', label: 'Traits et texte', defaut: '#E6EAEE' },
      { cle: 'couleurs.doux', type: 'couleur', label: 'Texte secondaire', defaut: '#7C8793' },
      { cle: 'couleurs.coque', type: 'couleur', label: 'Décors (pas de tir, réservoirs…)', defaut: '#141920' },
      { cle: 'couleurs.ok', type: 'couleur', label: 'Validé (vert)', defaut: '#5BD69A' },
      { cle: 'couleurs.alerte', type: 'couleur', label: 'Alerte (rouge : balises, REC)', defaut: '#FF4D4D' },
    ] },
    { titre: 'Démarrage (la fusée sur le pas de tir)', icone: '⏱️', champs: [
      { cle: 'demarrage.titre', type: 'texte', label: 'Titre' },
      { cle: 'demarrage.statut', type: 'texte', label: 'Statut pendant le ravitaillement' },
      { cle: 'demarrage.minutes', type: 'nombre', label: 'Compte à rebours (minutes)', min: 0, aide: 'Le ravitaillement se termine à T-30 s, puis décompte final de 10 s et décollage. Se change aussi dans OBS : Interagir › bouton ⚙ DURÉE.' },
      { cle: 'demarrage.heure', type: 'heure', label: '… ou heure fixe', aide: 'Si elle est remplie, elle passe avant les minutes (ex. 20:30 : le compteur arrive à zéro à 20 h 30). Vide = compte à rebours en minutes.' },
      { cle: 'demarrage.verifications', type: 'liste', label: 'Liste des vérifications', aide: 'Une vérification par ligne ; elles se cochent pendant le ravitaillement.' },
      { cle: 'demarrage.activites', type: 'liste', label: 'Ligne d’activité (bas du panneau)', aide: 'Une ligne par vérification, dans le même ordre : ce qui s’affiche pendant qu’elle est en cours. Reste court.' },
      { cle: 'demarrage.popupSecondes', type: 'nombre', label: 'Durée du message « Ravitaillement terminé » (secondes)', min: 1 },
      { cle: 'demarrage.ravitaillementTermine', type: 'texte', label: 'Fin du ravitaillement' },
      { cle: 'demarrage.sequenceFinale', type: 'texte', label: 'Séquence finale' },
      { cle: 'demarrage.statutSequenceFinale', type: 'texte', label: 'Statut pendant la séquence finale' },
      { cle: 'demarrage.decollage', type: 'texte', label: 'Au décollage' },
      { cle: 'demarrage.lancementReussi', type: 'texte', label: 'Après le décollage' },
      { cle: 'demarrage.statutDecollage', type: 'texte', label: 'Statut après le décollage' },
      { cle: 'demarrage.fermeturePanneauSecondes', type: 'nombre', label: 'Secondes avant que le panneau se ferme et que la caméra suive la fusée', min: 0 },
      { cle: 'demarrage.activiteAllumage', type: 'texte', label: 'Activité à l’allumage' },
      { cle: 'demarrage.activiteDecollage', type: 'texte', label: 'Activité au décollage' },
      { cle: 'demarrage.activiteReussi', type: 'texte', label: 'Activité après le décollage' },
    ] },
    { titre: 'Pause', icone: '📡', champs: [
      { cle: 'pause.titre', type: 'texte', label: 'Titre' },
      { cle: 'pause.statut', type: 'texte', label: 'Statut' },
    ] },
    { titre: 'Fin (alunissage)', icone: '🌙', champs: [
      { cle: 'fin.titre', type: 'texte', label: 'Titre' },
      { cle: 'fin.statut', type: 'texte', label: 'Statut' },
      { cle: 'fin.message', type: 'texte', label: 'Message', large: true },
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
      { cle: 'chat.memoireMinutes', type: 'nombre', label: 'Mémoire (minutes)', min: 0, aide: 'En changeant de scène, le chat réaffiche les messages de ces dernières minutes. 0 = jamais.' },
      { cle: 'chat.masquerCommandes', type: 'case', label: 'Cacher les commandes (messages qui commencent par « ! »)' },
      { cle: 'chat.ignorer', type: 'liste', label: 'Comptes cachés (les bots)', aide: 'Un pseudo par ligne.' },
    ] },
    { titre: 'Objectif (jauge Terre → Lune)', icone: '🎯', champs: [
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
      { cle: 'bandeau.follow', type: 'case', label: '« Dernière recrue » : dernier follow' },
      { cle: 'bandeau.abonne', type: 'case', label: '« Dernier abonné » : dernier abonné', aide: 'Seulement si ta chaîne est affiliée ou partenaire.' },
      { cle: 'bandeau.soutien', type: 'case', label: '« Dernier soutien » : dernier don ou bits', aide: 'Décoche si tu ne reçois ni dons ni bits.' },
      { cle: 'bandeau.objectif', type: 'case', label: 'L\'objectif et sa mini-jauge' },
    ] },
    { titre: 'Alertes', icone: '🔔', alertes: true, champs: [
      { cle: 'alertes.duree', type: 'nombre', label: 'Durée d\'affichage (secondes)', min: 2 },
      { cle: 'alertes.son', type: 'case', label: 'Son des alertes' },
      { cle: 'alertes.volume', type: 'nombre', label: 'Volume (de 0 à 1)', min: 0, max: 1, pas: 0.05 },
      { cle: 'alertes.anonyme', type: 'texte', label: 'Nom quand Twitch ne donne pas le destinataire d\'un cadeau' },
    ] },
    { titre: 'Sons des alertes', icone: '🔊', sons: true, aide: 'Chaque alerte a son propre son, pour la reconnaître à l\'oreille en jouant. ▶ pour écouter. Laisse vide pour garder le son de l\'overlay, écris « aucun » pour ne rien jouer, ou mets ton propre fichier (mp3, wav, ogg) dans le dossier sons/ et écris son nom : sons/follow.mp3.', champs: [] },
    { titre: 'Petits textes de décor', icone: '🛰️', champs: [
      { cle: 'decor.protocole', type: 'texte', label: 'Version du protocole' },
      { cle: 'decor.capteurs', type: 'texte', label: 'Capteurs' },
      { cle: 'decor.exploration', type: 'texte', label: 'Exploration' },
    ] },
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
    ['🎲 Scène JDR (avec ses zones)', 'scenes/jdr.html?apercu=1'],
    ['🔔 Alertes', 'sources/alertes.html?test=1'],
    ['🚀 Démarrage (1 min)', 'scenes/demarrage.html?minutes=1'],
    ['📡 Pause', 'scenes/pause.html?test=1'],
    ['💬 Cam seule', 'scenes/cam-seule.html?test=1'],
    ['🖥 Contenu', 'scenes/contenu.html?test=1'],
    ['🎮 Jeu', 'scenes/jeu.html?test=1'],
    ['🌙 Fin', 'scenes/fin.html'],
  ],

  // Aperçu d'une alerte, avec les mêmes styles et icônes que la vraie source (sources/alertes.html)
  apercuAlerte(type, { titre, nom, message }) {
    const ICONES = { follow: 'casque', sub: 'fusee', resub: 'fusee', giftsub: 'groupe', giftbomb: 'groupe', bits: 'carburant', raid: 'radar', don: 'coeur', objectif: 'cible' };
    const e = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const ico = typeof Commun !== 'undefined' ? (Commun.icones[ICONES[type]] || '') : '';
    return `<div class="alerte" style="position:relative;zoom:.42;width:100%">
      <div class="alerte-icone"><span>${ico}</span></div>
      <div class="alerte-corps"><div class="alerte-tete"><span>Transmission entrante</span><span class="hachures"></span></div>
        <div class="alerte-titre">${e(titre)}</div><div class="alerte-nom">${e(nom)}</div>
        <div class="alerte-msg visible">${e(message)}</div></div></div>`;
  },
};
