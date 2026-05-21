# AI Solution

Modern responsive web application for **AI Solution** (Sunderland) — React + Tailwind frontend, PHP MVC API, MySQL database.

## Tech stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router
- **Backend:** PHP (MVC), PHPMailer, PHP sessions
- **Database:** MySQL / MariaDB (XAMPP)
- **Security:** bcrypt, MFA (email OTP), Google reCAPTCHA v3

## Setup (XAMPP)

### 1. Database

1. Start **Apache** and **MySQL** in XAMPP.
2. Open phpMyAdmin → import `database.sql` (creates `ai_solution` DB + seed data).

### 2. Frontend build

```bash
npm install
npm run build
```

Built files go to `dist/` — served by root `.htaccess`.

### 3. Access the app

- **Production (XAMPP):** http://localhost/ai-solution/
- **Development:** `npm run dev` → http://localhost:5173/ai-solution/ (API proxied to Apache)

## Default accounts

| Role  | Email                     | Password   |
|-------|---------------------------|------------|
| Admin | subashstha769@gmail.com   | Admin@123  |
| User  | testuser@example.com      | User@123   |

Only `subashstha769@gmail.com` can access the admin panel.

## MFA / OTP (Gmail)

After login, a 6-digit OTP is sent via **Gmail SMTP** to your account email.

### If email does not arrive

1. **Check Spam/Junk** in Gmail.
2. **Read the local log** (always written on XAMPP): `api/logs/otp.log`
3. **Check SMTP errors**: `api/logs/mail-error.log`

### Fix Gmail delivery (required for real emails)

Google rejected the current app password (`SMTP Error: Could not authenticate`). Create a **new App Password**:

1. Open https://myaccount.google.com/apppasswords (2-Step Verification must be ON).
2. Create app password for **Mail** → name **AI Solution**.
3. Copy the 16-character password.
4. Copy the example file:
   ```bash
   cp api/config/mail.local.php.example api/config/mail.local.php
   ```
5. Paste the new password into `api/config/mail.local.php`.
6. Test:
   ```bash
   /Applications/XAMPP/xamppfiles/bin/php api/tools/test-smtp.php
   ```
   You should see `SUCCESS` and receive a test email.

## Features

- Public marketing pages (Home, About, Services, Portfolio, etc.)
- Contact inquiries (no account required) + reCAPTCHA v3
- Optional user registration / login with MFA
- **My Inquiries** — logged-in users see submissions matching their email
- Admin dashboard: inquiries, events, gallery, users

## Google reCAPTCHA v3

Keys are in `api/config/keys.php` (label: **www.aisolution.com**). In the [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin), ensure these **domains** are allowed:

- `localhost`
- `127.0.0.1`

If using Vite dev server, also add `localhost:5173`. For production, add your live hostname (e.g. `www.aisolution.com`).

Without registered domains, the browser cannot generate tokens and forms will fail security checks.

## API base URL

`/ai-solution/api` — all frontend requests use `credentials: 'include'` for session cookies.

## Project structure

```
ai-solution/
├── api/           PHP MVC backend
├── dist/          Production build (after npm run build)
├── src/           React source
└── database.sql   MySQL schema + seeds
```
