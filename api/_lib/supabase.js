/* Accès à Supabase depuis le serveur uniquement. La clé service_role ne doit JAMAIS sortir du serveur. */
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ANON_KEY = process.env.SUPABASE_ANON_KEY;

function assertConfigured() {
  if (!SUPABASE_URL || !SERVICE_KEY || !ANON_KEY) {
    throw new Error("Supabase n'est pas configuré (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY).");
  }
}

/* Retrouve l'utilisateur à partir du jeton envoyé par le navigateur. */
async function getUserFromToken(accessToken) {
  assertConfigured();
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) return null;
  return res.json(); // { id, email, ... }
}

async function rest(path, { method = "GET", body, prefer } = {}) {
  assertConfigured();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text}`);
  return text ? JSON.parse(text) : null;
}

/* Appel d'une fonction SQL (transactionnelle côté base). */
async function rpc(name, args) {
  return rest(`rpc/${name}`, { method: "POST", body: args });
}

module.exports = { getUserFromToken, rest, rpc };
