export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      "Content-Type": "text/html; charset=utf-8",
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin"
    };
    if (url.pathname === "/api/version") {
      return new Response(JSON.stringify({ version: "1.0.0", author: "Valer Dreptate" }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(getPageHTML(url.pathname === "/presentation"), { headers });
  }
};

function getPageHTML(isPresentation) {
  const githubUrl = "https://github.com";
  const paypalUrl = "https://paypal.com";
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NordDesk — Open-Source IT Support</title>
  <style>
    :root { --bg: #0f172a; --card: #1e293b; --text: #f8fafc; --muted: #94a3b8; --accent: #38bdf8; --green: #10b981; --border: #334155; }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); line-height: 1.6; }
    .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 10px; }
    .logo { font-size: 1.4rem; font-weight: 800; color: var(--accent); text-decoration: none; }
    .badge { background: rgba(16,185,129,0.15); color: var(--green); padding: 4px 10px; border-radius: 99px; font-size: 0.8rem; font-weight: 600; }
    .btn { display: inline-block; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 600; cursor: pointer; border: none; font-size: 0.95rem; }
    .btn-primary { background: var(--accent); color: #0f172a; }
    .btn-outline { background: transparent; border: 1px solid var(--border); color: var(--text); }
    .btn-donate { background: #fbbf24; color: #0f172a; }
    .hero { text-align: center; padding: 60px 10px; }
    .hero h1 { font-size: 2.3rem; margin-bottom: 15px; }
    .hero p { color: var(--muted); max-width: 650px; margin: 0 auto 30px; font-size: 1.1rem; }
    .actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin: 40px 0; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 22px; }
    .card h3 { margin-top: 0; color: var(--accent); }
    input, select, textarea { width: 100%; padding: 10px; margin: 8px 0 15px; border-radius: 6px; border: 1px solid var(--border); background: #0f172a; color: white; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { text-align: left; padding: 10px; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
    footer { margin-top: 60px; padding: 25px 0; border-top: 1px solid var(--border); text-align: center; color: var(--muted); font-size: 0.9rem; }
    footer a { color: var(--accent); text-decoration: none; }
    .hidden { display: none; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <a href="/presentation" class="logo">N NordDesk</a>
        <span class="badge">Open-Source v1.0.0</span>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <select id="langSelect" onchange="setLang(this.value)" style="width:auto; margin:0; padding:6px;">
          <option value="fr">Français</option>
          <option value="en">English</option>
          <option value="ro">Română</option>
          <option value="de">Deutsch</option>
          <option value="es">Español</option>
        </select>
        <a href="${githubUrl}" target="_blank" class="btn btn-outline" data-i18n="githubBtn">GitHub (Gratuit)</a>
        <a href="${paypalUrl}" target="_blank" class="btn btn-donate" data-i18n="donateBtn">Faire un don</a>
        <a href="/" class="btn btn-primary" data-i18n="openApp">Ouvrir l'application</a>
      </div>
    </header>

    ${isPresentation ? `
    <section class="hero">
      <h1 data-i18n="heroTitle">Un support informatique plus simple et 100% Open-Source.</h1>
      <p data-i18n="heroSub">NordDesk rassemble les tickets, l'inventaire matériel et votre équipe dans un espace clair, sécurisé et entièrement gratuit.</p>
      <div class="actions">
        <a href="/" class="btn btn-primary" data-i18n="openApp">Ouvrir l'espace de travail</a>
        <a href="${githubUrl}" target="_blank" class="btn btn-outline" data-i18n="downloadBtn">Télécharger sur GitHub (MIT)</a>
        <a href="${paypalUrl}" target="_blank" class="btn btn-donate" data-i18n="donateBtn">Soutenir le projet (Don)</a>
      </div>
    </section>
    <div class="grid">
      <div class="card"><h3 data-i18n="f1Title">Demandes de support</h3><p data-i18n="f1Desc">Créez des tickets, suivez leur statut et gardez l'historique complet.</p></div>
      <div class="card"><h3 data-i18n="f2Title">Inventaire informatique</h3><p data-i18n="f2Desc">Enregistrez les équipements de l'organisation et leur attribution.</p></div>
      <div class="card"><h3 data-i18n="f3Title">Sécurité & Mises à jour</h3><p data-i18n="f3Desc">Protection renforcée, code ouvert et vérification des mises à jour GitHub.</p></div>
    </div>
    ` : `
    <main style="margin-top:25px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:20px;">
        <div style="display:flex; gap:8px;">
          <button class="btn btn-primary" onclick="showTab('tickets')" data-i18n="tabTickets">Tickets</button>
          <button class="btn btn-outline" onclick="showTab('assets')" data-i18n="tabAssets">Équipements</button>
          <button class="btn btn-outline" onclick="showTab('team')" data-i18n="tabTeam">Équipe</button>
        </div>
        <button class="btn btn-outline" onclick="checkUpdate()" id="updateBtn">Vérifier les mises à jour</button>
      </div>

      <div id="tab-tickets" class="card">
        <h3 data-i18n="newTicket">Nouveau ticket de support</h3>
        <input id="tSubject" placeholder="Sujet du ticket">
        <input id="tUser" placeholder="Demandeur">
        <select id="tPrio"><option value="Normale">Normale</option><option value="Élevée">Élevée</option><option value="Urgente">Urgente</option></select>
        <button class="btn btn-primary" onclick="addTicket()" data-i18n="createBtn">Créer le ticket</button>
        <table><thead><tr><th>Sujet</th><th>Demandeur</th><th>Priorité</th><th>Statut</th></tr></thead><tbody id="ticketsBody"></tbody></table>
      </div>

      <div id="tab-assets" class="card hidden">
        <h3 data-i18n="newAsset">Ajouter un équipement</h3>
        <input id="aName" placeholder="Nom (ex: MacBook Pro)">
        <input id="aCode" placeholder="Code d'inventaire (ex: IT-001)">
        <button class="btn btn-primary" onclick="addAsset()" data-i18n="saveBtn">Enregistrer</button>
        <table><thead><tr><th>Équipement</th><th>Code</th></tr></thead><tbody id="assetsBody"></tbody></table>
      </div>

      <div id="tab-team" class="card hidden">
        <h3 data-i18n="teamTitle">Équipe & Sécurité</h3>
        <p style="color:var(--muted)">Mode Open-Source actif : nombre illimité de techniciens et administrateurs sans abonnement.</p>
        <input id="mEmail" placeholder="Adresse e-mail du collègue">
        <button class="btn btn-primary" onclick="addMember()">Inviter</button>
        <ul id="teamList"></ul>
      </div>
    </main>
    `}

    <footer>
      <p>Créé par <strong>Valer Dreptate</strong> · Projet Open-Source gratuit sous licence <a href="${githubUrl}" target="_blank">MIT</a></p>
      <p><a href="${githubUrl}" target="_blank">Code source GitHub</a> · <a href="${paypalUrl}" target="_blank">Faire un don libre (PayPal)</a> · <a href="/presentation">Présentation</a></p>
    </footer>
  </div>

  <script>
    const dict = {
      fr: { heroTitle: "Un support informatique plus simple et 100% Open-Source.", heroSub: "NordDesk rassemble les tickets, l'inventaire matériel et votre équipe dans un espace clair et gratuit.", openApp: "Ouvrir l'application", downloadBtn: "Télécharger sur GitHub", donateBtn: "Faire un don", githubBtn: "GitHub (Gratuit)" },
      en: { heroTitle: "Simpler, 100% Open-Source IT Support.", heroSub: "NordDesk brings tickets, hardware inventory, and your team into one clean, free workspace.", openApp: "Open App", downloadBtn: "Download on GitHub", donateBtn: "Donate", githubBtn: "GitHub (Free)" },
      ro: { heroTitle: "Suport IT mai simplu și 100% Open-Source.", heroSub: "NordDesk reunește tichetele, inventarul IT și echipa ta într-un spațiu clar și complet gratuit.", openApp: "Deschide aplicația", downloadBtn: "Descarcă pe GitHub", donateBtn: "Donează", githubBtn: "GitHub (Gratuit)" },
      de: { heroTitle: "Einfacherer, 100% Open-Source IT-Support.", heroSub: "NordDesk vereint Tickets, Hardware-Inventar und Ihr Team an einem kostenlosen Ort.", openApp: "App öffnen", downloadBtn: "Auf GitHub laden", donateBtn: "Spenden", githubBtn: "GitHub (Kostenlos)" },
      es: { heroTitle: "Soporte informático más simple y 100% Open-Source.", heroSub: "NordDesk reúne tickets, inventario y tu equipo en un espacio gratuito.", openApp: "Abrir aplicación", downloadBtn: "Descargar en GitHub", donateBtn: "Donar", githubBtn: "GitHub (Gratis)" }
    };

    function setLang(l) {
      localStorage.setItem("nd_lang", l);
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const k = el.getAttribute("data-i18n");
        if (dict[l] && dict[l][k]) el.textContent = dict[l][k];
      });
    }
   </body>
</html>`;
}
 
