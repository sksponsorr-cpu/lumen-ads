/* Constantes métier. Règles du cahier des charges, section 5. */
const COUNTRIES = ["RD Congo", "Côte d'Ivoire", "Sénégal", "Cameroun", "Bénin", "Togo", "Mali",
  "Burkina Faso", "Guinée", "Gabon", "Kenya", "Nigeria", "Ghana", "Rwanda"];

const BUDGET_MIN = 5;
const BUDGET_MAX = 100;
const TOPUP_OPTIONS = [5, 10, 20, 50];

/* Frais de service : 2 $ de base + 0,50 $ par pays. Formule à valider avant production. */
const feeFor = (countryCount) => +(2 + 0.5 * countryCount).toFixed(2);

const money = (n) => "$" + Number(n).toFixed(2);

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const $ = (sel) => document.querySelector(sel);

const STATUS_LABELS = {
  active: '<span class="pill ok">Diffusée</span>',
  review: '<span class="pill wr">En vérification Meta</span>',
  paused: '<span class="pill gy">En pause</span>'
};
