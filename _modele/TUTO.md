# <emoji> <Nom> — Tutoriel d'installation

Ce tutoriel installe l'overlay dans **OBS Studio**, de zéro jusqu'au premier live, puis habille ta **chaîne Twitch**.
Chaque page a sa **fiche** : tu peux suivre une fiche seule, sans lire le reste.

> 💡 Pour tout voir en direct : ouvre `index.html` dans ton navigateur. La version à lire confortablement de ce tutoriel est `TUTO.pdf`.

<!-- GABARIT : garder ce plan et ces intitulés dans tous les overlays.
     Après modification : node outils/generer-pdf.mjs (régénère TUTO.pdf). -->

---

## Sommaire

1. Ce qu'il y a dans le dossier
2. Avant de commencer (réglages, canevas OBS, les 3 gestes de base, chat intégré, actualiser les sources)
3. Les scènes, fiche par fiche : Démarrage · Pause · Fin · Cam seule · Contenu · Jeu (+ …)
4. Les sources à la carte : Alertes · Chat · Bandeau · Objectif · Cadre cam · Musique (+ …)
5. Les transitions : <noms>
6. Brancher le chat et les alertes (StreamElements, journal, objectif, sons des alertes)
7. Habiller la chaîne Twitch
8. Tester sans être en live
9. Personnaliser (couleurs et ambiances, les scripts)
10. Dépannage

---

## 1. Ce qu'il y a dans le dossier

<arborescence commentée : reglages.html (LA page des réglages), config.js, mes-reglages.js, mettre-a-jour.cmd (mise à jour, 2.1), fabriquer-images.cmd (planning / kit / vidéos SANS OBS, double-clic : voir 7), index.html, TUTO, CONCEPT, scenes/, sources/, transitions/, chaine/,
 outils/ (les scripts, et actualiser-obs.lua pour OBS : voir 9), assets/ (dont polices/), design/, css/ js/>

---

## 2. Avant de commencer

### 2.1 Remplir les réglages avec `reglages.html`

1. Dans le dossier de l'overlay, double-clique sur **`reglages.html`** : la page s'ouvre dans ton navigateur (**Edge** ou **Chrome**).
2. Vérifie au minimum, dans **La chaîne** : le **nom affiché** et ton **identifiant Twitch** (celui de l'adresse `twitch.tv/…`).
3. Dans **Objectif** : choisis ce que la barre affiche (**followers** ou **abonnés**) et ton objectif. Les vrais nombres de la chaîne viennent de StreamElements (section 6.6).
4. Clique **💾 Enregistrer mes réglages** (en bas, ou **Ctrl + S**).
5. **La première fois**, une fenêtre s'ouvre : choisis le **dossier de l'overlay** (celui qui contient `reglages.html`), puis **Sélectionner le dossier**. Le navigateur demande s'il peut modifier les fichiers : clique **Modifier les fichiers** (ou **Autoriser**).
   La page écrit alors tes réglages dans le fichier **`mes-reglages.js`**, à côté de `config.js` : rien à copier à la main. Les fois suivantes, elle s'en souvient et enregistre directement (au plus, le navigateur redemande l'autorisation).
6. Dans OBS : **clic droit sur la source › Actualiser** pour voir le changement.

Un **point** • à côté d'un réglage veut dire qu'il a changé et n'est pas encore enregistré. La section **Alertes** montre un aperçu de chaque alerte avec tes textes, et la section **Tester** ouvre les pages en mode test.
**Où vont tes réglages ?** `config.js` contient les **valeurs par défaut** de l'overlay ; **`mes-reglages.js`** contient **seulement ce que tu as changé**, appliqué par-dessus. En haut de la page, un encadré dit combien de réglages perso tu as. Remettre un réglage à sa valeur d'origine le retire de `mes-reglages.js`.

> ℹ️ Avec **Firefox**, la page ne peut pas écrire dans le dossier : elle **télécharge** `mes-reglages.js`, à mettre dans le dossier de l'overlay (à la place de l'ancien). Préfère Edge ou Chrome.

