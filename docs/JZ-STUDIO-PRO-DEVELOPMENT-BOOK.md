# JZ Studio Pro — Development Book

**Started:** 8 December 2026  
**Target milestone:** 5 February 2027  
**Product direction:** Web-first creative SaaS; desktop application is a later phase.

This book is the project record. It explains what exists, what is planned, why decisions are made, how systems fit together, and what has and has not been tested. A feature must never be described as complete merely because its interface is visible.

## 1. Product goal

Build JZ Studio Pro as a polished, approachable browser-based creative workspace. The long-term product direction includes photo editing, video editing, vector/design tools, motion graphics, templates, split-screen layouts, effects, transitions, and an asset library.

The product is intended to be subscription-based. A permanent free tier has not been selected. Trial policy and subscription plans remain undecided.

The web application is the primary product. A downloadable desktop application is a later phase, not a requirement for the first web foundation.

## 2. Repository baseline — 8 December 2026

Repository: `jz-multimedia/jz-multimedia-solutions`

Relevant branches:
- `main`: existing public-site baseline; do not use as the active development branch.
- `development`: currently identical to `main` at the time of inspection.
- `redesign`: contains the JZ Studio Pro homepage and Photo Studio prototype.
- `jz-studio-pro-foundation`: working branch created from `redesign` for the next phase.

Pull request #1, “JZ Studio Pro — minimal platform redesign and Photo Studio”, remains open. It has not been merged or modified as part of this work.

The new working branch was created from `redesign`. No existing branch was overwritten.

### Existing work identified

The redesign includes a JZ Studio Pro homepage with six workspace areas: Photo Studio, Vector Studio, Video Studio, Motion Studio, AI Creative Studio, and Asset Library.

The Photo Studio is a browser-side editing prototype. The inspected implementation includes image import, canvas-based composition, adjustments, filters, rotation/flip, text and shape layers, layer controls, crop/export controls, project file open/save, local browser recovery, and image export. Some deeper editing functions require additional verification and quality testing.

### Known gaps

The original redesign was not a complete subscription-based web application. The following were not found in the inspected redesign files:
- User accounts and Google sign-in.
- A production backend API.
- Server-side project ownership and cloud project storage.
- Subscription billing and server-enforced entitlements.
- Server-enforced usage quotas.
- A production video editing/rendering engine.

The existing local project/recovery behavior is not the same as cloud account storage. A concept screen is not proof of a working media engine.

## 3. Product and architecture decisions

### Confirmed direction
1. Build the web application first.
2. Keep the desktop application for a later phase.
3. Preserve the existing Photo Studio work where practical.
4. Keep `main` untouched during this development phase.
5. Use original product terminology and interface design rather than copying competitor branding or exact control names.
6. Make the experience polished, friendly, and understandable.
7. Treat security, customer project privacy, and subscription enforcement as core requirements.
8. Maintain this development book as work progresses.

### Selected foundation stack — 8 December 2026

The user approved this starting stack:
- **Web frontend:** React + TypeScript + Vite.
- **Backend API:** Node.js + TypeScript + Fastify.
- **Database:** PostgreSQL remains a planned selection; it is not connected yet.
- **Private object storage:** provider not selected or connected.
- **Media processing workers:** planned for later video/export milestones.

This is a foundation choice, not a claim that hosting, authentication, database, storage, or billing have been configured.

### Why a backend is needed early

A browser can display the editor and perform local editing, but the server must make trusted decisions about who owns a project, whether an account is entitled to use a feature, and whether a usage limit has been reached. Hiding a button in the browser is not security: protected operations must be checked by the server.

Some editing can remain in the browser. Accounts, cloud ownership, billing state, and protected entitlements cannot safely rely only on browser code.

## 4. Foundation scaffold — 8 December 2026

A new application foundation was added alongside the existing redesign, without replacing the existing root pages or Photo Studio files.

### Files added

