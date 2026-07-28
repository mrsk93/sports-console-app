# Buzzer Intelligence Console

Angular 21 standalone application for the Buzzer Intelligence sports console.

## Current shell

The application opens at `http://localhost:4200` on the dashboard route. The
shared console shell currently includes:

- A Figma-aligned dark theme using the Buzzer color tokens and Poppins/Inter
  typography declarations.
- A responsive collapsible sidebar with vertically scrollable primary
  navigation and a fixed user account section.
- Collapsible navigation groups: Match Management, Publishing, Finance, and
  System.
- SVG assets under `src/assets/icons` and branding assets under
  `src/assets/branding`.
- Placeholder routes for every navigation item. Each placeholder body currently
  displays `Placeholder Text`.

## Local workflow

```bash
npm install
npm start
```

The development server runs with Angular's development configuration. Its API
boundary intentionally points to the production backend:
`https://buzzer-game-moderation-backend.vercel.app/api`.

Useful checks:

```bash
npm run check
npm run build:development
npm run build:production
```

`npm run check` runs linting, formatting validation, API-boundary verification,
the unit tests, and a production build.

## API configuration

API settings are centralized in `src/environments` and exposed to application
code through `src/app/core/api/api-config.ts`. Both development and production
builds use the production API endpoint and the `/api` prefix. Components and
services should consume `apiConfig` rather than embedding backend URLs.

## Deployment

The repository is configured for Vercel’s Angular build output. The production
build command is `npm run build:production`; its output is written to
`dist/sports-console-app`. The GitHub repository is
`https://github.com/mrsk93/sports-console-app.git`.

## Project conventions

Follow `docs/DEVELOPER_GUIDE.md` for Angular architecture, directory
organization, SCSS conventions, SVG icon naming, API boundaries, and
Conventional Commit messages.
