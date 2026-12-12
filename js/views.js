/* Rendu des écrans. Chaque fonction renvoie du HTML ; la logique est dans app.js. */

function topBarHtml() {
  if (route === "wizard") {
    const label = W.s < 7 ? `Étape ${W.s + 1} sur 7` : "Confirmation";
    return `<button class="back" data-act="wback" aria-label="Retour">←</button>
      <div class="logo" style="font-size:15px">Nouvelle campagne</div>
      <span class="badge">${label}</span>`;
  }
  if (["login", "fb", "campaign"].includes(route)) {
    return `<button class="back" data-act="back" aria-label="Retour">←</button><div class="logo">Lumen Ads</div>`;
  }
  return `<div class="logo"><span class="mark">L</span>Lumen Ads</div>` +
    (S.user ? "" : `<button class="bg" style="padding:8px 14px;border-radius:10px;font-weight:700" data-go="login">Connexion</button><span class="lang">FR ▾</span>`);
}

function navHtml() {
  if (!S.user || route === "wizard") return "";
  const item = (r, label) =>
    `<button data-go="${r}" class="${route === r ? "on" : ""}"><span class="ic"></span>${label}</button>`;
  return item("dash", "Accueil") + item("campaigns", "Campagnes") +
    `<button class="plus" data-go="wizard" aria-label="Nouvelle campagne">+</button>` +
    item("wallet", "Portefeuille") + item("profile", "Profil");
}

function topupButtons() {
  return TOPUP_OPTIONS.map((v) => `<button data-act="topup" data-v="${v}">$${v}</button>`).join("");
}

function vHome() {
  const steps = [
    ["Décrivez votre produit", "Parlez ou tapez en français"],
    ["L'IA crée la campagne", "Texte, photo et ciblage automatique"],
    ["Recevez des clients", "Appels et messages sur WhatsApp"]
  ];
  const pays = ["Orange Money", "MTN MoMo", "Wave", "Airtel Money", "M-Pesa"];
  return `
<section class="hero">
  <span class="pill-soft">✨ La pub Facebook &amp; Instagram enfin accessible à tous</span>
  <h1>Vendez plus sur Facebook &amp; Instagram, <span class="acc">sans être expert</span></h1>
  <p class="sub center">Décrivez simplement votre produit en quelques mots ou parlez au micro. Lumen Ads crée, cible et lance vos campagnes automatiquement.</p>
  <div class="hero-cta">
    <button class="btn bp" data-go="login">Créer ma première publicité →</button>
    <button class="btn bs voice" data-go="login">🎙 Dicter à la voix · Gratuit</button>
  </div>
  <div class="checks"><span>✓ Zéro compétence requise</span><span>✓ Compatible Mobile Money</span><span>✓ En 2 minutes</span></div>

  <div class="preview-card">
    <div class="preview-label">Aperçu de votre publicité (générée en 1 clic)</div>
    <div class="fb-post">
      <div class="fb-head"><span class="av"></span><div><b>Boutique de Kinshasa</b><small>Sponsorisé</small></div></div>
      <p>Magnifiques robes en pagne africain, confectionnées à la main. Qualité premium et livraison rapide à Kinshasa. WhatsApp : +243…</p>
      <img class="fb-img" src="img/apercu-produit.jpg" alt="Exemple de publicité : vendeuse présentant des vêtements dans une boutique" width="480" height="268" loading="lazy">
      <div class="fb-cta"><span>Commandez en un clic sur WhatsApp</span><span class="wa">✆</span></div>
    </div>
    <span class="tag t1">Ciblage automatique optimisé</span>
    <span class="tag t2">Budget : à partir de 2 $ / jour</span>
  </div>

  <h2 class="h2">En 3 étapes simples</h2>
  <div class="steps">
    ${steps.map(([t, s], i) => `<div class="step"><span class="n">0${i + 1}</span><b>${t}</b><small>${s}</small></div>`).join("")}
  </div>

  <p class="mut small" style="margin-top:18px">Paiement sécurisé par Mobile Money</p>
  <div class="pay">${pays.map((p) => `<span>${p}</span>`).join("")}</div>
  <p class="trust">✓ Support 7j/7</p>
  <nav class="legal-links" aria-label="Informations légales">
    <a href="legal/tarifs.html">Tarifs</a><a href="legal/faq.html">FAQ</a><a href="legal/conditions.html">Conditions</a><a href="legal/confidentialite.html">Confidentialité</a>
  </nav>
</section>`;
}

