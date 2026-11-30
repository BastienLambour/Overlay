# Overlays Twitch de la famille — référence

Ce dossier regroupe les overlays Twitch (OBS) faits pour la famille. Toute nouvelle
conversation ouverte ici doit suivre ce document : **même philosophie, même architecture,
mêmes noms**. On parle français avec l'utilisateur, qui n'est pas graphiste : on explique
simplement, et on montre (moodboard, aperçu) plutôt que de décrire.

## Organisation

```
G:\Projets\Overlay\
├── CLAUDE.md            ← ce document
├── .claude/launch.json  ← un serveur d'aperçu par overlay (un port chacun)
├── outils/serveur-apercu.mjs ← serveur d'aperçu SANS CACHE utilisé par launch.json
├── outils/tester-evenements.mjs ← test de js/evenements.js (faux StreamElements), sur _modele/ et les 4 overlays
├── outils/tester-enregistrement.mjs ← test du bouton « Enregistrer » de reglages.html (accès aux fichiers simulé dans Edge)
├── outils/tester-musique.mjs ← test du lecteur de musique, du pupitre et de la durée relevée par reglages.html, sur les 4 overlays
├── serveur/             ← DISTRIBUTION : VPS qui publie un zip par overlay + bouton « Mettre à jour » (serveur/LISEZMOI.md)
├── _modele/             ← fichiers COMMUNS, à copier tels quels dans chaque overlay
├── patagrain/           ← médiéval bouffon + JDR (port 5500)
├── johnvongurt/         ← espace / mission control, le frère (port 5501)
├── mordethrhedan/       ← néon + fond cristal à facettes (port 5502) ; sa plaque de musique se pose sur le grand cadre (sources/musique.html propre)
└── ambries/             ← néon mauve comics/humour, au stade du moodboard (port 5503)
codex-stream/            ← ancienne boîte à outils de stream, FIGÉE (CodexVTT a repris le dessin) ; sort encore _modele/css/squelette.css (le bouffon)
```

- **Un dossier par streamer, nommé d'après son pseudo Twitch** en minuscules (pas d'après le thème).
  Ce nom sert aussi de `id` dans `config.js` et de nom de serveur dans `launch.json`.
- Nouveau projet : nouveau sous-dossier + nouvelle entrée dans `launch.json` (port suivant libre).
- Chaque overlay est **autonome** (on peut copier son dossier sur le PC du streamer).

## Organisation des conversations (méthode des chantiers)

Le socle commun (`~/.claude/CLAUDE.md`) s'applique. Sur les overlays :

- **Pas d'organisateur permanent.** L'utilisateur ouvre une conversation neuve par demande. Les
  demandes en cours de chaque overlay sont listées en tête de son `CONCEPT.md` : c'est le backlog.
- **Un chantier = une demande sur un overlay** (« alertes de Patagrain », « kit de chaîne
  d'Ambries »), ou une amélioration de `_modele/`. Il lit d'abord ce document, puis le
  `CONCEPT.md` de l'overlay concerné, et il le met à jour avant de finir.
- **Le dépôt est unique et on travaille sur `main`.** Deux chantiers sur deux overlays différents
  peuvent avancer en même temps : chacun ne touche et ne commite **que son dossier** (jamais de
  `git add -A`). Un chantier sur `_modele/` ou sur `serveur/` est le seul à écrire tant qu'il dure,
  parce qu'il recopie des fichiers dans tous les overlays.
- Un chantier ne crée pas de conversations. Pour le travail en parallèle, il passe par des
  sous-agents.
- **Le chantier tient lui-même la mémoire à jour** : en finissant, il met à jour le `CONCEPT.md`
  de l'overlay (état actuel, demande retirée de la liste, ligne au journal) dans le même commit,
  puis il dit à l'utilisateur ce qui est livré, vérifié et pas vérifié.

## Philosophie

1. **Moodboard d'abord** (`design/moodboard.html`) : 2-3 directions (palettes, polices, motifs,
   vocabulaire des alertes, maquettes de scènes), avec boutons pour basculer en direct.
   On ne construit qu'après les choix de l'utilisateur.
2. **Un système de design** : toutes les couleurs, polices, durées dans `css/theme.css`
   (variables CSS). On change une valeur, tout suit.
3. **Tous les textes dans `config.js`**, commentés, éditables sans rien connaître au code.
4. **Tout en français** : textes, noms de fichiers, variables, fonctions, commentaires.
5. **Un univers de marque** : vocabulaire des alertes propre à la chaîne
   (ex. « Adoubement » pour un sub chez Patagrain, « Astronaute certifié » chez John Von Gurt),
   un élément récurrent toujours identique (la même fusée partout, le même logo…).
6. **Léger pour OBS** : animations `transform`/`opacity`, 1920×1080, fond transparent,
   HTML/CSS/JS pur, aucun build, aucun serveur requis (fichiers locaux).
7. **Vérifier avant d'annoncer** : chaque page chargée dans le navigateur sans erreur,
   en mode normal et `?test=1`. Dire clairement ce qui n'a PAS été testé (OBS, vrai StreamElements).
8. **Livrer utilisable** : `index.html` (vitrine), `TUTO.pdf` pas à pas, vidéos de transition prêtes,
   kit de chaîne Twitch exporté en PNG.
9. **`CONCEPT.md` tenu à jour au fil de l'eau** : à chaque échange qui apporte une demande, un choix
   ou un changement d'avis, on met à jour le haut du fichier (état actuel) et on ajoute une ligne au
   journal. C'est la mémoire du projet : on le relit en premier quand on reprend un overlay.

## Architecture standard d'un overlay

