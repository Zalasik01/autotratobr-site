# AutoTratoBR - site de divulgação

Landing page estática (HTML + CSS + JS vanilla, sem build) do jogo AutoTratoBR.
Jogo: https://autotratobr.nicolas-zalasik.workers.dev

- Conteúdo em `public/` (`index.html`, `styles.css`, `app.js`, `favicon.svg`, `og.svg`).
- Worker `autotratobr-site` só com static assets (`wrangler.jsonc`).
- Validar: `npx wrangler deploy --dry-run`. Publicar: `npx wrangler deploy`.
