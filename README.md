# Lumen Ads — application (version 1, front-end)

Application JavaScript sans dépendance ni étape de compilation, construite à partir de la maquette `plateforme-v4.html` et du cahier des charges. Design et positionnements repris de la maquette.

## Lancer en local

Ouvrez `index.html` dans un navigateur, ou servez le dossier :

    npx serve .
    # ou
    python3 -m http.server 8000

## Structure

    index.html          Page unique (coquille de l'application)
    css/styles.css      Styles repris de la maquette
    js/config.js        Constantes métier : pays, frais de service, formats
    js/api.js           Couche de services. Simulée pour l'instant.
    js/state.js         État global, brouillon de campagne, calculs
    js/views.js         Rendu de chaque écran
    js/app.js           Navigation, événements, logique de l'assistant

## Écrans couverts

- Accueil, création de compte, connexion
- Tableau de bord : solde, recharges, prochaines étapes, campagnes récentes
- Assistant « Nouvelle campagne » en 7 étapes, puis confirmation
- Liste des campagnes et détail (avancement, validation Meta)
- Portefeuille : solde, moyen de paiement publicitaire
- Profil et vérification facultative du compte

## Règles métier appliquées

- Frais de service = 2 $ + 0,50 $ par pays (`feeFor` dans `config.js`), à valider avant production.
- Budget publicitaire = budget par jour × nombre de jours, calculé uniquement pour une durée jusqu'à une date. Pour une durée continue, seul le budget journalier est affiché.
- Lancement possible seulement si le solde couvre les frais de service et si un moyen de paiement est actif.
- Aucun chiffre de résultat n'est affiché tant que Meta ne le renvoie pas (principe 5 du cahier des charges). Les compteurs de la maquette ont été remplacés par « — ».
- Aucune donnée de carte n'est saisie : l'ajout du moyen de paiement se fait chez Meta.

## Passer de la simulation à la production

Chaque appel dans `js/api.js` correspond à une route serveur à écrire :

| Fonction | Remplacer par |
|---|---|
| `signup` | Supabase Auth |
| `connectFacebook`, `addPaymentMethod`, `launchCampaign` | Facebook Login et Marketing API, côté serveur |
| `topUp` | Partenaire de paiement (Mobile Money et carte), confirmé par webhook |
| `generateDescription` | API Claude, appelée côté serveur uniquement |

Le schéma de base correspondant est dans `schema.sql`. Aucune clé secrète ne doit figurer dans les fichiers du navigateur.

## Non inclus dans cette version

Pages publiques (tarifs, FAQ, conditions, confidentialité), vidéo de guide réelle, dictée vocale selon le navigateur, intégration des services listés ci-dessus, et tout ce qui est prévu au cahier des charges comme hors périmètre ou point ouvert (carte virtuelle, remboursements, champ de genre).

## Déploiement

Dossier statique : aucun build. Sur Vercel, importez le dépôt, sans commande de build, avec le dossier de sortie à la racine.
