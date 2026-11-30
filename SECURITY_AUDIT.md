# Security Audit Report — Sulaiman Polyclinic

**Target Application:** Sulaiman Polyclinic Web Platform (`sulaiman-polyclinic`)  
**Architecture:** Next.js 16 Static Export + Cloudflare Pages Functions + Cloudflare D1 (`EP_SQL`) & KV (`EP_KV`)  
**Audit Date:** 30 November 2026  

---

## 1. Executive Summary

A full-stack application and healthcare data-privacy security audit was performed across the static frontend, Cloudflare Pages Functions API endpoints, D1 SQL schema/queries, KV storage layer, and HTTP response headers. All automated security controls are verified via the `tests/security.test.ts` and `tests/default-pin.test.ts` suites.

---

## 2. Security Controls & Verification Matrix

| Category | Control Implemented | Location | Verification |
| :--- | :--- | :--- | :--- |
| **Transport Security** | `Strict-Transport-Security: max-age=31536000; includeSubDomains` | `public/_headers`, `functions/_lib/clinic-store.ts` | Verified in `tests/security.test.ts` |
| **Clickjacking Defense** | `X-Frame-Options: DENY` & CSP `frame-ancestors 'none'` | `public/_headers`, `functions/_lib/clinic-store.ts` | Verified in `tests/security.test.ts` |
| **XSS & Script Injection** | Strict CSP (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`), zero inline DOM event handlers (`onclick`, `onload`, etc.), `<` escaped in JSON-LD (`\u003c`) | `public/_headers`, `lib/structured-data.ts` | Verified across built HTML in `out/` by `tests/security.test.ts` and `tests/structured-data.test.ts` |
| **MIME Sniffing** | `X-Content-Type-Options: nosniff` on all static & API responses | `public/_headers`, `functions/_lib/clinic-store.ts` | Verified in `tests/security.test.ts` |
| **PDF Sandbox Isolation** | Lab report PDFs served with `Content-Security-Policy: default-src 'none'; sandbox` and never exposed at public URLs | `functions/api/report/view.ts`, `functions/api/report/media.ts` | Verified in `tests/security.test.ts` |
| **Password Hashing** | PBKDF2-HMAC-SHA256 (`100,000` iterations) with per-account cryptographic salt & constant-time comparison | `functions/_lib/staff-auth.ts` | Verified in `tests/clinic-records.test.ts` |
| **Session Management** | HMAC-SHA256 signed `HttpOnly; Secure; SameSite=Strict` cookies bound to `session_version` (instant invalidation on password/role change) | `functions/_lib/staff-auth.ts`, `functions/_lib/clinic-store.ts` | Verified in `tests/security.test.ts` & `tests/clinic-records.test.ts` |
| **No Default Credentials** | Zero hardcoded/default admin PIN on deployed origins; `SESSION_SECRET === ADMIN_PIN` misconfiguration guard | `functions/_lib/clinic-store.ts`, `lib/appointments.ts` | Verified in `tests/default-pin.test.ts` & `tests/security.test.ts` |
| **CSRF Protection** | Strict `Origin` / `Sec-Fetch-Site` validation rejecting cross-origin `POST`, `PUT`, `PATCH`, `DELETE` requests with `403 Forbidden` | `functions/_lib/rate-limit.ts`, `functions/_lib/http.ts`, `functions/api/book.ts` | Verified across all mutating endpoints in `tests/security.test.ts` |
| **Brute-Force & Spam Rate Limiting** | Per-IP sliding-window rate limiter returning `429 Too Many Requests` + `Retry-After` on auth (`8/10m`), booking (`12/10m`), phone lookup (`20/10m`), cancellation (`10/10m`), and report access (`15/10m`) | `functions/_lib/rate-limit.ts` | Verified in `tests/security.test.ts` |
| **KV Exhaustion / DoS Guard** | Forged or unauthenticated cookies perform **zero** KV writes during session or media validation | `functions/_lib/clinic-store.ts` | Verified with counting KV mock in `tests/security.test.ts` |
| **SQL Injection Prevention** | 100% parameterized D1 prepared statements (`?1, ?2, ...`) with zero string interpolation of user input | `functions/_lib/db.ts`, `functions/_lib/patients.ts`, `functions/_lib/notify.ts` | Verified via Node SQLite D1 harness in `tests/clinic-records.test.ts` |
| **Healthcare Data Minimization** | Public booking form collects only name, 10-digit mobile, optional locality, doctor, and slot — never medical symptoms or visit reason; `/api/live` strips all patient PII | `components/BookingForm.tsx`, `functions/api/live.ts`, `lib/messages.ts` | Verified in `tests/cloud-sync.test.ts` & `tests/booking-api.test.ts` |
| **Lab Report Access Control** | Tokens stored exclusively as SHA-256 hashes; requires verified mobile's last 4 digits; 30-day TTL; auto-locks after 8 failed attempts | `functions/api/report/view.ts`, `functions/_lib/notify.ts` | Verified in `tests/clinic-records.test.ts` |
| **Webhook Integrity** | Meta `X-Hub-Signature-256` HMAC verification and Twilio `X-Twilio-Signature` validation; reflected challenge served as `text/plain` with `nosniff` | `functions/api/whatsapp/webhook.ts`, `functions/api/whatsapp/twilio-status.ts` | Verified in `tests/security.test.ts` |

---

## 3. Production Deployment Security Checklist (Cloudflare)

Before going live on Cloudflare Pages:
1. Create a dedicated Cloudflare D1 database (`sulaiman-polyclinic-records`) and bind it as **`EP_SQL`** in Cloudflare Pages Settings -> Functions -> D1 database bindings.
2. Create a Cloudflare KV namespace and bind it as **`EP_KV`** for the real-time OPD queue and private lab PDF blobs (`pdf:*`).
3. Set strong runtime secrets in Cloudflare Pages Environment Variables (never commit secrets to Git):
   - `SESSION_SECRET`: 64+ character random cryptographic string (must differ from `ADMIN_PIN`).
   - `ADMIN_PIN`: Strong one-time setup secret used only until the Owner staff account is created at `/admin` (automatically disabled once the owner account exists).
   - Optional WhatsApp Cloud API secrets: `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN`.
4. Enable **Cloudflare Web Analytics** (cookie-free) and **Always Use HTTPS** in the Cloudflare zone SSL/TLS settings.
