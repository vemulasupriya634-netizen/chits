# Chits — Chit Fund Management

A responsive MERN application for managing 15-slot, 15-month chit cycles. One person may hold multiple slots, which multiply the monthly contribution and give that person a payout in a different month for each slot. It tracks member payments as immutable transactions, derives carry-forward pending and advance balances, and keeps scheduled profit separate from actual cash surplus.

## Requirements

- Node.js 20 or later and npm
- MongoDB 6+ (local or hosted Atlas cluster)

## Setup

1. Copy `.env.example` to `.env` in this directory.
2. Set `MONGODB_URI`, a long random `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
3. Install packages and start both apps:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
npm run dev
```

Open http://localhost:5173 and sign in with the admin credentials from `.env`. The server listens on port 5000. On first start it creates the one admin account from the environment values. It will not reset an existing password on later starts.

For a production client build, run `npm run build`; to run the API, use `npm start`. Serve the generated `frontend/dist` directory from a static host configured to proxy `/api` requests to the server. Set `CLIENT_ORIGIN` to the exact browser origin.

## Deploy on Render

Deploy this repository as two Render services. First create a **Web Service** for the backend with root directory `backend`, build command `npm install`, start command `npm start`, and health check path `/api/health`. Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CLIENT_ORIGIN` in the service's Environment settings. Render supplies `PORT`. Use the same admin email and password already stored in MongoDB, or choose a new email for a new database account; the server does not change an existing account's password on startup.

Next create a **Static Site** for the frontend with root directory `frontend`, build command `npm install && npm run build`, and publish directory `dist`. Set `VITE_API_URL` to `https://<backend-service>.onrender.com/api`. Add a rewrite rule with source `/*`, destination `/index.html`, and action `Rewrite` for React Router paths. After the frontend URL is available, set the backend's `CLIENT_ORIGIN` to that exact URL and redeploy the backend. In MongoDB Atlas, allow connections from the backend service's outbound IP ranges for its Render region.

Keep the Atlas URI, JWT secret, and admin password in Render environment settings; do not put them in GitHub or the frontend's environment variables.

## Create a chit

Upload an Excel or CSV file whose first worksheet contains `S.No`, `Member Name`, and `Phone Number`; an optional `Slots` column can state a person's slot count. Exactly 15 chit slots are required. Repeated rows with the same normalized name and phone are grouped as extra slots. Different names remain separate people even when they share a phone number. A person with two slots pays twice the per-slot amount each month and may win in two different months, once per slot.

Default contributions are ₹3,250, ₹4,875, and ₹6,500 for the ₹50,000, ₹75,000, and ₹1,00,000 chit types. The exact 15-row schedule from `new.xlsx` is transcribed into MongoDB's `FinancialSchedule` collection on first server startup. Creation loads that schedule by chit type and snapshots its 15 rows into the new chit and monthly records. Scheduled amounts are kept as provided by the workbook. Workbook host profit is preserved exactly, including negative values in later months. The workbook has no separate interest column; no 1% interest is applied.

## Financial behavior

- Amounts are integer rupees. Payments can be made in partial or multiple transactions within a month.
- For each person and month, due is `(per-slot contribution × slots) + prior pending - prior advance`. The current pending or advance is recalculated from the full payment history.
- Payment transactions are retained independently. Incorrect entries are corrected through the audited correction endpoint rather than deleted.
- Actual collection is the sum of payment transactions for that chit and month. Scheduled payout/profit and actual cash surplus are separate values.
- The original workbook's `Amount` is each slot's monthly amount; `Payment Amount` is the scheduled winner payout; `PROFIT` is the host profit. The monthly total collection equals `Amount × 15`.
- Winner payout is confirmed explicitly; each slot can win once, so a person with two slots may win in two different months.
- Every important payment correction, chit creation, and payout is written to `AuditLog`.

## API overview

All routes other than `POST /api/auth/login` and health check require `Authorization: Bearer <JWT>`.

- `GET /api/dashboard`
- `GET /api/schedules`; `GET /api/schedules/:type`
- `GET, POST /api/chits`; `GET /api/chits/:id`
- `POST /api/members/import`; `GET /api/members`; `GET /api/members/:id`
- `GET /api/collections/:chit/:month`
- `POST /api/payments`; `PUT /api/payments/:id/correct`
- `PUT /api/payouts/:chit/:month`
- `GET /api/reports`; `GET /api/export/payments`

## Database collections

Admin, Member, Chit, ChitMember, MonthlyRecord, Payment, Payout, AuditLog, and FinancialSchedule use Mongoose references and unique/indexed transaction and cycle keys. Payment and payout writes use MongoDB sessions and transactions automatically on replica set or sharded deployments. Standalone MongoDB uses sequential writes because it does not support multi-document transactions.

## Notes

Reports can be printed or saved as PDF from the browser; Excel export currently covers payment transactions. The project does not include fake production records. Create a dedicated development database and admin to exercise the workflow without mixing sample data into the business database.
