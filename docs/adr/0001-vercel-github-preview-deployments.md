# ADR 0001: Use GitHub with Vercel preview deployments

- Status: accepted
- Date: 2026-07-27

## Decision

Use a GitHub-integrated Vercel project with `main` as the production branch.
Pull requests use Vercel preview deployments. Feature branches remain short
lived and are merged through reviewed pull requests.

## Context

The repository’s workflow guidance protects the production branch and expects
reviewed changes. The console is an Angular application with a static build
output and client-side routes, so it needs a platform rewrite to serve
`index.html` for deep links.

## Consequences

- `vercel.json` documents the Angular build command, output directory, and SPA
  rewrite.
- GitHub and Vercel project creation, remote setup, secrets, and deployment
  remain operator actions outside this local workspace.
- A long-lived staging branch is deferred until the release workflow requires
  one.