- `package.json`: npm workspace root and combined development/build/type-check scripts.
- `apps/web/package.json`: React web workspace.
- `apps/web/index.html`: Vite HTML entry.
- `apps/web/vite.config.ts`: Vite configuration and local `/api` proxy to port 4000.
- `apps/web/tsconfig.json`: strict TypeScript settings for the frontend.
- `apps/web/src/main.tsx`: React entry point.
- `apps/web/src/App.tsx`: initial JZ Studio Pro workspace shell and API status indicator.
- `apps/web/src/styles.css`: responsive visual styling for the starter shell.
- `apps/api/package.json`: Fastify API workspace.
- `apps/api/tsconfig.json`: strict TypeScript settings for the API.
- `apps/api/src/server.ts`: Fastify server with `GET /api/health`.
- `README-DEVELOPMENT.md`: local setup and current limitations.

### How the pieces fit together

The browser opens the React app served by Vite on port 5173. During local development, Vite forwards requests under `/api` to the Fastify server on port 4000. The API health route returns a small JSON response so the frontend can show whether the API process is reachable.

The workspace root uses npm workspaces so both applications share one dependency installation. The `dev` script starts both processes together.

### Current status

- **Implemented:** initial React/Vite web shell.
- **Implemented:** Fastify API bootstrap and health endpoint.
- **Implemented:** local development scripts and setup guide.
- **Not yet tested:** dependency installation, TypeScript checks, browser rendering, and end-to-end API proxy behavior. These require running the project in a Node.js environment; no successful test run is recorded in this milestone.
- **Not implemented:** login, Google authentication, database, cloud storage, project persistence, billing, subscription entitlements, usage limits, production deployment, or media processing.

The new shell is a development starting point, not a production service. Do not store real customer data or secrets in it.

## 5. Delivery stages

1. **Foundation and architecture:** protect the redesign, document the baseline, choose the stack, and scaffold the application.
2. **Accounts and security:** authentication, sessions, authorization, and account lifecycle.
3. **Projects and storage:** project data model, private media storage, ownership checks, recovery, and backups.
4. **Photo Studio integration:** preserve and improve the existing editor, connect cloud projects, and test editing workflows.
5. **Video foundation:** timeline data model, playback/editing foundations, and a real export pipeline.
6. **Creative features:** templates, split-screen presets, effects, transitions, and motion tools.
7. **Subscriptions and limits:** plans, billing integration, webhook verification, entitlements, and server-side quotas.
8. **Quality and launch preparation:** browser/device testing, accessibility, performance, security review, backups, and operational checks.

The 5 February 2027 target is ambitious. The realistic target should be a dependable MVP with a secure web foundation and a small number of genuinely working core workflows, not full parity with mature creative suites.

## 6. Status vocabulary

Use these terms consistently:
- **Planned:** defined as a goal, not implemented.
- **Designed:** a proposed or completed design exists.
- **Implemented:** code exists for the function.
- **Tested:** the behavior has been exercised with recorded results.
- **Production-ready:** tested, secured, monitored, and operationally prepared for real customers.

Do not upgrade a status without evidence.

## 7. Next checklist

- [x] Inspect the existing repository branches and open PR.
- [x] Create a dedicated working branch from `redesign`.
- [x] Record the repository baseline in this book.
- [x] Select the initial frontend/backend stack.
- [x] Add the initial web and API workspace scaffold.
- [x] Add local development instructions.
- [ ] Install dependencies and run the first build/type-check in a Node.js environment.
- [ ] Add automated tests and CI checks.
- [ ] Review the full existing Photo Studio integration boundary.
- [ ] Design authentication, account, project, and entitlement data boundaries before implementing protected features.

## 8. Change log

### 8 December 2026 — Project foundation started
- Rechecked repository branches and PR #1.
- Found that `development` is identical to `main`; `redesign` contains the newer product work.
- Created `jz-studio-pro-foundation` from `redesign`.
- Left `main`, `development`, `redesign`, and PR #1 unchanged.
- Added this development book.
- Added the React + TypeScript + Vite frontend workspace and Fastify + TypeScript API workspace.
- Added a starter workspace screen, API health endpoint, npm workspace scripts, and development setup guide.
- No dependency installation or runtime test has yet been performed; scaffold status is implemented but untested.
