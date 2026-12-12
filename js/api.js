/*
 * Couche d'accès aux données et aux services.
 * Version actuelle : simulation locale (aucune donnée n'est envoyée).
 * Pour la production, chaque fonction doit appeler une route serveur :
 *   - signup / session  -> Supabase Auth
 *   - products, campaigns, wallet -> Supabase (PostgreSQL, RLS)
 *   - generateDescription, generateCreatives, analyzeAudience -> API Claude (côté serveur uniquement)
 *   - connectFacebook, addPaymentMethod, launchCampaign -> Facebook Login et Marketing API
 *   - topUp -> partenaire de paiement (Mobile Money et carte), confirmé par webhook
 * Aucune clé secrète ne doit figurer dans ce fichier.
 */
const API = (() => {
  const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms));

  return {
    async signup({ email, shop }) {
      await wait();
      return { id: "local-user", email, shop };
    },

    async connectFacebook() {
      await wait(900);
      return { ok: true };
    },

    async addPaymentMethod() {
      await wait(500);
      return { label: "Carte bancaire ••4242", active: true };
    },

    async topUp(amount) {
      await wait(500);
      return { ok: true, amount };
    },

    async generateDescription(fileType) {
      await wait(400);
      return fileType === "video"
        ? "Vidéo de présentation du produit : mise en valeur de ses caractéristiques principales, pour une clientèle qui cherche un article de qualité avec livraison rapide."
        : "Produit présenté sur photo, mis en valeur pour une clientèle qui cherche un article de qualité avec livraison rapide.";
    },

    async launchCampaign(draft) {
      await wait(800);
      return { ok: true, metaStatus: "in_review", draft };
    }
  };
})();
