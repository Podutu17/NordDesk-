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
      return new Response(JSON.stringify({ version: "1.1.0", author: "Valer Dreptate" }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(renderHTML(url.pathname === "/presentation"), { headers });
  }
};

function renderHTML(isPres) {
  const gh = "https://github.com";
  const pp = "https://paypal.com";
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NordDesk — Open-Source IT Support</title>
  <style>
    :root { --bg: #f8fafc; --card: #ffffff; --text: #0f172a; --muted: #64748b; --primary: #2563eb; --primary-hover: #1d4ed8; --border: #e2e8f0; --green: #059669; --green-bg: #d1fae5; }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); line-height: 1.5; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 0 20px; }
    nav { background: var(--card); border-bottom: 1px solid var(--border); padding: 14px 0; position: sticky; top: 0; z-index: 10; }
    .nav-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--text); font-weight: 800; font-size: 1.25rem; }
    .brand-icon { width: 32px; height: 32px; background: var(--primary); color: #fff; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 1rem; }
    .badge { background: var(--green-bg); color: var(--green); font-size: 0.75rem; font-weight: 700; padding: 3px 10px; border-radius: 99px; }
    .nav-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 9px 16px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; text-decoration: none; cursor: pointer; border: 1px solid transparent; transition: 0.15s; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: var(--card); border-color: var(--border); color: var(--text); }
    .btn-outline:hover { background: #f1f5f9; }
    .btn-soft { background: #eff6ff; color: var(--primary); }
    .btn-sm { padding: 5px 10px; font-size: 0.8rem; }
    select.lang { padding: 8px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--card); color: var(--text); font-weight: 600; font-size: 0.85rem; }
    .hero { text-align: center; padding: 64px 16px 48px; }
    .hero h1 { font-size: 2.4rem; letter-spacing: -0.02em; margin: 16px auto; max-width: 720px; line-height: 1.2; }
    .hero p { color: var(--muted); font-size: 1.1rem; max-width: 620px; margin: 0 auto 28px; }
    .hero-btns { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin: 24px 0 48px; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.03); }
    .stat-num { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
    .stat-label { font-size: 0.85rem; color: var(--muted); font-weight: 600; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 12px; }
    .tab-btn { background: transparent; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 600; color: var(--muted); cursor: pointer; font-size: 0.92rem; }
    .tab-btn.active { background: var(--primary); color: #fff; }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 14px; }
    input, select.field { width: 100%; padding: 10px 12px; border: 1px solid var(--border); border-radius: 8px; font-size: 0.92rem; background: #fff; color: var(--text); }
    .data-grid { width: 100%; border-collapse: collapse; margin-top: 16px; }
    .data-grid th { text-align: left; font-size: 0.8rem; text-transform: uppercase; color: var(--muted); padding: 10px 12px; border-bottom: 1px solid var(--border); background: #f8fafc; }
    .data-grid td { padding: 12px; border-bottom: 1px solid var(--border); font-size: 0.92rem; }
    .pill { padding: 3px 9px; border-radius: 99px; font-size: 0.78rem; font-weight: 600; background: #e2e8f0; }
    .pill-open { background: #fef3c7; color: #b45309; }
    .pill-done { background: var(--green-bg); color: var(--green); }
    .hidden { display: none !important; }
    footer { margin-top: 64px; padding: 28px 0; border-top: 1px solid var(--border); text-align: center; color: var(--muted); font-size: 0.88rem; }
    footer a { color: var(--primary); text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <nav>
    <div class="wrap nav-inner">
      <a href="/presentation" class="brand">
        <span class="brand-icon">N</span>
        <span>NordDesk</span>
        <span class="badge">Open-Source v1.1</span>
      </a>
      <div class="nav-actions">
        <select id="langSelect" class="lang" onchange="changeLang(this.value)">
          <option value="fr">FR · Français</option>
          <option value="en">EN · English</option>
          <option value="ro">RO · Română</option>
          <option value="de">DE · Deutsch</option>
          <option value="es">ES · Español</option>
        </select>
        <a href="${gh}" target="_blank" class="btn btn-outline" data-t="navGit">GitHub</a>
        <a href="${pp}" target="_blank" class="btn btn-soft" data-t="navDonate">Soutenir (Don)</a>
        ${isPres ? `<a href="/" class="btn btn-primary" data-t="navOpen">Ouvrir l'application</a>` : `<a href="/presentation" class="btn btn-outline" data-t="navPres">Présentation</a>`}
      </div>
    </div>
  </nav>

  <div class="wrap">
    ${isPres ? `
    <section class="hero">
      <span class="badge" data-t="heroBadge">100% Gratuit · Licence MIT · Code Ouvert</span>
      <h1 data-t="heroTitle">La gestion du support IT et du parc informatique, simple et ouverte.</h1>
      <p data-t="heroSub">Centralisez les tickets d'assistance, suivez votre inventaire matériel et collaborez avec votre équipe sans aucun abonnement.</p>
      <div class="hero-btns">
        <a href="/" class="btn btn-primary" data-t="heroCta">Accéder à l'espace de travail</a>
        <a href="${gh}" target="_blank" class="btn btn-outline" data-t="heroGh">Télécharger le code (GitHub)</a>
      </div>
    </section>
    <div class="grid-3">
      <div class="card"><h3 data-t="c1Title">Gestion des Tickets</h3><p style="color:var(--muted)" data-t="c1Desc">Créez, priorisez et résolvez les demandes de support avec un suivi clair des statuts.</p></div>
      <div class="card"><h3 data-t="c2Title">Inventaire Matériel</h3><p style="color:var(--muted)" data-t="c2Desc">Répertoriez ordinateurs, écrans, téléphones et serveurs avec leurs codes d'actif.</p></div>
      <div class="card"><h3 data-t="c3Title">Sécurité & Mises à jour</h3><p style="color:var(--muted)" data-t="c3Desc">En-têtes HTTP sécurisés, stockage local rapide et vérification directe sur GitHub.</p></div>
    </div>
    ` : `
    <main style="margin-top:28px;">
      <div class="grid-4">
        <div class="card"><div class="stat-num" id="stOpen">0</div><div class="stat-label" data-t="stOpen">Tickets ouverts</div></div>
        <div class="card"><div class="stat-num" id="stDone">0</div><div class="stat-label" data-t="stDone">Tickets résolus</div></div>
        <div class="card"><div class="stat-num" id="stAssets">0</div><div class="stat-label" data-t="stAssets">Équipements</div></div>
        <div class="card"><div class="stat-num" id="stTeam">1</div><div class="stat-label" data-t="stTeam">Membres</div></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;" class="tabs">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="tab-btn active" id="btn-tickets" onclick="switchTab('tickets')" data-t="tabTickets">Tickets</button>
          <button type="button" class="tab-btn" id="btn-assets" onclick="switchTab('assets')" data-t="tabAssets">Équipements</button>
          <button type="button" class="tab-btn" id="btn-team" onclick="switchTab('team')" data-t="tabTeam">Équipe</button>
          <button type="button" class="tab-btn" id="btn-logs" onclick="switchTab('logs')" data-t="tabLogs">Historique</button>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="updBtn" onclick="checkUpd()" data-t="checkUpd">Vérifier les mises à jour</button>
      </div>

      <section id="panel-tickets" class="card">
        <h3 style="margin-top:0" data-t="newTicket">Nouveau ticket de support</h3>
        <div class="form-row">
          <input id="tSub" data-p="phSub" placeholder="Sujet du problème">
          <input id="tReq" data-p="phReq" placeholder="Demandeur">
          <select id="tPrio" class="field">
            <option value="Normale">Normale</option>
            <option value="Élevée">Élevée</option>
            <option value="Urgente">Urgente</option>
          </select>


 
