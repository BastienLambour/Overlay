# Mordethrhedan — Tuto de la scène JDR

Ce tuto explique tout, de A à Z, pour streamer une partie de jeu de rôle sur **CodexVTT** avec la scène JDR de ton overlay :
la table CodexVTT en grand, une carte par personnage (au thème **Néon** de ta chaîne), leurs PV, le « à terre », le tour de
combat, les jets de dés joués en grand sur la table, et le personnage qui parle quand son joueur parle sur Discord.

Tu peux le suivre sans avoir lu le tuto général (`TUTO.pdf`). Compte environ **20 minutes** la première fois, puis
**2 minutes** avant chaque partie (chapitre 5).

## Sommaire

1. Comment ça marche
2. Dans CodexVTT : la clé et les deux adresses
3. La scène dans OBS
4. Pendant la partie
5. Avant chaque partie
6. Tester sans rien brancher
7. Dépannage
8. Ce qui a été testé

## 1. Comment ça marche

L'écran est fait en **1920 × 1080**. Il s'adapte tout seul à un canevas OBS en **2560 × 1440**.

La scène JDR de l'overlay n'a que le **décor** (le cadre néon, le nom de la campagne en haut à droite, le chat dessous). Tout le reste vient de **CodexVTT**, en sources OBS que tu poses avec elle :

| Source | Où | Ce qu'on y voit |
|---|---|---|
| **CodexVTT** | en grand à gauche, **sous** l'overlay | ta fenêtre CodexVTT, capturée par OBS (l'overlay y a un trou transparent) |
| **Cartes des personnages** | sous la table, **au-dessus** de l'overlay | une carte par personnage, le MJ compris : le personnage en mi-corps à gauche ; nom, sous-titre, barre de PV ; « à terre », « son tour », « toi » |
| **Animations des jets** | sur la table, **au-dessus** de tout | à chaque jet public, le personnage apparaît en entier, joue son geste (il court, frappe, lance un sort…) puis réagit au résultat, et disparaît |
| **Qui parle** (facultatif) | exactement sur les cartes | quand un joueur parle sur Discord, le personnage de sa carte parle aussi |

Les sources de CodexVTT ne font que **regarder** la table : elles ne voient ni les jets privés, ni les fiches du MJ, ni la carte.
Tes **spectateurs** voient les animations ; les **joueurs**, dans CodexVTT, ne voient rien de plus que d'habitude.

## 2. Dans CodexVTT : la clé et les deux adresses

### 2.1 La clé spectateur

C'est le **MJ** qui la crée, une fois, pour toute la table :
**Tableau de bord › Modifier la table › « Overlay de stream (spectateur) » › Créer une clé**.
Elle ne s'affiche qu'une fois : il la copie et te la donne.

La clé est secrète, et ne permet que de regarder. Une **nouvelle clé remplace l'ancienne** : il faut alors refaire les deux
adresses (2.2). Chaque CodexVTT a sa propre base : la clé doit venir **du CodexVTT où l'on joue**.

### 2.2 Les deux adresses (une fois)

Si tu n'as pas accès à la table dans CodexVTT, demande au MJ de faire ces étapes pour toi et de t'envoyer les deux adresses,
**avec le thème Néon**.

1. Dans ton navigateur, ouvre l'adresse de CodexVTT suivie de `/dashboard?labs=stream&themes=famille`
   (par exemple `https://codex.exemple.fr/dashboard?labs=stream&themes=famille`). Connecte-toi si besoin.
2. Clique sur **Sources pour OBS**.
3. Choisis la table de la partie, et colle la **clé spectateur**.
4. Widget **Les cartes des personnages** :
   - **Thème** : **Néon (neon)** ;
   - coche la **carte du MJ** ;
   - choisis **les personnages** et leur **ordre**, et leurs **sous-titres** si tu veux ;
   - **Copie l'adresse**.
5. Widget **Les animations des jets** : **Thème** : **Néon (neon)** ; coche **les PNJ** si tu veux voir aussi les jets
   publics du MJ pour ses PNJ. **Copie l'adresse**.
