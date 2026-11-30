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

## Deploy: Cloudflare
Projektet ligger i undermappen `portfolio/`. Derfor **skal** root directory sættes, ellers serverer Cloudflare den rå kildekode og fejler med `Failed to resolve module specifier "vue"`.

**Workers-flow** (Workers & Pages → Create → Import a repository). `wrangler.jsonc` peger på `dist/` og slår SPA-fallback til.

| Indstilling | Værdi |
|---|---|
| Root directory (Path) | `portfolio` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

**Pages-flow** (Create → Pages → Connect to Git):

| Indstilling | Værdi |
|---|---|
| Framework preset | Vue (eller None) |
| Root directory | `portfolio` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Env var | `NODE_VERSION=22` |

Hvert push til `main` deployer automatisk. Security- og cache-headers ligger i `public/_headers`.
