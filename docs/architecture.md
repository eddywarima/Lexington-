# System Architecture

## Product Modules

1. Direct booking engine: date search, occupancy checks, rate plans, booking summary, deposit calculation, channel attribution.
2. Payment gateway integration: M-Pesa, Pesapal/card, bank transfer, and cash placeholders with provider references and PCI-safe token fields.
3. Room management: room types, physical rooms, housekeeping states, maintenance states, out-of-service tracking.
4. CRM: guest profiles, segments, preferences, consent flags, notes, lead status, repeat-stay tracking.
5. Multilingual and multicurrency: shared translation dictionary and KES-first currency conversion.
6. Responsive web: guest booking flow, admin dashboard, reports, CRM, reviews, security checklist.
7. Mobile app: Expo companion app for booking search, room status, CRM highlights, and operations overview.
8. Reviews: testimonials, moderation state, source channel, rating capture.
9. Notifications: event templates for email, SMS, WhatsApp, payment, and staff tasks.
10. Security: role-based access, audit logs, consent tracking, provider-tokenized payments, and PCI DSS guardrails.

## Recommended Backend Roadmap

- API: Node.js/NestJS or Fastify with PostgreSQL.
- Auth: role-based access with MFA for admins and managers.
- Payments: use Pesapal for cards and M-Pesa aggregation, or direct Safaricom Daraja STK Push for M-Pesa.
- Messaging: Africa's Talking for Kenya SMS, plus email provider such as SendGrid, Mailgun, or AWS SES.
- Data protection: register and manage Lexington as a data controller or processor where applicable, record consent, and maintain retention policies.
- Hosting: HTTPS-only deployment behind a WAF/CDN, managed database backups, and separate staging/production environments.

## Shared Data Flow

Guest or staff client -> Booking API -> Availability and rate engine -> Payment provider -> Notification queue -> CRM timeline -> Reporting snapshots.

Card data should never touch Lexington servers. Store only provider transaction IDs, masked references, tokens, payment status, and reconciliation metadata.
