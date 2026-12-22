# Spyglass AI 2.0

A fresh, modular foundation for a business intelligence SaaS product.

## Included in this fresh start
- Responsive marketing site and application shell
- Dashboard, competitor workspace, research, reports, opportunities and settings views
- Clear demo/sample data labels (no fake live metrics)
- Server-side Netlify Functions foundation
- Provider-agnostic AI configuration status endpoint
- Workspace-aware data model direction and founder access design notes
- Stripe integration placeholders only; no live billing is enabled

## Important status
This is a **development foundation**, not a production-ready SaaS yet. Authentication, database-backed customer isolation, AI calls, billing, email verification, password recovery, audit logging and security review must be completed and tested before public customer launch. The UI uses clearly marked local demo data until connected to real services.

## Local development
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run build`.
4. For Netlify local functions, install Netlify CLI and run `npm run dev`.

## Netlify setup
- Create a completely new Netlify site connected to the new GitHub repository.
- Build command: `npm run build`
- Publish directory: `public`
- Functions directory: `netlify/functions`
- Configure secrets in Netlify environment variables only.

## Founder and customer workspace model
The intended model is:
- One founder organisation with exactly four founder seats and full access.
- Each paying customer organisation gets its own isolated workspace and subscription.
- Founder seat limits must never be applied globally to customer workspaces.
- Every server-side read/write must be scoped by authenticated workspace ID.
- Do not rely on client-provided workspace IDs for authorization.

## Payments
Stripe is not active. Before enabling live charges, the account ownership and legal representative arrangements must be completed by an eligible adult. Store Stripe secrets only in Netlify environment variables. Implement and verify signed webhooks, subscription status enforcement, customer portal and cancellation flows before accepting payments.

## AI
No AI provider is connected by default. Configure a server-side provider adapter and test it before showing generated analysis. Never expose provider keys in browser code.

## Before public launch
- Implement and test secure authentication, sessions, invitation flows and workspace isolation.
- Add email verification, password reset, rate limiting and abuse controls.
- Add database migrations, backups, audit logs and monitoring.
- Add privacy policy, terms, data retention/deletion processes and customer support.
- Complete independent security review and end-to-end tests.