```
<pseudo>/
├── CONCEPT.md / .pdf   ← résumé vivant de la demande (modèle : _modele/CONCEPT.md)
├── config.js           ← VALEURS PAR DÉFAUT des textes et réglages (voir _modele/config.js pour les clés standard)
├── mes-reglages.js     ← réglages PERSO du streamer, écrits par reglages.html (absent tant qu'il n'a rien changé ;
│                         jamais créé, modifié ni livré par nous : .gitignore)
├── index.html          ← vitrine : liens (tuto, concept, moodboard, kit, réglages) + aperçu de chaque page
├── reglages.html       ← formulaire qui écrit mes-reglages.js (commun) ; libellés dans js/reglages-champs.js
├── TUTO.md / .pdf      ← tutoriel complet, une fiche OBS par page (modèle : _modele/TUTO.md)
├── chaine/             ← kit de chaîne Twitch : kit.html + elements.js, export/ (PNG)
├── css/  theme.css (variables) · composants.css · [transitions.css]
├── js/   commun.js (objet global `Commun`) · composants.js · chat.js · evenements.js · zones.js (zones de la webcam)
│         son.js · transition.js · [scenes.js, fond.js…]
├── scenes/     demarrage · pause · fin · cam-seule · contenu · jeu  (+ scènes propres)
├── sources/    alertes · chat · objectif · bandeau · cam            (+ sources propres)
├── transitions/  <nom>.html  +  videos/<nom>.webm (Stinger OBS)
├── outils/generer-transitions.mjs · exporter-chaine.mjs · generer-pdf.mjs · capturer.mjs
├── sons/       ← sons d'alerte perso du streamer (facultatif ; LISEZMOI.txt)
├── design/moodboard.html
└── assets/     images, logos, avatar · assets/polices/ (polices locales)
```

Conventions :
- **Scènes** : `demarrage`, `pause`, `fin`, `cam-seule` (cam + chat, « blabla »), `contenu`
  (cam + contenu + chat côte à côte), `jeu` (jeu plein écran, petite cam, chat en transparence).
  Les zones cam/jeu sont des **trous transparents** : OBS place webcam et capture *sous* l'overlay.
  Le TUTO donne les coordonnées exactes (et en 2560×1440 si l'écran du streamer l'est).
- **Objet JS global** : `Commun` (dans `commun.js`) ; un objet par fichier, du nom du fichier
  (`Chat`, `Composants`, `Evenements`, `Son`, `Scenes`).
