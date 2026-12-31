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
- **Rota azul pelas vias** (OSRM público gratuito), com distância e tempo estimado;
  se sair da rota (desvio acima de 60 m), recalcula sozinha a partir do ponto atual;
  se o OSRM falhar, mostra linha reta.
- **Obstáculos da via** (dados abertos OpenStreetMap via Overpass, quando cadastrados):
  lombada, semáforo, obra na via, via interditada/acesso fechado, buraco/perigo,
  cruzamento (inclusive passagem de nível), pedágio e radar/fiscalização de velocidade.
  Ícones no mapa com botão ⚠️ Obstáculos para ligar/desligar, busca perto de você e ao
  longo da rota, e alerta na folha inferior quando há obstáculo próximo na rota.
  Obra/interdição/buraco temporários só aparecem se estiverem cadastrados no mapa aberto.
- **Pontos comerciais perto de você** (raio de 3 km, dados abertos OpenStreetMap via Overpass):
  restaurantes, mercados, farmácias, postos, bancos e hotéis, só com ícone no mapa;
  tocar mostra nome, distância e botão “Traçar rota”.
- **Mapa / Satélite / 3D**: Mapa OpenStreetMap, Satélite Esri World Imagery com nomes,
  3D OpenFreeMap Liberty + MapLibre GL com prédios e câmera inclinada.
- **Instalável**: manifesto + service worker; botão “⬇ Instalar aplicativo” quando o
  navegador oferece a instalação.

## Fontes de dados (tudo aberto/autorizado)

| Recurso | Fonte |
|---|---|
| Mapa, pontos comerciais e obstáculos da via | OpenStreetMap (Overpass) — © OpenStreetMap contributors |
| Busca de endereços | Nominatim (OpenStreetMap) |
| Rota | OSRM público |
| Satélite | Esri World Imagery |
| 3D | OpenFreeMap / OpenMapTiles |

Nenhum dado é copiado do Google ou do Waze. Pontos cadastrados no Google só entrariam
com chave oficial do Google Maps Platform (exige concluir faturamento/cartão) — não
ativado, por decisão de manter tudo gratuito por enquanto.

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
