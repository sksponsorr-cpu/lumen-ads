/* Contrôleur : navigation, événements et logique de l'assistant. */

function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("on");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("on"), 2400);
}

function go(r) {
  route = r;
  if (r === "wizard") resetWizard();
  location.hash = r;
  render();
}

function render() {
  renderMain();
  if (route === "dash") animateBalance();
  if (route === "wizard" && W.s === 4) runAnalysis();
}

/* Lit les champs saisis avant de changer d'étape, pour ne rien perdre. */
function readFields() {
  const v = (id) => { const e = document.getElementById(id); return e ? e.value : null; };
  if (v("desc") !== null) W.desc = v("desc");
  if (v("link") !== null) W.link = v("link");
  if (v("wa") !== null) W.wa = v("wa");
  if (v("price") !== null) W.price = v("price");
  if (v("endDate") !== null) W.endDate = v("endDate");
  if (v("budget") !== null) W.budget = +v("budget");
}

function animateBalance() {
  const el = $("#bal");
  if (!el) return;
  const to = S.balance, t0 = performance.now();
  (function frame(now) {
    const p = Math.min((now - t0) / 900, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = money(to * eased);
    if (p < 1 && !reducedMotion()) requestAnimationFrame(frame);
    else el.textContent = money(to);
  })(t0);
}

function reducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Étape 5 : quatre étapes affichées une à une. */
function runAnalysis() {
  if (W.anRun) return;
  W.anRun = true;
  const step = () => {
    if (route !== "wizard" || W.s !== 4) { W.anRun = false; return; }
    if (W.an < 4) {
      W.an++;
      render();
      setTimeout(step, reducedMotion() ? 0 : 900);
    } else {
      W.anRun = false;
    }
  };
  setTimeout(step, 300);
}

async function generateDescription() {
  W.aiDesc = true;
  W.desc = await API.generateDescription(W.fileType);
  render();
  toast("Description écrite par Claude");
}

function dictate() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast("Dictée non disponible sur ce navigateur."); return; }
  const r = new SR();
  r.lang = "fr-FR";
  r.interimResults = false;
  W.rec = true;
  render();
  r.onresult = (ev) => {
    W.desc = (W.desc + " " + ev.results[0][0].transcript).trim();
    W.rec = false;
    render();
  };
  r.onerror = () => { W.rec = false; render(); toast("La dictée n'a pas fonctionné."); };
  r.onend = () => { W.rec = false; render(); };
  r.start();
}

async function launchCampaign() {
  const c = calc();
  if (S.balance < c.fee) { toast("Solde insuffisant"); return; }
  const btn = document.querySelector('[data-act="launch"]');
  if (btn) btn.disabled = true;
  const res = await API.launchCampaign({
    desc: W.desc, countries: W.countries, goal: W.goal, budget: W.budget,
    durType: W.durType, endDate: W.endDate, fee: c.fee, media: c.media, ad: W.ad
  });
  if (!res.ok) { toast("Le lancement a échoué. Réessayez."); if (btn) btn.disabled = false; return; }
  S.balance = +(S.balance - c.fee).toFixed(2);
  S.campaigns.unshift({ n: W.desc.slice(0, 26) || "Nouvelle campagne", c: W.countries.join(", "), s: "review" });
  W.s = 7;
  render();
}

async function signup() {
  const email = $("#em").value.trim();
  const shop = $("#sh").value.trim();
  const pw = $("#pw").value;
  if (!email.includes("@") || !shop || pw.length < 8) {
    toast("Vérifiez l'e-mail, la boutique et le mot de passe.");
    return;
  }
  const user = await API.signup({ email, shop });
  S.user = { email: user.email, shop: user.shop };
  toast("Espace créé");
  go("dash");
}

