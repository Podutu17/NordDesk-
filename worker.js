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
 * PayPal Donations: dreptatevaler@live.com
 */

const PAYPAL_DONATION_URL =
  "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=dreptatevaler%40live.com&currency_code=EUR&item_name=NordDesk%20Donation";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/health") {
      return new Response(
        JSON.stringify({
          status: "ok",
          app: "NordDesk",
          author: "Valer Dreptate",
          paypal: "dreptatevaler@live.com",
        }),
        { headers: { "content-type": "application/json; charset=utf-8" } }
      );
    }

    if (path === "/prestation") {
      return new Response(renderPrestationPage(), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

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
    --paypal: #0070ba;
    --paypal-hover: #005ea6;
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
  .btn-paypal {
    background: var(--paypal);
    color: #fff;
    border-color: var(--paypal);
  }
  .btn-paypal:hover { background: var(--paypal-hover); }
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
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 10px 16px;
  }
`;

const I18N_SCRIPT = `
  const PAYPAL_URL = ${JSON.stringify(PAYPAL_DONATION_URL)};
  const I18N = {
    ro: {
      navTickets: "Tichete",
      navInventory: "Inventar",
      navTeam: "Echipă & Istoric",
      navPrestation: "Prezentare",
      navApp: "Deschide Aplicația",
      donatePaypal: "Donează prin PayPal",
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
      donatePaypal: "Don PayPal",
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
      labelAssigned
 
