/* État de l'application. Une seule source de vérité. */
const S = {
  user: null,            // { email, shop }
  fbDone: false,
  profileDone: false,
  verified: false,
  method: null,          // moyen de paiement publicitaire (libellé)
  balance: 25,           // solde plateforme, en dollars
  campaigns: [
    { n: "Robes Wax Été", c: "Côte d'Ivoire, Sénégal", s: "active" },
    { n: "Beurre de karité pur", c: "RD Congo", s: "review" },
    { n: "Sacs en cuir", c: "Cameroun", s: "paused" }
  ]
};

/* Brouillon de la campagne en cours (assistant en 7 étapes). */
const W = {
  s: 0, mode: null, fb: false,
  file: null, fileType: null, fileUrl: null,
  desc: "", aiDesc: false, link: "", wa: "", price: "",
  goal: "Ventes", countries: [], budget: 10,
  durType: "continu", days: 7, endDate: "",
  ad: null, an: 0, anRun: false, rec: false
};

const DEFAULT_WIZARD = JSON.parse(JSON.stringify(W));

let route = "home";
let OPEN = 0;

function resetWizard() {
  Object.assign(W, JSON.parse(JSON.stringify(DEFAULT_WIZARD)));
}

/* Nombre de jours : continu = 30 jours de référence, sinon jours jusqu'à la date (minimum 1). */
function campaignDays() {
  if (W.durType === "continu") return 30;
  if (!W.endDate) return 0;
  const d = Math.ceil((new Date(W.endDate) - new Date()) / 86400000);
  return Math.max(1, d);
}

function calc() {
  const d = campaignDays();
  const media = W.budget * d;
  const fee = feeFor(W.countries.length);
  return { d, media, fee, total: media + fee };
}

function adVariants() {
  const n = W.desc.split(" ").slice(0, 3).join(" ") || "Votre produit";
  return [
    { h: "Découvrez " + n, p: "Une solution pensée pour votre quotidien.", bg: "linear-gradient(135deg,#c7d2fe,#e0e7ff)" },
    { h: "Commandez " + n, p: "Commande simple, livraison rapide.", bg: "linear-gradient(135deg,#dbeafe,#eef2ff)" },
    { h: "Nouveauté : " + n, p: "Des clients satisfaits. Découvrez pourquoi.", bg: "linear-gradient(135deg,#e0e7ff,#f5f6fa)" }
  ];
}
