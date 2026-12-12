# Cahier des charges — Lumen Ads, version 1

## 1. Objet du produit

Lumen Ads permet à des petits e-commerçants, notamment en Afrique, de créer et de lancer une publicité Facebook et Instagram sans connaissance de la publicité. Le client décrit son produit en ajoutant une photo ou une vidéo. Claude rédige la description, propose les pays, l'audience et les créations. Le client valide, puis la publicité est envoyée à Meta pour validation.

**Public visé** : commerçants, y compris des personnes peu à l'aise avec la technologie, qui n'ont pas de compte publicitaire et ne veulent pas en apprendre le fonctionnement.

## 2. Principes non négociables

1. **L'argent du budget publicitaire ne transite jamais par la plateforme.** Le budget est payé à Meta, avec le moyen de paiement du client.
2. **Les publicités sont diffusées au nom de la marque du client**, depuis sa propre Page Facebook et son propre compte publicitaire.
3. **La plateforme facture un service**, en dollars, depuis un solde de plateforme. Ce solde ne sert qu'à payer les services : création, description, visuels, optimisation.
4. **Aucune donnée de carte bancaire n'est collectée ou stockée par la plateforme.** Le client saisit ses informations de paiement directement chez Meta.
5. **Aucun chiffre de résultat, de clients ou de performance n'est affiché sans être réel.** Les estimations sont clairement marquées comme indicatives.
6. **La vérification du compte est facultative.** Ses avantages ne sont affichés qu'une fois la vérification effectuée.

## 3. Utilisateurs

- **Client marchand** : crée son espace, ajoute ses produits, lance des campagnes, recharge son solde, suit ses résultats.
- **Administrateur Lumen Ads** : valide les vérifications, suit les campagnes, gère les litiges et les remboursements.

## 4. Parcours fonctionnels

### 4.1 Accueil public
- Promesse claire, en une phrase.
- Trois étapes : décrire, Claude prépare, recevoir des clients.
- Exemple de publicité.
- Moyens de paiement locaux affichés.
- Phrase de transparence sur la répartition entre budget Meta et frais de service.
- Bouton principal : « Créer mon espace ».

### 4.2 Création du compte
- Champs : adresse e-mail, nom de la boutique, mot de passe (8 caractères minimum).
- Redirection directe vers le tableau de bord après création.
- Un champ de genre, au style Apple (pastilles tactiles), est envisagé. Sa nécessité reste à confirmer.

### 4.3 Tableau de bord (accueil connecté)
- Solde de plateforme en dollars, avec boutons de recharge (5, 10, 20, 50 $).
- Liste « Prochaines étapes » : compte créé, page Facebook connectée, moyen de paiement publicitaire ajouté, profil complété.
- Liste « Mes campagnes » : trois dernières, avec statut.
- Bouton « Nouvelle campagne » dans la barre du bas, au centre.
- Badge « Compte vérifié » uniquement si la vérification est effectuée.

### 4.4 Assistant « Nouvelle campagne » (7 étapes, puis confirmation)