6. **Ton personnage** (si tu joues) : ajoute `&moi=` suivi de son nom, exactement comme dans CodexVTT, à la fin de l'adresse
   des cartes (par exemple `&moi=Kenai`). Sa carte est alors marquée « toi ». Si tu es le MJ, n'ajoute rien.

> Pas de liste « Thème » ? Il manque `&themes=famille` à l'étape 1. Tu peux aussi ajouter `&theme=neon` toi-même à la fin
> de l'adresse copiée.
> Ces adresses contiennent la clé : ne les montre pas en live.

## 3. La scène dans OBS

### 3.1 Créer la scène

1. **Scènes › +** : nomme-la « JDR ».
2. Ajoute tes alertes, comme dans tes autres scènes (tuto général).

### 3.2 L'overlay

1. **Sources › + › Navigateur**, nomme-la « Overlay JDR », **OK**.
2. Coche **Fichier local**, **Parcourir** › `mordethrhedan/scenes/jdr.html`.
3. **Largeur** `1920`, **Hauteur** `1080` (ou `2560` × `1440` si ton canevas est en 1440p).
4. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.

Le nom de la campagne se change dans `reglages.html` › **Scène JDR**, puis **Enregistrer**.

### 3.3 La table (ta fenêtre CodexVTT)

1. Ouvre CodexVTT dans ton navigateur, sur la table de la partie. Mets la fenêtre dans un format proche de 16:9, et cache
   ce qui ne doit pas passer à l'écran (onglets, favoris).
2. **Sources › + › Capture de fenêtre**, nomme-la « CodexVTT », choisis la fenêtre du navigateur, **OK**.
3. Glisse « CodexVTT » **sous** « Overlay JDR ».
4. Clique dessus, **Ctrl + E** : la position et la taille du tableau 3.7 ; **Type de zone de délimitation** :
   *Mettre à l'échelle à l'extérieur de la zone* ; coche **Rogner à la zone de délimitation**. **Fermer**.
5. Si des bords de la fenêtre restent visibles : **Alt + glisser** un bord de la source pour la rogner.

### 3.4 Les cartes des personnages

1. **Sources › + › Navigateur**, nomme-la « Cartes des personnages ».
2. **Décoche** Fichier local ; **URL** : l'adresse des cartes (2.2).
3. **Largeur** `1440`, **Hauteur** `150`. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.
4. Glisse-la **au-dessus** de « Overlay JDR », puis **Ctrl + E** avec les chiffres du tableau 3.7.

### 3.5 Les animations des jets

1. **Sources › + › Navigateur**, nomme-la « Animations des jets ».
2. **Décoche** Fichier local ; **URL** : l'adresse des animations (2.2).
3. **Largeur** `1440`, **Hauteur** `810`. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.
4. Glisse-la **tout en haut** (sous les alertes), puis **Ctrl + E** avec les chiffres du tableau 3.7 : la même zone que la table.

Pour la couper un soir : l'œil 👁 à côté de son nom.

### 3.6 La police Dyer sur les sources de CodexVTT

