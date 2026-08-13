# Govind Events

Temple event registration built with Next.js, PostgreSQL/Prisma, UPI payment screenshots, AI-assisted extraction, staff review, secure QR tickets, and check-in.

## Current foundation

- Public event list, event detail, one-person registration, and dynamic UPI QR flow
- Staff dashboard, ticket lookup entry point, and check-in interface
- Production-oriented Prisma schema with payment attempts, signed tickets, review history, and check-in audit records
- Ticket HMAC utilities and UPI URI construction

The screens intentionally use demo events until PostgreSQL is configured. A payment screenshot is **never** enough proof on its own: the AI extracts evidence, and anything uncertain, duplicate, or mismatched goes to staff review.

## Run locally

1. Copy `.env.example` to `.env` and set `DATABASE_URL` and `TICKET_HMAC_SECRET`.
2. Create a PostgreSQL database, then run `npm run db:migrate` and `npm run db:generate`.
3. Run `npm run dev`, then open `http://localhost:3000`.

## Next implementation slice

1. Add Prisma client, event seed data, and API routes with conditional capacity reservations.
2. Add private object-storage uploads, SHA-256 duplicate detection, and Gemini structured extraction.
3. Build staff approval/rejection controls and ticket email delivery.
4. Add email-link authentication, QR camera scanning, rate limits, and the expiry job.

## Payment safety rule

The server decides the verdict, not Gemini. It compares the extracted amount and transaction ID/reference against the registration, prevents duplicate screenshot/UTR use, and keeps every decision in `VerificationLog`.
