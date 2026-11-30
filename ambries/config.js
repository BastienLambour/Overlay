/* =====================================================================
   AMBRIES_ — Configuration de l'overlay : c'est ici qu'on modifie les textes.
   Le plus simple : ouvre reglages.html (un formulaire qui modifie ce fichier).
   Pas besoin de toucher au reste : enregistre, puis actualise la source
   dans OBS (clic droit > Actualiser).
   Règles : garde les guillemets "…" autour des textes et la virgule en fin de ligne.
   ===================================================================== */
window.CONFIG = {
  nomChaine: "Ambries_",

  // Identifiant technique de l'overlay (nom du dossier) : sépare les compteurs d'un overlay à l'autre.
  id: "ambries",

  // Identifiant Twitch de la chaîne (celui de l'adresse twitch.tv/xxxx), en minuscules.
  // Sert à lire le chat (aucun mot de passe nécessaire). ⚠ À CONFIRMER.
  chaineTwitch: "ambries_",

  // Petite phrase fétiche, reprise sur les écrans et la bannière
  devise: "10 % skill · 90 % d'excuses",

  // Étiquettes « taille + position » affichées dans les zones où placer la webcam / le contenu / le jeu.
  // Désactivées par défaut. Mets true le temps de régler la webcam et le jeu dans OBS (ou ?zones=1 dans l'adresse).
  afficherZones: false,

  // --- Options des scènes : comme les options d'adresse (?cam=…, ?chat=0…), mais pour de bon ---
  // true = affiché · false = caché · cam (scène Jeu) : "bas-droite", "bas-gauche", "haut-droite", "haut-gauche", "aucune",
  // ou une position perso { x: 1200, y: 700, l: 420, h: 236 } (pixels 1920 × 1080). Les préréglages et leurs coordonnées : js/zones.js.
  // Une option écrite dans l'adresse d'une source passe avant. Le plus simple : reglages.html › Options des scènes.
  options: {
    jeu: { cam: "bas-droite", chat: true, bandeau: true },
    contenu: { cam: true, chat: true, bandeau: true },
    "cam-seule": { chat: true, bandeau: true },
    pause: { chat: true },
  },

  // --- Couleurs : pour changer d'ambiance sans toucher au thème (ex. Halloween) ---
  // Un code couleur (ex. "#FF7A1A") remplace la couleur du thème ; vide = la couleur d'origine.
  // Le plus simple : reglages.html › Couleurs (avec des ambiances en un clic).
  couleurs: {
    violet:           "",   // Néon principal (violet)
    mauve:            "",   // Mauve
    accent:           "",   // Néon secondaire (rose)
    lilas:            "",   // Lilas (reflets clairs)
    fond:             "",   // Fond (nuit violette)
    "fond-2":         "",   // Fond, plus clair
    surface:          "",   // Cartes et bulles
    texte:            "",   // Texte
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

  // --- Écran de démarrage ---
  demarrage: {
    titre: "Ça commence bientôt !",
    // Durée du compte à rebours en minutes (ou dans l'URL : demarrage.html?minutes=10)
    minutes: 5,
    heure: "",            // … ou heure fixe "20:30" : prioritaire sur les minutes (vide = compte à rebours en minutes)
    chargement: "Chargement des excuses…",   // la jauge qui plafonne à 90 %
    texteFin: "C'est parti… (courage)",
    // Petites phrases qui défilent pendant l'attente
    phrases: [
      "Recherche d'une excuse crédible…",
      "Calibrage du lag…",
      "Échauffement des doigts (ça ne servira à rien)",
      "Installation de la mauvaise foi…",
      "Vérification : skill toujours à 10 %",
    ],
  },

  // --- Écran de pause ---
  pause: {
    titre: "Pause",
    message: "Je reviens… avec une excuse.",
  },

  // --- Écran de fin ---
  fin: {
    titre: "GG !",
    sousTitre: "(enfin… presque)",
    message: "Merci d'avoir assisté au carnage 💜",
  },

  // --- Musique des scènes Démarrage, Pause, Fin et Cam seule (FACULTATIVE : actif) ---
  // Jouée par la source sources/musique.html, la MÊME dans ces 4 scènes (voir TUTO, fiche « Musique ») : elle
  // continue d'une scène à l'autre, et s'arrête dans les autres scènes. Le titre, l'auteur, le temps et une barre
  // de progression s'affichent dans une plaque. Pendant le live : le pupitre (pupitre-musique.html, un dock d'OBS).
  musique: {
    actif: false,               // true = la musique joue ; false = pas de musique (le pupitre peut aussi la lancer)
    aleatoire: true,            // true = au hasard ; false = dans l'ordre de la liste
    volume: 0.5,                // de 0 (muet) à 1 (le plus fort)
    // La plaque : centrée sur x, son milieu à la hauteur y, au plus largeurMax de large (pixels de l'écran 1920 × 1080).
    // Dans OBS, la source peut aussi être déplacée scène par scène.
    plaque: { x: 960, y: 1010, largeurMax: 1000 },
    // Tes musiques : mets les fichiers (mp3, ogg, wav, m4a) dans le dossier musiques/ de l'overlay, puis
    // reglages.html › Musiques › « Ajouter les fichiers du dossier musiques/ » (la durée se relève toute seule).
    // Une musique = { active: true, titre: "…", auteur: "…", fichier: "musiques/xxx.mp3", duree: 192.4 } (active: false = sautée).
    liste: [],
  },

  // --- Chat intégré ---
  chat: {
    titre: "Le chat",
    maxMessages: 12,
    ignorer: ["nightbot", "streamelements", "streamlabs", "moobot", "fossabot", "wizebot"],
    masquerCommandes: true,  // cache les messages qui commencent par « ! »
    memoireMinutes: 10,      // en changeant de scène, le chat réaffiche les messages des 10 dernières minutes (0 = jamais)
  },

  // --- Objectif (bandeau et jauge où ta tête avance) ---
  // La barre affiche au choix les followers OU les abonnés : chacun son titre, sa cible et son compteur.
  // Avec StreamElements (tuto, section 6), les VRAIS nombres de la chaîne
  // arrivent tout seuls ; « depart » ne sert alors qu'au tout premier affichage (ou si automatique: false).
  // Le plus simple : reglages.html › Objectif.
  objectif: {
    affiche: "follow",   // ce que la barre affiche : "follow" (followers) ou "sub" (abonnés)
    automatique: true,   // les vrais nombres depuis StreamElements (false = compté à la main, depuis « depart »)
    follow: { titre: "Objectif : 50 témoins", cible: 50, depart: 0 },
    sub:    { titre: "Soutiens moraux officiels", cible: 10, depart: 0 },
  },

  // Bandeau d'infos (en bas des scènes) : ce qu'il affiche. Mets false pour cacher une case,
  // ex. soutien: false si tu ne reçois ni dons ni bits.
  bandeau: {
    follow: true,        // « Dernier témoin » : dernier follow
    abonne: true,        // « Soutien moral » : dernier abonné (chaîne affiliée ou partenaire)
    soutien: true,       // « Fonds pour excuses » : dernier don ou bits
    objectif: true,      // l'objectif et sa mini-jauge
  },

  // --- Alertes ---
  alertes: {
    duree: 7,            // secondes d'affichage de chaque alerte
    son: true,
    volume: 0.5,         // de 0 à 1
    // Un son par alerte. Vide = le son de l'overlay (chaque alerte a le sien) · "aucun" = pas de son ·
    // sinon ton propre fichier, rangé dans le dossier sons/ : ex. "sons/follow.mp3" (mp3, wav ou ogg).
    // Le plus simple : reglages.html › Sons des alertes (avec un bouton ▶ pour écouter).
    sons: {
      follow: "", sub: "", resub: "", giftsub: "", giftbomb: "",
      bits: "", raid: "", don: "", objectif: "",
    },
    anonyme: "quelqu’un de chanceux",   // nom affiché quand Twitch ne donne pas le destinataire d'un abonnement offert
    // {nom} {montant} {mois} {nombre} {destinataire} sont remplacés automatiquement
    textes: {
      follow:   { titre: "Nouveau témoin !",        message: "va assister au carnage" },
      sub:      { titre: "Soutien moral officiel",  message: "croit encore en moi (courageux)" },
      resub:    { titre: "Toujours là ?!",          message: "supporte ça depuis {mois} mois" },
      giftsub:  { titre: "Cadeau empoisonné",       message: "offre un abonnement à {destinataire}" },
      giftbomb: { titre: "Pluie de cadeaux !",      message: "offre {nombre} abonnements (qui a dit « pitié » ?)" },
      bits:     { titre: "Pièces de consolation",   message: "envoie {montant} bits pour me remonter le moral" },
      raid:     { titre: "Invasion !!",             message: "débarque avec {montant} personnes" },
      don:      { titre: "Fonds pour excuses",      message: "finance ma prochaine excuse : {montant}" },
      objectif: { titre: "Objectif atteint !",      message: "même moi je n'y croyais pas" },
    },
  },

  // --- Kit de chaîne Twitch (chaine/kit.html) : textes des visuels de la chaîne ---
  chaine: {
    slogan: "10 % skill · 90 % d'excuses",   // phrase sous le nom sur la bannière
    horsLigne: "Hors ligne… sûrement en train de rater un truc facile",
    // Page de dons StreamElements (bannière 640×200 et fond 1920×1080 du kit) : titre et petite phrase
    dons: { titre: "Fonds pour excuses", texte: "Finance ma prochaine excuse" },
    planning: [                       // jours et heures de stream (panneau Planning)
      // ["Mercredi", "20h30"],
    ],
    // Titres des panneaux de bio (320×160) : on n'exporte que ceux listés ici. Un nom de réseau (Discord, YouTube, TikTok,
    // Instagram, X, Twitch, Kick, Bluesky) prend son logo (aussi « Mes sites », « Mes créations ») : retire ceux que tu n'utilises pas
    panneaux: ["À propos", "Planning", "Règles", "Matériel", "Commandes", "Soutenir", "Mes créations",
      "Discord", "YouTube", "TikTok", "Instagram", "X (Twitter)"],
  },

  // Mode test (?test=1) : pseudos utilisés pour les fausses alertes
  test: {
    noms: ["Pixel_Lou", "Choco_Chat", "Mr_Patate", "Kiwi", "Luna", "Toto_42"],
  },

  // --- Scène JDR : les parties de jeu de rôle sur CodexVTT ---
  // La scène : le décor, le titre, le chat, un trou pour la capture de la table de jeu (CodexVTT ou un autre site) et les cadres des
  // personnages (js/table-jdr.js), dont les PV se changent pendant la partie dans le pupitre (pupitre-jdr.html). Voir TUTO-JDR.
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
