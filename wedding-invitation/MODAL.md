# Publier l’invitation sur Modal depuis Windows

Ouvrez PowerShell dans le dossier qui contient `deploy_modal.py` et `dist`. Le ZIP Modal contient le projet modifiable et la démo déjà compilée.

## 1. Préparer la connexion

Avec Python 3.11 ou plus récent, exécutez ces commandes une seule fois dans ce dossier.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade modal
.\.venv\Scripts\modal.exe setup
.\.venv\Scripts\modal.exe token info
```

La connexion se fait dans le navigateur. Vérifiez que le compte et l’espace de travail indiqués sont ceux du mariage. Gardez vos identifiants Modal sur votre ordinateur.

## 2. Choisir le contenu

Pour publier la démo telle quelle, passez à l’étape 3. Elle contient des coordonnées fictives.

Pour publier votre invitation, modifiez `src/config/invitation.ts` et remplacez la photo dans `public/images/`. Vérifiez notamment le numéro WhatsApp, le lieu, la date du mariage, la date limite de réponse et la date d’expiration. Gardez `shareUrl` vide pour partager automatiquement l’adresse du site.

Avec Node.js et npm, recréez le dossier `dist` après vos modifications.

```powershell
npm.cmd ci
npm.cmd run build
```

## 3. Publier

La page et les fichiers de `dist` seront publics. Utilisez un autre nom dans `modal.App("invitation-mariage")` si ce nom est déjà pris par une autre de vos applications dans l’environnement choisi.

```powershell
.\.venv\Scripts\modal.exe deploy deploy_modal.py
```

Ouvrez le lien HTTPS en `.modal.run` affiché pour la fonction `site`. Vérifiez l’ouverture, le changement de langue, la date et les coordonnées avant de partager le lien.

Pour actualiser le site, exécutez à nouveau `npm.cmd run build` puis la commande de publication dans le même environnement Modal. L’expiration dans le navigateur ne retire pas les fichiers hébergés.

[Connexion à Modal](https://modal.com/docs/guide/getting-started) · [Fonctions web](https://modal.com/docs/guide/webhooks) · [Déploiement](https://modal.com/docs/cli/latest/deploy)
