/**
 * NordDesk — Modern IT Support & Asset Management Web App
 * Single-file Cloudflare Worker (zero external dependencies)
 *
 * Routes:
 *   /            -> Main IT Support Application (Tickets, Inventory, Team & History)
 *   /prestation  -> Presentation / Landing Page
 *
 * Author: Valer Dreptate
 * License: MIT
 * GitHub: https://github.com/Podutu17/NordDesk
 */

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/health") {
      return new Response(
        JSON.stringify({ status: "ok", app: "NordDesk", author: "Valer Dreptate" }),
        { headers: { "content-type": "application/json; charset=utf-8" } }
      );
    }

    if (path === "/prestation") {
      return new Response(renderPrestationPage(), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    // Default route "/" serves the main application
    return new Response(renderAppPage(), {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};

const SHARED_STYLES = `
  :root {
    --bg: #f4f6f9;
    --surface: #ffffff;
    --surface-2: #f8fafc;
    --text: #0f172a;
    --muted: #64748b;
    --border: #e2e8f0;
    --primary: #0f4c81;
    --primary-hover: #0a365c;
    --accent: #0ea5e9;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --radius: 12px;
    --shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.5;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  a { color: var(--primary); text-decoration: none; }
  a:hover { text-decoration: underline; }
  button, input, select, textarea { font: inherit; color: inherit; }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 9px 16px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-weight: 500;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.15s ease;
    text-decoration: none !important;
  }
  .btn:hover { background: var(--surface-2); border-color: #cbd5e1; }
  .btn-primary {
    background: var(--primary);
    color: #fff;
    border-color: var(--primary);
  }
  .btn-primary:hover { background: var(--primary-hover); }
  .btn-danger { color: var(--danger); border-color: #fecaca; background: #fef2f2; }
  .btn-danger:hover { background: #fee2e2; }
  .btn-sm { padding: 5px 10px; font-size: 12px; border-radius: 6px; }
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }
  .badge-open { background: #dbeafe; color: #1d4ed8; }
  .badge-progress { background: #fef3c7; color: #b45309; }
  .badge-resolved { background: #d1fae5; color: #047857; }
  .badge-high { background: #fee2e2; color: #b91c1c; }
  .badge-medium { background: #ffedd5; color: #c2410c; }
  .badge-low { background: #f1f5f9; color: #475569; }
  .lang-select {
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 800;
    font-size: 18px;
    color: var(--primary);
    letter-spacing: -0.02em;
  }
  .brand-mark {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 16px;
    font-weight: 800;
  }
  footer {
    margin-top: auto;
    padding: 20px 24px;
    text-align: center;
    font-size: 13px;
    color: var(--muted);
    border-top: 1px solid var(--border);
    background: var(--surface);
  }
`;

const I18N_SCRIPT = `
  const I18N = {
    ro: {
      navTickets: "Tichete",
      navInventory: "Inventar",
      navTeam: "Echipă & Istoric",
      navPrestation: "Prezentare",
      navApp: "Deschide Aplicația",
      statOpen: "Tichete Deschise",
      statProgress: "În Lucru",
      statAssets: "Echipamente Active",
      statTeam: "Membri Echipă",
      newTicket: "+ Tichet Nou",
      newAsset: "+ Echipament Nou",
      searchPlaceholder: "Caută după titlu, ID, utilizator sau serie...",
      allStatuses: "Toate statusurile",
      statusOpen: "Deschis",
      statusProgress: "În lucru",
      statusResolved: "Rezolvat",
      priorityHigh: "Ridicată",
      priorityMedium: "Medie",
      priorityLow: "Scăzută",
      colId: "ID",
      colTitle: "Problemă",
      colRequester: "Solicitant",
      colPriority: "Prioritate",
      colStatus: "Status",
      colActions: "Acțiuni",
      colAsset: "Echipament",
      colCategory: "Categorie",
      colSerial: "Serie",
      colAssigned: "Asignat la",
      colHistory: "Istoric Activitate",
      btnNext: "Avansează",
      btnDelete: "Șterge",
      btnCancel: "Anulează",
      btnSave: "Salvează",
      modalTicketTitle: "Creează Tichet Suport",
      modalAssetTitle: "Adaugă Echipament",
      labelTitle: "Titlu / Descriere scurtă",
      labelRequester: "Solicitant",
      labelPriority: "Prioritate",
      labelAssetName: "Nume Echipament",
      labelCategory: "Categorie",
      labelSerial: "Număr Serie",
      labelAssigned: "Asignat către",
      emptyState: "Nu există rezultate pentru filtrul curent.",
      heroBadge: "Platformă IT Self-Contained • Cloudflare Worker",
      heroTitle: "Suport IT modern, rapid și clar pentru echipele tale.",
      heroSub: "NordDesk centralizează tichetele de suport, inventarul de echipamente și istoricul echipei într-o singură aplicație ultra-rapidă, fără dependențe externe.",
      heroCta: "Lansează NordDesk",
      heroGit: "Cod sursă pe GitHub",
      f1Title: "Gestionare Tichete",
      f1Desc: "Urmărește cererile după prioritate, solicitant și status (Deschis, În lucru, Rezolvat) în timp real.",
      f2Title: "Inventar Echipamente",
      f2Desc: "Evidență clară pentru laptopuri, stații de lucru, servere și periferice cu numere de serie și asignări.",
      f3Title: "Echipă & Istoric",
      f3Desc: "Vizibilitate completă asupra echipei tehnice și a jurnalului de acțiuni pentru audit și trasabilitate.",
      footerText: "Autor: Valer Dreptate • Licență MIT"
    },
    fr: {
      navTickets: "Tickets",
      navInventory: "Inventaire",
      navTeam: "Équipe & Historique",
      navPrestation: "Présentation",
      navApp: "Ouvrir l'application",
      statOpen: "Tickets Ouverts",
      statProgress: "En Cours",
      statAssets: "Équipements Actifs",
      statTeam: "Membres d'Équipe",
      newTicket: "+ Nouveau Ticket",
      newAsset: "+ Nouvel Équipement",
      searchPlaceholder: "Rechercher par titre, ID, utilisateur ou série...",
      allStatuses: "Tous les statuts",
      statusOpen: "Ouvert",
      statusProgress: "En cours",
      statusResolved: "Résolu",
      priorityHigh: "Haute",
      priorityMedium: "Moyenne",
      priorityLow: "Basse",
      colId: "ID",
      colTitle: "Problème",
      colRequester: "Demandeur",
      colPriority: "Priorité",
      colStatus: "Statut",
      colActions: "Actions",
      colAsset: "Équipement",
      colCategory: "Catégorie",
      colSerial: "Numéro de série",
      colAssigned: "Assigné à",
      colHistory: "Historique d'activité",
      btnNext: "Avancer",
      btnDelete: "Supprimer",
      btnCancel: "Annuler",
      btnSave: "Enregistrer",
      modalTicketTitle: "Créer un Ticket",
      modalAssetTitle: "Ajouter un Équipement",
      labelTitle: "Titre / Description courte",
      labelRequester: "Demandeur",
      labelPriority: "Priorité",
      labelAssetName: "Nom de l'équipement",
      labelCategory: "Catégorie",
      labelSerial: "Numéro de série",
      labelAssigned: "Assigné à",
      emptyState: "Aucun résultat pour le filtre actuel.",
      heroBadge: "Plateforme IT Autonome • Cloudflare Worker",
      heroTitle: "Un support IT moderne, rapide et clair pour vos équipes.",
      heroSub: "NordDesk centralise les tickets de support, l'inventaire matériel et l'historique d'équipe dans une seule application ultra-rapide, sans dépendances externes.",
      heroCta: "Lancer NordDesk",
      heroGit: "Code source sur GitHub",
      f1Title: "Gestion des Tickets",
      f1Desc: "Suivez les demandes par priorité, demandeur et statut (Ouvert, En cours, Résolu) en temps réel.",
      f2Title: "Inventaire Matériel",
      f2Desc: "Suivi précis des ordinateurs portables, serveurs et périphériques avec numéros de série et attributions.",
      f3Title: "Équipe & Historique",
      f3Desc: "Visibilité complète sur l'équipe technique et le journal d'actions pour la traçabilité.",
      footerText: "Auteur : Valer Dreptate • Licence MIT"
    },
    en: {
      navTickets: "Tickets",
      navInventory: "Inventory",
      navTeam: "Team & History",
      navPrestation: "Overview",
      navApp: "Open App",
      statOpen: "Open Tickets",
      statProgress: "In Progress",
      statAssets: "Active Assets",
      statTeam: "Team Members",
      newTicket: "+ New Ticket",
      newAsset: "+ New Asset",
      searchPlaceholder: "Search by title, ID, user or serial...",
      allStatuses: "All statuses",
      statusOpen: "Open",
      statusProgress: "In Progress",
      statusResolved: "Resolved",
      priorityHigh: "High",
      priorityMedium: "Medium",
      priorityLow: "Low",
      colId: "ID",
      colTitle: "Issue",
      colRequester: "Requester",
      colPriority: "Priority",
      colStatus: "Status",
      colActions: "Actions",
      colAsset: "Asset",
      colCategory: "Category",
      colSerial: "Serial Number",
      colAssigned: "Assigned To",
      colHistory: "Activity History",
      btnNext: "Advance",
      btnDelete: "Delete",
      btnCancel: "Cancel",
      btnSave: "Save",
      modalTicketTitle: "Create Support Ticket",
      modalAssetTitle: "Add Equipment",
      labelTitle: "Title / Short description",
      labelRequester: "Requester",
      labelPriority: "Priority",
      labelAssetName: "Equipment Name",
      labelCategory: "Category",
      labelSerial: "Serial Number",
      labelAssigned: "Assigned To",
      emptyState: "No results match the current filter.",
      heroBadge: "Self-Contained IT Platform • Cloudflare Worker",
      heroTitle: "Modern, fast, and clean IT support for your teams.",
      heroSub: "NordDesk centralizes support tickets, equipment inventory, and team activity history in a single lightning-fast app with zero external dependencies.",
      heroCta: "Launch NordDesk",
      heroGit: "Source code on GitHub",
      f1Title: "Ticket Management",
      f1Desc: "Track requests by priority, requester, and status (Open, In Progress, Resolved) in real time.",
      f2Title: "Asset Inventory",
      f2Desc: "Keep a clean record of laptops, workstations, servers, and peripherals with serial numbers.",
      f3Title: "Team & History",
      f3Desc: "Full visibility over the technical team and an action log for auditability.",
      footerText: "Author: Valer Dreptate • MIT License"
    },
    de: {
      navTickets: "Tickets",
      navInventory: "Inventar",
      navTeam: "Team & Verlauf",
      navPrestation: "Übersicht",
      navApp: "App öffnen",
      statOpen: "Offene Tickets",
      statProgress: "In Bearbeitung",
      statAssets: "Aktive Geräte",
      statTeam: "Teammitglieder",
      newTicket: "+ Neues Ticket",
      newAsset: "+ Neues Gerät",
      searchPlaceholder: "Suche nach Titel, ID, Benutzer oder Seriennr...",
      allStatuses: "Alle Status",
      statusOpen: "Offen",
      statusProgress: "In Arbeit",
      statusResolved: "Gelöst",
      priorityHigh: "Hoch",
      priorityMedium: "Mittel",
      priorityLow: "Niedrig",
      colId: "ID",
      colTitle: "Problem",
      colRequester: "Antragsteller",
      colPriority: "Priorität",
      colStatus: "Status",
      colActions: "Aktionen",
      colAsset: "Gerät",
      colCategory: "Kategorie",
      colSerial: "Seriennummer",
      colAssigned: "Zugewiesen an",
      colHistory: "Aktivitätsverlauf",
      btnNext: "Weiter",
      btnDelete: "Löschen",
      btnCancel: "Abbrechen",
      btnSave: "Speichern",
      modalTicketTitle: "Support-Ticket erstellen",
      modalAssetTitle: "Gerät hinzufügen",
      labelTitle: "Titel / Kurze Beschreibung",
      labelRequester: "Antragsteller",
      labelPriority: "Priorität",
      labelAssetName: "Gerätename",
      labelCategory: "Kategorie",
      labelSerial: "Seriennummer",
      labelAssigned: "Zugewiesen an",
      emptyState: "Keine Ergebnisse für den aktuellen Filter.",
      heroBadge: "Autarke IT-Plattform • Cloudflare Worker",
      heroTitle: "Moderner, schneller und klarer IT-Support für Ihre Teams.",
      heroSub: "NordDesk bündelt Support-Tickets, Geräteinventar und Team-Verlauf in einer einzigen blitzschnellen App ohne externe Abhängigkeiten.",
      heroCta: "NordDesk starten",
      heroGit: "Quellcode auf GitHub",
      f1Title: "Ticket-Verwaltung",
      f1Desc: "Verfolgen Sie Anfragen nach Priorität, Antragsteller und Status in Echtzeit.",
      f2Title: "Geräteinventar",
      f2Desc: "Klare Übersicht über Laptops, Workstations, Server und Peripheriegeräte.",
      f3Title: "Team & Verlauf",
      f3Desc: "Volle Transparenz über das Technikteam und das Aktivitätsprotokoll.",
      footerText: "Autor: Valer Dreptate • MIT-Lizenz"
    },
    es: {
      navTickets: "Tickets",
      navInventory: "Inventario",
      navTeam: "Equipo e Historial",
      navPrestation: "Presentación",
      navApp: "Abrir Aplicación",
      statOpen: "Tickets Abiertos",
      statProgress: "En Progreso",
      statAssets: "Equipos Activos",
      statTeam: "Miembros del Equipo",
      newTicket: "+ Nuevo Ticket",
      newAsset: "+ Nuevo Equipo",
      searchPlaceholder: "Buscar por título, ID, usuario o serie...",
      allStatuses: "Todos los estados",
      statusOpen: "Abierto",
      statusProgress: "En progreso",
      statusResolved: "Resuelto",
      priorityHigh: "Alta",
      priorityMedium: "Media",
      priorityLow: "Baja",
      colId: "ID",
      colTitle: "Problema",
      colRequester: "Solicitante",
      colPriority: "Prioridad",
      colStatus: "Estado",
      colActions: "Acciones",
      colAsset: "Equipo",
      colCategory: "Categoría",
      colSerial: "Número de serie",
      colAssigned: "Asignado a",
      colHistory: "Historial de actividad",
      btnNext: "Avanzar",
      btnDelete: "Eliminar",
      btnCancel: "Cancelar",
      btnSave: "Guardar",
      modalTicketTitle: "Crear Ticket de Soporte",
      modalAssetTitle: "Añadir Equipo",
      labelTitle: "Título / Descripción breve",
      labelRequester: "Solicitante",
      labelPriority: "Prioridad",
      labelAssetName: "Nombre del equipo",
      labelCategory: "Categoría",
      labelSerial: "Número de serie",
      labelAssigned: "Asignado a",
      emptyState: "No hay resultados para el filtro actual.",
      heroBadge: "Plataforma TI Autónoma • Cloudflare Worker",
      heroTitle: "Soporte TI moderno, rápido y claro para tus equipos.",
      heroSub: "NordDesk centraliza tickets de soporte, inventario de equipos e historial del equipo en una sola aplicación ultrarrápida y sin dependencias externas.",
      heroCta: "Lanzar NordDesk",
      heroGit: "Código fuente en GitHub",
      f1Title: "Gestión de Tickets",
      f1Desc: "Sigue las solicitudes por prioridad, solicitante y estado en tiempo real.",
      f2Title: "Inventario de Equipos",
      f2Desc: "Control preciso de portátiles, servidores y periféricos con números de serie.",
      f3Title: "Equipo e Historial",
      f3Desc: "Visibilidad completa sobre el equipo técnico y el registro de acciones.",
      footerText: "Autor: Valer Dreptate • Licencia MIT"
    }
  };
  function getLang() {
    const saved = localStorage.getItem("norddesk_lang");
    return (saved && I18N[saved]) ? saved : "ro";
  }
`;

function renderPrestationPage() {
  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NordDesk — Prestation</title>
  <style>
    ${SHARED_STYLES}
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .hero {
      max-width: 980px;
      margin: 56px auto 32px;
      padding: 0 24px;
      text-align: center;
    }
    .hero-badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: #e0f2fe;
      color: #0369a1;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .hero h1 {
      font-size: clamp(2rem, 4.5vw, 3.2rem);
      line-height: 1.15;
      letter-spacing: -0.03em;
      margin-bottom: 18px;
      color: var(--text);
    }
    .hero p {
      font-size: 1.125rem;
      color: var(--muted);
      max-width: 680px;
      margin: 0 auto 28px;
    }
    .hero-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .grid {
      max-width: 1020px;
      margin: 40px auto 64px;
      padding: 0 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow);
    }
    .card h3 { font-size: 18px; margin-bottom: 8px; color: var(--primary); }
    .card p { color: var(--muted); font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <a href="/prestation" class="brand" style="text-decoration:none">
      <span class="brand-mark">N</span>
      <span>NordDesk</span>
    </a>
    <div style="display:flex;align-items:center;gap:10px;">
      <select id="langSelect" class="lang-select" aria-label="Language">
        <option value="fr">FR</option>
        <option value="en">EN</option>
        <option value="ro">RO</option>
        <option value="de">DE</option>
        <option value="es">ES</option>
      </select>
      <a href="/" class="btn btn-primary" data-i18n="navApp"></a>
    </div>
  </header>

  <main>
    <section class="hero">
      <span class="hero-badge" data-i18n="heroBadge"></span>
      <h1 data-i18n="heroTitle"></h1>
      <p data-i18n="heroSub"></p>
      <div class="hero-actions">
        <a href="/" class="btn btn-primary" style="padding:12px 24px;font-size:15px;" data-i18n="heroCta"></a>
        <a href="https://github.com/Podutu17/NordDesk" target="_blank" rel="noopener" class="btn" style="padding:12px 24px;font-size:15px;" data-i18n="heroGit"></a>
      </div>
    </section>

    <section class="grid">
      <div class="card">
        <h3 data-i18n="f1Title"></h3>
        <p data-i18n="f1Desc"></p>
      </div>
      <div class="card">
        <h3 data-i18n="f2Title"></h3>
        <p data-i18n="f2Desc"></p>
      </div>
      <div class="card">
        <h3 data-i18n="f3Title"></h3>
        <p data-i18n="f3Desc"></p>
      </div>
    </section>
  </main>

  <footer>
    <span data-i18n="footerText"></span> •
    <a href="https://github.com/Podutu17/NordDesk" target="_blank" rel="noopener">GitHub: Podutu17/NordDesk</a>
  </footer>

  <script>
    ${I18N_SCRIPT}
    function applyLang(lang) {
      localStorage.setItem("norddesk_lang", lang);
      document.documentElement.lang = lang;
      const t = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.textContent = t[key];
      });
    }
    const sel = document.getElementById("langSelect");
    const initLang = getLang();
    sel.value = initLang;
    applyLang(initLang);
    sel.addEventListener("change", (e) => applyLang(e.target.value));
  </script>
</body>
</html>`;
}

function renderAppPage() {
  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NordDesk — IT Support</title>
  <style>
    ${SHARED_STYLES}
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      position: sticky;
      top: 0;
      z-index: 20;
    }
    nav { display: flex; gap: 6px; flex-wrap: wrap; }
    .tab-btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--muted);
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }
    .tab-btn:hover { background: var(--surface-2); color: var(--text); }
    .tab-btn.active { background: #e0f2fe; color: var(--primary); }
    main {
      max-width: 1180px;
      width: 100%;
      margin: 24px auto;
      padding: 0 20px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 14px;
      margin-bottom: 22px;
    }
    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px 18px;
      box-shadow: var(--shadow);
    }
    .stat-label { font-size: 12px; color: var(--muted); font-weight: 600; text-transform: uppercase; }
    .stat-val { font-size: 28px; font-weight: 800; color: var(--text); margin-top: 4px; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      overflow: hidden;
    }
    .toolbar {
      padding: 14px 18px;
      border-bottom: 1px solid var(--border);
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      background: var(--surface-2);
    }
    .toolbar-left { display: flex; gap: 10px; flex-wrap: wrap; flex: 1; }
    .input {
      padding: 8px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
      font-size: 14px;
      min-width: 200px;
    }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }
    th, td { padding: 12px 16px; border-bottom: 1px solid var(--border); vertical-align: middle; }
    th { font-size: 12px; text-transform: uppercase; color: var(--muted); background: #fff; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: var(--surface-2); }
    .empty { padding: 36px; text-align: center; color: var(--muted); }
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
      padding: 18px;
      border-bottom: 1px solid var(--border);
    }
    .member-card {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
    }
    .history-list { list-style: none; padding: 14px 18px; }
    .history-list li {
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 14px;
    }
    .history-list li:last-child { border-bottom: none; }
    .history-time { color: var(--muted); font-size: 12px; white-space: nowrap; }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 50;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      background: var(--surface);
      border-radius: var(--radius);
      max-width: 460px;
      width: 100%;
      padding: 22px;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.2);
    }
    .modal h2 { font-size: 18px; margin-bottom: 16px; }
    .field { margin-bottom: 12px; }
    .field label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 4px; }
    .field input, .field select { width: 100%; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <span class="brand-mark">N</span>
      <span>NordDesk</span>
    </div>
    <nav>
      <button class="tab-btn active" data-tab="tickets" data-i18n="navTickets"></button>
      <button class="tab-btn" data-tab="inventory" data-i18n="navInventory"></button>
      <button class="tab-btn" data-tab="team" data-i18n="navTeam"></button>
      <a href="/prestation" class="tab-btn" style="text-decoration:none" data-i18n="navPrestation"></a>
    </nav>
    <select id="langSelect" class="lang-select" aria-label="Language">
      <option value="fr">FR</option>
      <option value="en">EN</option>
      <option value="ro">RO</option>
      <option value="de">DE</option>
      <option value="es">ES</option>
    </select>
  </header>

  <main>
    <section class="stats">
      <div class="stat-card">
        <div class="stat-label" data-i18n="statOpen"></div>
        <div class="stat-val" id="statOpen">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-label" data-i18n="statProgress"></div>
        <div class="stat-val" id="statProgress">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-label" data-i18n="statAssets"></div>
        <div class="stat-val" id="statAssets">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-label" data-i18n="statTeam"></div>
        <div class="stat-val" id="statTeam">0</div>
      </div>
    </section>

    <section class="panel" id="view-tickets">
      <div class="toolbar">
        <div class="toolbar-left">
          <input type="search" id="ticketSearch" class="input" data-i18n-placeholder="searchPlaceholder" />
          <select id="statusFilter" class="input" style="min-width:160px">
            <option value="all" data-i18n="allStatuses"></option>
            <option value="open" data-i18n="statusOpen"></option>
            <option value="progress" data-i18n="statusProgress"></option>
            <option value="resolved" data-i18n="statusResolved"></option>
          </select>
        </div>
        <button class="btn btn-primary" id="openTicketModal" data-i18n="newTicket"></button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th data-i18n="colId"></th>
              <th data-i18n="colTitle"></th>
              <th data-i18n="colRequester"></th>
              <th data-i18n="colPriority"></th>
              <th data-i18n="colStatus"></th>
              <th data-i18n="colActions"></th>
            </tr>
          </thead>
          <tbody id="ticketsBody"></tbody>
        </table>
      </div>
    </section>

    <section class="panel" id="view-inventory" style="display:none">
      <div class="toolbar">
        <div class="toolbar-left">
          <input type="search" id="assetSearch" class="input" data-i18n-placeholder="searchPlaceholder" />
        </div>
        <button class="btn btn-primary" id="openAssetModal" data-i18n="newAsset"></button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th data-i18n="colId"></th>
              <th data-i18n="colAsset"></th>
              <th data-i18n="colCategory"></th>
              <th data-i18n="colSerial"></th>
              <th data-i18n="colAssigned"></th>
              <th data-i18n="colActions"></th>
            </tr>
          </thead>
          <tbody id="assetsBody"></tbody>
        </table>
      </div>
    </section>

    <section class="panel" id="view-team" style="display:none">
      <div class="team-grid" id="teamGrid"></div>
      <div class="toolbar">
        <strong data-i18n="colHistory"></strong>
      </div>
      <ul class="history-list" id="historyList"></ul>
    </section>
  </main>

  <footer>
    <span data-i18n="footerText"></span> •
    <a href="https://github.com/Podutu17/NordDesk" target="_blank" rel="noopener">GitHub: Podutu17/NordDesk</a>
  </footer>

  <!-- Ticket Modal -->
  <div class="modal-backdrop" id="ticketModal">
    <form class="modal" id="ticketForm">
      <h2 data-i18n="modalTicketTitle"></h2>
      <div class="field">
        <label data-i18n="labelTitle"></label>
        <input class="input" name="title" required />
      </div>
      <div class="field">
        <label data-i18n="labelRequester"></label>
        <input class="input" name="requester" required />
      </div>
      <div class="field">
        <label data-i18n="labelPriority"></label>
        <select class="input" name="priority">
          <option value="high" data-i18n="priorityHigh"></option>
          <option value="medium" selected data-i18n="priorityMedium"></option>
          <option value="low" data-i18n="priorityLow"></option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn" id="closeTicketModal" data-i18n="btnCancel"></button>
        <button type="submit" class="btn btn-primary" data-i18n="btnSave"></button>
      </div>
    </form>
  </div>

  <!-- Asset Modal -->
  <div class="modal-backdrop" id="assetModal">
    <form class="modal" id="assetForm">
      <h2 data-i18n="modalAssetTitle"></h2>
      <div class="field">
        <label data-i18n="labelAssetName"></label>
        <input class="input" name="name" required />
      </div>
      <div class="field">
        <label data-i18n="labelCategory"></label>
        <input class="input" name="category" placeholder="Laptop / Server / Monitor" required />
      </div>
      <div class="field">
        <label data-i18n="labelSerial"></label>
        <input class="input" name="serial" required />
      </div>
      <div class="field">
        <label data-i18n="labelAssigned"></label>
        <input class="input" name="assigned" required />
      </div>
      <div class="modal-actions">
        <button type="button" class="btn" id="closeAssetModal" data-i18n="btnCancel"></button>
        <button type="submit" class="btn btn-primary" data-i18n="btnSave"></button>
      </div>
    </form>
  </div>

  <script>
    ${I18N_SCRIPT}

    const DEFAULT_STATE = {
      tickets: [
        { id: "ND-101", title: "VPN connection timeout on macOS", requester: "Claire Martin", priority: "high", status: "open" },
        { id: "ND-102", title: "Configure shared printer 2nd floor", requester: "Andrei Popa", priority: "medium", status: "progress" },
        { id: "ND-103", title: "Password reset for ERP portal", requester: "Lucas Weber", priority: "low", status: "resolved" }
      ],
      assets: [
        { id: "EQ-01", name: "Mac mini M1", category: "Workstation", serial: "C02X94Q1M1", assigned: "Valer Dreptate" },
        { id: "EQ-02", name: "ThinkPad X1 Carbon", category: "Laptop", serial: "PF3K90L2", assigned: "Claire Martin" },
        { id: "EQ-03", name: "Dell UltraSharp 27\"", category: "Monitor", serial: "DLU27-8841", assigned: "Andrei Popa" }
      ],
      team: [
        { name: "Valer Dreptate", role: "Lead IT / Admin", initials: "VD" },
        { name: "Claire Martin", role: "Support L2", initials: "CM" },
        { name: "Lucas Weber", role: "SysAdmin", initials: "LW" }
      ],
      history: [
        { text: "Ticket ND-101 created (VPN timeout)", time: "09:15" },
        { text: "Asset EQ-01 assigned to Valer Dreptate", time: "08:40" },
        { text: "Ticket ND-103 marked as resolved", time: "Yesterday" }
      ]
    };

    let state = JSON.parse(localStorage.getItem("norddesk_state") || "null") || DEFAULT_STATE;
    let currentLang = getLang();

    function saveState() {
      localStorage.setItem("norddesk_state", JSON.stringify(state));
    }

    function addHistory(text) {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      state.history.unshift({ text, time });
      if (state.history.length > 25) state.history.pop();
      saveState();
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, s => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[s]));
    }

    function applyLang(lang) {
      currentLang = lang;
      localStorage.setItem("norddesk_lang", lang);
      document.documentElement.lang = lang;
      const t = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.textContent = t[key];
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (t[key]) el.placeholder = t[key];
      });
      render();
    }

    function render() {
      const t = I18N[currentLang];

      document.getElementById("statOpen").textContent = state.tickets.filter(x => x.status === "open").length;
      document.getElementById("statProgress").textContent = state.tickets.filter(x => x.status === "progress").length;
      document.getElementById("statAssets").textContent = state.assets.length;
      document.getElementById("statTeam").textContent = state.team.length;

      // Tickets
      const qTicket = document.getElementById("ticketSearch").value.toLowerCase();
      const fStatus = document.getElementById("statusFilter").value;
      const filteredTickets = state.tickets.filter(tk => {
        const matchStatus = fStatus === "all" || tk.status === fStatus;
        const matchQuery = (tk.id + " " + tk.title + " " + tk.requester).toLowerCase().includes(qTicket);
        return matchStatus && matchQuery;
      });

      const ticketsBody = document.getElementById("ticketsBody");
      if (!filteredTickets.length) {
        ticketsBody.innerHTML = '<tr><td colspan="6" class="empty">' + escapeHtml(t.emptyState) + '</td></tr>';
      } else {
        const statusLabel = { open: t.statusOpen, progress: t.statusProgress, resolved: t.statusResolved };
        const prioLabel = { high: t.priorityHigh, medium: t.priorityMedium, low: t.priorityLow };
        ticketsBody.innerHTML = filteredTickets.map(tk => \`
          <tr>
            <td><strong>\${escapeHtml(tk.id)}</strong></td>
            <td>\${escapeHtml(tk.title)}</td>
            <td>\${escapeHtml(tk.requester)}</td>
            <td><span class="badge badge-\${tk.priority}">\${escapeHtml(prioLabel[tk.priority] || tk.priority)}</span></td>
            <td><span class="badge badge-\${tk.status}">\${escapeHtml(statusLabel[tk.status] || tk.status)}</span></td>
            <td>
              <button class="btn btn-sm" onclick="advanceTicket('\${escapeHtml(tk.id)}')">\${escapeHtml(t.btnNext)}</button>
              <button class="btn btn-sm btn-danger" onclick="deleteTicket('\${escapeHtml(tk.id)}')">\${escapeHtml(t.btnDelete)}</button>
            </td>
          </tr>
        \`).join("");
      }

      // Assets
      const qAsset = document.getElementById("assetSearch").value.toLowerCase();
      const filteredAssets = state.assets.filter(a =>
        (a.id + " " + a.name + " " + a.category + " " + a.serial + " " + a.assigned).toLowerCase().includes(qAsset)
      );
      const assetsBody = document.getElementById("assetsBody");
      if (!filteredAssets.length) {
        assetsBody.innerHTML = '<tr><td colspan="6" class="empty">' + escapeHtml(t.emptyState) + '</td></tr>';
      } else {
        assetsBody.innerHTML = filteredAssets.map(a => \`
          <tr>
            <td><strong>\${escapeHtml(a.id)}</strong></td>
            <td>\${escapeHtml(a.name)}</td>
            <td>\${escapeHtml(a.category)}</td>
            <td><code>\${escapeHtml(a.serial)}</code></td>
            <td>\${escapeHtml(a.assigned)}</td>
            <td>
              <button class="btn btn-sm btn-danger" onclick="deleteAsset('\${escapeHtml(a.id)}')">\${escapeHtml(t.btnDelete)}</button>
            </td>
          </tr>
        \`).join("");
      }

      // Team
      document.getElementById("teamGrid").innerHTML = state.team.map(m => \`
        <div class="member-card">
          <div class="avatar">\${escapeHtml(m.initials)}</div>
          <div>
            <div style="font-weight:700">\${escapeHtml(m.name)}</div>
            <div style="font-size:13px;color:var(--muted)">\${escapeHtml(m.role)}</div>
          </div>
        </div>
      \`).join("");

      // History
      document.getElementById("historyList").innerHTML = state.history.map(h => \`
        <li>
          <span>\${escapeHtml(h.text)}</span>
          <span class="history-time">\${escapeHtml(h.time)}</span>
        </li>
      \`).join("");
    }

    window.advanceTicket = function(id) {
      const tk = state.tickets.find(x => x.id === id);
      if (!tk) return;
      const order = ["open", "progress", "resolved"];
      const next = order[(order.indexOf(tk.status) + 1) % order.length];
      tk.status = next;
      addHistory(\`Ticket \${id} -> \${next}\`);
      saveState();
      render();
    };

    window.deleteTicket = function(id) {
      state.tickets = state.tickets.filter(x => x.id !== id);
      addHistory(\`Ticket \${id} deleted\`);
      saveState();
      render();
    };

    window.deleteAsset = function(id) {
      state.assets = state.assets.filter(x => x.id !== id);
      addHistory(\`Asset \${id} removed\`);
      saveState();
      render();
    };

    // Tabs
    document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn[data-tab]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.dataset.tab;
        ["tickets", "inventory", "team"].forEach(id => {
          document.getElementById("view-" + id).style.display = id === tab ? "block" : "none";
        });
      });
    });

    // Filters
    document.getElementById("ticketSearch").addEventListener("input", render);
    document.getElementById("statusFilter").addEventListener("change", render);
    document.getElementById("assetSearch").addEventListener("input", render);

    // Modals
    const ticketModal = document.getElementById("ticketModal");
    const assetModal = document.getElementById("assetModal");
    document.getElementById("openTicketModal").onclick = () => ticketModal.classList.add("open");
    document.getElementById("closeTicketModal").onclick = () => ticketModal.classList.remove("open");
    document.getElementById("openAssetModal").onclick = () => assetModal.classList.add("open");
    document.getElementById("closeAssetModal").onclick = () => assetModal.classList.remove("open");

    document.getElementById("ticketForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const id = "ND-" + (100 + Math.floor(Math.random() * 899));
      state.tickets.unshift({
        id,
        title: fd.get("title"),
        requester: fd.get("requester"),
        priority: fd.get("priority"),
        status: "open"
      });
      addHistory(\`Ticket \${id} created (\${fd.get("title")})\`);
      saveState();
      e.target.reset();
      ticketModal.classList.remove("open");
      render();
    });

    document.getElementById("assetForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const id = "EQ-" + String(state.assets.length + 1).padStart(2, "0");
      state.assets.unshift({
        id,
        name: fd.get("name"),
        category: fd.get("category"),
        serial: fd.get("serial"),
        assigned: fd.get("assigned")
      });
      addHistory(\`Asset \${id} added (\${fd.get("name")})\`);
      saveState();
      e.target.reset();
      assetModal.classList.remove("open");
      render();
    });

    // Init language
    const sel = document.getElementById("langSelect");
    sel.value = currentLang;
    applyLang(currentLang);
    sel.addEventListener("change", e => applyLang(e.target.value));
  </script>
</body>
</html>`;
}

 