function vLogin() {
  return `
<section>
  <span class="badge">Créer mon espace</span>
  <h1 style="margin-top:10px">Bienvenue</h1>
  <p class="sub">Quelques informations pour sauvegarder votre boutique.</p>
  <form class="stack" style="margin-top:22px" id="signupForm" novalidate>
    <div class="field"><label for="em">Adresse e-mail</label><input id="em" type="email" placeholder="vous@exemple.com" autocomplete="email"></div>
    <div class="field"><label for="sh">Nom de votre boutique</label><input id="sh" placeholder="Ma boutique"></div>
    <div class="field"><label for="pw">Mot de passe</label><input id="pw" type="password" placeholder="8 caractères minimum" autocomplete="new-password"></div>
    <button class="btn bp" type="submit" data-act="signup">Continuer</button>
  </form>
</section>`;
}

function vDash() {
  const checks = [
    ["Compte créé", true],
    ["Page Facebook connectée", S.fbDone],
    ["Moyen de paiement publicitaire", !!S.method],
    ["Profil complété", S.profileDone]
  ];
  const done = checks.filter((c) => c[1]).length;
  return `
<section>
  <h1 style="font-size:24px">Bonjour, ${esc(S.user.shop)}</h1>
  <p class="mut" style="margin-top:4px">Voici l'état de votre activité.</p>
  ${S.verified ? '<span class="pill ok" style="margin-top:10px">Compte vérifié</span>' : ""}
  <div class="bal" style="margin-top:16px">
    <div class="l">Solde plateforme</div>
    <div class="a" id="bal">${money(S.balance)}</div>
    <p>Sert à payer les services de la plateforme. Vos budgets publicitaires sont payés à Meta.</p>
    <div class="bt">${topupButtons()}<button class="main" data-go="wallet">Recharger</button></div>
  </div>
  <div class="card" style="margin-top:12px">
    <h2>Prochaines étapes</h2>
    <div class="prog" style="margin-top:12px"><i style="width:${(done / checks.length) * 100}%"></i></div>
    ${checks.map(([t, ok]) => `<div class="row"><span>${t}</span><span class="pill ${ok ? "ok" : "gy"}">${ok ? "Fait" : "À faire"}</span></div>`).join("")}
    ${done < checks.length ? '<button class="btn bg" style="margin-top:12px" data-act="continue">Continuer</button>' : ""}
  </div>
  <div class="card" style="margin-top:12px">
    <div class="row" style="padding-top:0"><h2>Mes campagnes</h2><button data-go="campaigns" style="font-weight:700;color:var(--b)">Voir toutes</button></div>
    ${S.campaigns.slice(0, 3).map((c, i) => `<div class="row" style="cursor:pointer" data-act="open" data-v="${i}"><div><b>${esc(c.n)}</b><div class="mut" style="font-size:13px">${esc(c.c)}</div></div>${STATUS_LABELS[c.s]}</div>`).join("")}
  </div>
</section>`;
}

function vCampaigns() {
  return `
<section>
  <h1>Mes campagnes</h1><p class="sub">Suivez chaque publicité.</p>
  <div class="stack" style="margin-top:18px">
    ${S.campaigns.map((c, i) => `<div class="card" style="cursor:pointer" data-act="open" data-v="${i}">
      <div class="row" style="padding:0;border:0"><h2>${esc(c.n)}</h2>${STATUS_LABELS[c.s]}</div>
      <div class="mut" style="margin-top:4px">${esc(c.c)}</div></div>`).join("")}
  </div>
</section>`;
}