- **Clés de `config.js`** : `id`, `nomChaine`, `chaineTwitch`, `afficherZones`, `streamelements` (`actif`, `jeton` : vide dans config.js, le streamer le colle dans reglages.html → mes-reglages.js), `demarrage` (dont `minutes` et `heure`),
  `pause`, `fin`, `chat`, `objectif` (UNE barre : `affiche` "follow"|"sub", `automatique` [vrais totaux via StreamElements], `follow` et `sub` = `{ titre, cible, depart }` chacun ; `?objectif=sub|follow` sur une page), `bandeau` (cases affichées : `follow`, `abonne`, `soutien`, `objectif`
  [+ `ceSoir`], false = cachée), `miseAJour.adresse` (le serveur des mises à jour), `alertes` (`duree`, `son`, `volume`, `sons` [un par type : "" = son de l'overlay, "aucun", ou "sons/x.mp3"], `anonyme`, `textes`), `test.noms`,
  `chaine.panneaux` (standard : À propos, Planning, Règles, Matériel, Commandes, Soutenir, Mes créations, Discord, YouTube, TikTok, Instagram, X (Twitter) ; un nom de réseau, « Mes sites » ou « Mes créations » prend son logo, voir `chaine/reseaux.js` ; « Planning » + `chaine.planning` rempli
  [`[jour, "heure | jeu"]`] = panneau planning de la semaine, plus haut, dessiné par `elements.js` › `panneauPlanning`), `chaine.dons` (`titre`, `texte` de la page de dons StreamElements), `couleurs` (variables de
  `theme.css` à remplacer, sans les « -- » ; vide = couleur d'origine), `options` (options d'URL par page, ex. `options.jeu.cam`,
  voir `js/options.js`). Les réglages propres au thème s'ajoutent à côté (ex. `couleur`, `fond`).
- **Paramètres d'URL communs** : `?test=1` (faux messages/alertes, ne touche pas au vrai
  compteur), `?apercu=1` (montre les zones cam/jeu), `?reinitialiser` (remet l'objectif à zéro),
  `?minutes=10` (compte à rebours), `?heure=20:30` (heure fixe ; `?minutes=` passe avant, puis `?heure=`, puis
  `demarrage.heure`, puis `demarrage.minutes`), `?zones=1|0` (étiquettes taille + position posées sur chaque zone,
  par défaut `config.js › afficherZones`), `?cam=haut-gauche|haut-droite|bas-gauche|bas-droite|0` (0 = pas de webcam :
  pas de cadre, le chat récupère la place), `?chat=0`, `?bandeau=0`. Toutes réglables aussi dans `config.js › options`.
- Fichiers en UTF-8, fins de ligne LF.
- **Défauts et réglages perso — règle des mises à jour** : `config.js` = les valeurs par défaut, livrées avec
  l'overlay ; on le modifie librement (nouvelle fonction = nouvelle clé avec sa valeur par défaut + son champ dans
  `js/reglages-champs.js`). `mes-reglages.js` = SEULEMENT ce que le streamer a changé (écrit par `reglages.html`,
  fusionné par-dessus `config.js` par `js/couleurs.js`) : on ne le crée, ne le modifie et ne le livre JAMAIS. Le
  streamer qui reçoit un nouveau dossier remplace ses fichiers et garde ses réglages. **Toute page HTML** charge, dans
  cet ordre : `config.js`, `mes-reglages.js`, `js/couleurs.js`, `js/options.js` (un `mes-reglages.js` absent ne gêne pas).

## Pages et documents standard (même plan dans chaque overlay)

- **`index.html` — vitrine** : titre (nom de chaîne), une phrase, une barre de liens
  (`TUTO.pdf` · `CONCEPT.pdf` · moodboard · `chaine/kit.html`), puis `01 Aperçu` : chaque
  écran/scène/source/transition en iframe, mode test. **Pas d'instructions d'installation ici** :
  elles sont toutes dans le tuto. Style du thème, structure identique.
- **Documents à lire en PDF** : les `.md` sont les sources (c'est eux qu'on modifie) ;
  `node outils/generer-pdf.mjs` produit `TUTO.pdf` et `CONCEPT.pdf` (mise en page aux couleurs du
  thème). Les régénérer après chaque modification d'un `.md`. Vérification visuelle :
  `APERCU=<dossier> node outils/generer-pdf.mjs` enregistre une capture PNG de chaque document.
- **`reglages.html` — réglages sans code** (FICHIER COMMUN, avec `js/reglages.js`) : formulaire par écran, aux
  couleurs du thème, aperçu des alertes, qui écrit `mes-reglages.js` : seulement ce qui diffère de `config.js`
  (`Reglages.difference`), avec l'`id` de l'overlay. Edge/Chrome : on choisit une fois le DOSSIER de l'overlay
  (`showDirectoryPicker`, retenu dans IndexedDB ; refusé si son config.js est celui d'un autre overlay) ; sinon
  téléchargement de `mes-reglages.js`. Le dossier retenu qui ne marche plus (Chrome qui ne le reconnaît plus après une mise à jour,
  accès refusé) est OUBLIÉ et la fenêtre de choix rouverte ; si la question de Chrome a usé le clic, la page dit « reclique » (bug du
  2026-11-24 chez Mordethrhedan). Ctrl+Maj+S : télécharger `mes-reglages.js` (secours). Test : `node outils/tester-enregistrement.mjs`
  (à relancer après toute retouche de `enregistrer` / `ecrireDans`). Encadré en haut : nombre de réglages perso. « 📥 Reprendre les réglages d'un
  ancien config.js » : migration unique des réglages d'avant `mes-reglages.js` (différence avec les défauts actuels →
  formulaire → Enregistrer). Propre à l'overlay :
  `js/reglages-champs.js` (libellés, aides, rangement, liens de test ; gabarit dans `_modele/js/`). Type de champ `lignes` (2026-11-27) : une liste d'objets en
  tableau éditable (`colonnes`, ＋ ajouter / × retirer, `ecouter: 'fichier'` = bouton ▶, `dossier: 'musiques'` + `extensions` = bouton qui ajoute les
  fichiers de ce dossier de l'overlay par le dossier retenu) ; chaque ligne garde les clés de son objet d'origine (comparaison JSON). Chaque overlay y
  fournit `apercuAlerte(type, { titre, nom, message })` (+ `styles` / `scripts` de ses vraies alertes) : l'aperçu du
  vocabulaire des alertes a le vrai rendu de l'overlay, pas une carte générique. `logo` (image en haut) si l'overlay en a un. Tout réglage de
  config.js non décrit apparaît dans « Autres réglages ».
  **Options des scènes** (`scenes: true`) : tableau construit depuis `config.js › options` (lignes = scènes, colonnes =
  éléments, interrupteurs ; noms dans `ReglagesChamps.scenes` / `.elements`), et pour une webcam à préréglages (js/zones.js) un bloc :
  préréglages avec leurs coordonnées, « Position perso » X/Y/Largeur/Hauteur, « Pas de webcam », plan 16:9 où l'on glisse la cam.
  On n'écrit plus les `options.*` une par une dans reglages-champs.js.
  Mise en page : un réglage par ligne (nom + aide à gauche, champ à droite), sommaire des sections en haut, champs `avance: true`
  repliés dans « Réglages avancés » ; clés numériques acceptées (`{ 15: "…" }`).
  Page large (1400 px max) ; un tableau (scènes, `tableau:`) qui ne tient pas dans la largeur passe en FICHES, une par ligne
  (`ajusterTableaux`, classe `.rg-cartes`, recalculé au redimensionnement) : jamais de défilement de côté.
  **Image du planning** (champ `chaine.planning` avec `planning: true`) : calendrier de semaine + « 🖼️ Fabriquer l'image du planning ». Une
  page ne lance pas de programme : elle enregistre le planning, dépose `outils/demande.txt` (`quoi=planning`, `semaine=2027-W08`) dans le dossier ;
  `actualiser-obs.lua` (toutes les 2 s, `verifier_demande`) lance `refaire.ps1 -Quoi planning` et répond dans `outils/demande-resultat.txt`
  (etat=/message=, le chemin de l'image à la fin) ; la page affiche l'image. Sans OBS : `fabriquer-images.cmd` (racine, CRLF) → `outils/fabriquer.ps1`
  (UTF-8 AVEC BOM) traite la demande en attente et répond à la page, sinon menu : planning d'une semaine / kit / transitions (via refaire.ps1,
  propose d'installer Node.js / ffmpeg). La page vérifie `queryPermission` AVANT `requestPermission` (après un enregistrement, plus de geste utilisateur). Fichiers jamais livrés (.gitignore, construire.mjs).
  `chaine/reseaux.js › Reseaux.semaine()` lit `?semaine=` (sous-titre « Semaine 8 · du 22 au 28 février » dans `panneauPlanning`).
  **Mes ambiances** (section Couleurs, `ambiances: true`) : le streamer nomme les couleurs affichées et clique
  💾 → `mes-reglages.js › ambiances: [{ nom, valeurs: { "couleurs.accent": "#…" } }]`, écrit tout de suite SANS appliquer
  les autres changements en attente ; un clic remet toutes les valeurs de la section (couleur non citée = d'origine),
  × supprime. Une ambiance retient TOUS les champs des sections Couleurs (aussi un `choix` comme `couleur: "vert"`).
- **`design/moodboard.html`** : barre de réglages en haut (sans `backdrop-filter` : il bloque le
  rendu au-dessus des iframes animées → écran noir), en-tête, puis `01 Couleurs` · `02 Typographies` ·
  `03 <élément signature>` · `04 Motifs & symboles` · `05 Composants` (alertes + tableau du
  vocabulaire, cam, chat, bandeau/objectif) · `06 Transitions` (jouables) · `07 Scènes`.
  Beaucoup d'iframes → ne charger que celles visibles (IntersectionObserver).
- **`TUTO-JDR.md` / `.pdf`** (les 4 overlays, même plan) : le tuto à part de la scène JDR (1 Comment ça marche · 2 Régler les
  personnages · 3 La scène dans OBS · 4 Le pupitre (dock OBS) · 5 Avant chaque partie · 6 Tester · 7 Dépannage · 8 Testé) ; la fiche JDR du TUTO.md le résume et y renvoie ; lien dans la vitrine.
- **`TUTO.md`** (modèle `_modele/TUTO.md`) : 1 Contenu du dossier · 2 Avant de commencer
  (reglages.html, canevas OBS, gestes A/B/C : source Navigateur, Ctrl+E, options d'URL ; chat intégré ; script
  actualiser-obs.lua) · 3 **Fiches scènes, une par page** · 4 **Fiches sources, une par page** · 5 Fiches
  transitions · 6 Chat et alertes (StreamElements pas à pas : compte, jeton, journal `?journal=1`, événements, dons, objectif) · 7 Chaîne
  Twitch · 8 Tester · 9 Personnaliser (reglages.html d'abord, ambiances de couleurs, « Les scripts » : installer Node.js
  + ffmpeg, tableau des scripts) · 10 Dépannage.
  Chaque fiche = à quoi ça sert, **étapes OBS numérotées de A à Z** (créer la scène, chaque source
  dans l'ordre avec fichier, taille, cases à cocher, position Ctrl+E), options, vérification.
  Le streamer doit pouvoir suivre une fiche sans lire le reste.
- **`chaine/` — kit de chaîne Twitch** : `kit.html` (moteur commun `_modele/chaine/`) affiche tous
  les visuels à l'échelle ; `elements.js` (propre à l'overlay) les dessine ; textes dans
  `config.js › chaine`. Formats Twitch : photo de profil 800×800, bannière de profil 1200×480,
  écran hors-ligne 1920×1080, panneaux de bio 320×160, emotes 112/56/28, badges d'abonné 72/36/18 ; et la page de dons
  StreamElements (groupe `dons`) : `dons-banniere` 640×200 et `dons-fond` 1920×1080 (le formulaire se pose au milieu, ~640 px : décor
  et textes sur les côtés).
  `node outils/exporter-chaine.mjs` → PNG transparents dans `chaine/export/`.

## Fichiers communs (`_modele/`)

Copiés **à l'identique** dans chaque overlay ; on ne les personnalise pas sur place.
Si on les améliore, on modifie `_modele/` puis on recopie partout.
- `js/evenements.js` : StreamElements (par internet, aucun logiciel) → événements normalisés
  `{ type, nom, montant, mois, nombre, destinataire }`, objectifs persistants (localStorage
  `overlay-<id>-etat` : `compteFollow`, `compteSub` ; `Evenements.objectif` = celui affiché, `.cle` = sa clé d'état), mode test.
  WebSocket `wss://astro.streamelements.com`, `{ type: 'subscribe', data: { topic, token, token_type: 'jwt' } }` sur `channel.activities`
  (follow, subscriber [gifted/sender, bulkGifted, isCommunityGift], communityGiftPurchase, cheer, raid, tip) et `channel.session.update`
  (`follower-total` / `subscriber-total` → `compteurs()`) ; totaux au branchement : `GET api.streamelements.com/kappa/v2/sessions/<channel>`
  (channel lu dans le jeton) ; première synchro sans alerte ; DERNIERS NOMS de la barre (`etat.follow`, `.abonne`, `.soutien`) lus aussi dans la session (`follower-latest`, `subscriber-latest`, `tip-latest`, `cheer-latest`, au branchement et par `channel.session.update`) et partagés entre les scènes ouvertes (événement `storage`) ; test sans navigateur : `node outils/tester-evenements.mjs` (faux StreamElements) ; reconnexion 5 s → 1 min. Streamer.bot a été RETIRÉ (2026-10-02) ;
  `reglages.js` oublie les anciennes clés `streamerbot` et `streamlabs` (OBSOLETES) ; `demarrer()` ne se lance qu'une fois par page (mordethrhedan : `js/derniers.js` l'écoute pour la ligne du bas). `?journal=1` : panneau à l'écran (état de la connexion + derniers événements avec
  leurs données brutes) — OBS n'a pas de F12, c'est LE moyen de diagnostiquer une alerte.
- **Musique (facultative, `config.js › musique.actif`, les 4 overlays depuis le 2026-11-30)** — `js/musique.js` (objet `Musique`),
  `pupitre-musique.html` (dock OBS, à la racine), `musiques/LISEZMOI.txt`, et pour la plaque LIBRE `sources/musique.html` + `css/musique.css`
  (Mordethrhedan garde sa `sources/musique.html` : plaque posée sur son grand cadre, `Musique.lecteur(ecran, { cadre, E })`, styles dans
  son `css/composants.css`). La même source dans Démarrage, Pause, Fin et Cam seule (« Ajouter une source existante ») : la musique continue,
  pause ailleurs (`obsSourceActiveChanged`). `config.js › musique { actif, aleatoire, volume, plaque { x, y, largeurMax }, liste [{ active,
  titre, auteur, fichier, duree }] }` ; place par défaut choisie par overlay selon ses scènes (Ambries bas, John Von Gurt haut, Patagrain tout en
  bas). DURÉE, dans cet ordre : celle du navigateur ; `duree` relevée par `reglages.html` (champ `lignes` avec `duree: 'duree'` : colonne
  « Durée » remplie en lisant chaque fichier, lignes déjà là comprises — OBS sert les fichiers locaux sans leur taille, les MP3 y ont souvent
  une durée « infinie ») ; celle calculée par le lecteur (fetch + décodage à 8 kHz, mémoire `overlay-<id>-musique-durees`) ; celle retenue à
  la fin d'une écoute complète ; sinon –:––, et le pupitre dit pourquoi. `?test=1` : fausse musique, même musique coupée. Test :
  `node outils/tester-musique.mjs [overlay…]` (ignore le vrai mes-reglages.js ; Edge sans ralentissement des minuteries).
  Bug d'OBS connu (Windows 11) : avec « Contrôler l'audio via OBS », le son d'une source navigateur grésille quand OBS est recouvert (confirmé
  par Mordeth le 2026-11-30) ; parade : décocher la case (son par « Audio du bureau »). Dit dans la fiche Musique des TUTO.
- `js/couleurs.js` : fusionne d'abord `mes-reglages.js` (window.MES_REGLAGES) par-dessus `config.js` (objets clé par
  clé, listes et valeurs remplacées ; ignoré si son `id` est celui d'un autre overlay), puis applique `couleurs` aux variables CSS du thème (ambiances Halloween, Noël… via
  `reglages.html` › Couleurs). Chargé juste après `config.js` sur CHAQUE page (sauf le moodboard). Les images (logo SVG en
  `<img>`, PNG) ne suivent pas ; vidéos de transition et kit : à refaire avec les outils.
- `js/options.js` : `config.js › options.<page>` (nom du fichier sans .html) ajouté à l'adresse de la page via
  `history.replaceState`, comme si on l'avait écrit dans OBS (true = rien, false/"aucune" = 0) ; une option déjà dans
  l'adresse passe avant. Ce qu'il ajoute est noté (`depuisReglages=chat,cam`) et retiré au chargement suivant :
  une actualisation OBS recharge l'adresse modifiée, sinon un réglage remis resterait bloqué. Chargé juste après `couleurs.js` sur CHAQUE page. Réglé dans `reglages.html` › Options des scènes.
  Objet global `Options` : `Options.cam(scène)` = la zone de la webcam d'après `js/zones.js` et l'option `cam` (préréglage,
  « 0 »/« aucune » → null, position perso `{ x, y, l, h }` en config = `?cam=x,y,l,h` dans l'adresse) + `droite`/`bas` (le chat se met en face).
- `js/zones.js` (PROPRE à l'overlay, gabarit dans `_modele/js/`, chargé après `options.js` sur les scènes, `sources/cam.html` et `reglages.html`) :
  `window.ZONES = { cam: { "cam-seule": {x,y,l,h}, contenu: {…}, jeu: { defaut, prereglages: { "bas-droite": {…} } } } }`, écrit
  comme du JSON. SEULE source des positions de la webcam : les scènes, reglages.html (tableau + plan) et le script OBS le lisent ;
  ne jamais recopier ces chiffres dans une scène.
- `outils/generer-transitions.mjs` : capture les pages de `transitions/` avec Edge headless,
  encode en `.webm` transparent avec ffmpeg (60 i/s), affiche le point de transition Stinger.
  `node outils/generer-transitions.mjs [noms…] [cle=valeur…]`.
- `outils/exporter-chaine.mjs` : exporte chaque élément de `chaine/kit.html` en PNG
  (Edge headless, fond transparent, toutes les tailles demandées).
- `outils/generer-pdf.mjs` : `TUTO.md` / `CONCEPT.md` → PDF (Edge headless, sans dépendance).
- `outils/polices-locales.mjs` : Google Fonts de `theme.css` → fichiers dans `assets/polices/` + @font-face locales.
- `outils/actualiser-obs.lua` : script OBS (Outils › Scripts) : bouton + raccourci « Actualiser toutes les sources
  Navigateur », et actualisation automatique des sources de l'overlay quand `config.js` ou `mes-reglages.js` change ; bouton « Placer les
  webcams » (+ case « Replacer tout seul ») : lit config.js + mes-reglages.js + js/zones.js (petit lecteur d'objets JS → tables Lua),
  trouve dans chaque scène la source Navigateur `<overlay>/scenes/<page>.html` (et son `?cam=`), y pose la webcam (nom contenant
  « cam », sinon le seul périphérique de capture, jamais en Jeu/Speedrun), échelle du canevas comprise (1440p), groupes compris ;
  l'ajoute sous l'overlay si elle manque ; la cache si « Pas de webcam ». Testé hors OBS avec fengari (Lua en JS) + un faux OBS.
  Seule exception au « tout en Node » (c'est un script pour OBS lui-même). Lua 5.1 (LuaJIT d'OBS) : pas de goto, utf8, //.
- `outils/capturer.mjs` : capture PNG d'une page, figée à des instants donnés
  (`node outils/capturer.mjs "transitions/x.html?mode=complet" 0 700 1400 --dossier=…`) ;
  signale aussi les erreurs JavaScript. L'outil de vérification visuelle par défaut. `--transparent` (fond transparent), `--decoupe=x,y,l,h`,
  `--fichier=<png>` : faire une IMAGE d'une source (ex. `mordethrhedan/outils/cadre-image.mjs` : le cadre néon en PNG).
- **Scène JDR (facultative : `scenes/jdr.html`, dans les 4 overlays)** — REFAITE le 2026-11-02 : CodexVTT ne sert PLUS les overlays
  (décision de l'utilisateur : ses pages /stream, la clé spectateur, StreamKit sont retirés de CodexVTT, archivés sur sa branche
  archive/overlays-twitch). La scène ne dépend d'aucun site : le DÉCOR, le TITRE (`jdr.titre`), le CHAT, un trou pour la CAPTURE de la table
  de jeu (CodexVTT ou un autre site) et les CADRES DES PERSONNAGES, dessinés par l'overlay. MÊME disposition dans les 4 : TABLE 60,60 1440×810 ·
  CADRES 60,896 1440×150 (1440p : 80,80 1920×1080 · 80,1195 1920×200) · colonne titre + chat x 1540, 320 px, de y 60 (50 chez Ambries) à 1046.
  `js/table-jdr.js` (FICHIER COMMUN, objet `TableJdr`) : `config.js › jdr { titre, barres { pv, ressource, nomRessource }, places { mj, p1…p6 :
  { present, nom, sous, joueur, pv, ressource } } }` (un cadre par place présente ; pv/ressource = les MAXIMUMS, 0 = pas de barre) ;
  le PORTRAIT est une CASE VIDE à gauche du cadre (largeur min(h×0,75 ; l×0,4)) : la scène perce son décor là (`TableJdr.cases(CARTES)` →
  trous du fond), l'image est une SOURCE IMAGE d'OBS posée sous l'overlay (décision de l'utilisateur, 2026-11-03) ; `?apercu=1` affiche sur
  chaque case le nom, la taille et la position (`TableJdr.etiquettes`) ; TUTO-JDR 3.4 donne le tableau des positions pour 1 à 7 cadres ; l'état de la partie (pv, res, terre, tour) dans localStorage
  `overlay-<id>-jdr`, partagé avec le PUPITRE `pupitre-jdr.html` (FICHIER COMMUN, à la racine : un dock d'OBS « Docks de navigateur
  personnalisés », −5/−1/+1/+5, son tour, tour suivant, à terre, tout remettre en 2 clics — pas de confirm(), les docks ne l'affichent pas) ;
  `TableJdr.dessiner(ecran, CARTES)` (largeur partagée, 420 px max, écart 16 ; 1em = 1/10 de la hauteur ; chiffre −x/+x et secousse) ;
  `?test=1` : table de démonstration. Habillage : `css/jdr.css` (classes .tj-*, base commune + peau : néon, mission, comics, conte).
  Réglages : section « Scène JDR » + tableau « Scène JDR : les personnages » (reglages-champs.js) ; `reglages.js › oublierJdr` ne garde que
  titre/barres/places et convertit les anciens champs (perso → nom, titre → sous ; discord retiré). Testé dans un navigateur (pupitre et
  scène côte à côte) ; PAS dans OBS (partage de localStorage dock ↔ source à confirmer).
  Retirés : le bot Discord « voix », toute liaison à CodexVTT (lecteur, partie.js, codex.js, socket.io, sources /stream, StreamKit), l'arène,
  les scénettes, les héros préfaits, `design/moodboard-persos.html`, le moodboard et la maquette JDR de Mordeth, `obs/police-dyer.css`.
- **Personnages** : plus aucun dessin de personnage généré dans les overlays : les cadres JDR ont une case de portrait vide où le streamer pose une source Image d'OBS. LE BOUFFON DE PATAGRAIN garde SON moteur :
  `css/squelette.css` (classes .bf-*, gestes marche, saute, chute, hop, danse…, généré par codex-stream/construire.mjs dans `_modele/css/`),
  chargé AVANT `css/bouffon.css` (chapeau, grelots, décors) sur ses 11 pages.
- `chaine/reseaux.js` : logos des réseaux (Discord, YouTube, TikTok, Instagram, X, Twitch, Kick, Bluesky), d'une couleur
  (currentColor) ; `Reseaux.svg(titre, taille, style)` → le logo si le titre d'un panneau est un réseau, sinon '' (l'overlay garde
  alors son icône) ; `Reseaux.cle(titre)`. Chargé par `kit.html` avant `elements.js`.
- `chaine/kit.js` + `chaine/kit.css` : moteur de la page kit (galerie, ou un seul élément avec
  `?seul=<id>&taille=<px>` pour l'export).
- `config.js` : gabarit avec toutes les clés standard.
- `reglages.html` + `js/reglages.js` : la page de réglages (identiques partout ; `ReglagesChamps.apresApercu(boite)` facultatif : lancé après le
  dessin des aperçus d'alertes, ex. Ambries réduit ses titres trop longs comme la vraie alerte) ; `js/reglages-champs.js` : gabarit
  des libellés, à adapter dans chaque overlay (un réglage ajouté à config.js → l'ajouter là aussi, dans la bonne section).
- `CONCEPT.md`, `TUTO.md` : gabarits des documents.
- `mettre-a-jour.cmd` (racine de l'overlay) + `outils/mettre-a-jour.ps1` (UTF-8 AVEC BOM, PowerShell 5.1) : télécharge
  `<adresse>/<id>/version.json`, compare à `version.json` local, sauvegarde l'overlay dans `sauvegardes\<date>` (3 gardées),
  installe le zip par robocopy SANS jamais toucher `mes-reglages.js` (ni supprimer les fichiers du streamer) ; refuse de tourner dans
  un dépôt Git (dev). `-Mode verifier`, `-Sortie <fichier>` (résultat etat=/version=/message= pour le script OBS), `-SansPause`.
  Le bouton « Mettre à jour l'overlay » d'`actualiser-obs.lua` le lance en arrière-plan (`start /min`, sans bloquer OBS),
  suit le fichier résultat avec un minuteur, puis actualise les sources et replace les webcams. Testé avec PowerShell 7 sous Linux
  (robocopy simulé), pas sous Windows.
- `fabriquer-images.cmd` (racine de l'overlay, CRLF) + `outils/fabriquer.ps1` (UTF-8 AVEC BOM) : fabriquer SANS OBS, par double-clic. Traite
  `outils/demande.txt` s'il y en a une (bouton « Fabriquer l'image du planning » de reglages.html) et répond dans `outils/demande-resultat.txt`
  (la page affiche l'image) ; sinon menu : 1 planning d'une semaine (Entrée = cette semaine, « 8 », « 2027-W08 »), 2 images du kit, 3 vidéos de
  transition. Passe par `refaire.ps1` (propose d'installer Node.js / ffmpeg s'ils manquent). Testé sous Windows (PowerShell 5.1).
- `outils/refaire.ps1` (UTF-8 AVEC BOM) : `-Quoi transitions|kit|planning` (+ `-Semaine 2027-W08` : `exporter-chaine.mjs --semaine=…` → `chaine/export/plannings/planning-2027-semaine-08.png`, un fichier par semaine) → `node outils/generer-transitions.mjs` / `exporter-chaine.mjs` (cwd = overlay,
  sortie de node dans `%TEMP%\\overlay-refaire-<quoi>.log` via `cmd /c`), `-Sortie` (etat=fini|manque|erreur), `-Installer` (winget
  OpenJS.NodeJS.LTS / Gyan.FFmpeg puis PATH relu ; sans lui : etat=manque, rien installé). Boutons « Refaire les vidéos de transition » /
  « Refaire les images du kit Twitch » d'`actualiser-obs.lua` : lancé en arrière-plan, 2e clic après « manque » = -Installer ; les
  transitions Stinger dont le fichier est dans `<overlay>/transitions/videos/` sont décrochées (path vide) pendant la fabrication puis
  raccrochées (Windows verrouille un fichier ouvert ; ça force aussi le rechargement). `reglages.js` (`rappelRefaire`) le rappelle après
  un enregistrement qui touche couleurs / couleur / nomChaine / chaine.*. Testé : pwsh sous Linux (faux cmd/winget/explorer) + faux OBS.

## Distribution : le serveur (`serveur/`)

- `construire.mjs` : pour chaque overlay (dossier avec config.js + `id`), `<id>/<id>.zip` (sans mes-reglages.js, sauvegardes/),
  `<id>/version.json` (`{ id, nom, version, date, adresse, telechargement, changements }` — version = date + empreinte du dernier
  commit QUI TOUCHE ce dossier : un overlay inchangé garde sa version ; changements = fin du journal de CONCEPT.md), `TUTO.pdf`,
  et la page `index.html` : une carte par overlay À SON IDENTITÉ (bannière + profil de `chaine/export/`, `--accent`/`--fond`/`--texte`
  et police `--f-titre` lus dans `css/theme.css`), 4 étapes (télécharger, décompresser, ajouter le script OBS, mettre à jour),
  « Ce qui a changé » sans les lignes techniques (serveur, VPS, GitLab…). Zip écrit à la main (zlib, noms UTF-8), sans dépendance.
- `webhook.mjs` (127.0.0.1:9321, derrière Nginx/Caddy `/webhook`) : GitHub (X-Hub-Signature-256 HMAC) et GitLab (X-Gitlab-Token),
  branche `BRANCHE` seulement → `mettre-a-jour.mjs` (fetch + reset --hard + construire si nouveau commit). Minuteur horaire en secours.
- `installer.sh` (Debian/Ubuntu, root, relançable ; lit par défaut `git@gitlab.com:Bastien.Lambour/overlays.git`, branche `main`) : Node 18+, Git, utilisateur `overlays`, clé de déploiement LECTURE SEULE,
  tout dans `/var/www/overlays` : `depot/` (privé, 750) et `site/` (SEUL dossier servi ; la racine en 711), `/etc/overlays.env`
  (SECRET, BRANCHE, SORTIE=/var/www/overlays/site, ADRESSE), site https://overlays.bastien-lambour.fr (DOMAINE) avec les SNIPPETS
  communs d'Infra (`snippets/ssl-<domaine>.conf` = Let's Encrypt, `snippets/http-vers-https.conf`), vérifié : le certificat du snippet doit
  couvrir le nom ; sans snippets, repli sur `/etc/ssl/private/bastien-lambour.fr.cer` (+ chaîne complétée) ; UN fichier Nginx au NOM DU
  SITE `sites-available/<DOMAINE>` (identique à `G:/Projets/Infra/nginx/vps-perso/overlays.bastien-lambour.fr`), l'ancien `overlays`
  retiré, aucun autre site touché (le VPS héberge d'autres sites !), retiré (ancien remis) si `nginx -t` refuse ; test `serveur/tester-nginx.sh` ; services systemd
  `overlays-webhook` + `overlays-maj.timer`, Nginx (ou Caddy s'il est là). Testé en conteneur (systemd simulé, vrai Nginx).
- `voix/` : l'ancien bot Discord « voix » est RETIRÉ (code effacé le 2026-10-21, `location /voix` retiré d'installer.sh) ; reste
  `voix/RETIRER-LE-BOT.md` (l'effacer d'un VPS : services, /etc/overlays-voix.env, node_modules, l'appli Discord). Fait chez l'utilisateur.
- On ne se connecte JAMAIS au VPS à la place de l'utilisateur (pas de mot de passe saisi par nous) : il lance installer.sh lui-même.

Pour `chat.js`, `son.js`, `transition.js`, `commun.js` : partir de la version d'un overlay
existant (le moteur est le même, seul le rendu change). Le chat lit l'IRC Twitch anonyme
(sans mot de passe), masque bots et commandes `!`, gère CLEARMSG/CLEARCHAT.
`son.js` : un son synthétisé (Web Audio) DIFFÉRENT par type d'alerte (table `SONS`, dans le thème), puis une partie
commune identique partout (`jouer(type, fichier, essai)` : fichier perso de `alertes.sons`, résolu depuis le dossier de
l'overlay ; « aucun » = silence) ; `reglages.html` le charge (`scripts`) pour les boutons ▶ (section `sons: true`, champ type `son`).
Le chat garde en mémoire ses derniers messages entre les scènes (localStorage `overlay-<id>-chat`,
`chat.memoireMinutes`). Les scènes intègrent chat et bandeau ; `?chat=0` / `?bandeau=0` les retirent (dans `Composants`).

## Savoir technique acquis

- **Alertes** : via **StreamElements** (gratuit, par internet, jeton JWT du compte = SECRET, jamais dans config.js ni dans les zips).
  `evenements.js` logue chaque activité en console et dans le journal `?journal=1` (OBS n'a pas de F12 dans « Interagir »).
  Testé avec un faux serveur (Playwright `routeWebSocket` + `route` de l'API) ; pas encore validé sur un vrai live.
  docs.streamelements.com est bloqué depuis le conteneur : l'exemple officiel est sur GitHub (donjor/StreamElements-Websocket-Example).
- **Transitions** : une page HTML ne peut pas être une transition OBS → vidéo **Stinger**.
  Chaque page de transition gère `?mode=entree` (défaut) et `?mode=complet&capture=1`, et peut
  déclarer son point de coupe (`data-coupe` / `pointTransition()`).
- **Navigateur des outils** : Edge par défaut ; `NAVIGATEUR=<chemin de chrome/chromium>` pour en utiliser un autre
  (ex. dans un conteneur Linux, avec un petit script qui ajoute `--no-sandbox`).
- **ffmpeg** : `G:\Applications\ffmpeg\bin\ffmpeg.exe` (hors PATH, trouvé par le script).
- **OBS** : source Navigateur 1920×1080, cocher « Actualiser le navigateur quand la scène
  devient active » pour les écrans animés. Webcam : Ctrl+E, zone de délimitation
  « Mettre à l'échelle à l'extérieur » + « Rogner ».
- **Aperçu** : `preview_start` avec le nom de l'overlay (`outils/serveur-apercu.mjs`, sans cache) ;
  l'aperçu en `file://` ne charge pas les fichiers voisins. Un serveur avec cache (ex. `python -m
  http.server`) ressert d'anciens SVG/JS après modification : c'est pour ça qu'on ne l'utilise plus.
  Côté streamer : Ctrl+F5 dans le navigateur, et dans OBS › Propriétés de la source ›
  « Actualiser le cache de la page actuelle » (entrée prévue dans TUTO §10).
- **Outils** : tout en Node (`.mjs`), sans dépendance, pilotant Edge headless si besoin. Pas de
  Python. Un fichier généré (ex. `js/bouffon.js` de Patagrain) le dit en en-tête et a son
  générateur dans `outils/`.
- **SVG animés (mascottes, personnages articulés)** :
  - un `<svg>` inline coupe tout ce qui sort de son viewBox (bras levé, épée) → `style="overflow:visible"` ;
  - articulations : `transform-box: view-box` sur les groupes et pivots `transform-origin` en px
    d'unités du dessin ; attention aux règles plus spécifiques qui remettent `fill-box` ;
  - une animation CSS sur un `<g>` qui a déjà un attribut `transform` l'écrase → envelopper dans
    un `<g>` parent ;
  - dans les transitions, `#ecran * { position:absolute }` casse un `<svg>` inline → ajouter
    `#ecran .bouffon-svg { position:static; width:100%; height:100% }` (ou équivalent).
- Polices : **toujours locales** dans `assets/polices/` (OBS hors ligne, PDF, kit). On choisit sur Google Fonts dans le
  moodboard, puis `node outils/polices-locales.mjs` télécharge les .woff2 (latin + latin étendu) et remplace l'@import
  de `theme.css` par des @font-face locales. Police non libre fournie par le streamer (ex. Dyer chez mordethrhedan) : woff2 dans `assets/polices/` ET incluse en `data:` dans `theme.css` (`font-display: block` : aucune attente à l'actualisation) ; vérifier ses accents (le TTF de Dyer n'en avait aucun : lettres accentuées composées lettre + accent). Police à une seule graisse : `font-synthesis: none`.

## Démarrer un nouvel overlay (checklist)

1. Recueillir : pseudo + identifiant Twitch, logo/couleurs, ce qui est streamé, inspirations,
   liste des scènes voulues, écran du streamer (1080p/1440p), outil d'alertes.
2. Créer `<pseudo>/` + entrée `launch.json` + **`CONCEPT.md`** (dès la première demande),
   puis le **moodboard** ; attendre les choix.
3. Construire : `theme.css`, `config.js` + `js/reglages-champs.js` (depuis `_modele/`), copier les fichiers communs,
   scènes, sources, transitions, `index.html`, `TUTO.md`, kit `chaine/`.
4. Vérifier chaque page (normal + `?test=1`), générer les vidéos de transition et les PNG du kit.
5. Récapituler : ce qui est fait, ce qui n'est pas testé, ce qu'il reste à faire au streamer.
   Mettre `CONCEPT.md` à jour à chaque étape.
- Vérification visuelle : si les captures du panneau navigateur échouent (panneau masqué), utiliser
  `node outils/capturer.mjs <page> [instants…]` et lire le PNG.

## codex-stream (l'ancienne boîte à outils, figée) et le lecteur de CodexVTT

`codex-stream/` : FIGÉ (2026-10-20), gardé pour mémoire et pour UN fichier : `_modele/css/squelette.css` (le moteur des gestes du bouffon de
Patagrain, sorti par `node construire.mjs`, qui écrit aussi `dist/` mais PLUS `_modele/js/codex-stream.js`). `src/` (apparence, exemples, filtres,
scenette, squelette, arene, coeur) a servi de référence à la réécriture TypeScript de CodexVTT. Filtres : aplat (style du bouffon), neon, sticker,
ecusson, vitrail (« conte » = aplat) ; thèmes (`?theme=`, `CodexStream.themes()`) : neon, conte, mission, comics. Les widgets OBS (table, perso, jets,
scenette, combat, demo) sont désormais servis et retouchés par CodexVTT (`codex-web/public/stream/`, doc `docs/KIT-STREAM.md`).
DÉCIDÉ (2026-10-19) — LE KIT DE STREAM JDR DE CODEXVTT : `codex-stream/PLAN-KIT-JDR.md` (la référence). Le moteur (dessin + animation des
personnages) DÉMÉNAGE dans CodexVTT (cœur TypeScript + module Angular + fichiers FABRIQUÉS pour OBS) ; CodexVTT fournit un kit (adresses en ligne
ou pack zip local : données de la table, animations des jets, réglages adresse + clé) ; « il parle » = Discord StreamKit + CSS généré par
CodexVTT, SANS BOT (notre bot « voix » est retiré : serveur/voix/RETIRER-LE-BOT.md). Nos overlays
deviennent des CLIENTS du kit ; codex-stream/ sera gelé puis retiré.
GELÉ (2026-10-20) : CodexVTT est MAÎTRE du dessin et du créateur (cœur TypeScript dans codex-web/src/app/stream-kit/core/, testé à
l'identique contre notre dist 43beb14). On ne change PLUS le dessin dans codex-stream/src : toute retouche (coiffe, forme, trait) se demande
à la session CodexVTT. Le 2026-10-20 les overlays ont lu son lecteur ; le 2026-10-21 ils n'en ont plus besoin (scène JDR = sources OBS
de CodexVTT). Reste à faire : retirer codex-stream/ (en gardant la fabrication de _modele/css/squelette.css pour le bouffon, ou en la figeant).
DÉCIDÉ (2026-10-15) : le créateur de personnage sera UNIQUEMENT dans CodexVTT (interface graphique du labo, apparence liée à la fiche).
CODE DE PERSONNAGE : `CodexStream.code(fiche)` → « PERSO1-… » (l'apparence en une ligne, à passer d'une table à l'autre ; page dist/codes.html),
`CodexStream.depuisCode(texte)`. Toute fiche est nettoyée avant d'être dessinée (`Apparence.nettoyer` : traits connus, couleurs #…, noms courts).
⚠ Le serveur de CodexVTT nettoie aussi les apparences à l'enregistrement, avec la MÊME règle (cleanAppearance,
codex-api/src/room/appearance-clean.util.ts) : toute NOUVELLE CLÉ ou sous-clé d'apparence (dans Apparence.nettoyer) doit être signalée à la
session CodexVTT, sinon le serveur la retire. Une nouvelle VALEUR d'une clé existante : la signaler aussi (libellés fr/en du créateur).
Le catalogue (`codex-stream/src/exemples.js`, les héros de Patagrain refaits avec les traits) est repris par CodexVTT (PROVISOIRE chez lui
aussi, jusqu'à ce que leurs apparences soient enregistrées dans son créateur et liées à leurs fiches).
