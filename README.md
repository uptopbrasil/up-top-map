# Up Top Map — aplicativo separado

Tela simples da Up Top para abrir o **Google Maps livre oficial**.

- Logo Up Top Map e campo de destino opcional.
- Botão grande **“Abrir Google Maps”**:
  - sem destino, abre a localização atual;
  - com destino, abre a rota de carro a partir da localização atual, quando permitida.
- Vínculo discreto para abrir o **Up Top Corridas**, levando destino/localização por link.
- Livre para todos os públicos: **sem login, sem senha e sem cadastro**.
- Sem mapa próprio, sem configurações, sem chave de API, sem cópia de dados e sem pagamento.
  O Google Maps abre pela URL oficial pública somente quando a pessoa toca no botão.

## Como testar localmente

Na pasta `up-top-map`:

```bash
python3 -m http.server 8765
node test/test.js
```

Abra `http://localhost:8765/`. Localização e instalação de PWA exigem `localhost` ou HTTPS.