function vCampaign(i) {
  const c = S.campaigns[i];
  if (!c) return "";
  const cur = c.s === "review" ? 1 : 2;
  return `
<section>
  <div class="row" style="padding:0;border:0"><h1 style="font-size:24px">${esc(c.n)}</h1>${STATUS_LABELS[c.s]}</div>
  <p class="mut" style="margin-top:4px">${esc(c.c)}</p>
  <div class="kpis" style="margin-top:16px">
    <div class="card"><div class="mut">Personnes touchées</div><div class="v">${c.s === "active" ? "—" : "—"}</div></div>
    <div class="card"><div class="mut">Commandes déclarées</div><div class="v">${c.s === "active" ? "—" : "—"}</div></div>
  </div>
  <p class="note">Les résultats s'affichent uniquement lorsque Meta les renvoie. Aucune donnée n'est estimée ici.</p>
  <div class="card" style="margin-top:12px"><h2>Avancement</h2>
    <div class="sl"><i class="ok">✓</i><span>Paiement reçu</span></div>
    <div class="sl"><i class="${cur === 1 ? "now" : "ok"}">${cur === 1 ? "" : "✓"}</i><span>Validation Meta</span></div>
    <div class="sl"><i class="${cur === 2 ? "now" : "wait"}"></i><span>Diffusion</span></div>
    ${c.s === "review" ? '<div class="notice" style="margin-top:10px"><b>En cours de validation</b>Meta examine chaque publicité avant diffusion, généralement sous quelques heures et au maximum 24 heures.</div>' : ""}
  </div>
</section>`;
}

function vWallet() {
  return `
<section>
  <h1>Portefeuille</h1><p class="sub">Votre solde sert à payer les services de la plateforme.</p>
  <div class="bal" style="margin-top:18px"><div class="l">Solde plateforme</div><div class="a">${money(S.balance)}</div>
    <div class="bt">${topupButtons()}</div></div>
  <div class="card" style="margin-top:14px">
    <h2>Moyen de paiement publicitaire</h2>
    <p class="mut" style="margin:6px 0 14px">Le budget de vos campagnes est payé à Meta avec ce moyen. Vous l'ajoutez directement chez Meta.</p>
    ${S.method
      ? `<div class="row" style="padding:0"><b>${esc(S.method)}</b><span class="pill ok">Actif</span></div>`
      : '<button class="btn bs" data-act="addCard">Ajouter ma carte chez Meta</button>'}
  </div>
  ${W.s >= 6 && W.desc ? '<div class="stack" style="margin-top:14px"><button class="btn bp" data-act="resume">Revenir au lancement</button></div>' : ""}
  <p class="hint" style="margin-top:12px">Carte virtuelle Lumen : bientôt disponible.</p>
</section>`;
}

function vProfile() {
  return `
<section>
  <h1>Profil</h1><p class="sub">Ces informations aident Claude à préparer des publicités justes et crédibles.</p>
  <div class="stack" style="margin-top:18px">
    <div class="field"><label for="pShop">Nom de la boutique</label><input id="pShop" value="${esc(S.user.shop)}"></div>
    <div class="field"><label for="pLink">Lien de la boutique (facultatif)</label><input id="pLink" placeholder="https://"></div>
    <div class="field"><label for="pWa">Numéro WhatsApp (facultatif)</label><input id="pWa" placeholder="+243 ..."></div>
    <div class="card">
      <div class="row" style="padding-top:0"><b>Vérification du compte</b>${S.verified ? '<span class="pill ok">Vérifié</span>' : '<span class="pill gy">Non vérifié</span>'}</div>
      <p class="mut" style="margin:6px 0 12px">Facultatif. Un compte vérifié bénéficie d'une validation Meta prioritaire et d'un support dédié.</p>
      ${S.verified ? "" : '<button class="btn bs" data-act="verify">Vérifier mon compte</button>'}
    </div>
    <button class="btn bp" data-act="saveProfile">Enregistrer</button>
  </div>
</section>`;
}

