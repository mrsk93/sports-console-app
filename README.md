# Buzzer Intelligence Console

Angular 21 standalone application for the Buzzer Intelligence sports console.

## Local workflow

```bash
npm install
npm start
```

The application opens at `http://localhost:4200` on the dashboard route. The
initial shell includes grouped navigation, responsive sidebar collapse, a
route-scoped search control, and placeholder destinations for later tasks.

Useful checks:

```bash
npm run check
npm run build:development
npm run build:production
```

## Deployment

The repository is configured for Vercel’s Angular build output. Connect the
GitHub repository to Vercel with `main` as the production branch; pull requests
can use Vercel preview deployments. No GitHub remote or Vercel project is
configured by this local workspace.

Environment-specific API values live in `src/environments`. Components should
consume the shared API configuration rather than embedding backend URLs.
