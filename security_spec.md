# Security Specification — Biology MD Ekramul Islam Portfolio & Admin System

## 1. Data Invariants
1. **Admin-Only Portfolio Mutations**: Only verified Administrators (`request.auth != null && request.auth.token.email_verified == true` and email matches `ekramul27002076@gmail.com` or `/admins/{uid}`) may create, update, or delete `portfolio_public`, `education`, `achievements`, `projects`, `moments`, `lifestyle_items`, and `admins`.
2. **Public Visibility & Non-Leakage**: Public visitors may read `portfolio_public`, `education`, `achievements`, `projects`, `moments`, and `lifestyle_items`, but MUST NEVER read or list `messages`, `appointments`, or `admins`.
3. **Immutable Submission Initial State**: Public visitors creating `messages` must set `status == 'new'`, and creating `appointments` must set `status == 'pending'`, with `createdAt == request.time` and `updatedAt == request.time`.
4. **No Shadow Fields**: Every document create and update strictly validates key allowlists (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update).
5. **Bounded Payloads & IDs**: Every document ID matches `^[a-zA-Z0-9_-]+$` (`<= 128` chars), and every string and array has explicit upper length bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Profile Overwrite**: Anonymous write to `/portfolio_public/profile` -> `PERMISSION_DENIED`.
2. **Non-Admin Signed-In Project Injection**: Signed-in non-admin Google user creates `/projects/hacked` -> `PERMISSION_DENIED`.
3. **Unverified Email Spoofing**: Signed-in user with `email_verified: false` attempts admin write -> `PERMISSION_DENIED`.
4. **Public Message Scraping (List)**: Unauthenticated or non-admin user runs `list` on `/messages` -> `PERMISSION_DENIED`.
5. **Public Appointment Reading (Get)**: Non-admin user runs `get` on `/appointments/apt1` -> `PERMISSION_DENIED`.
6. **Self-Assigned Admin Escalation**: Non-admin creates `/admins/{ownUid}` -> `PERMISSION_DENIED`.
7. **Message Status Tampering on Create**: Visitor creates `/messages/m1` with `status: 'replied'` instead of `'new'` -> `PERMISSION_DENIED`.
8. **Appointment Timestamp Spoofing**: Visitor creates `/appointments/a1` with backdated `createdAt` (`!== request.time`) -> `PERMISSION_DENIED`.
9. **Shadow Field Injection**: Visitor creates `/messages/m1` with extra ghost field `isVerified: true` -> `PERMISSION_DENIED`.
10. **Denial-of-Wallet Oversized Payload**: Visitor submits `/messages/m1` with 50,000-char `message` string -> `PERMISSION_DENIED`.
11. **Path ID Poisoning**: Attacker targets `/projects/a...1500chars` -> `PERMISSION_DENIED`.
12. **Immutable Timestamp Tampering**: Admin or caller updates `/messages/m1` changing `createdAt` -> `PERMISSION_DENIED`.
