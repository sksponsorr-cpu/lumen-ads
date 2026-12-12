/*
 * Adaptateur du partenaire de paiement (Mobile Money et carte).
 * Le partenaire exact n'est pas encore branché : chaque fonction doit être complétée
 * avec les API réelles du partenaire. Tant que ce n'est pas fait, les routes renvoient une erreur claire.
 */
const crypto = require("crypto");

const PROVIDER = process.env.PAYMENT_PROVIDER || "";

function providerReady() {
  return PROVIDER !== "" && PROVIDER !== "none";
}

/* Crée une session de paiement chez le partenaire. Renvoie { redirectUrl }. */
async function createCheckout({ reference, amountCents, currency, method, operator, returnUrl }) {
  if (!providerReady()) throw new Error("Partenaire de paiement non configuré");
  // TODO : appeler l'API du partenaire ici (référence, montant, méthode, URL de retour).
  throw new Error("Intégration du partenaire à compléter");
}

/* Vérifie la signature du webhook. Ici : HMAC-SHA256 du corps brut, en hexadécimal. */
function verifyWebhookSignature(rawBody, signatureHeader) {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET;
  if (!secret || !signatureHeader) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signatureHeader));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/* Traduit l'événement du partenaire en { reference, status, amountCents } ou null si non pertinent. */
function parseWebhookEvent(payload) {
  // TODO : adapter au format réel du partenaire.
  if (!payload || !payload.reference) return null;
  return {
    reference: payload.reference,
    status: payload.status === "successful" ? "succeeded" : payload.status === "failed" ? "failed" : "pending",
    amountCents: payload.amount_cents
  };
}

module.exports = { providerReady, createCheckout, verifyWebhookSignature, parseWebhookEvent };
