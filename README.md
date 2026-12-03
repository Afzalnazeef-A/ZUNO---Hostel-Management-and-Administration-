# ZUNO Hostel Residency & Administration Portal

## How to Run on Any Laptop

### Requirements
- **Node.js** (version 18 or higher) — Download from https://nodejs.org (choose LTS)
- Windows 10/11

---

### Quick Start (Windows)
1. Extract this RAR file to any folder (e.g. `C:\ZUNO\`)
2. Double-click **`START-ZUNO.bat`**
3. Wait for the terminal to show `✓ Ready`
4. Open your browser → go to **http://localhost:3000**

---

### Manual Start (if batch file doesn't work)
Open Command Prompt or PowerShell in this folder and run:
```
npm run dev
```
Then open **http://localhost:3000**

---

### First-Time Setup
The portal starts completely blank. You must:
1. Register as a **Warden** first (using your college's passkey)
2. Then students can register and log in

**Default Passkey Format:**
- Warden: `YourCollegeName@wrdxo`
- Student (1st Year): `YourCollegeName@std1`
- Student (2nd Year): `YourCollegeName@std2`

---

### What's Inside
- Full Next.js 15 source code
- All components (Student Portal + Warden Portal)
- API routes (OTP, QR codes, authentication)
- Supabase schema (SQL migrations)
- All node_modules pre-installed (no npm install needed)

---

Built with ❤️ using Next.js, React, TypeScript & Tailwind CSS
