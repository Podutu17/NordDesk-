const PAYPAL = "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=dreptatevaler%40live.com&currency_code=EUR&item_name=NordDesk";
const GITHUB = "https://github.com/Podutu17/NordDesk";
const TXT = {
  ro: { app: "Aplicație", pres: "Prezentare", t: "Tichete", i: "Inventar", tm: "Echipă & Istoric", pay: "Donează PayPal", hero: "NordDesk — Suport IT rapid și clar." },
  fr: { app: "Application", pres: "Présentation", t: "Tickets", i: "Inventaire", tm: "Équipe & Historique", pay: "Don PayPal", hero: "NordDesk — Support IT rapide et clair." },
  en: { app: "App", pres: "Overview", t: "Tickets", i: "Inventory", tm: "Team & History", pay: "Donate PayPal", hero: "NordDesk — Fast, clean IT support." },
  de: { app: "App", pres: "Übersicht", t: "Tickets", i: "Inventar", tm: "Team & Verlauf", pay: "PayPal-Spende", hero: "NordDesk — Schneller IT-Support." },
  es: { app: "App", pres: "Presentación", t: "Tickets", i: "Inventario", tm: "Equipo e Historial", pay: "Donar PayPal", hero: "NordDesk — Soporte TI rápido y claro." }
};

export default {
  fetch(req) {
    const p = new URL(req.url).pathname.replace(/\/+$/, "") || "/";
    const isPres = p === "/prestation";
    const html = `<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>NordDesk</title><style>body{font-family:system-ui,sans-serif;margin:0;background:#f4f6f9;color:#0f172a}header,footer{background:#fff;padding:12px 20px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;border-bottom:1px solid #e2e8f0}footer{border-top:1px solid #e2e8f0;border-bottom:0;margin-top:32px;font-size:13px;color:#475569}main{max-width:960px;margin:24px auto;padding:0 16px}.card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:18px;margin-bottom:14px}button,a.btn{padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;text-decoration:none;cursor:pointer;font-weight:600}a.pay{background:#0070ba;color:#fff;border-color:#0070ba}table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #e2e8f0;text-align:left}</style></head><body><header><b>NordDesk</b><div><a class=btn href="${isPres ? "/" : "/prestation"}" id=nav></a> <a class="btn pay" target=_blank rel=noopener href="${PAYPAL}" id=pay></a> <select id=lang><option>ro</option><option>fr</option><option>en</option><option>de</option><option>es</option></select></div></header><main id=app></main><footer><span>Valer Dreptate • MIT</span><a href="${GITHUB}" target=_blank rel=noopener>GitHub</a><span>dreptatevaler@live.com</span></footer><script>
const TXT=${JSON.stringify(TXT)},IS_PRES=${isPres};
let S=JSON.parse(localStorage.nd||"null")||{tab:"t",tickets:[["ND-1","VPN timeout","Open"]],assets:[["EQ-1","Mac mini M1","Valer"]],hist:["NordDesk ready"]};
const save=()=>localStorage.nd=JSON.stringify(S);
function render(){const L=localStorage.nd_lang||"ro",T=TXT[L]||TXT.ro;lang.value=L;nav.textContent=IS_PRES?T.app:T.pres;pay.textContent=T.pay;
if(IS_PRES){app.innerHTML='<div class=card><h1>'+T.hero+'</h1><p>Tickets, Inventar, Echipă & Istoric.</p><a class=btn href=/>'+T.app+'</a></div>';return;}
app.innerHTML='<div class=card><button onclick="S.tab=\'t\';render()">'+T.t+'</button> <button onclick="S.tab=\'i\';render()">'+T.i+'</button> <button onclick="S.tab=\'tm\';render()">'+T.tm+'</button></div>'+
(S.tab==="t"? '<div class=card><input id=ti placeholder=Ticket><button onclick="if(ti.value){S.tickets.unshift([\'ND-\'+Date.now().toString().slice(-3),ti.value,\'Open\']);S.hist.unshift(\'+\'+ti.value);save();render()}">+</button><table>'+S.tickets.map((r,idx)=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td><button onclick="S.tickets['+idx+'][2]=r[2]===\'Open\'?\'Done\':\'Open\';save();render()">OK</button></td></tr>'.replace(/r\[2\]/g,"S.tickets["+idx+"][2]")).join('')+'</table></div>'
:S.tab==="i"? '<div class=card><input id=ai placeholder=Asset><button onclick="if(ai.value){S.assets.unshift([\'EQ-\'+Date.now().toString().slice(-3),ai.value,\'IT\']);S.hist.unshift(\'EQ:\'+ai.value);save();render()}">+</button><table>'+S.assets.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</table></div>'
: '<div class=card><ul>'+S.hist.slice(0,15).map(h=>'<li>'+h+'</li>').join('')+'</ul></div>');}
lang.onchange=()=>{localStorage.nd_lang=lang.value;render()};render();
</script></body></html>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
}; 
