# Lumen Ads — serveur et pages légales

## Ce qui est en place

| Fichier | Rôle |
|---|---|
| `api/claude.js` | `POST /api/claude` : descriptions, audience et trois créations via l'API Claude. Ne lance jamais de dépense. |
| `api/payments/create.js` | `POST /api/payments/create` : démarre une recharge du solde plateforme (5, 10, 20, 50 $). |
| `api/payments/webhook.js` | `POST /api/payments/webhook` : reçoit la confirmation du partenaire, vérifie la signature, crédite le solde une seule fois. |
| `api/_lib/payments.js` | Adaptateur du partenaire de paiement. **À compléter** avec son API réelle. |
| `api/_lib/supabase.js` | Accès serveur à Supabase (clé service_role, jamais dans le navigateur). |
| `supabase/schema_v2_payments.sql` | Fonction `confirm_payment` : confirmation et crédit en une seule transaction. |
| `legal/*.html` | Tarifs, FAQ, conditions, confidentialité. **Provisoires** : à valider par un juriste. |

## Variables d'environnement (Vercel)

Voir `api/.env.example`. Ne jamais committer de vraies valeurs.

## Mise en route

1. Appliquer `supabase/schema.sql` puis `supabase/schema_v2_payments.sql`.
2. Renseigner les variables d'environnement dans Vercel.
3. Compléter `api/_lib/payments.js` avec le partenaire (création de session, format du webhook, signature).
4. Côté navigateur, remplacer les simulations de `js/api.js` par des appels à ces routes, en envoyant le jeton Supabase dans `Authorization: Bearer`.

## Points à traiter avant production

- Limitation de débit sur `/api/claude` et `/api/payments/create` (à ajouter selon l'hébergement).
- Les textes légaux contiennent des emplacements entre crochets à compléter.
- La formule des frais (2 $ + 0,50 $ par pays) reste à valider.
- La vidéo n'est pas envoyée à Claude dans cette version : seule une photo ou une description le sont.
