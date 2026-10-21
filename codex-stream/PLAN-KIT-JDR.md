# Plan : le kit de stream JDR de CodexVTT

Décidé avec l'utilisateur le 2026-10-19. Ce document sert de référence aux deux sessions, CodexVTT et overlays.

## L'objectif

N'importe quel streamer, **sans nos overlays**, avec un OBS vierge, peut mettre sa partie de jeu de rôle en stream :

1. Il démarre CodexVTT (en ligne, en local, ou sur son VPS) et **crée sa table**, qui lui donne une **clé de stream** (la clé spectateur).
2. Il **crée ses personnages** et leur **apparence** dans le créateur, et la sienne s'il est le MJ (« MJ (moi) »).
3. Il **récupère le kit**, au choix :
   - **en ligne** : des adresses à coller dans OBS (la page « Sources pour OBS », comme aujourd'hui) ;
   - **en local** : un **pack zip** fabriqué par CodexVTT, à décompresser.
4. Il ajoute les sources dans OBS. Le kit reçoit de CodexVTT les **jets, PV, tours de combat et joueurs actifs**, et lance les bonnes animations.

**CodexVTT reste un projet unique.** Le stream JDR est un bonus qu'il fournit. Nos overlays deviennent des **clients** de ce kit,
comme n'importe quel streamer.

## Les sources OBS du kit

| Source | Ce qu'elle montre | D'où viennent les données |
|---|---|---|
| **Données de la table** | les cartes des personnages : nom, PV, « son tour », MJ | CodexVTT (clé de stream) |
| **Animations** | la scène des jets : le personnage en pied joue le geste du jet (court, frappe, lance un sort…) puis réagit au résultat | CodexVTT (les jets) |
| **Portraits qui parlent** | l'image de chaque personnage ; quand son joueur parle, la bouche bouge et l'icône brille | **Discord StreamKit**, redessiné par un CSS que CodexVTT génère |
| **Réglages** (pack local) | une petite page HTML : adresse de CodexVTT et clé de la table | — |

Plus des **cadres prêts** (cercle, carte, médaillon…) et des **dispositions prêtes** (rangée, colonne…), pour que tout tombe
au bon endroit sans réglage compliqué.

## Qui parle : Discord StreamKit, sans bot

- Les jets, les PV et les scènes n'ont **aucun lien** avec Discord : seule l'animation « il parle » en a besoin. Elle est évocatrice,
  sans synchronisation labiale : la bouche bouge, l'icône brille.
- **StreamKit** est l'outil officiel de Discord pour OBS (une source Navigateur qui montre le salon vocal et sait qui parle).
  On ne peut pas le relier à nos sources, mais on peut **le redessiner en CSS** (la case « CSS personnalisé » d'OBS).
- **CodexVTT génère ce CSS** pour la table, à partir de chaque joueur (son **identifiant Discord**, à saisir) et de son personnage :
  - l'avatar Discord est remplacé par l'image du personnage au repos ;
  - quand il parle : une **image animée** (bouche qui bouge) et une lueur. Il faut une image animée (**WebP animé ou PNG animé**,
    le GIF à la rigueur) : le CSS ne sait pas afficher une vidéo à la place d'un avatar.
  - la place de chacun est fixée d'après son identifiant Discord (Discord change l'ordre de la liste lui-même).
- À vérifier en construisant : certaines astuces de CSS demandent un **OBS récent** (version 31 ou plus). Le noter dans le tuto.
- **Pas de bot Discord.** Notre bot « voix » du VPS est retiré (`serveur/voix/RETIRER-LE-BOT.md`).

## Le moteur : dans CodexVTT

Aujourd'hui, la boîte à outils `codex-stream` (dessin et animation des personnages) vit dans le dépôt des overlays, et CodexVTT
en sert une copie. **Elle déménage dans CodexVTT, qui en devient le seul propriétaire.**

1. **Un cœur en TypeScript**, indépendant d'Angular, réécrit d'après `codex-stream/src/`. C'est la référence de comportement :
   - `apparence.js` : la fiche de traits → les formes du buste ; `nettoyer`, `code` / `depuisCode` ;
   - `filtres.js` : aplat (style du bouffon de Patagrain), neon, sticker, ecusson, vitrail ; `conte` = ancien nom d'aplat ;
   - `squelette.js` + `squelette.css` : le personnage en pied sur le squelette du bouffon de Patagrain, et le moteur des gestes ;
   - `arene.js` : la mise en scène d'un jet ; `scenette.js` ; les cadrages buste, tête, mi-corps, pied ; les thèmes.
2. **Un module Angular** autour, pour l'application : le créateur, les aperçus, « Sources pour OBS », la fabrication du pack.
3. **La fabrication** : une fois les personnages faits, CodexVTT **fabrique** ce que lit OBS. La source OBS ne calcule plus rien :
   - les images de chaque personnage : une par expression (repos, parle, rire, choc, K.O.) et par cadrage, en **SVG** (léger, net,
     transparent) ; l'image animée « il parle » pour StreamKit ;
   - les gestes en pied : le dessin découpé en membres + le CSS du moteur des gestes ;
   - en option, des **WebM** transparents ;
   - un **petit lecteur** : il reçoit les événements de la table (jet, PV, tour) et pose les bonnes classes ou les bonnes images.
     Ce lecteur, compilé depuis le même cœur, sert aussi aux adresses en ligne.

La boîte à outils `codex-stream/` des overlays est alors **gelée**, puis retirée quand nos overlays lisent le kit de CodexVTT.

## Le pack local (zip)

```
kit-<table>/
├── reglages.html          ← adresse de CodexVTT (local / en ligne / VPS) + clé de la table (gardées dans le navigateur d'OBS)
├── table.html             ← les données de la table (cartes : nom, PV, tour)
├── animations.html        ← la scène des jets (personnages en pied, gestes, réactions)
├── personnages/<nom>/     ← les images fabriquées : repos.svg, parle.webp, rire.svg, choc.svg, ko.svg, pied/…
├── cadres/                ← cercle, carte, médaillon… (CSS)
├── streamkit.css          ← à coller dans la source StreamKit (portraits qui parlent)
└── LISEZMOI.html          ← le pas-à-pas OBS (source par source, avec les tailles)
```

Seuls les jets, PV et tours passent par la connexion à CodexVTT ; les dessins sont dans le dossier.

## Nos overlays

- **Décidé le 2026-10-21** : les overlays n'animent plus les jets. Ils posent la source « Animations des jets » de CodexVTT par-dessus la
  capture de la table (même zone), au-dessus de l'overlay. Pas dans l'application : les joueurs ne la voient pas, elle ne gêne pas les dés 3D/2D,
  l'œil d'OBS l'allume ou l'éteint. Leurs cartes : le personnage en mi-corps à gauche, sans cercle.

- Ils deviennent des **clients du kit**, en ligne (adresse de CodexVTT réglée) ou pack. Ils gardent leur **mise en page** de scène JDR
  et leur style. Patagrain garde son **bouffon** (sa mascotte, avec son propre moteur de gestes : `css/squelette.css` + `bouffon.css`).
- N'importe qui doit pouvoir les utiliser avec sa propre table CodexVTT.
- Plus aucun code de personnage ni catalogue dans les overlays (le catalogue provisoire part quand les héros sont dans CodexVTT).

## Les étapes

| # | Étape | Qui |
|---|---|---|
| 1 | **Tout de suite** : les adresses en ligne (« Sources pour OBS ») marchent déjà ; on s'en sert pendant le chantier | — |
| 2 | Le cœur en TypeScript dans CodexVTT (d'après `codex-stream/src/`), le module Angular, les aperçus du créateur dessus | CodexVTT |
| 3 | Le lecteur compilé ; les adresses en ligne servies par ce nouveau moteur ; `codex-stream/` gelé | CodexVTT — **fait** (v3.27.1, 2026-10-20) |
| 4 | StreamKit : saisie des identifiants Discord des joueurs, CSS généré, images animées « il parle » | CodexVTT — **fait** (v3.29.0, 2026-10-21 ; tutos des overlays à jour) |
| 5 | La fabrication du pack local (zip) et sa page de réglages ; cadres et dispositions prêts | CodexVTT |
| 6 | Nos overlays branchés sur le kit ; retrait de `js/codex-stream.js`, du catalogue, de `js/voix.js` et du bot | overlays — **fait** (2026-10-21) : scène JDR harmonisée = décor + titre + chat ; table, cartes et jets = sources de CodexVTT (cartes.html, animations.html) ; plus rien de CodexVTT dans les overlays |
| 7 | Les tutos et la documentation, des deux côtés, **très précis** (voir plus bas) | les deux |

## La documentation (à tenir à jour à chaque étape)

- **CodexVTT** : un tuto pas à pas pour un débutant : créer sa table, sa clé de stream, ses personnages et leur apparence, le MJ ;
  récupérer le kit (en ligne ou zip) ; ajouter chaque source dans OBS (taille, position) ; StreamKit (créer la source, coller le CSS,
  les identifiants Discord) ; dépannage (clé refusée sur un autre CodexVTT, OBS trop ancien…). Et la doc technique (`docs/SPECTATEUR.md`).
- **Overlays** : les TUTO des scènes JDR, `CLAUDE.md`, `codex-stream/LISEZMOI.md`, les CONCEPT, à chaque changement.
