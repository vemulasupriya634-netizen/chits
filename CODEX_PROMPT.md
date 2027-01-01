# Prompt for Codex

Build a complete, responsive chit fund management web application in this folder using React + Vite + Tailwind, Node.js + Express, and MongoDB + Mongoose. Keep the UI simple for a non-technical admin and use Indian Rupees throughout.

## Business rules

- There are three chit types: ₹50,000, ₹75,000, and ₹1,00,000.
- Each chit has exactly 15 slots and lasts 15 months. A person can hold multiple slots. For example, two slots in a ₹50,000 chit means paying ₹3,250 per slot, or ₹6,500 total each month, and that person may receive the scheduled payout in two different months.
- A member spreadsheet has `S.No`, `Member Name`, and `Phone Number`; an optional `Slots` column can specify multiple slots. Require exactly 15 total slots. Repeated identical name and phone rows combine as slots. Different names remain separate people even when they share a phone number. A person may be in different chits.
- Monthly `Amount` is what each member is expected to contribute. The monthly collection is `Amount × 15`. `Payment Amount` is what the winner receives. `PROFIT` is the host profit.
- Use the supplied original financial schedule as the sole source of scheduled values. Do not invent or estimate payout or profit values. Preserve each month exactly, including negative host profit values. Each of a member's slots can win once in the same chit cycle.
- Member payment balances carry forward: `net due = monthly amount + previous pending - previous advance`; `pending = max(0, net due - amount paid)`; `advance = max(0, amount paid - net due)`. Support partial and multiple transactions without overwriting payment history.
- Do not apply 1% interest. The workbook has no interest formula and the user explicitly instructed to follow the Excel values only.
- Scheduled host profit and actual cash surplus are different values. Keep the workbook's scheduled values unchanged.

## Supplied Excel schedule

Use the `new.xlsx` workbook at `C:\Users\vemul\OneDrive\Desktop\F A T H E R\new.xlsx`. It contains one sheet named `Sheet1` and 15 rows per chit type. Store the transcribed 15-row templates in MongoDB and load the matching type automatically when creating a chit. Preserve exact monthly `Amount`, `Payment Amount`, and `PROFIT`, plus the total monthly collection derived from 15 members. The existing implementation has already verified all 45 rows against the workbook; preserve that verification.

## Required features

- Secure single-admin login with bcrypt-hashed password, JWT auth, and protected routes.
- Dashboard for chit/member counts, expected and actual collections, pending and advance balances, payouts, actual cash surplus, recent transactions, and charts.
- Create chit workflow with default type amount, start date, 15-slot Excel import, validation, preview of the locked workbook schedule, and confirmation.
- Member directory, member profiles, payment history, and printable receipts.
- Monthly collection page with payment date and Cash/UPI/Bank Transfer modes; show due, prior balance, paid, pending, and advance per member.
- Monthly winner/payout workflow with scheduled payout, actual amount, payout date/mode, confirmation, and repeat-winner protection.
- Chit detail page with the full 15-month schedule, collection history, winners, members, and financial values.
- Reports with chit/date filters and Excel/PDF export.
- Mongoose models for Admin, Member, Chit, ChitMember, MonthlyRecord, Payment, Payout, AuditLog, and FinancialSchedule. Use integer rupees and indexes for important keys.
- Audit financial corrections and use MongoDB transactions when supported.
- Add `.env.example`, setup documentation, calculation tests, and verify the create-to-collection-to-payout workflow against a development MongoDB database.

Keep the existing design consistent: white background, navy blue and green accents, responsive sidebar navigation, readable tables, loading states, errors, and success feedback. Do not leave buttons disconnected from working actions.
