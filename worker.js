cat <<'EOF' > worker.js
const PAYPAL = "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=dreptatevaler%40live.com&currency_code=EUR&item_name=NordDesk";
const GITHUB = "https://github.com/Podutu17/NordDesk-";

const TXT = {
  ro: { app: "Aplicație", pres: "Prezentare", t: "Tichete", i: "Inventar", tm: "Echipă & Istoric", pay: "Donează PayPal", hero: "NordDesk — Suport IT rapid și clar." },
  fr: { app: "Application", pres: "Présentation", t: "Tickets", i: "Inventaire", tm: "Équipe & Historique", pay: "Don PayPal", hero: "NordDesk — Support IT rapide et clair." },
  en: { app: "App", pres: "Overview", t: "Tickets", i: "Inventory", tm: "Team & History", pay: "Donate PayPal", hero: "NordDesk — Fast, clean IT support." },
  de: { app: "App", pres: "Übersicht", t: "Tickets", i: "Inventar", tm: "Team & Verlauf", pay: "PayPal-Spende", hero: "NordDesk — Schneller IT-Support." },
  es: { app: "App", pres: "Presentación", t: "Tickets", i: "Inventario", tm: "Equipo e Historial", pay: "Donar PayPal", hero: "NordDesk — Soporte TI rápido y claro." }
};

function pageHtml(isPres) {
  const navHref = isPres ? "/" : "/prestation";
  const txtJson = JSON.stringify(TXT).replace(/</g, "\\u003c");
  const isPresJson = JSON.stringify(isPres);

  return (
    "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content=\"width=device-width,initial-scale=1\"><title>NordDesk</title>" +
    "<style>body{font-family:system-ui,sans-serif;margin:0;background:#f4f6f9;color:#0f172a}header,footer{background:#fff;padding:12px 20px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;border-bottom:1px solid #e2e8f0}footer{border-top:1px solid #e2e8f0;border-bottom:0;margin-top:32px;font-size:13px;color:#475569}main{max-width:960px;margin:24px auto;padding:0 16px}.card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:18px;margin-bottom:14px}button,a.btn{padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;text-decoration:none;cursor:pointer;font-weight:600}a.pay{background:#0070ba;color:#fff;border-color:#0070ba}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #e2e8f0;text-align:left}</style></head><body>" +
    "<header><b>NordDesk</b><div><a class=btn href=\"" + navHref + "\" id=nav></a> " +
    "<a class=\"btn pay\" target=_blank rel=noopener href=\"" + PAYPAL + "\" id=pay></a> " +
    "<select id=lang><option>ro</option><option>fr</option><option>en</option><option>de</option><option>es</option></select></div></header>" +
    "<main id=app></main>" +
    "<footer><span>Valer Dreptate • MIT</span><a href=\"" + GITHUB + "\" target=_blank rel=noopener>GitHub</a><span>dreptatevaler@live.com</span></footer>" +
    "<script>" +
    "const TXT=" + txtJson + ",IS_PRES=" + isPresJson + ";" +
    "let S=JSON.parse(localStorage.nd||\"null\")||{tab:\"t\",tickets:[[\"ND-1\",\"VPN timeout\",\"Open\"]],assets:[[\"EQ-1\",\"Mac mini M1\",\"Valer\"]],hist:[\"NordDesk ready\"]};" +
    "const save=()=>localStorage.nd=JSON.stringify(S);" +
    "const esc=v=>String(v).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",\"\\\"\":\"&quot;\",\"'\":\"&#39;\"}[c]));" +
    "window.setTab=t=>{S.tab=t;render();};" +
    "window.addTicket=()=>{const v=ti.value.trim();if(!v)return;S.tickets.unshift([\"ND-\"+Date.now().toString().slice(-3),v,\"Open\"]);S.hist.unshift(\"+ \"+v);ti.value=\"\";save();render();};" +
    "window.toggleTicket=i=>{S.tickets[i][2]=S.tickets[i][2]===\"Open\"?\"Done\":\"Open\";save();render();};" +
    "window.addAsset=()=>{const v=ai.value.trim();if(!v)return;S.assets.unshift([\"EQ-\"+Date.now().toString().slice(-3),v,\"IT\"]);S.hist.unshift(\"EQ: \"+v);ai.value=\"\";save();render();};" +
    "function render(){const L=localStorage.nd_lang||\"ro\",T=TXT[L]||TXT.ro;lang.value=L;nav.textContent=IS_PRES?T.app:T.pres;pay.textContent=T.pay;" +
    "if(IS_PRES){app.innerHTML=\"<div class=card><h1>\"+esc(T.hero)+\"</h1><p>Tickets, Inventar, Echipă & Istoric.</p><a class=btn href=/>\"+esc(T.app)+\"</a></div>\";return;}" +
    "const tabs=\"<div class=card><button onclick=setTab('t')>\"+esc(T.t)+\"</button> <button onclick=setTab('i')>\"+esc(T.i)+\"</button> <button onclick=setTab('tm')>\"+esc(T.tm)+\"</button></div>\";" +
    "if(S.tab===\"t\"){const rows=S.tickets.map((r,i)=>\"<tr><td>\"+esc(r[0])+\"</td><td>\"+esc(r[1])+\"</td><td>\"+esc(r[2])+\"</td><td><button onclick=toggleTicket(\"+i+\")>OK</button></td></tr>\").join(\"\");" +
    "app.innerHTML=tabs+\"<div class=card><input id=ti placeholder=Ticket> <button onclick=addTicket()>+</button><table>\"+rows+\"</table></div>\";return;}" +
    "if(S.tab===\"i\"){const rows=S.assets.map(r=>\"<tr><td>\"+esc(r[0])+\"</td><td>\"+esc(r[1])+\"</td><td>\"+esc(r[2])+\"</td></tr>\").join(\"\");" +
    "app.innerHTML=tabs+\"<div class=card><input id=ai placeholder=Asset> <button onclick=addAsset()>+</button><table>\"+rows+\"</table></div>\";return;}" +
    "app.innerHTML=tabs+\"<div class=card><ul>\"+S.hist.slice(0,15).map(h=>\"<li>\"+esc(h)+\"</li>\").join(\"\")+\"</ul></div>\";}" +
    "lang.onchange=()=>{localStorage.nd_lang=lang.value;render();};render();" +
    "<\/script></body></html>"
  );
}

export default {
  fetch(req) {
    const p = new URL(req.url).pathname.replace(/\/+$/, "") || "/";
    return new Response(pageHtml(p === "/prestation"), {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
EOF
node --check worker.js
