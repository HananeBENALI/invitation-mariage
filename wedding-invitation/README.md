# Invitation de mariage · Inès & Adam

Un modèle de mini-site de mariage en **React, TypeScript et Vite**, en français et en arabe. Frontend uniquement : pas de serveur applicatif, de base de données, de compte utilisateur ni de suivi analytique. Animations en CSS, sans Framer Motion.

Les noms, le mariage du 19 juin 2027, le lieu et le numéro WhatsApp sont **fictifs**. La photographie illustre le modèle. Remplacez ces éléments avant de partager le site.

## Installer et lancer

Prérequis : Node.js 22.18+ ou 24 LTS et npm. Le projet a été compilé avec Node 24.11.1. Les versions exactes sont verrouillées dans `package-lock.json`.

```bash
cd wedding-invitation
npm ci
npm run dev
```

Ouvrez l’adresse locale indiquée par Vite (habituellement `http://127.0.0.1:5173`). Sous PowerShell, utilisez `npm.cmd` si l’exécution de `npm.ps1` est désactivée. Le site doit être servi par HTTP : n’ouvrez pas directement `index.html` depuis l’explorateur.

```bash
npm test        # Tests de logique avec le runner intégré à Node
npm run build  # Vérification TypeScript et génération de dist/
npm run preview
```

## Personnaliser une invitation

Toutes les informations du mariage se trouvent dans **`src/config/invitation.ts`**.

| Champ                           | Utilisation                                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------- |
| `id`, `names`, `initials`       | Identifiant unique du mariage, prénoms et monogramme dans les deux langues          |
| `photo`, `photoAlt`             | Photo du couple et description accessible bilingue                                  |
| `artwork`                       | Texture du papier et aquarelle du palais en format portrait                         |
| `date`, `endDate`               | Début et fin au format ISO 8601, avec décalage UTC explicite                        |
| `timeZone`, `timeZoneLabel`     | Fuseau IANA de référence et libellé affiché aux invités                             |
| `texts`                         | Messages romantiques, mot des mariés, remerciements et célébration                  |
| `venue`                         | Nom, adresse, note, Google Maps et dress code ; chaîne vide pour masquer ce dernier |
| `schedule`                      | Horaires, titres, descriptions et icônes du programme                               |
| `gifts`                         | Identifiant unique, nom et facultativement description, prix et image               |
| `whatsappNumber`                | Numéro réel avec indicatif international, chiffres uniquement, ex. `2126…`          |
| `rsvpDeadline`, `maxCompanions` | Date limite et nombre maximal de personnes en plus de l’invité                      |
| `expiresAt`                     | Date de remplacement de l’invitation par les remerciements                          |
| `music`                         | Chemin du fichier autorisé et volume entre 0 et 1                                   |
| `colors`                        | Palette principale                                                                  |
| `sections`                      | Activation des sections facultatives                                                |
| `shareUrl`                      | URL publique ; chaîne vide pour partager l’URL courante sans fragment ni paramètres |

Les libellés de l’interface et les erreurs sont centralisés dans `src/i18n/fr.ts` et `src/i18n/ar.ts`. TypeScript vérifie que les deux dictionnaires ont les mêmes clés. `lang` et `dir` sont appliqués sur la racine HTML. La langue est la seule donnée conservée localement (`localStorage`, clé `wedding-invitation-language`). Si le stockage est bloqué, l’invitation fonctionne pendant la session.

### Dates et fuseau horaire

`2027-06-19T18:00:00+01:00` signifie 18 h dans le lieu de l’événement et 17 h UTC. Le **décalage écrit dans chaque date ISO fait autorité**. L’affichage reprend cette heure civile, même si un navigateur masque son fuseau ou dispose d’une base horaire ancienne. Le compte à rebours, l’expiration et le calendrier ICS utilisent l’instant absolu. Le calendrier du destinataire peut ensuite l’afficher dans son propre fuseau.

