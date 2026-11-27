/* =====================================================================
   MORDETHRHEDAN — Configuration de l'overlay : c'est ici qu'on modifie les textes.
   Le plus simple : ouvre reglages.html (un formulaire qui modifie ce fichier).
   Enregistre, puis actualise la source dans OBS (clic droit > Actualiser).
   Règles : garde les guillemets "…" autour des textes et la virgule en fin de ligne.
   ===================================================================== */
window.CONFIG = {
  nomChaine: "Mordethrhedan",

  // Identifiant technique de l'overlay (nom du dossier) : sépare les compteurs d'un overlay à l'autre.
  id: "mordethrhedan",

  // Identifiant Twitch de la chaîne (celui de l'adresse twitch.tv/xxxx), en minuscules.
  // Sert à lire le chat (aucun mot de passe nécessaire).
  chaineTwitch: "mordethrhedan",

  // Couleur des cadres ET des éclats du fond.
  // Nom : "vert", "rouge", "bleu", "violet", "orange", "cyan", "jaune", "rose"
  // ou un code couleur, ex. "#FFD400".
  // Peut aussi se changer source par source dans OBS : jeu.html?couleur=rouge
  couleur: "vert",

  // Intensité du halo autour des cadres : "leger", "moyen" ou "fort"
  halo: "leger",

  fond: {
    graine: 7,          // change ce nombre pour obtenir un autre motif de facettes
    animation: true,    // éclats qui respirent très doucement (false = fond fixe)
  },

  // Étiquettes « taille + position » affichées dans les zones où placer la webcam / le contenu / le jeu.
  // Désactivées par défaut. Mets true le temps de régler la webcam et le jeu dans OBS (ou ?zones=1 dans l'adresse).
  afficherZones: false,

  // --- Options des scènes : comme les options d'adresse (?cam=…, ?chat=0…), mais pour de bon ---
  // true = affiché · false = caché · cam (scène Jeu) : "bas-droite", "bas-gauche", "haut-droite", "haut-gauche", "aucune",
  // ou une position perso { x: 1200, y: 700, l: 420, h: 236 } (pixels 1920 × 1080). Les préréglages et leurs coordonnées : js/zones.js.
  // Une option écrite dans l'adresse d'une source passe avant. Le plus simple : reglages.html › Options des scènes.
  // derniers : la ligne du bas (dernier follow / sub / raid / série). chat en Speedrun : false = LiveSplit visible.
  options: {
    jeu: { cam: "haut-gauche" },
    cam: { pseudo: true },          // sources/cam.html : le pseudo sur le cadre de la cam (false = sans)
    "cam-seule": { chat: true },
    contenu: { chat: true },
    speedrun: { chat: false },
    jdr: { chat: true },
    demarrage: { chat: true },
    pause: { chat: true },
    fin: { chat: true },
  },

  // --- Couleurs : pour changer d'ambiance sans toucher au thème (ex. Halloween) ---
  // Un code couleur (ex. "#FF7A1A") remplace la couleur du thème ; vide = la couleur d'origine.
  // Le plus simple : reglages.html › Couleurs (avec des ambiances en un clic).
  couleurs: {
    fond:             "",   // Fond (autour de ton image)
    texte:            "",   // Texte
    doux:             "",   // Texte secondaire
  },
  // Mes ambiances (créées dans reglages.html › Couleurs › « Sauvegarder ces couleurs ») :
  // un nom et les couleurs qu'elle remet, ex. { nom: "Batman", valeurs: { "couleurs.accent": "#F5C518", "couleurs.fond": "#0B0B0D" } }
  ambiances: [],

  // ---------------------------------------------------------------------
  // StreamElements (gratuit, par internet) : fait le lien entre Twitch et l'overlay pour les follows,
  // abonnements, bits, raids, dons, et les vrais nombres de followers / abonnés de l'objectif. TUTO, section 6.
  // Le jeton se colle dans reglages.html › StreamElements : il reste dans mes-reglages.js (jamais livré ni partagé).
  // ---------------------------------------------------------------------
  streamelements: {
    actif: true,
    jeton: "",           // le « JWT Token » du compte StreamElements (secret !) — ne l'écris pas ici, mais dans reglages.html
  },

  // Écrans avec un grand titre (posés sur ton image)
  demarrage: {
    titre: "Ça commence bientôt",
    // Durée du compte à rebours en minutes (ou dans l'URL : demarrage.html?minutes=10)
    minutes: 10,
    heure: "",            // … ou heure fixe "20:30" : prioritaire sur les minutes (vide = compte à rebours en minutes)
    finCompte: "C'est parti !",
  },
  pause: {
    titre: "Petite pause<br>en cours",   // <br> = retour à la ligne
  },
  fin: {
    titre: "Merci d'être<br>passés !",
  },
  // Assombrit légèrement ton image derrière les titres (0 = pas du tout, 0.6 = beaucoup)
  voile: 0.35,

  // --- Ligne du bas : derniers événements ---
  // Sub, raid et série de visionnage arrivent tout seuls par le chat Twitch.
  // Le follow (et aussi sub et raid) vient de StreamElements, comme les alertes (voir « streamelements »).
  derniers: {
    follow: "Dernier follow",
    sub:    "Dernier sub",
    raid:   "Dernier raid",
    serie:  "Série de visionnage",
    vide:   "—",                // affiché tant qu'il n'y a encore personne
  },

  // --- Musique des scènes Démarrage, Pause, Fin et Cam seule ---
  // Jouée par la source sources/musique.html, la MÊME dans ces 4 scènes (voir TUTO) : elle continue d'une
  // scène à l'autre, et s'arrête dans les autres scènes. Le titre, l'auteur, le temps et une barre de
  // progression s'affichent dans une plaque, en bas du grand cadre.
  // Pendant le live : le pupitre (pupitre-musique.html, un dock d'OBS) lance, coupe, passe à la suivante.
  musique: {
    actif: true,                // false = pas de musique (le pupitre peut aussi la couper en direct)
    aleatoire: true,            // true = au hasard ; false = dans l'ordre de la liste
    volume: 0.5,                // de 0 (muet) à 1 (le plus fort) ; à régler aussi dans le mixeur d'OBS
    // Tes musiques : mets les fichiers (mp3, ogg, wav, m4a) dans le dossier musiques/ de l'overlay, puis
    // reglages.html › Musiques › « Ajouter les fichiers du dossier musiques/ ».
    // Une musique = { active: true, titre: "…", auteur: "…", fichier: "musiques/xxx.mp3" } (active: false = sautée).
    liste: [],
  },


  // Chat intégré
  chat: {
    maxMessages: 12,
    ignorer: ["nightbot", "streamelements", "streamlabs", "moobot", "fossabot", "wizebot"],
    masquerCommandes: true,     // cache les messages qui commencent par « ! »
    memoireMinutes: 10,      // en changeant de scène, le chat réaffiche les messages des 10 dernières minutes (0 = jamais)
  },

  // --- Objectif (source objectif.html) ---
  // La barre affiche au choix les followers OU les abonnés : chacun son titre, sa cible et son compteur.
  // Avec StreamElements (tuto, section 6), les VRAIS nombres de la chaîne
  // arrivent tout seuls ; « depart » ne sert alors qu'au tout premier affichage (ou si automatique: false).
  // Le plus simple : reglages.html › Objectif.
  objectif: {
    affiche: "follow",   // ce que la barre affiche : "follow" (followers) ou "sub" (abonnés)
    automatique: true,   // les vrais nombres depuis StreamElements (false = compté à la main, depuis « depart »)
    follow: { titre: "Objectif followers", cible: 100, depart: 0 },
    sub:    { titre: "Objectif abonnés", cible: 10, depart: 0 },
  },

  // Alertes
  alertes: {
    duree: 6,                   // secondes d'affichage de chaque alerte
    son: true,
    volume: 0.5,                // de 0 à 1
    // Un son par alerte. Vide = le son de l'overlay (chaque alerte a le sien) · "aucun" = pas de son ·
    // sinon ton propre fichier, rangé dans le dossier sons/ : ex. "sons/follow.mp3" (mp3, wav ou ogg).
    // Le plus simple : reglages.html › Sons des alertes (avec un bouton ▶ pour écouter).
    sons: {
      follow: "", sub: "", resub: "", giftsub: "", giftbomb: "",
      bits: "", raid: "", don: "", objectif: "",
    },
    anonyme: "quelqu’un",   // nom affiché quand Twitch ne donne pas le destinataire d'un abonnement offert
    // {nom} {montant} {mois} {nombre} {destinataire} sont remplacés automatiquement
    textes: {
      follow:   { titre: "Nouveau follow",        message: "rejoint l'aventure" },
      sub:      { titre: "Nouvel abonné",         message: "s'abonne à la chaîne" },
      resub:    { titre: "Réabonnement",          message: "est abonné depuis {mois} mois" },
      giftsub:  { titre: "Abonnement offert",     message: "offre un abonnement à {destinataire}" },
      giftbomb: { titre: "Pluie d'abonnements !", message: "offre {nombre} abonnements" },
      bits:     { titre: "Bits !",                message: "envoie {montant} bits" },
      raid:     { titre: "Raid !",                message: "arrive avec {montant} viewers" },
      don:      { titre: "Merci pour le don !",   message: "offre {montant}" },
      objectif: { titre: "Objectif atteint !",    message: "merci à tous !" },
    },
  },

  // --- Kit de chaîne Twitch (chaine/kit.html) : textes des visuels de la chaîne ---
  chaine: {
    slogan: "Speedrun & jeux, en néon",
    horsLigne: "Hors ligne",
    // Page de dons StreamElements (bannière 640×200 et fond 1920×1080 du kit) : titre et petite phrase
    dons: { titre: "Soutenir la chaîne", texte: "Merci de faire briller le néon" },
    planning: [                       // jours et heures de stream, ex. ["Mercredi", "20h30"]
    ],
    // Titres des panneaux de bio (320×160) : on n'exporte que ceux listés ici. Un nom de réseau (Discord, YouTube, TikTok,
    // Instagram, X, Twitch, Kick, Bluesky) prend son logo (aussi « Mes sites », « Mes créations ») : retire ceux que tu n'utilises pas
    panneaux: ["À propos", "Planning", "Règles", "Matériel", "Commandes", "Soutenir", "Mes créations",
      "Discord", "YouTube", "TikTok", "Instagram", "X (Twitter)"],
  },

  // Mode test (?test=1) : pseudos utilisés pour les fausses alertes
  test: {
    noms: ["Kaelis", "Pey_J", "Shauni", "Double_H", "Jade_BGE", "Secundo", "Zaltar", "Hillys"],
  },

  // --- Scène JDR : les parties de jeu de rôle sur CodexVTT ---
  // La scène n'a que le décor, le titre et le chat. La table (capture), les cartes des personnages et les jets viennent de
  // CodexVTT, en sources OBS à part (« Les cartes des personnages », « Les animations des jets » : CodexVTT › labo › Sources
  // pour OBS) ; leurs réglages (personnages, MJ, sous-titres, thème) se font là-bas. Voir le TUTO, fiche JDR.
  jdr: {
    titre: "",                     // le nom de la campagne (en haut à droite)
    barres: { pv: true, ressource: false, nomRessource: "Mana" },   // les barres des cadres ; nomRessource = le nom de la 2e (mana, ki…)
    // Les cadres des personnages, dans l'ordre : le MJ puis 6 places (un cadre par place « present »). nom ; sous = le sous-titre ;
    // joueur (facultatif) ; pv / ressource = les MAXIMUMS (0 = pas de barre pour lui). Le portrait est une case vide : l'image est une
    // source Image d'OBS posée dessous (scenes/jdr.html?apercu=1 donne sa place). Les PV en cours : pupitre-jdr.html (dock OBS).
    places: {
      mj: { present: true, nom: "Patagrain", sous: "Maître du jeu", joueur: "", pv: 0, ressource: 0 },
      p1: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
      p2: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
      p3: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
      p4: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
      p5: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
      p6: { present: false, nom: "", sous: "", joueur: "", pv: 0, ressource: 0 },
    },
  },

  // --- Mises à jour : le serveur d'où l'overlay se met à jour (bouton « Mettre à jour l'overlay » du
  //     script OBS, ou mettre-a-jour.cmd). Tes réglages (mes-reglages.js) ne sont jamais remplacés.
  miseAJour: {
    adresse: "https://overlays.bastien-lambour.fr",
  },
};
