"use strict";
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
let falhas = 0;
function ok(cond, nome) {
  console.log((cond ? "✓ " : "✗ ") + nome);
  if (!cond) falhas++;
}
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const sw = fs.readFileSync(path.join(raiz, "service-worker.js"), "utf8");
const manifesto = JSON.parse(fs.readFileSync(path.join(raiz, "manifest.webmanifest"), "utf8"));

ok(manifesto.name === "Up Top Map" && manifesto.display === "standalone", "manifesto PWA instalável Up Top Map");
for (const icone of manifesto.icons) ok(fs.existsSync(path.join(raiz, icone.src)), "ícone existe: " + icone.src);
ok(html.includes("UP TOP") && html.includes("MAP") && html.includes("icons/icon-512.png"), "tela limpa com logo");
ok(html.includes('id="destino"') && html.includes("(opcional)"), "destino opcional");
ok(html.includes('id="abrirGoogle"') && html.includes("Abrir Google Maps"), "botão grande Abrir Google Maps");
ok(html.includes("https://www.google.com/maps/dir/") && html.includes("https://www.google.com/maps/search/"), "URLs oficiais Google Maps rota/localização");
ok(html.includes('searchParams.set("api", "1")') && html.includes('searchParams.set("origin"') &&
   html.includes('searchParams.set("destination"') && html.includes('searchParams.set("travelmode", "driving")'),
   "rota oficial com origem, destino e carro");
ok(html.includes("getCurrentPosition") && html.includes("maximumAge: 0"), "localização atual para origem");
ok(html.includes('id="abrirCorridas"') && html.includes("https://up-top-brasil.onrender.com/passageiro"), "vínculo discreto Up Top Corridas");
ok(html.includes("Livre para todos os públicos") && html.includes("sem login e sem senha"), "livre, sem login/senha");
ok(!/type="password"|id="login"|id="senha"/i.test(html), "sem campo de login/senha");
ok(!/leaflet|maplibre|openstreetmap|nominatim|osrm|overpass|openfreemap|World_Imagery/i.test(html), "sem mapa próprio/configurações");
ok(!/googleapis|maps\.googleapis|waze\.com|key=/i.test(html), "sem chave/cópia Google ou Waze");
ok(!/<iframe/i.test(html), "sem iframe/mapa embutido");
ok(sw.includes("up-top-map-v5"), "service worker v5 força tela nova");

if (falhas) { console.error(falhas + " teste(s) falharam"); process.exit(1); }
console.log("TODOS OS TESTES PASSARAM");