Lors d’un changement de date ou de pays, adaptez ensemble le décalage UTC, `timeZone`, `timeZoneLabel` et les horaires du programme, en tenant compte de l’heure d’été et des changements saisonniers. Gardez `rsvpDeadline < date < endDate < expiresAt`.

Après la date limite RSVP, le formulaire est remplacé par un lien de contact. À la date du mariage, le compte à rebours laisse place au message de célébration. Après expiration, seule la page de remerciement est affichée. Les vérifications se renouvellent chaque seconde.

**L’expiration frontend n’est pas une protection des fichiers publiés.** Elle dépend de l’horloge de l’appareil, peut être contournée et ne supprime aucun média de l’hébergement. Retirez le déploiement pour rendre les fichiers réellement indisponibles.

### Images, polices et musique

- Placez les photos dans `public/images/`, puis utilisez un chemin tel que `./images/notre-photo.jpg`. Privilégiez un portrait optimisé en WebP ou JPEG. Les images des cadeaux sont facultatives ; des illustrations CSS/SVG servent de remplacement.
- La photo de démonstration provient d’[Unsplash](https://images.unsplash.com/photo-1537633552985-df8429e8048b), sous [licence Unsplash](https://unsplash.com/license), et est copiée localement dans `public/images/couple.jpg`. Les personnes représentées ne sont pas les mariés fictifs. Remplacez-la par une photo autorisée du couple.
- Le papier gaufré et le palais sont deux illustrations originales générées avec l’outil intégré à Codex. Les consignes de génération se trouvent dans [illustrations.txt](illustrations.txt). En cas de remplacement, gardez un espace dégagé pour les prénoms dans la moitié haute de la carte. Les lueurs des lanternes sont positionnées dans `src/styles/ceremony.css`. Le lien Google Maps est une recherche de démonstration à remplacer.
- Great Vibes, Cormorant Garamond, DM Sans, Noto Naskh Arabic et Noto Sans Arabic sont chargées via Google Fonts dans `src/styles/`, avec des polices de repli. Pour un hébergement sans requêtes externes de polices, conservez leurs licences et utilisez des fichiers WOFF2 locaux avec `@font-face`.
- Aucun morceau n’est fourni : la musique est désactivée. Placez un fichier dont vous possédez les droits dans `public/audio/`, renseignez `music.src`, puis passez `sections.music` à `true`. Le bouton flottant déclenche la lecture uniquement sur action de l’invité. Il permet aussi la pause ; une erreur lisible est prévue si le média ne peut pas être lu.

### WhatsApp, cadeaux et données

Le RSVP valide le nom, la présence et le nombre d’accompagnants. Un refus remet les accompagnants à zéro. Les cadeaux permettent une sélection multiple et demandent un nom. Les boutons ouvrent `wa.me` dans un nouvel onglet ; un lien de secours vers le message reste affiché si l’ouverture est bloquée.

**La réponse n’est envoyée qu’après l’action de l’invité dans WhatsApp.** Le site n’annonce jamais un envoi confirmé. Les cadeaux ne sont jamais réservés centralement : les mariés doivent coordonner les choix. Les informations des formulaires restent en mémoire de la page jusqu’à leur ouverture dans WhatsApp ; elles ne sont pas stockées par ce projet.

Le partage utilise la feuille native quand elle est disponible, sinon la copie. Si le presse-papiers est indisponible, un champ sélectionnable présente le lien. Utilisez HTTPS pour ces fonctions sur le site publié.

## Déployer statiquement sur Cloudflare Pages

Le projet est un site statique ; aucun Worker, binding ou secret n’est nécessaire. Consultez les [réglages de build Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/) et le [guide Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).

### Depuis un dépôt Git

1. Placez le projet dans un dépôt GitHub ou GitLab et connectez-le à Cloudflare Pages.
2. Répertoire racine : `wedding-invitation` si le dossier est conservé dans le dépôt ; vide si son contenu est à la racine.
3. Commande de build : `npm run build`.
4. Répertoire de sortie : `dist` ; version Node : 24 (`NODE_VERSION=24` si nécessaire).
5. Déployez, puis utilisez l’URL HTTPS fournie par Cloudflare pour le partage.

### Envoi du dossier compilé

Exécutez `npm ci` puis `npm run build`, et envoyez le **contenu compilé de `dist/`** avec le mode Direct Upload de Pages, ou avec la CLI officielle après connexion :

```bash
npx wrangler login
npx wrangler pages deploy dist --project-name=mon-invitation
```

Les instructions Pages restent fournies conformément au brief. La documentation Cloudflare actuelle oriente aussi les nouveaux sites vers Workers Static Assets ; le dossier `dist/` reste un simple ensemble de fichiers statiques.

Aucun déploiement n’est effectué par le projet. L’adresse locale n’est pas un lien public partageable. Après personnalisation, recompilez et redéployez `dist/`. Le réglage Vite `base: './'` permet aussi de servir les ressources sous un sous-répertoire.

## Organisation

```text
public/images/           Photo locale et favicon
public/audio/            Vos fichiers audio autorisés
src/components/         Enveloppe, formulaires, icônes et décorations
src/config/invitation.ts Données personnalisables
src/i18n/               Dictionnaires français et arabe
src/styles/main.css     Design mobile first, RTL et animations
src/utils/invitation.ts  Dates, validation, WhatsApp et calendrier ICS
src/App.tsx             Assemblage et navigation
tests/invitation.test.ts Tests de logique
```

## Vérification avant chaque nouvelle invitation

1. Ouvrez une fenêtre privée pour vérifier le choix de langue initial, puis rechargez pour vérifier sa mémorisation.
2. Ouvrez l’enveloppe au clic et au clavier. Vérifiez aussi le réglage système de réduction des animations. Touchez ou grattez les médaillons du jour, du mois et de l’année. Le bouton « Afficher toute la date » dévoile les trois en une fois.
3. Vérifiez les deux langues à 320, 390, 768 et 1440 px, puis le calendrier dans l’application réelle du destinataire.
4. Essayez un RSVP vide, une présence avec accompagnants, un refus, plusieurs cadeaux et le partage. Vérifiez le numéro WhatsApp réel avant diffusion.
5. Testez le jour du mariage, la date limite et l’expiration avec des dates temporairement adaptées dans la configuration, puis restaurez les dates réelles.
6. Si la musique est activée, testez votre propre fichier sur iOS et Android ; aucun son ne doit démarrer au chargement.
7. Lancez `npm test` et `npm run build`.

Les contrôles natifs, labels, focus visibles, liens d’évitement et annonces d’erreur permettent la navigation au clavier. Les animations respectent `prefers-reduced-motion`. Les sections restent lisibles sans IntersectionObserver.

### Contrôles effectués sur cette version

- Compilation TypeScript/Vite et 7 tests de logique réussis.
- Choix de langue, mémorisation FR/AR, direction RTL et ouverture de l’enveloppe au clic et avec Entrée vérifiés dans le navigateur.
- Affichage inspecté à 320, 390, 768 et 1440 px, sans débordement horizontal détecté.
- Erreurs des formulaires, présence avec 3 accompagnants, refus avec 0 accompagnant et choix de plusieurs cadeaux vérifiés ; les redirections WhatsApp ont été ouvertes avec des données fictives, sans envoyer de message.
- Copie du lien et téléchargement réel du fichier ICS vérifiés. Dates UTC du fichier téléchargé contrôlées.
- Page d’expiration vérifiée dans les deux langues avec une date temporaire, puis configuration restaurée.
- Pas d’erreur ni d’avertissement relevé dans la console lors du parcours testé.

Les vérifications ont été réalisées dans le navigateur de bureau avec plusieurs tailles de fenêtre. Les applications calendrier et WhatsApp sur appareils iOS/Android réels, la feuille de partage native, le réglage système de réduction des animations et la lecture d’un fichier musical client restent à tester sur les appareils cibles. La réduction des animations est prévue dans le code CSS et dans la durée d’ouverture de l’enveloppe.