**À la main (sans la page)** : ouvre `config.js` avec le **Bloc-notes** (clic droit › *Ouvrir avec* › *Bloc-notes*). Garde les guillemets `"…"` autour des textes et la virgule `,` en fin de ligne, enregistre, puis **Actualiser** dans OBS. Attention : un changement fait à la main dans `config.js` sera perdu à la prochaine mise à jour ; dans `reglages.html`, il est gardé.

#### Quand tu reçois une nouvelle version de l'overlay
<en un clic : bouton « Mettre à jour l'overlay » du script OBS ou mettre-a-jour.cmd ; mes-reglages.js jamais remplacé ; sauvegardes\<date> (3 dernières) ; page de téléchargement ; à la main : copier par-dessus>

1. Copie les nouveaux fichiers par-dessus les anciens (remplacer).
2. **Ton `mes-reglages.js` n'est pas dans la nouvelle version** : il reste en place, tes réglages sont gardés. Les nouvelles fonctions arrivent avec leurs valeurs par défaut.
3. Dans OBS : actualise les sources.

> 🔁 **La toute première fois seulement** (si tes réglages étaient encore dans l'ancien `config.js`) : **avant** de remplacer les fichiers, fais une copie de ton `config.js` (ex. sur le bureau). Après la mise à jour, ouvre `reglages.html` › **📥 Reprendre les réglages d'un ancien config.js** › choisis cette copie : tes réglages reviennent dans le formulaire (marqués •). Clique **Enregistrer**, c'est fini : ils sont maintenant dans `mes-reglages.js`.

### 2.2 Régler le canevas d'OBS (une seule fois)
<résolution de base / sortie ; si 1440p : les fiches donnent les deux colonnes>

### 2.3 Geste A — ajouter une source Navigateur
<+ › Navigateur, Fichier local, taille du canevas, cases de la fiche>

### 2.4 Geste B — placer une source au pixel près
<Ctrl+E, position, « Mettre à l'échelle à l'extérieur de la zone », taille, Rogner ; 💡 reglages.html › Options des scènes › « Afficher la taille et la position des zones » (ou ?zones=1)>

### 2.5 Geste C — ajouter une option dans l'adresse
<décocher Fichier local, file:///G:/Projets/Overlay/<pseudo>/…?option=…>
<plus simple et pour de bon : reglages.html › Options des scènes (config.js › options) ; l'adresse passe avant>

### 2.6 Astuce — une seule source d'alertes pour toutes les scènes
<scène « Global — Alertes » + règle d'or de l'ordre des sources>

### 2.7 Le chat et le bandeau : déjà dans les scènes
<rien à ajouter ; sources séparées seulement pour une scène à soi, avec ?chat=0 / ?bandeau=0 sur la scène ; mémoire du chat 10 min>

### 2.8 Actualiser toutes les sources d'un coup (après un changement de réglages)
<OBS › Outils › Scripts › + › outils/actualiser-obs.lua : bouton, case « tout seul quand les réglages changent » (config.js ou mes-reglages.js), raccourci clavier ;
 boutons « Refaire les vidéos de transition » / « Refaire les images du kit Twitch » (outils/refaire.ps1, Node.js + ffmpeg installés au 2e clic s'ils manquent) ;
 une page actualisée repart de zéro ;
 #### Placer les webcams tout seul : bouton « Placer les webcams sur toutes les scènes (et les ajouter là où elles manquent) » + case
 « Replacer tout seul » ; nom de la webcam avec « cam » ; carte d'acquisition jamais déplacée ; « Pas de webcam » = cachée ; js/zones.js ; 1440p converti ;
 rognage auto OBS 30.1+>

---

## 3. Les scènes, fiche par fiche

### 3.1 <emoji> <Nom> — `scenes/<fichier>.html`

**À quoi ça sert** : <une phrase>

**Dans OBS :**
1. **Scènes › +** : « <Nom> ».
2. **+ › Scène** › « Global — Alertes ».
3. Geste A avec `scenes/<fichier>.html` <+ cases à cocher>.
4. <chaque source placée dessous : type de source OBS, puis geste B avec position et taille>
5. Ordre final : `Global — Alertes` · `Overlay` · `<sources>`.

**Options** (geste C) : <…>
**Vérifier** : <…?apercu=1 ou ?minutes=0.5>

<une fiche par scène>

---

### 3.x 🎲 JDR — `scenes/jdr.html` (FACULTATIVE : seulement si l'overlay a la scène JDR)
<résumé qui renvoie à TUTO-JDR.pdf : à quoi ça sert (la table de jeu en grand, un cadre par personnage dessous : image, nom,
 PV, ressource, « à terre », « son tour » ; titre + chat à droite) ; personnages dans reglages.html › Scène JDR, PV pendant la partie dans le
 pupitre (pupitre-jdr.html, dock OBS) ; étapes OBS (scène, alertes, overlay, capture de la table 60,60 1440×810 — 1440p 80,80 1920×1080 —,
 une source Image par personnage dans la case vide de son portrait (TUTO-JDR 3.4), son Discord) ; options ?chat=0 ?titre= ?apercu=1 ?test=1>

---

## 4. Les sources à la carte

### 4.1 🔔 Alertes — `sources/alertes.html`
**À quoi ça sert** · **Dans OBS** · **Options** · **Nécessite** StreamElements

<une fiche par source>

---

### 4.6 🎵 Musique — `sources/musique.html` (facultative)

**À quoi ça sert** : jouer tes musiques pendant Démarrage, Pause, Fin et Cam seule, **sans coupure** quand tu passes de l'une à l'autre, et
montrer le titre, l'auteur, le temps et une barre de progression dans une petite plaque (place : `config.js › musique.plaque`).
Dans les autres scènes (Jeu, Contenu…), la musique se met en pause, et reprend où elle en était quand tu reviens.
La musique est **éteinte au départ** : tu l'allumes dans `reglages.html` (étape A).

**A. Tes musiques**
1. Mets tes fichiers (mp3, ogg, wav ou m4a) dans le dossier **`musiques/`** de l'overlay. Les mises à jour de l'overlay n'y touchent jamais.
2. Ouvre `reglages.html` (dans Edge ou Chrome) › **Musiques** › **📂 Ajouter les fichiers du dossier musiques/** : une ligne par fichier.
   La **durée** de chaque musique se relève toute seule (colonne « Durée ») : la plaque l'affiche ensuite, même quand OBS ne la connaît pas.
3. Pour chaque ligne : écris le **titre** et l'**auteur** affichés en live (comme tu veux), ▶ pour écouter, « Jouée » éteint pour la sauter.
4. Coche **Jouer la musique**, choisis **Au hasard** (ou dans l'ordre) et le **volume**, puis **💾 Enregistrer mes réglages**.

> ⚠️ Sur Twitch, ne passe que des musiques que tu as le droit de diffuser (sinon, la rediffusion peut être rendue muette).

**B. La source, dans la scène Démarrage**
1. Sélectionne la scène **Démarrage**.
2. Geste A avec `sources/musique.html`, nom **« Musique »**, 1920 × 1080. Dans ses propriétés :
   - **Contrôler l'audio via OBS** : **coché** (le son passe par le mixeur d'OBS : tu règles son volume là, comme un micro) ;
   - **Éteindre la source quand elle n'est pas visible** : **décoché** ;
   - **Actualiser le navigateur quand la scène devient active** : **décoché** (sinon la musique repartirait de zéro).
3. Place-la **juste sous les alertes**, au-dessus de l'overlay.

**C. La MÊME source dans Pause, Fin et Cam seule** (c'est ce qui fait que la musique continue)
1. Sélectionne la scène **Pause**.
2. **+ › Navigateur** › en bas, **Ajouter une source existante** › choisis **Musique** › OK. Ne crée PAS une nouvelle source.
3. Mets-la au même endroit dans la liste : juste sous les alertes.
4. Pareil pour **Fin** et **Cam seule**.

**La place de la plaque** : au centre, en bas (`config.js › musique.plaque` : à choisir pour chaque overlay selon ses scènes). Pour la changer partout : `reglages.html` › Musiques › Réglages avancés (milieu X, hauteur Y).
Pour la changer dans **une seule scène** : dans cette scène, clic droit sur **Musique** › **Transformer › Modifier la transformation** › Position
(chaque scène garde sa propre place, même avec la même source).

**D. Le pupitre, pour la piloter pendant le live**
1. OBS › **Docks › Docks de navigateur personnalisés**.
2. Nom : **Musique** · Adresse : `file:///` suivi du chemin de `pupitre-musique.html` (ex. `file:///C:/Overlays/mon-overlay/pupitre-musique.html`) › **Appliquer**.
3. Le dock montre la musique en cours, et :
   - **Couper la musique / Lancer la musique** : tout couper ou relancer ;
   - **Suivante** : passer à la musique suivante ;
   - **Aléatoire** : au hasard (allumé) ou dans l'ordre (éteint) ;
   - le **volume** ;
   - un interrupteur par musique : la couper pour ce live (elle reste coupée jusqu'à ce que tu la rallumes ; **↺ Revenir aux réglages** oublie ces choix).
4. Après un changement de la liste dans `reglages.html` : clic droit sur le dock › **Actualiser**.

**E. Vérifier**
1. Passe sur **Pause** : la musique démarre, la plaque apparaît.
2. Passe sur **Cam seule** : la musique continue sans coupure.
3. Passe sur **Jeu** : plus de musique. Reviens sur **Pause** : elle reprend où elle en était.
4. `sources/musique.html?test=1` montre une fausse musique (« Cristaux de minuit »), sans son, même musique éteinte : pratique pour voir la plaque.

**Si ça ne marche pas**
- **Le son grésille ou change de hauteur quand une fenêtre passe devant OBS** : c'est un bug d'OBS (sous Windows 11) avec « Contrôler l'audio
  via OBS ». Soit tu évites de recouvrir OBS, soit tu décoches la case : le son passe alors par « Audio du bureau », et son volume se règle
  dans le pupitre (plus dans le mixeur).
- **La durée reste « –:–– »** : ouvre `reglages.html` › Musiques (la durée se relève), puis Enregistrer. Une durée introuvable s'affiche « ? » :
  vérifie le nom du fichier, ▶ pour écouter. Le pupitre dit aussi pourquoi le lecteur n'a pas pu la calculer.
- **Pas de musique** : le pupitre dit si la source ne joue pas (elle n'est pas dans la scène affichée). Vérifie « Jouer la musique » dans `reglages.html`.

**Options** : `?test=1` · `?muet=1` (sans le son)

---

## 5. Les transitions
<étapes Stinger + tableau vidéo / point de transition / pour quelles scènes + « Remplacer la transition » + commande de régénération>

---

## 6. Brancher le chat et les alertes
<tableau « Quoi / Comment ça arrive / À installer » (chat : rien ; alertes : StreamElements, par internet), puis :
 6.1 Le chat (identifiant Twitch ; emotes, bots, commandes, modération, mémoire ; limites)
 6.2 Brancher StreamElements (compte via Twitch ; dashboard/account/channels › Show secrets › JWT Token ; le coller dans
     reglages.html › StreamElements ; c'est un SECRET, gardé dans mes-reglages.js ; reconnexion automatique)
 6.3 Vérifier avec le journal : ?journal=1 sur la source d'alertes (OBS n'a pas de F12) ; « ✅ Connecté à StreamElements » + « 📊 Compteurs » ; messages d'erreur (pas de jeton, refusé, internet) ; retirer ensuite
 6.4 Événement par événement (tableau du vocabulaire ; conditions affilié)
 6.8 Les sons des alertes (tableau : un son par alerte ; reglages.html › Sons des alertes, ▶ ; fichier perso dans sons/ ; « aucun »)
 6.5 Les dons (page de dons StreamElements streamelements.com/<pseudo>/tip ; Revenue › Tipping settings ; décocher la case du bandeau si pas de dons)
 6.6 L'objectif (une barre : followers OU abonnés ; A choisir ; B vrais nombres automatiques avec StreamElements ;
     vérifier « 📊 Compteurs de la chaîne » dans ?journal=1 ; sans StreamElements : nombre de départ)
 6.7 Tester les vraies alertes (?test=1, un ami qui suit la chaîne)>

---

## 7. Habiller la chaîne Twitch
<tableau visuel / fichier de chaine/export/ / où l'envoyer (Marque, À propos › panneaux, Récompenses des spectateurs) + panneaux pas à pas (Planning : reglages › Kit › Planning « Mercredi | 20h30 | Minecraft » + semaine + 🖼️ Fabriquer l'image du planning [Edge/Chrome ; fabriquée par OBS (script) ou, sans OBS, double-clic sur fabriquer-images.cmd] → chaine/export/plannings/planning-AAAA-semaine-NN.png, les anciens restent ; sans OBS : node outils/exporter-chaine.mjs --semaine=2027-W08 ; Mes créations : liens en description ; réseaux Discord/YouTube/TikTok/Instagram/X : Lien de l'image = adresse du réseau ; panneau Commandes : description = commandes du chat, StreamElements › Chatbot › Chat commands) + page de dons StreamElements pas à pas (Revenue › Tipping settings : Banner = dons-banniere.png 640×200, Background = dons-fond.png 1920×1080) + node outils/exporter-chaine.mjs>

---

## 8. Tester sans être en live
<tableau des options ?test=1, ?apercu=1, ?journal=1, ?chat=0 / ?bandeau=0 / ?cam=0…>

---

## 9. Personnaliser
Presque tout se règle dans **`reglages.html`** (2.1), sans toucher au code.
<tableau « Je veux changer… / Où » : d'abord reglages.html › <section>>

### Changer d'ambiance (Halloween, Noël…) en un clic
<reglages.html › Couleurs : ambiances en un clic, nuanciers, ↺ ; « Mes ambiances » : nommer + 💾 Sauvegarder ces couleurs (écrit mes-reglages.js › ambiances), clic = remettre, × = supprimer ; puis refaire vidéos et kit avec les scripts>

### Les scripts du dossier `outils/`
<installer Node.js LTS (nodejs.org ou winget install OpenJS.NodeJS.LTS) + ffmpeg (winget install Gyan.FFmpeg) ; ouvrir le Terminal
 dans le dossier ; tableau Script / À quoi il sert / Quand / Commande : actualiser-obs.lua, mettre-a-jour.cmd, fabriquer-images.cmd (sans OBS : planning d'une semaine — et réponse au bouton des réglages —, kit, vidéos ; double-clic), generer-transitions, exporter-chaine (--semaine=2027-W08),
 generer-pdf, capturer, polices-locales (+ scripts propres à l'overlay)>

---

## 10. Dépannage
<problèmes fréquents : reglages.html n'enregistre plus (message à droite du bouton ; « reclique » ; Ctrl+Maj+S télécharge mes-reglages.js), page blanche, polices, chat vide, alertes, son, alerte mal affichée (journal ?journal=1), les réglages ne changent rien (actualiser / script), cam décalée, compte à rebours, ancienne image encore affichée (Ctrl+F5 / OBS › Actualiser le cache de la page actuelle), réglages disparus après une mise à jour (garder mes-reglages.js ; 📥 reprendre un ancien config.js), le bouton « Fabriquer l'image du planning » ne fait rien (message sous le bouton ; « personne n'a pris la demande » → fabriquer-images.cmd sans OBS, ou recharger actualiser-obs.lua (↻) réglé sur le même dossier ; Edge/Chrome, pas Firefox)>