/* ---------- Assistant : 7 étapes puis confirmation ---------- */
function vWizard() {
  const s = W.s;
  const c = calc();
  const prog = `<div class="prog"><i style="width:${(Math.min(s + 1, 7) / 7) * 100}%"></i></div>`;
  const bodies = [
    /* 1. Mode */
    `<h1>Nouvelle campagne</h1><p class="sub">Vous avez déjà votre produit, ou vous voulez de l'aide pour le décrire ?</p>
    <div class="choice" style="margin-top:20px">
      <button class="${W.mode === "own" ? "on" : ""}" data-act="mode" data-v="own"><b>J'ai déjà mon produit</b><small>Ajoutez une photo ou une vidéo, Claude écrit le reste.</small></button>
      <button class="${W.mode === "help" ? "on" : ""}" data-act="mode" data-v="help"><b>Aidez-moi à le décrire</b><small>Claude vous guide pas à pas.</small></button>
    </div>
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-act="next" ${W.mode ? "" : "disabled"}>Continuer</button></div>`,

    /* 2. Facebook */
    `<h1>Connecter votre page Facebook</h1><p class="sub">Vos publicités seront diffusées au nom de votre page. Rien n'est publié sans votre accord.</p>
    <div class="vid" style="margin-top:20px" data-act="video"><span>▶ Voir le guide en 1 minute</span></div>
    <div class="fb" style="margin-top:14px"><b>Autorisations demandées</b>
      <div class="mut" style="margin-top:8px">✓ Gérer vos publicités<br>✓ Lire vos pages et vos résultats</div></div>
    <div style="margin-top:14px">${W.fb ? '<span class="connected">● Compte connecté</span>' : '<span class="mut">Pas encore connecté.</span>'}</div>
    <div class="stack" style="margin-top:22px">${W.fb
      ? '<button class="btn bp" data-act="next">Continuer</button>'
      : '<button class="btn bp" data-act="fbConnect">Connecter mon compte Facebook</button>'}</div>`,

    /* 3. Produit */
    `<h1>Votre produit</h1><p class="sub">${W.mode === "help" ? "Ajoutez une photo ou une vidéo, Claude écrit la description pour vous." : "Ajoutez la photo ou la vidéo de votre produit."}</p>
    <div class="stack" style="margin-top:20px">
      <div class="media ${W.fileUrl ? "has" : ""}" data-act="pickFile" role="button" tabindex="0">
        ${W.fileUrl
          ? (W.fileType === "video"
            ? `<video src="${W.fileUrl}" controls muted playsinline></video>`
            : `<img src="${W.fileUrl}" alt="Votre produit">`)
          : '<div class="ph"><b style="color:var(--ink)">Ajouter une photo ou une vidéo</b><br>Touchez pour choisir un fichier</div>'}
      </div>
      ${W.fileUrl && !W.aiDesc ? '<button class="btn bs" data-act="aiDesc">Écrire la description avec Claude</button>' : ""}
      ${W.aiDesc ? '<div class="hint" style="color:var(--ok);font-weight:600">Description écrite par Claude à partir de votre visuel. Vous pouvez la modifier.</div>' : ""}
      <div class="field"><label for="desc">Description du produit</label>
        <textarea id="desc" placeholder="Ex. Robes en pagne faites main à Kinshasa, livraison rapide">${esc(W.desc)}</textarea>
        <div class="err" id="descErr" ${W.desc.trim().length && W.desc.trim().length < 10 ? "" : "hidden"}>Ajoutez quelques mots de plus.</div></div>
      <button class="mic ${W.rec ? "rec" : ""}" data-act="dictate"><span class="dot">●</span><span><b>Dicter par la voix</b><br><span class="mut" style="font-size:13px">Parlez, nous écrivons pour vous</span></span></button>
      <div class="field"><label for="link">Lien de la boutique (facultatif)</label><input id="link" value="${esc(W.link)}" placeholder="https://"></div>
      <div class="field"><label for="wa">Numéro WhatsApp (facultatif)</label><input id="wa" value="${esc(W.wa)}" placeholder="+243 ..."></div>
      <div class="field"><label for="price">Prix de vente (facultatif)</label><input id="price" value="${esc(W.price)}" placeholder="Ex. 15 000 FCFA"></div>
    </div>
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-act="next" id="nextProduct" ${W.desc.trim().length >= 10 ? "" : "disabled"}>Continuer</button></div>`,

    /* 4. Objectif et pays */
    `<h1>Objectif et pays</h1><p class="sub">Choisissez ce que vous voulez obtenir. Claude choisit l'audience pour vous.</p>
    <div class="field" style="margin-top:18px"><label>Objectif</label>
      <div class="seg c3">${["Ventes", "Trafic", "Notoriété"].map((g) => `<button class="${W.goal === g ? "on" : ""}" data-act="goal" data-v="${g}">${g}</button>`).join("")}</div></div>
    <div class="field"><label>Pays où diffuser</label>
      <div class="chips">${COUNTRIES.map((x) => `<button class="chip ${W.countries.includes(x) ? "on" : ""}" data-act="country" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>
    <div class="field"><label for="budget">Budget par jour : <b id="bv">${money(W.budget)}</b></label>
      <input id="budget" type="range" min="${BUDGET_MIN}" max="${BUDGET_MAX}" step="5" value="${W.budget}" style="padding:0;accent-color:var(--b)"></div>
    <div class="field"><label>Durée de la publicité</label>
      <div class="seg c2"><button class="${W.durType === "continu" ? "on" : ""}" data-act="dur" data-v="continu">Continue</button><button class="${W.durType === "date" ? "on" : ""}" data-act="dur" data-v="date">Jusqu'à une date</button></div>
      ${W.durType === "date"
        ? `<input id="endDate" type="date" value="${W.endDate}" min="${new Date(Date.now() + 86400000).toISOString().slice(0, 10)}" style="margin-top:10px;width:100%;padding:14px;border:1px solid var(--line);border-radius:12px">`
        : '<div class="hint">La publicité tourne jusqu\'à ce que vous l\'arrêtiez.</div>'}
    </div>
    <div class="estimate" style="margin-top:16px">
      <div class="r"><span>Budget publicitaire (payé à Meta)</span><span id="e1">${W.durType === "continu" ? "par jour : " + money(W.budget) : money(c.media)}</span></div>
      <div class="r"><span>Frais de service (solde plateforme)</span><span>${money(c.fee)}</span></div>
      <div class="r t"><span>Total estimé</span><span>${W.durType === "continu" ? "selon la durée" : money(c.total)}</span></div>
    </div>
    <p class="note">Frais de service : 2 $ de base, plus 0,50 $ par pays. Estimation indicative : le coût réel dépend des résultats.</p>
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-act="next" ${W.countries.length && (W.durType === "continu" || W.endDate) ? "" : "disabled"}>Continuer</button></div>`,

    /* 5. Analyse */
    `<h1>Analyse en cours</h1><p class="sub">Claude prépare votre campagne sur mesure.</p>
    <div class="card" style="margin-top:20px">
      ${["Analyse du produit", "Choix des pays et de l'audience", "Préparation des créations", "Estimation du coût"].map((t, i) => {
        const k = i < W.an ? "ok" : i === W.an ? "now" : "wait";
        const lbl = i < W.an ? "Terminé" : i === W.an ? "En cours…" : "En attente";
        return `<div class="sl"><i class="${k}">${i < W.an ? "✓" : ""}</i><span style="flex:1">${t}</span><span class="mut" style="font-size:13px">${lbl}</span></div>`;
      }).join("")}
      <div class="prog" style="margin-top:12px"><i style="width:${(Math.min(W.an, 4) / 4) * 100}%"></i></div>
    </div>
    ${W.an >= 4 ? `<div class="card" style="margin-top:14px">
      <div class="row" style="padding-top:0"><span class="mut">Pays retenus</span><b>${esc(W.countries.join(", "))}</b></div>
      <div class="row"><span class="mut">Audience proposée</span><b>Adultes 25 à 45 ans</b></div>
      <div class="row"><span class="mut">Coût estimé</span><b>${money(c.total)}</b></div>
      <p class="note" style="margin-top:8px">Claude a choisi cette audience d'après votre produit. Vous pourrez la modifier.</p></div>` : ""}
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-act="next" ${W.an >= 4 ? "" : "disabled"}>Voir les créations</button></div>`,

    /* 6. Créations */
    `<h1>Choisissez votre publicité</h1><p class="sub">Sélectionnez la proposition qui vous convient.</p>
    <div class="stack" style="margin-top:20px">
      ${adVariants().map((a, i) => `<button class="ad ${W.ad === i ? "on" : ""}" data-act="ad" data-v="${i}">
        <div class="im" style="${W.fileUrl && W.fileType === "image" ? `background-image:url('${W.fileUrl}')` : `background:${a.bg}`}">${W.fileUrl && W.fileType === "image" ? "" : "Visuel de votre produit"}</div>
        <div class="tx"><b>${esc(a.h)}</b><p>${esc(a.p)}</p></div></button>`).join("")}
    </div>
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-act="next" ${W.ad !== null ? "" : "disabled"}>Continuer</button></div>`,

    /* 7. Lancement */
    `<h1>Vérifiez et lancez</h1><p class="sub">Tout est prêt pour diffuser votre publicité.</p>
    <div class="card" style="margin-top:20px">
      <div class="row" style="padding-top:0"><span class="mut">Produit</span><b>${esc(W.desc.slice(0, 28))}${W.desc.length > 28 ? "…" : ""}</b></div>
      <div class="row"><span class="mut">Pays</span><b>${esc(W.countries.join(", "))}</b></div>
      <div class="row"><span class="mut">Objectif</span><b>${esc(W.goal)}</b></div>
      <div class="row"><span class="mut">Durée</span><b>${W.durType === "continu" ? "Continue" : "Jusqu'au " + esc(W.endDate)}</b></div>
      <div class="row"><span class="mut">Budget publicitaire (Meta)</span><b>${W.durType === "continu" ? money(W.budget) + " / jour" : money(c.media)}</b></div>
      <div class="row"><span class="mut">Frais de service (solde)</span><b>${money(c.fee)}</b></div>
    </div>
    ${S.balance < c.fee ? `<div class="notice" style="margin-top:14px"><b>Rechargez votre solde pour continuer</b>Votre solde actuel est de ${money(S.balance)}. Il faut ${money(c.fee)} pour les frais de service.<div style="margin-top:10px"><button class="btn bs" style="padding:10px" data-go="wallet">Recharger</button></div></div>` : ""}
    ${S.balance >= c.fee && !S.method ? `<div class="notice" style="margin-top:14px"><b>Ajoutez un moyen de paiement</b>Le budget publicitaire est payé à Meta par ce moyen.<div style="margin-top:10px"><button class="btn bs" style="padding:10px" data-go="wallet">Ajouter ma carte chez Meta</button></div></div>` : ""}
    <div class="stack" style="margin-top:22px">${S.balance >= c.fee && S.method ? '<button class="btn bp" data-act="launch">Lancer ma campagne</button>' : ""}</div>`,

    /* Confirmation */
    `<div class="ok-circle">✓</div>
    <h1 style="text-align:center;font-size:24px">Votre campagne est envoyée à Meta</h1>
    <div style="text-align:center;margin-top:12px"><span class="pill wr">En vérification</span></div>
    <p class="mut" style="text-align:center;margin-top:12px">La diffusion démarre généralement sous 24 heures. Vous recevrez un message dès la validation.</p>
    <div class="card" style="margin-top:22px"><div class="row" style="padding-top:0"><span class="mut">Campagne</span><b>${esc(W.desc.slice(0, 26))}</b></div>
      <div class="row"><span class="mut">Budget</span><b>${money(W.budget)} / jour ${W.durType === "continu" ? "(continu)" : "jusqu'au " + esc(W.endDate)}</b></div></div>
    <div class="stack" style="margin-top:22px"><button class="btn bp" data-go="campaigns">Voir mes campagnes</button></div>`
  ];
  return prog + bodies[s];
}

/* Rendu des cartes d'étape : seules les zones dynamiques sont mises à jour sans tout recréer. */
function renderMain() {
  const h = (location.hash || "#home").slice(1);
  if (["home", "login", "dash", "wizard", "campaigns", "wallet", "profile"].includes(h)) route = h;
  const protectedRoutes = ["dash", "wizard", "campaigns", "wallet", "profile", "campaign"];
  if (protectedRoutes.includes(route) && !S.user) route = "login";

  const views = {
    home: vHome, login: vLogin, dash: vDash, wizard: vWizard,
    campaigns: vCampaigns, campaign: () => vCampaign(OPEN),
    wallet: vWallet, profile: vProfile
  };
  ($("#top")).innerHTML = topBarHtml();
  ($("#nav")).innerHTML = navHtml();
  ($("#nav")).style.display = S.user && route !== "wizard" ? "grid" : "none";
  ($("#view")).innerHTML = (views[route] || vHome)();
  window.scrollTo(0, 0);
}