Les noms des cartes et des jets s'écrivent dans **ta** police, Dyer, seulement si tu la donnes aux deux sources de CodexVTT
(elle n'est pas sur internet). Sans ça, ils s'écrivent en Righteous, une police proche. Pour chacune des deux sources
(« Cartes des personnages » et « Animations des jets ») :

1. Clic droit sur la source › **Propriétés**.
2. **URL** : ajoute `&police-titre=Dyer` tout à la fin de l'adresse.
3. **CSS personnalisé** : va à la fin du texte, et colle **tout** le fichier `obs/police-dyer.css` du dossier de l'overlay
   (ouvre-le avec le Bloc-notes, Ctrl + A, Ctrl + C). **OK**.

### 3.7 Les positions (Ctrl + E)

| Source | Position 1080p | Taille 1080p | Position 1440p | Taille 1440p |
|---|---|---|---|---|
| CodexVTT | `45`, `45` | `1440` × `810` | `60`, `60` | `1920` × `1080` |
| Animations des jets | `45`, `45` | `1440` × `810` | `60`, `60` | `1920` × `1080` |
| Cartes des personnages | `45`, `888` | `1440` × `150` | `60`, `1184` | `1920` × `200` |
| Qui parle (3.11) | `45`, `888` | `1440` × `150` | `60`, `1184` | `1920` × `200` |

> 💡 Pour voir les zones : ouvre `scenes/jdr.html?apercu=1` dans ton navigateur.

### 3.8 Le fond

**Sources › + › Navigateur** › « Fond » : **Fichier local** › `mordethrhedan/sources/fond.html`, `1920` × `1080`, tout en bas de la liste.

### 3.9 Le son de Discord (pour que le stream entende les joueurs)

1. **Sources › + › Capture audio d'application**, choisis **Discord**, **OK**.
2. Dans le **Mélangeur audio**, règle son volume pour qu'il ne couvre pas ta voix.

### 3.10 L'ordre final des sources (de haut en bas)

1. `Alertes`
2. `Animations des jets`
3. `Qui parle` (si tu l'ajoutes, 3.11)
4. `Cartes des personnages`
5. `Overlay JDR`
6. `CodexVTT`
7. `Fond`
8. `Discord` (son)

### 3.11 Qui parle (Discord StreamKit, facultatif)

Quand un joueur parle sur Discord, le personnage de sa carte parle aussi : sa bouche bouge, une lueur l'entoure. C'est une
source de plus, posée **exactement sur les cartes**. Il faut **OBS 30 ou plus récent**.

1. **Les identifiants Discord** (une fois) : chaque joueur, et le MJ, active **Discord › Paramètres › Avancés › Mode développeur**,
   puis fait clic droit sur son propre nom › **Copier l'identifiant de l'utilisateur** (17 à 20 chiffres), et te l'envoie.
2. **Le CSS, dans CodexVTT** (ou demandé au MJ) : Sources pour OBS (ouverte avec `&themes=famille`, 2.2) ›
   **Les cartes des personnages**, avec **le thème Néon, le MJ et les mêmes personnages, dans le même ordre** que ta source des cartes. Sous
   l'aperçu, section **Il parle (Discord StreamKit)** : colle l'identifiant de chacun, mets **Taille de la source des cartes** à
   `1440` × `150`, clique **Fabriquer le CSS**, puis **Copier le CSS**.
3. **L'adresse, chez Discord** : ouvre <https://streamkit.discord.com/overlay> › **Install for OBS** › **Voice Widget** : autorise
   Discord, choisis le serveur et le salon vocal de la partie, puis copie l'adresse affichée.
4. **Dans OBS** : **Sources › + › Navigateur**, nomme-la « Qui parle ». **URL** : l'adresse de Discord. **Largeur** `1440`,
   **Hauteur** `150`. Dans **CSS personnalisé** : efface tout et colle le CSS de CodexVTT. **OK**.
5. Glisse-la **juste au-dessus** de « Cartes des personnages », puis **Ctrl + E** avec la même ligne que les cartes (3.7).

- Un joueur sans identifiant : sa carte ne s'anime pas, rien d'autre ne change. Les autres membres du salon ne s'affichent jamais.
- Tu changes l'ordre, le nombre de personnages ou la taille des cartes : **refabrique le CSS** (étape 2) et recolle-le.
- Un joueur qui parle mais dont la carte ne bouge pas : il n'a peut-être pas d'avatar Discord personnalisé (Discord ne donne
  alors pas son identifiant). Qu'il en mette un.

### 3.12 Les options de l'overlay

À écrire après `jdr.html` dans l'adresse de la source « Overlay JDR » (décoche *Fichier local* et colle l'adresse complète,
par exemple `file:///G:/Overlays/mordethrhedan/scenes/jdr.html?chat=0`) :

| Option | Effet |
|---|---|
| `?chat=0` | pas de chat (aussi dans `reglages.html` › Options des scènes) |
| `?titre=…` | un autre titre que celui des réglages, pour un soir |
| `?apercu=1` | montre la zone de la table et celle des cartes |

## 4. Pendant la partie

- **Les PV** : sous chaque carte. Un coup reçu fait apparaître « −9 », un soin « +5 ». À 0 PV : la carte passe « à terre ».
- **En combat** : « son tour » sur la carte de celui qui joue.
- **Un jet public** : le personnage le joue en grand sur la table. Il prend son élan tout de suite, et le résultat apparaît
  quand les dés 3D se posent. Sans DD saisi, il fait son geste sans verdict ; le critique (20 naturel) et l'échec critique
  (1 naturel) sont toujours joués.
- **Un jet privé** n'arrive jamais au stream.
- **Changer l'allure d'un personnage** : dans **CodexVTT › labo › Personnages** (le créateur), sur sa fiche. Sans apparence, la
  carte prend le portrait de sa fiche.

## 5. Avant chaque partie (2 minutes)

1. Ouvre CodexVTT sur la bonne table.
2. Un joueur en plus ou en moins ce soir ? Change la liste des personnages dans **Sources pour OBS** (2.2), recopie l'adresse
   des cartes dans la source « Cartes des personnages » (Propriétés › URL) ; et refais le CSS de « Qui parle » (3.11).
3. Dans OBS, passe sur la scène **JDR** : les cartes affichent les PV.
4. Au premier jet public, il apparaît en grand sur la table, puis disparaît.

## 6. Tester sans rien brancher

- **L'overlay** : `scenes/jdr.html?apercu=1` montre la zone de la table et celle des cartes.
- **Les sources de CodexVTT** : ajoute `&demo=1` à la fin des deux adresses (dans OBS ou dans ton navigateur) : une partie
  inventée s'affiche, avec des PV qui bougent et un jet toutes les quelques secondes. Retire-le ensuite.

## 7. Dépannage

| Ce que tu vois | Ce qu'il faut faire |
|---|---|
| La table est noire | dans OBS, la capture « CodexVTT » n'a pas trouvé la fenêtre : rouvre CodexVTT, puis Propriétés de la source › choisis la fenêtre |
| La table déborde ou laisse des bords | refais Ctrl + E avec les chiffres de 3.7 |
| Pas de cartes, pas de jets | la clé est-elle celle de **ce** CodexVTT, et la plus récente (2.1) ? Teste avec `&demo=1` (6) : si la démo marche, c'est la clé |
| Aucun jet ne s'affiche | le jet était-il **public** ? « Animations des jets » est-elle visible (l'œil) et tout en haut (3.10) ? |
| Les cartes passent derrière le décor | « Cartes des personnages » doit être **au-dessus** de « Overlay JDR » |
| Ma carte n'est pas marquée « toi » | `&moi=` + le nom exact de ton personnage, à la fin de l'adresse des cartes (2.2) |
| Personne ne s'anime quand on parle | « Qui parle » est-elle juste au-dessus des cartes, au même endroit ? Le CSS a-t-il été refait après un changement de personnages ? Si oui partout : Discord a peut-être changé son widget ; ouvre son adresse dans ton navigateur, clic droit › Inspecter, et envoie le code à Bastien |
| Les noms ne sont pas en Dyer | ajoute `&police-titre=Dyer` aux deux adresses et colle `obs/police-dyer.css` dans leur CSS personnalisé (3.6) |
| Une modification ne se voit pas | actualise la source ; si ça ne suffit pas : Propriétés › « Actualiser le cache de la page actuelle » |

## 8. Ce qui a été testé

- L'overlay (`?apercu=1`), et les sources de CodexVTT en démonstration (`demo=1`), posées ensemble comme dans OBS.
- **Pas encore testé** : dans OBS, et avec une vraie partie. « Qui parle » n'a été essayé que sur une copie de la page de Discord :
  le premier vrai essai dira si tout tombe bien.
