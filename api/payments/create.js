/*
 * POST /api/payments/create
 * Crée une recharge du solde plateforme (jamais le budget publicitaire).
 * Entrée : { amountCents: 500|1000|2000|5000, method: "mobile_money"|"card", operator?, returnUrl }
 */
const crypto = require("crypto");
const { getUserFromToken, rest } = require("../_lib/supabase");
const { bearerToken, sendError } = require("../_lib/http");
const { providerReady, createCheckout } = require("../_lib/payments");

const ALLOWED_AMOUNTS = [500, 1000, 2000, 5000]; // 5, 10, 20, 50 $
const ALLOWED_METHODS = ["mobile_money", "card"];

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "Méthode non autorisée");

  const token = bearerToken(req);
  const user = token ? await getUserFromToken(token) : null;
  if (!user) return sendError(res, 401, "Connexion requise");

  const { amountCents, method, operator, returnUrl } = req.body || {};
  if (!ALLOWED_AMOUNTS.includes(amountCents)) return sendError(res, 400, "Montant non autorisé");
  if (!ALLOWED_METHODS.includes(method)) return sendError(res, 400, "Moyen de paiement non autorisé");
  if (!providerReady()) return sendError(res, 503, "Paiement indisponible pour le moment");

  // Référence interne unique, transmise au partenaire et retrouvée au webhook.
  const reference = "lumen_" + crypto.randomUUID();

  try {
    const [payment] = await rest("payments", {
      method: "POST",
      prefer: "return=representation",
      body: {
        user_id: user.id,
        provider: process.env.PAYMENT_PROVIDER,
        provider_reference: reference,
        method,
        operator: operator || null,
        amount_cents: amountCents,
        currency: "USD",
        status: "pending"
      }
    });

    const checkout = await createCheckout({
      reference,
      amountCents,
      currency: "USD",
      method,
      operator,
      returnUrl
    });

    return res.status(200).json({ paymentId: payment.id, redirectUrl: checkout.redirectUrl });
  } catch (err) {
    console.error("payments/create", err);
    return sendError(res, 502, "Impossible de démarrer le paiement. Réessayez.");
  }
};