/* Gestionnaire unique des clics, par délégation. */
document.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-go],[data-act]");
  if (!t) return;

  if (t.dataset.go) {
    if (t.dataset.go === "login" && S.user) { go("dash"); return; }
    go(t.dataset.go);
    return;
  }

  const a = t.dataset.act, v = t.dataset.v;
  switch (a) {
    case "signup": e.preventDefault(); await signup(); return;
    case "back": history.length > 1 ? history.back() : go("dash"); return;
    case "wback":
      if (W.s === 0) { go("dash"); return; }
      readFields(); W.s = Math.max(0, W.s - 1); render(); return;
    case "next":
      readFields(); W.s = Math.min(7, W.s + 1); render(); return;
    case "mode": W.mode = v; render(); return;
    case "video": toast("Le guide vidéo sera disponible à la mise en ligne"); return;
    case "fbConnect":
      toast("Connexion à Facebook…");
      await API.connectFacebook();
      W.fb = true; S.fbDone = true; render();
      toast("Compte Facebook connecté");
      return;
    case "pickFile": $("#fileIn").click(); return;
    case "aiDesc": await generateDescription(); return;
    case "dictate": dictate(); return;
    case "goal": W.goal = v; render(); return;
    case "dur": readFields(); W.durType = v; render(); return;
    case "country": {
      readFields();
      const i = W.countries.indexOf(v);
      i > -1 ? W.countries.splice(i, 1) : W.countries.push(v);
      render(); return;
    }
    case "ad": W.ad = +v; render(); return;
    case "launch": await launchCampaign(); return;
    case "open": OPEN = +v; go("campaign"); return;
    case "topup": {
      const amount = +v;
      await API.topUp(amount);
      S.balance = +(S.balance + amount).toFixed(2);
      toast("Solde rechargé de " + money(amount));
      render(); return;
    }
    case "addCard": {
      const pm = await API.addPaymentMethod();
      S.method = pm.label;
      toast("Moyen de paiement ajouté");
      render(); return;
    }
    case "continue": go(S.method ? "dash" : "wallet"); return;
    case "resume":
      /* Reprend le brouillon en cours, sans le réinitialiser. */
      route = "wizard";
      location.hash = "wizard";
      render(); return;
    case "verify": S.verified = true; toast("Compte vérifié. Vos avantages sont activés."); render(); return;
    case "saveProfile": {
      S.profileDone = true;
      const name = $("#pShop").value.trim();
      if (name) S.user.shop = name;
      toast("Profil enregistré");
      return;
    }
  }
});

/* Saisie en direct : budget, description, dates. */
document.addEventListener("input", (e) => {
  const id = e.target.id;
  if (id === "budget") {
    W.budget = +e.target.value;
    const bv = $("#bv"); if (bv) bv.textContent = money(W.budget);
    const c = calc();
    const e1 = $("#e1");
    if (e1) e1.textContent = W.durType === "continu" ? "par jour : " + money(W.budget) : money(c.media);
  }
  if (id === "desc") {
    W.desc = e.target.value;
    const ok = W.desc.trim().length >= 10;
    const btn = $("#nextProduct"); if (btn) btn.disabled = !ok;
    const err = $("#descErr"); if (err) err.hidden = ok || !W.desc.trim().length;
  }
  if (id === "endDate") W.endDate = e.target.value;
});

document.addEventListener("change", (e) => {
  if (e.target.id === "endDate") { W.endDate = e.target.value; render(); }
});

$("#fileIn").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (W.fileUrl) URL.revokeObjectURL(W.fileUrl);
  W.file = f;
  W.fileType = f.type.startsWith("video") ? "video" : "image";
  W.fileUrl = URL.createObjectURL(f);
  toast(W.fileType === "video" ? "Vidéo ajoutée" : "Photo ajoutée");
  render();
});

/* Entrée clavier sur la zone de fichier (accessibilité). */
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches('[data-act="pickFile"]')) {
    e.preventDefault();
    $("#fileIn").click();
  }
});

/* Formulaire d'inscription : pas de rechargement de page. */
document.addEventListener("submit", (e) => {
  if (e.target.id === "signupForm") e.preventDefault();
});

window.addEventListener("hashchange", render);
if (!location.hash) location.hash = "#home";
render();
