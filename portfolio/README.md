# Portfolio: Valdemar

Personlig portfolio bygget med **Vue 3 + Vite**, Vue Router og SCSS.

## Indhold
- Forside: hero, om mig og stack, udvalgte cases, arbejdsform, WordPress-klientarbejde og kontakt
- `/cases/premio`: udvidet case om praktikken på OUH / PREMIO COLLAB (proces, brugerinddragelse, WCAG, arkitektur og WebGPU-benchmark af AI-modeller)

## Udvikling
```sh
npm install
npm run dev       # dev-server
npm run build     # produktionsbuild til dist/
npm run preview   # serve dist/ lokalt
```

## Deploy: Cloudflare Pages
Forbind GitHub-repoet i Cloudflare-dashboardet (Workers & Pages → Create → Pages → Connect to Git):

| Indstilling | Værdi |
|---|---|
| Production branch | `main` |
| Root directory | `portfolio` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Env var | `NODE_VERSION=22` |

Hvert push til `main` deployer automatisk. Security- og cache-headers ligger i `public/_headers`. SPA-routing virker uden ekstra opsætning, fordi Pages falder tilbage til `index.html`, når der ikke findes en `404.html`.
