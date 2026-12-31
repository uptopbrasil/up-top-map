# Up Top Map — aplicativo separado

Mapa GPS próprio da Up Top, **separado** do aplicativo de corridas (não anexado a ele).
PWA instalável, gratuito, sem chave e sem faturamento. **Livre para todos os públicos: sem login, sem senha e sem cadastro para usar.**

## O que tem

- **Mapa limpo em tela cheia**, logo Up Top Map e busca “Para onde você vai?” no topo.
- **GPS mundial em tempo real**: ponto instantâneo (`maximumAge: 0`, posição contínua de
  alta precisão), seta vermelha de rumo com pulso, velocidade (km/h), precisão (±m),
  rumo em graus e última atualização segundo a segundo; alvo ◎ recentraliza e segue você.
- **Vínculo externo com o sistema Up Top Brasil**: botão “Abrir Up Top Corridas” e
  “Compartilhar destino” enviam destino/coordenadas por link somente quando o usuário
  toca — o Up Top Map continua aplicativo separado, não anexado dentro do Corridas.
- **Busca de destino mundial** (Nominatim/OpenStreetMap, sem restringir país), com sugestões ao digitar.
- **Botão grande “🧭 Rotas” sempre visível** na folha inferior: sem destino, abre a
  busca; com destino e GPS, carrega a rota pelas vias (OSRM público gratuito, com
  **servidor reserva** `routing.openstreetmap.de` se o principal falhar), mostra
  **opções de rota** quando houver alternativas, **distância, tempo estimado e
  instruções passo a passo** em português, e o botão **“▶ Iniciar navegação”**
  segue o GPS ao vivo mostrando quanto falta, a próxima manobra e a hora de
  chegada (com voz opcional do aparelho). Se sair da rota (desvio acima de 60 m),
  recalcula sozinha a partir do ponto atual; se todos os servidores falharem,
  mostra linha reta avisando.
- **Vínculo livre com o Google Maps**: botão “🗺️ Abrir Google Maps” abre a URL
  oficial pública de direções (`google.com/maps/dir/?api=1`) já com origem (GPS
  atual) e destino, somente por toque do usuário — sem copiar dados do Google,
  sem chave de API e sem pagamento.
- **Obstáculos da via** (dados abertos OpenStreetMap via Overpass, quando cadastrados):
  lombada, semáforo, obra na via, via interditada/acesso fechado, buraco/perigo,
  cruzamento (inclusive passagem de nível), pedágio e radar/fiscalização de velocidade.
  Ícones no mapa com botão ⚠️ Obstáculos para ligar/desligar, busca perto de você e ao
  longo da rota, e alerta na folha inferior quando há obstáculo próximo na rota.
  Obra/interdição/buraco temporários só aparecem se estiverem cadastrados no mapa aberto.
- **Pontos comerciais perto de você** (raio de 3 km, dados abertos OpenStreetMap via Overpass):
  restaurantes, mercados, farmácias, postos, bancos e hotéis, só com ícone no mapa —
  **miniatura discreta quando o mapa está longe** (poucos pontos, pequenos e
  semitransparentes) e **crescem/nítidos conforme o zoom aproxima**; tocar mostra
  nome, distância e botão “Rotas”.
- **Mapa / Satélite / 3D**: Mapa OpenStreetMap, Satélite Esri World Imagery com nomes,
  3D OpenFreeMap Liberty + MapLibre GL com prédios e câmera inclinada.
- **Instalável**: manifesto + service worker; botão “⬇ Instalar aplicativo” quando o
  navegador oferece a instalação.

## Fontes de dados (tudo aberto/autorizado)

| Recurso | Fonte |
|---|---|
| Mapa, pontos comerciais e obstáculos da via | OpenStreetMap (Overpass) — © OpenStreetMap contributors |
| Busca de endereços | Nominatim (OpenStreetMap) |
| Rota e instruções | OSRM público (+ servidor reserva OpenStreetMap.de) |
| Abrir no Google Maps | URL oficial pública de direções, só por toque do usuário (sem chave/dados copiados) |
| Satélite | Esri World Imagery |
| 3D | OpenFreeMap / OpenMapTiles |

Nenhum dado é copiado do Google ou do Waze. O Google Maps é apenas um link externo
oficial e gratuito aberto pelo usuário; pontos cadastrados no Google dentro do
Up Top Map só entrariam com chave oficial do Google Maps Platform (exige concluir
faturamento/cartão) — não ativado, por decisão de manter tudo gratuito por enquanto.

## Como testar localmente

Na pasta `up-top-map`:

```bash
python3 -m http.server 8765
```

Abra `http://localhost:8765/` no navegador. GPS e instalação de PWA exigem
`localhost` ou HTTPS — ao publicar, use qualquer hospedagem HTTPS gratuita
(ex.: novo serviço separado no Render, GitHub Pages, Netlify), **sem** misturar
com o serviço/banco da Up Top Brasil.

Teste automático dos arquivos:

```bash
node test/test.js
```

## Arquivos

- `index.html` — aplicativo inteiro (mapa, GPS, busca, rota, pontos, modos)
- `manifest.webmanifest` — manifesto PWA instalável
- `service-worker.js` — cache da casca do app (tiles/dados vêm da rede)
- `icons/` — ícones 192/512 e maskable
- `test/test.js` — conferência automática
