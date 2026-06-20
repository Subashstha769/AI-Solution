# AI Solution

Modern responsive web application for **AI Solution** (Sunderland) — React + Tailwind CSS frontend, PHP MVC API, MySQL database.

## Technical Stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router 7, Three.js (3D WebGL), GSAP & @gsap/react (Animations)
- **Backend:** PHP (MVC), PHPMailer, PHP Sessions
- **Database:** MySQL / MariaDB (XAMPP)
- **Security:** bcrypt, MFA (email OTP), Google reCAPTCHA v3

---

## Directory Structure

```
ai-solution/
├── api/             # PHP MVC backend (routing, controllers, database models)
│   ├── config/      # Configuration files (Database, Mail, reCAPTCHA keys)
│   ├── controllers/ # API Endpoint logic
│   ├── core/        # Core framework classes
│   ├── logs/        # System logs (OTP logs, email error logs)
│   ├── models/      # Database interaction models
│   └── uploads/     # Writable directory for user-uploaded event and gallery images
├── dist/            # Compiled production build (after running npm run build)
├── public/          # Public static assets (favicon, logo, icons)
├── src/             # React frontend source files
├── .htaccess        # Apache server configuration (API routing, static serving, SPA fallback)
└── database.sql     # Database schema and initial seeds
```

---

## Local Installation (XAMPP Setup)

### 1. Database Setup
1. Start **Apache** and **MySQL** services in the XAMPP Control Panel.
2. Open phpMyAdmin (`http://localhost/phpmyadmin`).
3. Create a new database named `ai_solution`.
4. Import `database.sql` to generate the table structures and seed default configurations.

### 2. Frontend Installation & Build
Install project dependencies and build the static assets:
```bash
npm install
npm run build
```
Vite compiles the frontend files to the `dist/` directory, which is served by Apache via the root `.htaccess` file.

### 3. Running the Application
- **Production (XAMPP):** Access the application at `http://localhost/ai-solution/`
- **Development:** Run the Vite development server:
  ```bash
  npm run dev
  ```
  Access the local development server at `http://localhost:5173/ai-solution/` (API requests are automatically proxied to the Apache backend).

---

## Multi-Factor Authentication (MFA) & SMTP Configuration

After logging in, a 6-digit OTP code is sent via **SMTP** to your account email address.

### Local Development Log
For local testing or if email delivery is not configured, developers can read the generated OTP codes directly from the local log file:
- **OTP Logs:** `api/logs/otp.log`
- **SMTP Error Logs:** `api/logs/mail-error.log`

### SMTP Setup
To enable real email delivery, configure your SMTP settings by creating a `mail.local.php` file:
1. Copy the example template:
   ```bash
   cp api/config/mail.local.php.example api/config/mail.local.php
   ```
2. Open `api/config/mail.local.php` and configure your SMTP credentials using placeholders (e.g. use your personal Gmail App Password for SMTP authentication):
   ```php
   return [
       'smtp' => [
           'username' => 'your-email@example.com',
           'password' => 'your-secure-app-password',
           'from_email' => 'your-email@example.com',
           'from_name' => 'AI Solution',
       ],
   ];
   ```
3. Test your SMTP configuration by running the command-line utility:
   ```bash
   php api/tools/test-smtp.php
   ```

---

## Google reCAPTCHA v3 Integration

Form submissions (such as contact inquiries and authentication actions) are secured with Google reCAPTCHA v3.
- Key configurations are located in `api/config/keys.php`.
- In your Google reCAPTCHA Admin Console, ensure the following domains are registered:
  - `localhost`
  - `127.0.0.1`
- For live production deployment, add your domain hostname.

---

## Features

- **3D Interactive Model:** Custom robotic assistant head built with Three.js WebGL rendering metallic/glass physical materials, dynamic point lights, rotating halos, pulsing nodes, and an interactive background particle field.
- **Dynamic Scroll Animations:** Implemented GSAP and ScrollTrigger for high-fidelity timeline animations, staggers, and reveal-on-scroll effects across all public landing pages.
- **Public Marketing Pages:** Modern layouts including Home, About, Services, Portfolio, Articles, and Events.
- **AI Virtual Assistant Chatbot:** Floating interactive chat helper (dynamically hidden on all admin views to keep the admin interface clean).
- **Contact Inquiries:** Submit prototyping and consulting inquiries with reCAPTCHA verification.
- **My Inquiries Dashboard:** Logged-in clients can view, track, and manage all requests submitted under their email address.
- **Secure Admin Panel:** Dedicated tools for authorized managers to moderate inquiries, publish events, upload gallery photos, and configure user accounts.
