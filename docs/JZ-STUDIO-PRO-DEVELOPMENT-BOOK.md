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
- `jz-studio-pro-foundation`: new working branch created from `redesign` for the next phase.

Pull request #1, “JZ Studio Pro — minimal platform redesign and Photo Studio”, remains open. It has not been merged or modified as part of this work.

The new working branch was created from `redesign`. No existing branch was overwritten.

### Existing work identified

The redesign includes a JZ Studio Pro homepage with six workspace areas: Photo Studio, Vector Studio, Video Studio, Motion Studio, AI Creative Studio, and Asset Library.

The Photo Studio is a browser-side editing prototype. The inspected implementation includes image import, canvas-based composition, adjustments, filters, rotation/flip, text and shape layers, layer controls, crop/export controls, project file open/save, local browser recovery, and image export. Some deeper editing functions require additional verification and quality testing.

### Known gaps

The current redesign is not yet a complete subscription-based web application. The following were not found in the inspected redesign files:
- User accounts and Google sign-in.
- A production backend API.
- Server-side project ownership and cloud project storage.
- Subscription billing and server-enforced entitlements.
- Server-enforced usage quotas.
- A production video editing/rendering engine.

The existing local project/recovery behavior is not the same as cloud account storage. A concept screen is not proof of a working media engine.

The PR description also records that full browser/device QA has not yet been completed and automated checks are not configured for the PR head.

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

### Architecture proposal — not yet locked

A sensible target architecture is:

- **Frontend:** a modern component-based web application, with TypeScript.
- **Backend/API:** server-side application responsible for authentication, authorization, projects, billing state, quotas, and protected operations.
- **Database:** relational storage for users, projects, plans, entitlements, and application metadata.
- **Private object storage:** customer media and project assets, accessed through authorized short-lived links.
- **Background processing:** worker processes and a job queue for expensive exports and media processing.
- **Billing provider:** subscription checkout and verified payment webhooks.
- **Monitoring and security:** audit logs, rate limits, backups, error monitoring, upload validation, and security testing.

The exact framework, hosting provider, database, storage provider, authentication provider, and billing provider must be selected before implementation. The list above is a proposal, not a claim that these services have been configured.

### Why a backend is needed early

A browser can display the editor and perform local editing, but the server must make trusted decisions about who owns a project, whether an account is entitled to use a feature, and whether a usage limit has been reached. Hiding a button in the browser is not security: protected operations must be checked by the server.

Some editing can remain in the browser. Accounts, cloud ownership, billing state, and protected entitlements cannot safely rely only on browser code.

## 4. Delivery stages

1. **Foundation and architecture:** protect the redesign, document the baseline, choose the stack, and scaffold the application.
2. **Accounts and security:** authentication, sessions, authorization, and account lifecycle.
3. **Projects and storage:** project data model, private media storage, ownership checks, recovery, and backups.
4. **Photo Studio integration:** preserve and improve the existing editor, connect cloud projects, and test editing workflows.
5. **Video foundation:** timeline data model, playback/editing foundations, and a real export pipeline.
6. **Creative features:** templates, split-screen presets, effects, transitions, and motion tools.
7. **Subscriptions and limits:** plans, billing integration, webhook verification, entitlements, and server-side quotas.
8. **Quality and launch preparation:** browser/device testing, accessibility, performance, security review, backups, and operational checks.

The 5 February 2027 target is ambitious. The realistic target should be a dependable MVP with a secure web foundation and a small number of genuinely working core workflows, not full parity with mature creative suites.

## 5. Status vocabulary

Use these terms consistently:
- **Planned:** defined as a goal, not implemented.
- **Designed:** a proposed or completed design exists.
- **Implemented:** code exists for the function.
- **Tested:** the behavior has been exercised with recorded results.
- **Production-ready:** tested, secured, monitored, and operationally prepared for real customers.

Do not upgrade a status without evidence.

## 6. First milestone checklist

- [x] Inspect the existing repository branches and open PR.
- [x] Confirm the redesign branch is ahead of the older development baseline.
- [x] Create a dedicated working branch from `redesign`.
- [x] Record the baseline and initial architecture proposal in this book.
- [ ] Review the complete redesign file tree and dependencies.
- [ ] Select and document the frontend/backend stack.
- [ ] Define the first application folder structure and API boundaries.
- [ ] Scaffold the application without deleting the existing Photo Studio.
- [ ] Add repeatable local development and build instructions.
- [ ] Add automated checks and a basic test strategy.

## 7. Change log

### 8 December 2026 — Project foundation started
- Rechecked repository branches and PR #1.
- Found that `development` is identical to `main`; `redesign` contains the newer product work.
- Created `jz-studio-pro-foundation` from `redesign`.
- Left `main`, `development`, `redesign`, and PR #1 unchanged.
- Added this development book.
- No application runtime code has been changed in this milestone.
