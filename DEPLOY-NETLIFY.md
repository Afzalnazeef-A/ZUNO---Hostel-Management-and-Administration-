# Deploying ZUNO Hostel Residency Portal to Netlify

This archive contains the complete **ZUNO Hostel Residency & Administration Portal** (Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, API Routes, and PostgreSQL / Supabase SQL Schema + Edge Functions), pre-configured for **Netlify**.

---

## What Is Included in This Package

| Folder / File | Purpose |
|---|---|
| `src/app/` | Main UI pages (`/`, `/verify-outpass`) & Next.js Server API routes (`/api/...`) |
| `src/components/` | All Student & Warden Portal desks, OTP modal, QR & UI components |
| `src/lib/` | Auth utilities, SHA-256 & passkey validation, stateless HMAC OTP store, QR helper, Supabase client |
| `supabase/migrations/20260915_zuno_schema.sql` | Complete PostgreSQL schema, triggers, Row-Level Security (RLS), and initial blocks/rooms |
| `supabase/functions/` | Optional Supabase Edge Functions (`generate-outpass-qr`, `verify-outpass`, `verify-passkey`) |
| `public/` | Static icons & favicon assets |
| `netlify.toml` | Pre-configured Netlify Next.js build & `@netlify/plugin-nextjs` runtime config |
| `.env.example` | Required environment variables template |

> **Note on Netlify Drag & Drop:** Because ZUNO uses Next.js Server API Routes (`/api/auth/*`, `/api/outpass/*`, `/api/vacate/*`, `/api/admin/*`) and SSR, deploy via **GitHub/GitLab** or **Netlify CLI** (not static HTML drag-and-drop) so Netlify builds and deploys the Next.js Serverless Functions via `@netlify/plugin-nextjs`.

---

## Option 1: Deploy via GitHub + Netlify (Recommended)

1. Extract this ZIP file into a folder.
2. Push the extracted folder to a new GitHub (or GitLab / Bitbucket) repository:
   ```bash
   git init
   git add .
   git commit -m "Initial ZUNO deployment"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Log in to [app.netlify.com](https://app.netlify.com) -> **Add new site** -> **Import an existing project**.
4. Select your repository. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** `20`
5. Add Environment Variables (see Section 3 below) -> Click **Deploy site**.

---

## Option 2: Deploy Directly from Your Computer with Netlify CLI

1. Make sure **Node.js 20+** is installed.
2. Open Terminal / PowerShell inside the extracted `zuno-hostel` folder:
   ```bash
   npm install
   npx netlify-cli login
   npx netlify-cli init
   ```
3. Set your environment variables in Netlify Dashboard (or via `npx netlify-cli env:set KEY VALUE`).
4. Build and deploy straight to production:
   ```bash
   npx netlify-cli deploy --build --prod
   ```

---

## 3. Environment Variables to Add in Netlify

In Netlify Dashboard -> **Site configuration** -> **Environment variables**, add:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL (`https://xxxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase `anon` / publishable key |
| `DATABASE_URL` | Supabase PostgreSQL pooler connection string (port `6543`) |
| `ADMIN_API_SECRET` | Long random secret for `/api/admin/clear-all-data` & `/api/vacate/approve` |
| `OTP_SECRET` | Long random secret for signing stateless OTP verification sessions |
| `WARDEN_PASSKEY_SALT` | *(Optional)* Secret suffix required on warden passkeys (`College@wrdxo-<salt>`) |
| `SMTP_HOST` | SMTP server (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (e.g. `587`) |
| `SMTP_USER` | SMTP email address |
| `SMTP_PASS` | SMTP app password (for Gmail, create a 16-char App Password) |

---

## 4. Database Setup (Supabase PostgreSQL)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** -> **New Query**.
3. Copy and run the contents of:
   ```
   supabase/migrations/20260915_zuno_schema.sql
   ```
4. This creates all 11 tables (`profiles`, `blocks`, `rooms`, `room_members`, `complaints`, `food_menu`, `polls`, `poll_votes`, `notices`, `vacate_requests`, `outpasses`), database triggers, RLS policies, and default blocks/rooms.

---

## 5. Local Development Run

```bash
cp .env.example .env.local   # fill in your keys
npm install
npm run dev
```
Open **http://localhost:3000**.
