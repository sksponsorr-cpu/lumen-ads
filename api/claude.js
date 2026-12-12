/*
 * POST /api/claude
 * Prépare une campagne : description, pays, audience et trois créations.
 * Claude ne lance jamais de dépense : la route renvoie seulement des propositions.
 * Entrée JSON : { task: "describe" | "campaign", description?, fileType?, imageBase64?, mediaType?, countries?, goal? }
 * Authentification : jeton Supabase du client (Authorization: Bearer ...).
 */
const { getUserFromToken } = require("./_lib/supabase");
const { bearerToken, sendError } = require("./_lib/http");

const MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
const MAX_DESC = 1000;
const ALLOWED_IMAGE = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_B64 = 4 * 1024 * 1024; // environ 3 Mo en binaire

const SYSTEM = `Tu es l'assistant publicitaire de Lumen Ads, pour des petits commerçants qui ne connaissent pas la publicité.
Règles :
- Réponds uniquement avec un objet JSON valide, sans texte autour, sans balises markdown.
- N'invente aucun chiffre de résultat, de clients ou de performance.
- Reste factuel sur le produit : n'ajoute pas de caractéristiques qui ne sont pas visibles ou décrites.
- Écris en français simple, accessible.
Format : {"description": string, "countries": string[], "audience": {"ageMin": number, "ageMax": number, "interests": string[]}, "creatives": [{"title": string, "body": string}, {"title": string, "body": string}, {"title": string, "body": string}]}`;

function buildContent({ description, imageBase64, mediaType, countries, goal, task }) {
  const parts = [];
  if (imageBase64) {
    parts.push({ type: "image", source: { type: "base64", media_type: mediaType, data: imageBase64 } });
  }
  parts.push({
    type: "text",
    text: `Tâche : ${task}\nDescription saisie : ${description || "(aucune)"}\nPays visés : ${(countries || []).join(", ") || "à proposer"}\nObjectif : ${goal || "Ventes"}\nProduis le JSON demandé.`
  });
  return parts;
}

function parseJsonStrict(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "Méthode non autorisée");

  if (!process.env.ANTHROPIC_API_KEY) return sendError(res, 503, "Service non configuré");

  const token = bearerToken(req);
  const user = token ? await getUserFromToken(token) : null;
  if (!user) return sendError(res, 401, "Connexion requise");

  const body = req.body || {};
  const task = body.task === "campaign" ? "campaign" : "describe";
  const description = String(body.description || "").slice(0, MAX_DESC);

  if (body.imageBase64) {
    if (!ALLOWED_IMAGE.includes(body.mediaType)) return sendError(res, 400, "Format d'image non accepté");
    if (body.imageBase64.length > MAX_IMAGE_B64) return sendError(res, 413, "Image trop volumineuse");
  }
  if (task === "campaign" && !description && !body.imageBase64) {
    return sendError(res, 400, "Description ou image requise");
  }

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1200,
        system: SYSTEM,
        messages: [{
          role: "user",
          content: buildContent({ ...body, description, task })
        }]
      })
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error("Claude API", r.status, detail);
      return sendError(res, 502, "La préparation a échoué. Réessayez.");
    }
    const data = await r.json();
    const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
    const result = parseJsonStrict(text);
    return res.status(200).json({ result, model: MODEL });
  } catch (err) {
    console.error("claude route", err);
    return sendError(res, 502, "Réponse invalide. Réessayez.");
  }
};
