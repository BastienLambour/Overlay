# Retirer le bot Discord « voix »

Ce document n'est pas dans les tutos ni dans les PDF : il sert une fois, pour défaire l'installation du bot
(`serveur/voix/installer-voix.sh`). Le reste du VPS ne bouge pas : le site des overlays, les mises à jour, les autres sites.

Pourquoi : on n'utilise pas le bot. Plus tard, l'animation « il parle » viendra de Discord StreamKit (sans bot), dans le kit de CodexVTT.

---

## 1. Dans les overlays : ne plus chercher le bot

Pour chaque overlay qui a une scène JDR :

1. Ouvre `reglages.html` (dossier de l'overlay).
2. Section **Scène JDR** : **décoche « Brancher Discord »**.
3. **Enregistrer**.

(Les nouvelles versions des overlays ont déjà cette case décochée par défaut.)

## 2. Sur le VPS : arrêter et effacer le bot

Connecte-toi au VPS en `root` (comme pour l'installation), puis copie ces commandes une par une.

**a. Arrêter le bot, et sa relance automatique :**

```bash
systemctl disable --now overlays-voix.service overlays-voix-maj.path overlays-voix-maj.service
```

**b. Effacer les services :**

```bash
rm -f /etc/systemd/system/overlays-voix.service /etc/systemd/system/overlays-voix-maj.service /etc/systemd/system/overlays-voix-maj.path
systemctl daemon-reload
systemctl reset-failed
```

**c. Effacer le fichier secret** (le jeton du bot et sa clé) :

```bash
rm -f /etc/overlays-voix.env
```

**d. Effacer les bibliothèques du bot** (plusieurs centaines de Mo, téléchargées à l'installation) :

```bash
rm -rf /var/www/overlays/depot/serveur/voix/node_modules
```

**e. Vérifier :**

```bash
systemctl status overlays-voix
```

Il doit répondre « Unit overlays-voix.service could not be found » : le bot n'existe plus.

```bash
systemctl status overlays-maj.timer
```

Celui-là doit rester « active » : ce sont les mises à jour du site des overlays, qu'on garde.

> Le site garde son passage `/voix`. Il ne mène plus nulle part (erreur 502 si on l'ouvre), et c'est sans danger.
> Il disparaîtra quand le dépôt ne le prévoira plus et que tu relanceras `serveur/installer.sh`.

## 3. Chez Discord : supprimer le bot

1. Sur ton serveur Discord : clic droit sur le bot › **Expulser**.
2. Sur <https://discord.com/developers/applications> : ouvre l'application du bot › **Delete App** (en bas de « General Information »).
   Si tu préfères la garder, au moins : onglet **Bot** › **Reset Token**, pour que l'ancien jeton ne serve plus à rien.

C'est fini. Rien d'autre sur le VPS ne dépendait du bot.
