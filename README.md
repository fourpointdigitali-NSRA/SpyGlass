
# Spyglass AI 2.0

**Business intelligence. Competitive intelligence. Better decisions.**

Spyglass AI is a business intelligence SaaS platform designed to help businesses understand competitors, discover opportunities and make smarter strategic decisions.

## Current Features

- Responsive application interface
- Business intelligence dashboard
- Competitor research workspace
- Research and insights interface
- Reports and opportunities sections
- Settings interface
- Netlify serverless function foundation
- API status endpoint
- Health monitoring endpoint

## Technology

- HTML5
- CSS3
- JavaScript ES Modules
- Node.js 20+
- Netlify Functions

## Project Structure

```text
SpyGlass/
├── README.md
├── app.js
├── index.html
├── netlify.toml
├── package.json
├── styles.css
└── netlify/
    └── functions/
        ├── api.mjs
        └── health.mjs
```

## Local Development

Requirements:
- Node.js 20 or later
- npm

Install dependencies:

```bash
npm install
```

Check the serverless function syntax:

```bash
npm run build
```

Start local Netlify development:

```bash
npm run dev
```

## API Endpoints

| Endpoint | Purpose |
|---|---|
| `/api/status` | API configuration status |
| `/health` | Basic service health check |

## Architecture and Security

Spyglass is being developed with a workspace-based architecture.

The intended access model includes:

- Four dedicated founder seats.
- Separate customer organisations.
- Isolated customer workspaces.
- Server-side permission checks.
- Secure handling of AI provider credentials.

Never expose private API keys or database credentials in frontend JavaScript.

## Integrations

Planned integrations include:

- AI provider services
- Database and persistent storage
- Authentication
- Subscription and billing services
- Business research data providers

These integrations must be implemented and tested before being considered operational.

## Development Status

Spyglass AI 2.0 is currently a development foundation.

The interface and basic serverless endpoints are in place. Authentication, database persistence, real competitor research, AI-powered insights, billing and production security still need implementation and testing.

## Deployment

The project is configured for Netlify.

Build command:

```bash
npm run build
```

Publish directory:

```text
.
```

Functions directory:

```text
netlify/functions
```

Configure all private environment variables through the deployment platform, never in committed source files.
