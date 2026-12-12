/*
 * POST /api/payments/webhook
 * Reçu du partenaire après un paiement. Crédite le solde UNE seule fois.
 * Le corps est lu brut pour vérifier la signature (bodyParser désactivé).
 */
const { rpc } = require("../_lib/supabase");
const { readRawBody, sendError } = require("../_lib/http");
const { verifyWebhookSignature, parseWebhookEvent } = require("../_lib/payments");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "Méthode non autorisée");

  let raw;
  try { raw = await readRawBody(req); } catch { return sendError(res, 413, "Requête refusée"); }

  const signature = req.headers["x-webhook-signature"];
  if (!verifyWebhookSignature(raw, signature)) return sendError(res, 401, "Signature invalide");

  let payload;
  try { payload = JSON.parse(raw.toString("utf8")); } catch { return sendError(res, 400, "JSON invalide"); }

  const event = parseWebhookEvent(payload);
  if (!event) return res.status(200).json({ ignored: true });

  try {
    // Une seule fonction SQL : verrou sur le paiement, mise à jour, crédit du solde, idempotente.
    const result = await rpc("confirm_payment", {
      p_reference: event.reference,
      p_status: event.status,
      p_raw: payload
    });
    return res.status(200).json({ ok: true, result });
  } catch (err) {
    console.error("payments/webhook", err);
    // 500 : le partenaire renverra le webhook, le traitement est idempotent.
    return sendError(res, 500, "Traitement en échec");
  }
};

module.exports.config = { api: { bodyParser: false } };
