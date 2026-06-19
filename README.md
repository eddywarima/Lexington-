# Lexington Hotel Narok Platform

React web and Expo React Native starter system for direct hotel bookings, room operations, payments, CRM, reviews, notifications, reporting, multilingual content, multicurrency pricing, and security controls.

## Apps

- `apps/web`: responsive React admin and guest booking experience.
- `apps/mobile`: Expo React Native companion for guests and staff.
- `packages/shared`: shared room, pricing, CRM, reporting, translation, and payment models.
- `database/schema.sql`: PostgreSQL schema for the production backend.
- `docs/research.md`: research findings and assumptions for Lexington Hotel Narok.
- `docs/architecture.md`: product architecture and implementation roadmap.

## Run Locally

PowerShell may block `npm.ps1`; use `npm.cmd` on Windows:

```powershell
npm.cmd install
npm.cmd run dev:web
```

For mobile:

```powershell
npm.cmd run dev:mobile
```

## Current Scope

This is the first working product shell with mock operational data. Replace the starter data in `packages/shared/src/data.ts` with verified Lexington inventory, rates, tax rules, policies, contacts, photos, payment credentials, and notification templates before production launch.
