# WoodFlow

A workshop management SaaS concept for custom furniture makers.

## MVP preview

The first build includes a responsive dashboard, sample project pipeline, project creation form, and planned navigation for customers, materials, estimating, and finance.

> Current status: frontend prototype. Dashboard figures are sample data and are not connected to a database yet.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Roadmap

- [x] Responsive dashboard prototype
- [x] Add project interaction (local component state)
- [ ] Authentication and workspace accounts
- [ ] Supabase database and persistent projects
- [ ] Customer records and project stages
- [ ] Material inventory and board/edge-band calculator
- [ ] Quotes, expenses, and profit reporting
- [ ] Subscription plans and payment integration

## Important

Do not add API keys or secrets to the repository. Use environment variables and a private deployment configuration when backend services are connected.
