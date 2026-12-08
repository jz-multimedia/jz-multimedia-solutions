# JZ Studio Pro — Local Development

This repository currently contains the existing static-site redesign and a new application foundation under `apps/`.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Install dependencies

From the repository root:

```bash
npm install
```

## Run the web app and API together

```bash
npm run dev
```

- Web application: http://localhost:5173
- API health endpoint: http://localhost:4000/api/health

The Vite development server proxies `/api` requests to the local Fastify API.

## Run one workspace

```bash
npm run dev:web
npm run dev:api
```

## Build and type-check

```bash
npm run typecheck
npm run build
```

## Current foundation scope

- `apps/web`: React + TypeScript + Vite workspace shell.
- `apps/api`: Fastify + TypeScript API with a health-check route.
- Existing root-level redesign pages and the current Photo Studio are preserved.

## Important limitations

This is a development scaffold, not a production service. It does not yet include authentication, database connections, cloud media storage, billing, subscription entitlements, project APIs, production deployment configuration, or security hardening. Do not put real customer data or secrets into this scaffold.

The API health route confirms only that the local API process responds. It is not a security or production-readiness test.
