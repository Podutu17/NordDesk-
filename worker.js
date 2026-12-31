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
      return new Response(JSON.stringify({ version: "1.2.0", author: "Valer Dreptate" }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(buildPage(url.pathname === "/presentation"), { headers });
  }
};

function buildPage(isPres) {
  const gh = "https://github.com";
  const pp = "https://paypal.com";
  const o = String.fromCharCode(60);
  const c = String.fromCharCode(62);
  const t = (tag, attr, inner) => o + tag + (attr ? " " + attr : "") + c + inner + o + "/" + tag + c;
  const v = (tag, attr) => o + tag + (attr ? " " + attr : "") + c;

  const css = `
    :root { --bg:#f8fafc; --card:#fff; --text:#0f172a; --muted:#64748b; --pri:#2563eb; --priH:#1d4ed8; --bd:#e2e8f0; --grn:#059669; --grnB:#d1fae5; }
    * { box-sizing:border-box; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
    body { margin:0; background:var(--bg); color:var(--text); line-height:1.5; }
    .wrap { max-width:1040px; margin:0 auto; padding:0 18px; }
    nav { background:var(--card); border-bottom:1px solid var(--bd); padding:14px 0; position:sticky; top:0; z-index:10; }
    .navIn { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; }
    .brand { display:flex; align-items:center; gap:9px; text-decoration:none; color:var(--text); font-weight:800; font-size:1.2rem; }
    .ico { width:30px; height:30px; background:var(--pri); color:#fff; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; font-weight:900; }
    .bdg { background:var(--grnB); color:var(--grn); font-size:0.75rem; font-weight:700; padding:3px 10px; border-radius:99px; }
    .acts { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; padding:8px 15px; border-radius:8px; font-weight:600; font-size:0.88rem; text-decoration:none; cursor:pointer; border:1px solid transparent; }
    .btnP { background:var(--pri); color:#fff; }
    .btnO { background:var(--card); border-color:var(--bd); color:var(--text); }
    .btnS { background:#eff6ff; color:var(--pri); }
    .btnSm { padding:4px 9px; font-size:0.78rem; }
    select.lng { padding:7px 9px; border-radius:8px; border:1px solid var(--bd); background:var(--card); font-weight:600; }
    .hero { text-align:center; padding:56px 12px 40px; }
    .hero h1 { font-size:2.2rem; margin:14px auto; max-width:700px; line-height:1.2; }
    .hero p { color:var(--muted); font-size:1.05rem; max-width:600px; margin:0 auto 24px; }
    .g3 { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:18px; margin:20px 0 44px; }
    .g4 { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:14px; margin-bottom:20px; }
    .card { background:var(--card); border:1px solid var(--bd); border-radius:12px; padding:20px; }
    .sNum { font-size:1.7rem; font-weight:800; color:var(--pri); }
    .sLbl { font-size:0.82rem; color:var(--muted); font-weight:600; }
    .tabs { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:18px; border-bottom:1px solid var(--bd); padding-bottom:10px; }
    .tBtn { background:transparent; border:none; padding:7px 13px; border-radius:8px; font-weight:600; color:var(--muted); cursor:pointer; }
    .tBtn.act { background:var(--pri); color:#fff; }
    .fRow { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:10px; margin-bottom:12px; }
    input, select.fld { width:100%; padding:9px 11px; border:1px solid var(--bd); border-radius:8px; font-size:0.9rem; }
    .rowItem { display:flex; justify-content:space-between; align-items:center; padding:10px 12px; border-bottom:1px solid var(--bd); flex-wrap:wrap; gap:8px; }
    .pill { padding:2px 8px; border-radius:99px; font-size:0.75rem; font-weight:600; background:#e2e8f0; }
    .pOpen { background:#fef3c7; color:#b45309; }
    .pDone { background:var(--grnB); color:var(--grn); }
    .hid { display:none !important; }
    footer { margin-top:50px; padding:24px 0; border-top:1px solid var(--bd); text-align:center; color:var(--muted); font-size:0.86rem; }
    footer a { color:var(--pri); text-decoration:none; font-weight:600; }
  `;

  const js = `
    const I18N = {
      fr: { nGh:"GitHub", nDon:"Soutenir (Don)", nOpen:"Ouvrir l'application", nPres:"Présentation", hBdg:"100% Gratuit · Licence MIT · Open-Source", hTit:"La gestion du support IT et du parc informatique, simple et ouverte.", hSub:"Centralisez les tickets d'assistance, suivez votre inventaire matériel et collaborez avec votre équipe sans aucun abonnement.", hCta:"Accéder à l'espace de travail", hGh:"Télécharger le code (GitHub)", c1T:"Gestion des Tickets", c1D:"Créez, priorisez et résolvez les demandes de support avec un suivi clair.", c2T:"Inventaire Matériel", c2D:"Répertoriez ordinateurs, écrans et serveurs avec leurs codes d'actif.", c3T:"Sécurité & Mises à jour", c3D:"En-têtes HTTP sécurisés et vérification directe sur GitHub.", sO:"Tickets ouverts", sD:"Tickets résolus", sA:"Équipements", sT:"Membres", t1:"Tickets", t2:"Équipements", t3:"Équipe", t4:"Historique", upd:"Vérifier les mises à jour", nt:"Nouveau ticket", na:"Nouvel équipement", tm:"Membres de l'équipe", lg:"Journal d'activité", add:"Ajouter", save:"Enregistrer", inv:"Inviter", fBy:"Créé par", fLic:"Projet Open-Source gratuit sous licence", fDon:"Faire un don libre (PayPal)" },
      en: { nGh:"GitHub", nDon:"Support (Donate)", nOpen:"Open App", nPres:"Overview", hBdg:"100% Free · MIT License · Open Source", hTit:"IT support and hardware inventory management, simple and open.", hSub:"Centralize helpdesk tickets, track IT assets, and collaborate with your team with zero subscriptions.", hCta:"Open Workspace", hGh:"Download Code (GitHub)", c1T:"Ticket Management", c1D:"Create, prioritize, and resolve support requests with clear status tracking.", c2T:"IT Asset Inventory", c2D:"Track laptops, monitors, and servers with custom asset codes.", c3T:"Security & Updates", c3D:"Hardened HTTP headers and direct GitHub release checks.", sO:"Open Tickets", sD:"Resolved Tickets", sA:"Assets", sT:"Members", t1:"Tickets", t2:"Assets", t3:"Team", t4:"History", upd:"Check updates", nt:"New Ticket", na:"Add Equipment", tm:"Team Members", lg:"Activity Log", add:"Add", save:"Save", inv:"Invite", fBy:"Created by", fLic:"Free Open-Source project under", fDon:"Donate any amount (PayPal)" },
      ro: { nGh:"GitHub", nDon:"Susține (Donație)", nOpen:"Deschide aplicația", nPres:"Prezentare", hBdg:"100% Gratuit · Licență MIT · Open-Source", hTit:"Suport IT și inventar echipamente, simplu și complet deschis.", hSub:"Centralizează tichetele de asistență, urmărește inventarul IT și colaborează cu echipa ta fără abonament.", hCta:"Intră în spațiul de lucru", hGh:"Descarcă codul (GitHub)", c1T:"Gestionare Tichete", c1D:"Creează, prioritizează și rezolvă cererile de suport ușor.", c2T:"Inventar Echipamente", c2D:"Înregistrează laptopuri, monitoare și servere cu coduri de inventar.", c3T:"Securitate & Actualizări", c3D:"Headere HTTP securizate și verificare directă pe GitHub.", sO:"Tichete deschise", sD:"Tichete rezolvate", sA:"Echipamente", sT:"Membri", t1:"Tichete", t2:"Echipamente", t3:"Echipă", t4:"Istoric", upd:"Verifică actualizările", nt:"Tichet nou", na:"Adaugă echipament", tm:"Membrii echipei", lg:"Jurnal activitate", add:"Adaugă", save:"Salvează", inv:"Invită", fBy:"Creat de", fLic:"Proiect Open-Source gratuit sub licența", fDon:"Donează orice sumă (PayPal)" },
      de: { nGh:"GitHub", nDon:"Spenden", nOpen:"App öffnen", nPres:"Übersicht", hBdg:"100% Kostenlos · MIT-Lizenz · Open-Source", hTit:"IT-Support und Hardware-Inventar, einfach und offen.", hSub:"Verwalten Sie Support-Tickets und IT-Geräte mit Ihrem Team ohne Abonnement.", hCta:"Arbeitsbereich öffnen", hGh:"Code laden (GitHub)", c1T:"Ticket-Verwaltung", c1D:"Erstellen und lösen Sie Support-Anfragen übersichtlich.", c2T:"Hardware-Inventar", c2D:"Erfassen Sie Laptops, Monitore und Server.", c3T:"Sicherheit & Updates", c3D:"Sichere HTTP-Header und GitHub-Updateprüfung.", sO:"Offene Tickets", sD:"Gelöste Tickets", sA:"Geräte", sT:"Mitglieder", t1:"Tickets", t2:"Geräte", t3:"Team", t4:"Verlauf", upd:"Updates prüfen", nt:"Neues Ticket", na:"Gerät hinzufügen", tm:"Teammitglieder", lg:"Aktivitätsprotokoll", add:"Hinzufügen", save:"Speichern", inv:"Einladen", fBy:"Erstellt von", fLic:"Kostenloses Open-Source-Projekt unter", fDon:"Freiwillig spenden (PayPal)" },
      es: { nGh:"GitHub", nDon:"Donar", nOpen:"Abrir App", nPres:"Presentación", hBdg:"100% Gratis · Licencia MIT · Open-Source", hTit:"Soporte IT e inventario de equipos, simple y abierto.", hSub:"Centraliza los tickets de soporte y el inventario con tu equipo sin suscripciones.", hCta:"Entrar al espacio", hGh:"Descargar código (GitHub)", c1T:"Gestión de Tickets", c1D:"Crea y resuelve solicitudes de soporte fácilmente.", c2T:"Inventario IT", c2D:"Registra portátiles, monitores y servidores.", c3T:"Seguridad y Updates", c3D:"Cabeceras HTTP seguras y comprobación en GitHub.", sO:"Tickets abiertos", sD:"Tickets resueltos", sA:"Equipos", sT:"Miembros", t1:"Tickets", t2:"Equipos", t3:"Equipo", t4:"Historial", upd:"Buscar updates", nt:"Nuevo ticket", na:"Añadir equipo", tm:"Miembros del equipo", lg:"Registro de actividad", add:"Añadir", save:"Guardar", inv:"Invitar", fBy:"Creado por", fLic:"Proyecto Open-Source gratuito bajo licencia", fDon:"Donar (PayPal)" }
    };
    function changeLang(l) {



 