| Étape | Contenu | Règle |
|---|---|---|
| 1. Mode | « J'ai déjà mon produit » ou « Aidez-moi à le décrire » | Bouton continuer désactivé sans choix |
| 2. Facebook | Vidéo de guide, liste des autorisations, connexion | Passer à l'étape suivante seulement après connexion réussie |
| 3. Produit | Photo ou vidéo (obligatoire pour l'option « Aidez-moi »), description écrite par Claude à partir du visuel, modifiable ; dictée vocale ; lien, WhatsApp et prix facultatifs | Description d'au moins 10 caractères |
| 4. Objectif et pays | Objectif (ventes, trafic, notoriété), pays multiples, budget par jour, durée | Continue, ou jusqu'à une date. Au moins un pays. Estimation en direct |
| 5. Analyse | Quatre étapes affichées une à une, puis pays, audience et coût | Mention : « Vous pourrez modifier l'audience » |
| 6. Créations | Trois propositions utilisant le visuel du client, à choisir | Une seule sélection |
| 7. Lancement | Récapitulatif, alerte de solde seulement si le solde est insuffisant, alerte de moyen de paiement si absent | Bouton « Lancer » seulement si solde et moyen de paiement sont suffisants |
| Confirmation | Statut « En vérification », délai de 24 heures, message dès validation | — |

### 4.5 Campagnes
- Liste des campagnes avec statut : en vérification Meta, diffusée, en pause.
- Détail : avancement (paiement, validation, diffusion), résultats réels, pixel de suivi à installer.

### 4.6 Portefeuille
- Solde plateforme en dollars, recharge par Mobile Money ou carte via le partenaire de paiement.
- Moyen de paiement publicitaire : ajout effectué chez Meta, statut affiché.
- Carte virtuelle Lumen : fonctionnalité prévue, non incluse dans la version 1.

### 4.7 Profil
- Nom de la boutique, lien, WhatsApp, pays d'activité.
- Vérification du compte, facultative.

## 5. Calcul des montants

- **Budget publicitaire** = budget par jour × nombre de jours. Pour une durée continue, le total n'est pas calculé à l'avance, seul le budget journalier est affiché.
- **Frais de service** = 2 $ de base + 0,50 $ par pays sélectionné. Cette formule est à valider avant mise en production.
- **Nombre de jours (durée jusqu'à une date)** = jours entre aujourd'hui et la date choisie, minimum 1.
- **Solde suffisant** : solde plateforme ≥ frais de service.

## 6. Intégration Claude

- Claude est appelé **uniquement côté serveur**. Aucune clé API n'est exposée au navigateur.
- Entrées : photo ou vidéo du produit, description saisie, objectif, pays.
- Sorties : description du produit, pays suggérés, audience, trois propositions de créations, texte de visuel si le client le demande.
- Claude ne lance jamais une dépense. Il prépare, le client valide.
- Journal de chaque action : date, action, résultat, validation du client.

## 7. Intégration Meta

- **Facebook Login** : connexion du client, autorisations demandées en langage simple.
- **Marketing API** : création des campagnes et des publicités dans le compte publicitaire du client, lecture des résultats.
- Le client ajoute son moyen de paiement directement chez Meta. La plateforme vérifie seulement que le moyen est actif.
- Les publicités sont envoyées en validation. La plateforme affiche le statut renvoyé par Meta.

**Conditions préalables** : application Meta en mode développement pour les tests, puis vérification d'entreprise et revue d'application pour l'accès aux comptes des clients. Ces démarches demandent des justificatifs d'entreprise.

## 8. Intégration paiements

- **Mobile Money et carte** pour la recharge du solde plateforme et le paiement des frais de service, via le partenaire de paiement déjà en place.
- Un webhook du partenaire crédite le solde après paiement confirmé.
- Aucun prélèvement de budget publicitaire ne passe par ce flux.
- Les remboursements de solde suivent des conditions écrites, à définir.

## 9. Données et modèle

Entités principales :
- **Utilisateur** : id, e-mail, nom de boutique, mot de passe haché, pays, vérifié (oui/non), date de création.
- **Solde** : utilisateur, montant en dollars, historique des mouvements.
- **Produit** : utilisateur, nom, description, fichier visuel (stocké hors base), lien, WhatsApp, prix.
- **Campagne** : utilisateur, produit, objectif, pays, budget journalier, durée (continue ou date de fin), statut, identifiants Meta.
- **Créa** : campagne, titre, texte, choix du client.
- **Mouvement de solde** : utilisateur, montant, type (recharge, frais), référence.
- **Journal d'actions** : utilisateur, action, date, résultat.

Stockage des fichiers visuels : service de stockage objet, accès restreint au propriétaire.

## 10. Exigences non fonctionnelles

- **Mobile d'abord** : écrans conçus pour téléphone, puis adaptés à l'ordinateur.
- **Accessibilité** : contrastes suffisants, zones tactiles d'au moins 44 px, libellés visibles en permanence, respect de la préférence « réduire les animations ».
- **Langue** : français en version 1, avec une structure prête pour d'autres langues.
- **Performance** : premier écran affiché en moins de 3 secondes sur une connexion mobile moyenne.
- **Sécurité** : HTTPS, mots de passe hachés, aucune clé secrète côté navigateur, limitation des tentatives de connexion.
- **Confidentialité** : politique de confidentialité accessible, conforme au RGPD et aux lois locales des pays visés, droit de suppression du compte.
- **Disponibilité** : objectif de 99 % hors maintenance, à confirmer selon l'hébergement.

## 11. Stack technique proposée

- **Front** : Next.js, React, Tailwind CSS.
- **Back** : routes API Next.js.
- **Base de données et authentification** : Supabase (PostgreSQL).
- **Stockage des visuels** : stockage objet compatible S3.
- **Claude** : API Anthropic, appelée côté serveur.
- **Hébergement** : Vercel, relié au dépôt GitHub.
- **Paiements** : partenaire de paiement existant (Mobile Money et carte).

## 12. Hors périmètre de la version 1

- Carte virtuelle Lumen.
- Publication sur TikTok ou autres plateformes.
- Modification de l'audience par le client (prévue, mais pas en version 1 ; le client peut seulement accepter ou refuser la proposition).
- Diffusion depuis les pages ou comptes de Lumen Ads pour le compte de tiers.
- Application mobile native.

## 13. Points ouverts à trancher

1. **Champ de genre** : nécessaire ou non à la création de compte, et sous quelle forme.
2. **Formule des frais de service** : 2 $ de base plus 0,50 $ par pays, ou autre.
3. **Vérification du compte** : procédure, justificatifs demandés, délai.
4. **Conditions de remboursement** du solde plateforme.
5. **Pays de lancement** et règles locales de paiement et de données.
6. **Statut juridique** de l'activité dans chaque pays, à confirmer avec un juriste local.
7. **Modèle juridique** de la relation avec les clients : prestataire technique ou agence avec accès délégué.

## 14. Risques et réponses

| Risque | Réponse |
|---|---|
| Meta refuse la revue de l'application | Démarrer les tests en mode développement, préparer une vidéo de démonstration fidèle au parcours réel |
| Le client ne trouve pas comment connecter sa page | Vidéo de guide intégrée, étapes simples, support WhatsApp |
| Claude produit une description inexacte | Le client relit et modifie avant validation |
| Le solde plateforme est confondu avec le budget publicitaire | Affichage séparé à chaque étape, phrase de transparence |
| Campagne refusée par Meta | Message clair avec la raison, possibilité de corriger et renvoyer |
| Données de carte exposées | Aucune collecte côté plateforme, saisie uniquement chez Meta |

## 15. Livrables de la version 1

1. Site public : accueil, tarifs, fonctionnement, FAQ, conditions, confidentialité.
2. Espace marchand : compte, tableau de bord, assistant en 7 étapes, campagnes, portefeuille, profil.
3. Intégration Claude pour la description, l'audience et les créations.
4. Intégration Facebook Login et Marketing API, en mode développement.
5. Intégration du partenaire de paiement pour la recharge du solde.
6. Documentation d'installation et de déploiement.
