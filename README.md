# DROP FLOW 3.0

A new multi-user platform for managing a clothing dropshipping business, orders, costs, and actual profit.

## Direction

DROP FLOW 3.0 is a new application architecture, not a visual patch over V2.

- Frontend: existing HTML/CSS/JavaScript can be migrated gradually.
- API: Node.js + Express.
- Database: PostgreSQL + Prisma.
- Authentication: password hashing and signed access tokens.
- Avito: OAuth/API integration is a separate module and will be enabled only after confirming the account's API permissions.

## Current foundation

- API health endpoint: `GET /api/health`
- Authentication: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Initial relational data model for users, Avito accounts, products, listings, orders, order items, expenses, transactions, and sync logs.

## Local setup

1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and set a unique `JWT_SECRET` (at least 32 characters).
3. Install dependencies: `npm install`.
4. Generate Prisma client: `npm run db:generate`.
5. Create the first database migration: `npm run db:migrate`.
6. Start the API: `npm run dev`.

The API listens on port 3000 by default.

## Important financial rules

- A product and an Avito listing are separate records: one product may have several listings.
- Each order item stores a purchase-cost snapshot so later supplier price edits do not rewrite historical profit.
- Order amount, platform fees, delivery costs, and actual payout are stored separately.
- Cancelled, returned, and disputed orders must not be counted as completed profit.

## Avito integration status

Not connected yet. No credentials or access tokens are stored in the repository. The next integration step is to verify the available Avito API scopes and order-management access for the seller account, then implement OAuth with encrypted token storage and background synchronization.

## Branch

This work is being developed on `v3-foundation`; the V2 main branch remains unchanged.