# JZ Multimedia Platform Build Plan

## Current state

The `redesign` branch contains the redesigned public homepage and a browser-based Creative Studio workspace preview. The workspace navigation and screen layouts are present, but generation actions are still preview-only.

The current project is a static HTML/CSS/JavaScript website. There is no `package.json`, application server, authentication service, database configuration, or generation worker in this branch yet. A real customer account and saved-project system therefore needs a backend; it cannot be made secure by adding browser-only code.

## Product goal

Build JZ Multimedia as a customer-facing creative platform with:
- Customer registration, sign-in, and account recovery.
- Private customer projects and saved drafts.
- Separate workspaces for animation, AI video, voice, and explainers.
- Secure server-side connections to generation providers.
- Export history and downloadable finished videos.
- Paid plans or credits, with payment verification handled on the server.
- Admin controls for usage, support, and service health.

## Recommended foundation (proposal, not activated)

Use Supabase for managed authentication, Postgres database, and file storage as the initial platform foundation. Keep all privileged keys on the server; never place service-role keys or AI provider secrets in public website JavaScript.

Use a separate server-side API and background job worker for media generation. Long-running video jobs should be queued, tracked, retried safely, and stored in private object storage before a customer receives a download link.

Evaluate an India-compatible payment provider (for example, Razorpay) only after the account, credit, refund, and webhook flows are designed. No paid service, subscription, or API usage should be activated without the owner's explicit approval.

## Delivery stages

1. **Foundation and safety:** confirm hosting/deployment setup, select backend, define data model, and establish development/staging secrets.
2. **Accounts and projects:** sign-up/sign-in, customer profile, private project list, create/rename/delete project, and autosaved drafts.
3. **Studio workflows:** connect each workspace to a real job API one capability at a time; show progress, errors, and completed outputs.
4. **Exports and storage:** private output storage, secure expiring download links, and export history.
5. **Payments and plans:** plans/credits, server-verified payment webhooks, usage limits, receipts, and refunds.
6. **Launch readiness:** privacy/terms review, abuse controls, monitoring, backups, and production deployment.

## Decisions that require owner approval

- Backend provider and account ownership.
- Hosting and any paid infrastructure.
- AI generation providers and per-use costs.
- Payment provider, pricing, plans, and credit amounts.
- Public launch and merging changes into the live branch.

## Working rule

All implementation changes stay on the `redesign` branch and are reviewed in a pull request. Do not merge into `main`, change the live site, create paid subscriptions, or enable paid API usage without explicit approval.
