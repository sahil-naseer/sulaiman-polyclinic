<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/header-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset=".github/readme/header-light.svg" />
  <img src=".github/readme/header-light.svg" width="100%" alt="Sulaiman Polyclinic: Specialists, services and pharmacy, Nawabazar, Srinagar." />
</picture>

<p align="center">
  <img src="public/photos/storefront-modern.jpg" width="100%" alt="Sulaiman Polyclinic — Chemists &amp; Druggists, Nawabazar, Srinagar" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_16-0B3B8C?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-0B3B8C?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-0B3B8C?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Cloudflare_Pages-059669?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Pages" />
  <img src="https://img.shields.io/badge/Cloudflare_D1_%26_KV-059669?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare D1 and KV" />
  <img src="https://img.shields.io/badge/Security_Audited-059669?style=flat-square" alt="Security Audited" />
</p>

# Sulaiman Polyclinic (`Chemists & Druggists`)

Official web platform, super-specialty OPD booking system, clinical virtual tour, and staff/lab management console for **Sulaiman Polyclinic (Suliman Polyclinic — Chemists & Druggists)** at **Shah Mohalla, Nawabazar, Near Superspeciality Hospital, Srinagar, J&K 190002**.

## Clinical Wings & Panel of Specialists

- **Dermatology, Aesthetic Care & Laser Suite** — **Dr. Peerzada Sajad** (`MD DVL`)
- **Neurosurgery & Spine Clinic** — **Dr. Syed Shafiq Alam** (`MBBS, MS, MCh Neurosurgery`)
- **Plastic, Reconstructive & Hair Transplant Surgery** — **Dr. Bashir Ahmad Bhat** (`MCh Plastic Surgery`) & **Dr. Yawar Nissar (Yawar Ahmed)** (`MCh Plastic Surgery`)
- **Urology, Andrology & Renal Transplant** — **Dr. Azhar Ajaz Khan** (`DrNB Urology`) & **Dr. Yasir Iqbal Lone** (`MCh Urology`)
- **Paediatric Surgery** — **Dr. Riyaz Ahmad Daga** (`MCh Paediatric Surgery`)
- **Obstetrics, Gynaecology & Fertility** — **Dr. Nadia Bashir** (`MD OBG`) & **Dr. Nishi Singh** (Visiting Fertility & IVF Specialist)
- **Orthopaedics & Joint Replacement** — **Dr. Jitender Singh** (`MS / D-Ortho, DNB Orthopaedics`)
- **In-House Registered Pharmacy (`Chemists & Druggists`)** — Open daily `8:00 AM – 10:00 PM` (`60069 19389`)

## Architecture (Cloudflare Pages + D1 + KV)

```mermaid
flowchart TB
  P[Patient Portal & Virtual Tour<br/>Static Next.js 16 Export] --> F[Cloudflare Pages Functions<br/>/api/book, /api/live, /api/report/*, /api/admin/*]
  S[Staff & Lab Console /admin] --> F
  F --> K[(Cloudflare KV · EP_KV<br/>OPD Register & Private Lab PDFs)]
  F --> D[(Cloudflare D1 · EP_SQL<br/>Staff, Patients, Appointments, Reports, Audit Log)]
  F -. optional .-> W[WhatsApp Cloud API / Twilio]
```

| Layer | Technology |
| :--- | :--- |
| Frontend | Next.js 16 (`output: "export"`), React 19, TypeScript, Tailwind CSS v4 |
| Serverless API | Cloudflare Pages Functions (`functions/`), Zod validation |
| Relational DB | Cloudflare D1 (`EP_SQL` binding — `sulaiman-polyclinic-records`) |
| Key-Value Store | Cloudflare KV (`EP_KV` binding — live OPD state & private PDF blobs) |
| Testing | Node built-in test runner (`tsx --test`) with SQLite-backed D1 harness |

## Security Audit Summary

Full audit documentation is available in [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md):
- **Headers & CSP:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy`, strict `Content-Security-Policy`, and `default-src 'none'; sandbox` on served PDFs.
- **Auth & Sessions:** PBKDF2-HMAC-SHA256 (`100,000` iterations) passwords, HMAC-SHA256 signed `HttpOnly; Secure; SameSite=Strict` cookies bound to `session_version`, zero default PINs.
- **CSRF & Rate Limiting:** Strict `Origin` / `Sec-Fetch-Site` validation (`403`), per-IP rate limiting (`429 Retry-After`), honeypot spam trap, parameterized D1 SQL queries, and zero KV writes on unauthenticated requests.
- **Encrypted Lab Reports:** Tokens stored as SHA-256 hashes with last-4-digit mobile verification, 30-day expiry, and 8-attempt lockout.

## Local Development & Verification

```bash
npm install
npm test        # 73 unit, schedule, D1 records & security audit tests
npm run lint    # ESLint static analysis
npm run build   # Production static export into out/
npm run dev     # Local Next.js UI preview
```

## Cloudflare Deployment Setup

1. Create D1 database & KV namespace:
   ```bash
   npx wrangler d1 create sulaiman-polyclinic-records
   npx wrangler kv namespace create EP_KV
   ```
2. Update IDs in `wrangler.toml` and attach bindings **`EP_SQL`** (D1) and **`EP_KV`** (KV) in **Cloudflare Pages → Settings → Functions**.
3. Set `SESSION_SECRET` (64+ random chars) and `ADMIN_PIN` (one-time bootstrap secret) in Cloudflare Pages Environment Variables.
4. Build command: `npx next build` · Output directory: `out`.
