# Patagrain — Tuto de la scène JDR

Ce tuto explique tout, de A à Z, pour streamer tes parties de jeu de rôle avec la scène JDR :
la table CodexVTT en grand, les cartes des héros (au style de ton bouffon), leurs PV, le « à terre »,
le tour de combat, et les jets de dés joués en grand sur la table.

Tu peux le suivre sans avoir lu le tuto général (`TUTO.pdf`). Compte environ **20 minutes** la
première fois, puis **2 minutes** avant chaque partie (chapitre 5).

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

L'écran est fait en **1920 × 1080**. Il s'adapte tout seul à ton canevas OBS en **2560 × 1440**.

La scène JDR de l'overlay n'a que le **décor**, le **titre de la campagne** et le **chat**. Tout le reste vient de
**CodexVTT**, en trois sources OBS que tu poses avec elle :

| Source | Où | Ce qu'on y voit |
|---|---|---|
| **Table** | en grand à gauche, **sous** l'overlay | ta fenêtre CodexVTT, capturée par OBS (l'overlay y a un trou transparent) |
| **Cartes des personnages** | sous la table, **au-dessus** de l'overlay | une carte par personnage, le MJ compris : le héros en mi-corps dans son médaillon ; nom, sous-titre, barre de PV ; « à terre », « ⚔ Son tour » |
| **Animations des jets** | sur la table, **au-dessus** de tout | à chaque jet public, le héros apparaît en entier, joue son geste puis réagit au résultat, et disparaît |
| (l'overlay) | autour | le cadre, le titre « La Malédiction de Pangée » avec l'emblème, le chat (« La taverne ») |

Les deux sources de CodexVTT ne font que **regarder** ta table : elles ne voient ni tes jets privés, ni tes fiches de MJ,
ni la carte. Tes **spectateurs** voient les animations ; tes **joueurs**, dans CodexVTT, ne voient rien de plus que d'habitude.

## 2. Dans CodexVTT : la clé et les deux adresses

### 2.1 La clé spectateur (une fois)

1. Dans CodexVTT : **Tableau de bord › Modifier la table › « Overlay de stream (spectateur) » › Créer une clé**.
2. La clé ne s'affiche **qu'une fois** : copie-la tout de suite.

La clé est secrète, et ne permet que de regarder. Une **nouvelle clé remplace l'ancienne** : si tu en recrées une, il
faut refaire les deux adresses (2.2). Chaque CodexVTT a sa propre base : crée la clé sur **le CodexVTT où tu joues**
(pas sur une autre adresse).

### 2.2 Les deux adresses (une fois)

1. Dans ton navigateur, ouvre l'adresse de ton CodexVTT suivie de `/dashboard?labs=stream&themes=famille`
   (par exemple `https://codex.exemple.fr/dashboard?labs=stream&themes=famille`).
2. Clique sur **Sources pour OBS**.
3. Choisis la table de la partie, et colle la **clé spectateur**.
4. Widget **Les cartes des personnages** :
   - **Thème** : **Conte (conte)** ;
   - coche la **carte du MJ** (elle prend ton nom de compte et l'apparence que tu t'es composée) ;
   - choisis **les personnages** et leur **ordre** (Zokhran, Namerya, Kenai, Trayss, Ba Heng Ze…), et leurs **sous-titres**
     (« Poète de la marmite »…) si tu veux ;
   - **Copie l'adresse**.
5. Widget **Les animations des jets** : **Thème** : **Conte (conte)** ; coche **les PNJ** si tu veux que tes jets publics de
   PNJ soient joués aussi (par un aventurier encapuchonné). **Copie l'adresse**.

> Pas de liste « Thème » ? Il manque `&themes=famille` à l'étape 1. Tu peux aussi ajouter `&theme=conte` toi-même à la fin
> de l'adresse copiée.
> Ces adresses contiennent la clé : ne les montre pas en live.

## 3. La scène dans OBS

### 3.1 Créer la scène

1. **Scènes › +** : nomme-la « JDR ».
2. Si tu as la scène « Global — Alertes » (tuto général, 2.6) : **Sources › + › Scène** › « Global — Alertes ».

### 3.2 L'overlay

1. **Sources › + › Navigateur**, nomme-la « Overlay JDR », **OK**.
2. Coche **Fichier local**, **Parcourir** › `patagrain/scenes/jdr.html`.
3. **Largeur** `2560`, **Hauteur** `1440` (ou `1920` × `1080` si ton canevas est en 1080p).
4. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.

Le nom de la campagne se change dans `reglages.html` › **Scène JDR**.

### 3.3 La table (ta fenêtre CodexVTT)

1. Ouvre CodexVTT dans ton navigateur, sur la table de la partie. Mets la fenêtre dans un format proche de 16:9, et cache
   ce qui ne doit pas passer à l'écran (onglets, favoris).
2. **Sources › + › Capture de fenêtre**, nomme-la « Table », choisis la fenêtre du navigateur, **OK**.
3. Glisse « Table » **sous** « Overlay JDR ».
4. Clique sur « Table », **Ctrl + E** : la position et la taille du tableau 3.6 ; **Type de zone de délimitation** :
   *Mettre à l'échelle à l'extérieur de la zone* ; coche **Rogner à la zone de délimitation**. **Fermer**.
5. Si des bords de la fenêtre restent visibles : **Alt + glisser** un bord de la source pour la rogner.

> ⚠️ OBS montre **ta** vue de MJ : brouillard levé, jetons cachés… Ne montre à l'écran que ce que les joueurs peuvent voir.

### 3.4 Les cartes des personnages

1. **Sources › + › Navigateur**, nomme-la « Cartes des personnages ».
2. **Décoche** Fichier local ; **URL** : l'adresse des cartes (2.2).
3. **Largeur** `1440`, **Hauteur** `150`. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.
4. Glisse-la **au-dessus** de « Overlay JDR », puis **Ctrl + E** avec les chiffres du tableau 3.6.

### 3.5 Les animations des jets

1. **Sources › + › Navigateur**, nomme-la « Animations des jets ».
2. **Décoche** Fichier local ; **URL** : l'adresse des animations (2.2).
3. **Largeur** `1440`, **Hauteur** `810`. Coche **Actualiser le navigateur quand la scène devient active**. **OK**.
4. Glisse-la **tout en haut** (sous les alertes), puis **Ctrl + E** avec les chiffres du tableau 3.6 : la même zone que la table.

Pour la couper un soir : l'œil 👁 à côté de son nom.

### 3.6 Les positions (Ctrl + E)

| Source | Position 1440p | Taille 1440p | Position 1080p | Taille 1080p |
|---|---|---|---|---|
| Table | `80`, `80` | `1920` × `1080` | `60`, `60` | `1440` × `810` |
| Animations des jets | `80`, `80` | `1920` × `1080` | `60`, `60` | `1440` × `810` |
| Cartes des personnages | `80`, `1195` | `1920` × `200` | `60`, `896` | `1440` × `150` |

> 💡 Pour voir les deux zones : ouvre `scenes/jdr.html?apercu=1` dans ton navigateur.

### 3.7 Le son de Discord (pour que le stream entende les joueurs)

1. **Sources › + › Capture audio d'application**, choisis **Discord**, **OK**.
2. Dans le **Mélangeur audio**, règle son volume pour qu'il ne couvre pas ta voix.

### 3.8 L'ordre final des sources (de haut en bas)

1. `Global — Alertes`
2. `Animations des jets`
3. `Qui parle` (si tu l'ajoutes, 3.10)
4. `Cartes des personnages`
5. `Overlay JDR`
6. `Table`
7. `Discord` (son)

### 3.9 Les options de l'overlay

À écrire après `jdr.html` dans l'adresse de la source « Overlay JDR » (décoche *Fichier local* et colle l'adresse complète,
par exemple `file:///G:/Projets/Overlay/patagrain/scenes/jdr.html?chat=0`) :

| Option | Effet |
|---|---|
| `?chat=0` | pas de chat (aussi dans `reglages.html` › Options des scènes) |
| `?titre=…` | un autre titre que celui des réglages, pour un soir |
| `?apercu=1` | montre la zone de la table et celle des cartes |

### 3.10 Qui parle (Discord StreamKit, facultatif)

Quand un joueur parle sur Discord, le héros de sa carte parle aussi : sa bouche bouge, une lueur l'entoure. C'est une source
de plus, posée **exactement sur les cartes**. Il faut **OBS 30 ou plus récent**.

1. **Les identifiants Discord** (une fois) : chaque joueur, et toi, active **Discord › Paramètres › Avancés › Mode développeur**,
   puis fait clic droit sur son propre nom › **Copier l'identifiant de l'utilisateur** (17 à 20 chiffres). Les joueurs te l'envoient.
2. **Le CSS, dans CodexVTT** : Sources pour OBS (ouverte avec `&themes=famille`, 2.2) › **Les cartes des personnages**, avec
   **le thème Conte, le MJ et les mêmes personnages, dans le même ordre** que ta source des cartes. Sous l'aperçu, section
   **Il parle (Discord StreamKit)** : colle l'identifiant de chacun, mets **Taille de la source des cartes** à `1440` × `150`,
   clique **Fabriquer le CSS**, puis **Copier le CSS**.
3. **L'adresse, chez Discord** : ouvre <https://streamkit.discord.com/overlay> › **Install for OBS** › **Voice Widget** : autorise
   Discord, choisis ton serveur et le salon vocal de la partie, puis copie l'adresse affichée.
4. **Dans OBS** : **Sources › + › Navigateur**, nomme-la « Qui parle ». **URL** : l'adresse de Discord. **Largeur** `1440`,
   **Hauteur** `150`. Dans **CSS personnalisé** : efface tout et colle le CSS de CodexVTT. **OK**.
5. Glisse-la **juste au-dessus** de « Cartes des personnages », puis **Ctrl + E** avec la ligne « Cartes des personnages » du tableau 3.6.

- Un joueur sans identifiant : sa carte ne s'anime pas, rien d'autre ne change. Les autres membres du salon ne s'affichent jamais.
- Tu changes l'ordre, le nombre de personnages ou la taille des cartes : **refabrique le CSS** (étape 2) et recolle-le.
- Un joueur qui parle mais dont la carte ne bouge pas : il n'a peut-être pas d'avatar Discord personnalisé (Discord ne donne
  alors pas son identifiant). Qu'il en mette un.

## 4. Pendant la partie

- **Les PV** : sous chaque carte. Un coup reçu fait apparaître « −9 » en rouge, un soin « +5 » en vert.
  À 0 PV : la carte passe « à terre » et le personnage ferme les yeux.
- **En combat** : « Son tour » sur la carte de celui qui joue.
- **Un jet public** : le héros le joue en grand sur la table. Il prend son élan tout de suite, et le résultat apparaît
  quand les dés 3D se posent. Sans DD saisi, il fait son geste sans verdict ; le critique (20 naturel) et l'échec critique
  (1 naturel) sont toujours joués.
- **Un jet privé** n'arrive jamais au stream : tes secrets restent secrets.
- **La forme de Trayss** (dragon, entre les deux, humaine) suit son portrait actif dans CodexVTT.
- **Changer l'allure d'un personnage** (tes héros compris) : **CodexVTT › labo › Personnages** (le créateur), sur sa fiche.

## 5. Avant chaque partie (2 minutes)

1. Ouvre CodexVTT sur la bonne table.
2. Un joueur en plus ou en moins ce soir ? Change la liste des personnages dans **Sources pour OBS** (2.2), recopie l'adresse
   des cartes dans la source « Cartes des personnages » (Propriétés › URL).
3. Dans OBS, passe sur la scène **JDR** : les cartes affichent les PV.
4. Lance un jet public de test : il apparaît en grand sur la table, puis disparaît.

## 6. Tester sans rien brancher

- **L'overlay** : `scenes/jdr.html?apercu=1` montre la zone de la table et celle des cartes.
- **Les sources de CodexVTT** : ajoute `&demo=1` à la fin des deux adresses (dans OBS ou dans ton navigateur) : une partie
  inventée s'affiche, avec des PV qui bougent et un jet toutes les quelques secondes. Retire-le ensuite.

## 7. Dépannage

| Ce que tu vois | Ce qu'il faut faire |
|---|---|
| La table est noire | dans OBS, la capture « Table » n'a pas trouvé la fenêtre : rouvre CodexVTT, puis Propriétés de la source › choisis la fenêtre |
| La table déborde ou laisse des bords | refais Ctrl + E avec les chiffres de 3.6 |
| Pas de cartes, pas de jets | la clé est-elle celle de **ce** CodexVTT, et la plus récente (2.1) ? Teste avec `&demo=1` (6) : si la démo marche, c'est la clé |
| Aucun jet ne s'affiche | le jet était-il **public** ? « Animations des jets » est-elle visible (l'œil) et tout en haut (3.8) ? |
| Les cartes passent derrière le décor | « Cartes des personnages » doit être **au-dessus** de « Overlay JDR » (3.8) |
| Un personnage manque | ajoute-le dans la liste des cartes (Sources pour OBS, 2.2), puis recopie l'adresse |
| Personne ne s'anime quand on parle | « Qui parle » est-elle juste au-dessus des cartes, au même endroit (3.10) ? Le CSS a-t-il été refait après un changement de personnages ? Si oui partout : Discord a peut-être changé son widget ; ouvre son adresse dans ton navigateur, clic droit › Inspecter, et envoie le code à Bastien |
| Une modification ne se voit pas | actualise la source ; si ça ne suffit pas : Propriétés › « Actualiser le cache de la page actuelle » |

## 8. Ce qui a été testé

- L'overlay (`?apercu=1`), et les deux sources de CodexVTT en démonstration (`demo=1`), posées ensemble comme dans OBS.
- **Pas encore testé** : dans OBS, et avec une vraie partie (les sources sont nouvelles). « Qui parle » n'a été essayé que sur une copie
  de la page de Discord : le premier vrai essai dira si tout tombe bien.
