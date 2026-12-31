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
for (const icone of manifesto.icons) {
  ok(fs.existsSync(path.join(raiz, icone.src)), "ícone existe: " + icone.src);
}
ok(html.includes("Para onde você vai?"), "busca de destino no topo");
ok(html.includes("nominatim.openstreetmap.org"), "busca Nominatim (dados abertos)");
ok(html.includes("router.project-osrm.org"), "rota OSRM pelas vias");
ok(html.includes("overpass-api.de"), "pontos comerciais Overpass/OpenStreetMap");
ok(html.includes("tile.openstreetmap.org"), "mapa OpenStreetMap");
ok(html.includes("World_Imagery"), "satélite Esri");
ok(html.includes("tiles.openfreemap.org/styles/liberty"), "3D OpenFreeMap Liberty");
ok(html.includes("setaRumo") && html.includes("watchPosition"), "GPS com seta de rumo");
ok(html.includes('id="alvo"'), "alvo de localização");
ok(html.includes("beforeinstallprompt"), "botão instalar PWA");
ok(sw.includes("up-top-map-v3"), "service worker próprio v3");
ok(!/googleapis|maps\.google|waze\.com/i.test(html), "sem Google/Waze copiado");
ok(html.includes("maximumAge: 0") && html.includes("getCurrentPosition"), "ponto instantâneo sem posição velha");
ok(html.includes('id="velocidade"') && html.includes('id="precisao"') && html.includes('id="atualizado"'), "velocidade, precisão e última atualização");
ok(html.includes("desvioDaRota") && html.includes("recalculo: true"), "rota recalcula no desvio");
ok(!html.includes("countrycodes=br"), "busca mundial, sem restringir país");
ok(html.includes('id="abrirCorridas"') && html.includes('target="_blank"'), "botão externo abrir Up Top Corridas");
ok(html.includes("navigator.share") && html.includes("destino_lat"), "compartilhar destino/coordenadas por toque");
ok(!/<iframe/i.test(html), "não anexado dentro do Corridas (sem iframe)");

ok(html.includes("Livre para todos os públicos") && html.includes("sem login e sem senha"), "livre para todos, sem login/senha");
ok(!/type="password"|<form[^>]*login|id="login"|id="senha"/i.test(html), "sem tela/campo de login ou senha");
for (const termo of ["traffic_calming","traffic_signals","construction","level_crossing","toll_booth","speed_camera","hazard","motor_vehicle"]) {
  ok(html.includes(termo), "obstáculo OSM: " + termo);
}
for (const rotulo of ["Lombada","Semáforo","Obra na via","Via interditada","Buraco / perigo","Cruzamento","Pedágio","Radar"]) {
  ok(html.includes(rotulo), "rótulo obstáculo: " + rotulo);
}
ok(html.includes('id="toggleObstaculos"') && html.includes("obstaculoVia"), "ícones de obstáculos com botão liga/desliga");
ok(html.includes('id="alertaVia"') && html.includes("atualizarAlertaVia") && html.includes("distRota"), "alerta de obstáculo próximo na rota");
ok(html.includes("carregarObstaculos(true)") && html.includes("amostrasRota"), "busca obstáculos também ao longo da rota");

if (falhas) { console.error(falhas + " teste(s) falharam"); process.exit(1); }
console.log("TODOS OS TESTES PASSARAM");
