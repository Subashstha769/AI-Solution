# Methodology: AI Solution (Sunderland) Project

## Hybrid System Development Model
In software engineering, structured development lifecycles are crucial to ensuring project delivery, quality, and alignment with user expectations. Traditional models, such as the sequential Waterfall model, follow rigid, non-overlapping phases: requirements, design, implementation, verification, and maintenance. While Waterfall provides excellent predictability and structured documentation, its lack of flexibility makes it challenging to accommodate design refinements or emergent requirements discovered during the active development cycle. 

Conversely, Agile methodologies focus on rapid, iterative cycles (sprints), allowing development and testing to happen concurrently. This provides high flexibility but makes initial scheduling, budgeting, and timeline prediction difficult.

To maximize structural predictability while maintaining design flexibility, a **Hybrid Software Development Model** was adopted for the **AI Solution (Sunderland)** application:
* **Structured Waterfall Phases:** Used at the outset for initial requirements specification, relational database schema drafting, and high-level architectural design. This ensured a concrete data structure and API roadmap before any frontend or backend code was written.
* **Iterative Agile Cycles:** Applied during the implementation phase. Coding the React user interface components, establishing the custom PHP routing handlers, integrating third-party APIs (such as Google reCAPTCHA and PHPMailer), and debugging style layouts were conducted in rapid feedback loops. This iterative testing ensured bugs were fixed immediately upon detection rather than at the end of the project lifecycle.

---

## Requirements Gathering and Scheduling
The goal of this project was to design and develop a responsive, secure web-based application for **AI Solution**, a technology consulting and rapid-prototyping firm based in Sunderland. The platform needed to showcase the firm's services, portfolio, articles, and upcoming tech events, while allowing prospective clients to submit prototyping inquiries and track their status via a personal dashboard. It also required a secure administrative panel for moderating inquiries and managing platform content.

### 1. Requirements Specification
Through requirements gathering, the following key specifications were defined:
* **Functional Requirements:**
  * Public marketing pages detailing services, portfolio, testimonials, and technology articles.
  * A floating, interactive **AI Virtual Assistant Chatbot** widget to assist users dynamically (automatically hidden on administrative views to maintain clean workspace layouts).
  * Secure client user accounts (registration, authentication, and dynamic Multi-Factor Authentication via 6-digit OTP email validation).
  * An inquiry submission system with Google reCAPTCHA v3 bot protection.
  * A client-facing dashboard (`My Inquiries`) where authenticated users can view, update, or delete their pending requests.
  * An administrative control panel accessible only by authorized staff to view system statistics, moderate inquiries (marking them as *pending*, *in progress*, or *resolved*), publish/edit/delete events (with image uploads), update the portfolio gallery, and manage registered user accounts.
* **Non-Functional Requirements:**
  * **Security:** High-security password hashing via bcrypt, secure PHP session configurations (HTTP-only cookies, SameSite constraints), and MFA verification.
  * **Performance & Responsiveness:** Built using React 19 and Vite to ensure fast bundle loading, and Tailwind CSS to guarantee visual fidelity across all desktop, tablet, and mobile displays.

### 2. Schedule and Allocations
A development schedule was established to outline tasks from system setup to testing. Simpler tasks—such as boilerplate configuration and static footer/header elements—were allocated minimal development hours. Complex features—such as the Multi-Factor Authentication logic, session routing guards, and file upload systems—were assigned larger, iterative blocks of time.

### 3. Development Tooling and Technologies
The local development environment was configured with the following technologies:
* **Integrated Development Environment (IDE):** Visual Studio Code (VS Code) was chosen as the unified development interface due to its robust ecosystem of extensions for React JSX, PHP linting, and integrated terminal support.
* **Frontend Architecture:** Built using **React 19** and **Vite** for rapid hot-reloading and lightweight builds. **Tailwind CSS** was incorporated for utility-first responsive styling. **React Router 7** was utilized to manage client-side routing. To provide interactive high-fidelity 3D assets and premium UX animations, **Three.js (WebGL)** and **GSAP (GreenSock Animation Platform)** (along with `@gsap/react` hooks and the `ScrollTrigger` plugin) were integrated directly.
* **Backend Architecture:** Developed using a custom, lightweight **PHP Model-View-Controller (MVC)** framework to bypass heavy dependency overhead. Core framework files include:
  * `Router.php`: Directs client API requests to the appropriate controller methods.
  * `Controller.php`: Manages JSON formatting, decodes request payloads, verifies Google reCAPTCHA v3 tokens, and enforces authentication checks.
  * `Model.php`: Sets up base database models.
  * `Database.php`: Manages connection persistence with MySQL/MariaDB using PHP Data Objects (PDO).
  * `Mailer.php`: Directs email dispatch for Multi-Factor Authentication (OTP codes) using the PHPMailer library.
* **Database Management System:** **MySQL/MariaDB** (packaged via XAMPP) was configured. Database schemas and tables were constructed and seeded via the `database.sql` script, and managed locally using the **phpMyAdmin** dashboard interface.

---

## System Design
System design focused on establishing a professional frontend look and feel alongside a secure, normalized backend architecture.

### 1. Frontend Interface Design
The user interface was designed with a modern, professional dark-mode theme utilizing neon gradients, glassmorphism card panels, and smooth hover animations. Key visual, 3D, and animation elements include:
* **Interactive 3D Robotic Avatar (`AIHeroModel.jsx`):** Developed with **Three.js** using physical metallic/glass materials, glowing visors, and dynamic point lights. Built-in rendering loops animate orbiting coordinate nodes, rotating halo rings, and a floating background particle field.
* **Scroll-Triggered UI Transitions:** Implemented using **GSAP** timelines and `ScrollTrigger` to power stagger transitions, slide-ins, and scroll-activated fades across key components (Navbar, Home cards, Service details, and testimonial grids) to enhance engagement.
* `Navbar.jsx`: Global header navigation with custom entry timelines.
* `Footer.jsx`: Bottom navigation links and copyrights.
* `OTPModal.jsx`: Interactive modal requiring MFA code confirmation.
* `AdminThemeShell.jsx` & `AdminThemeToggle.jsx`: Visual theme toggle options for administrative views.

### 2. Database Schema (ER Diagram Logic)
The database was structured into four independent, normalized tables optimized for standard CRUD operations:
1. `users`: Stores user credentials, roles (`user`, `admin`), MFA preferences, and active OTP validation keys (with expiration timestamps).
2. `inquiries`: Stores prototyping inquiries submitted by potential clients.
3. `events`: Contains upcoming technological events and conferences in Sunderland, with fields for schedules, descriptions, and uploaded cover image filepaths.
4. `gallery`: Manages portfolio gallery images categorized by topic (e.g., *Office*, *Team*, *Software*, *Events*).

### 3. Backend MVC Design Pattern
The backend was structured to strictly decouple database interactions from business logic:
* **Models (`User`, `Inquiry`, `Event`, `Gallery`):** Interact directly with MySQL, utilizing PDO prepared statements to execute SQL queries and prevent SQL injection.
* **Controllers (`AuthController`, `InquiryController`, `EventController`, `GalleryController`, `UserController`):** Receive requests, validate inputs, verify security tokens, query the models, and return structured JSON responses.

```mermaid
graph TD
    Client[React Frontend] -->|HTTP Request| API[api/index.php]
    API -->|Route Match| Router[api/core/Router.php]
    Router -->|Invoke Method| Controller[api/controllers/Controllers]
    Controller -->|Verify Token| Recaptcha[Google reCAPTCHA API]
    Controller -->|Authentication / Session| PHP_Session[PHP $_SESSION]
    Controller -->|CRUD Commands| Model[api/models/Models]
    Model -->|PDO Queries| DB[(MySQL Database)]
    DB -->|Data Records| Model
    Model -->|Result Objects| Controller
    Controller -->|JSON Response| Client
```

---

## Development and Testing
Development started with initializing the database schema in XAMPP, followed by simultaneous backend API routing construction and frontend view implementation.

### 1. Frontend Page Routing and Component Modularity
React Router 7 was configured in [App.jsx](file:///Applications/XAMPP/xamppfiles/htdocs/ai-solution/src/App.jsx) to enable Single Page Application (SPA) navigation. Public pages were mapped to clear endpoints (e.g., `/`, `/about`, `/services`, `/portfolio`, `/contact`). 

Access-restricted routes (such as `/my-inquiries` and `/admin/*`) were wrapped inside a [ProtectedRoute](file:///Applications/XAMPP/xamppfiles/htdocs/ai-solution/src/components/ProtectedRoute.jsx) component. The route configuration dynamically checks user attributes from `AuthContext` to determine authorization levels:
* Users attempting to access `/admin` without admin privileges are blocked and returned a forbidden status.
* Users attempting to access protected dashboards without logging in are redirected to the login page.

### 2. Frontend-Backend Data Exchange
Data transmission between React and the PHP backend was established using the JavaScript `fetch` API. A central custom helper manages the communication:
* `GET` requests pull data for events, gallery items, system configurations, and active user profile details.
* `POST` requests send payloads for registration, user logins, OTP validation, and inquiry submissions.
* `PUT` and `DELETE` requests handle specific data modifications and deletions (e.g., updating inquiry status or deleting a gallery photo).

To ensure secure state persistence, the API backend utilizes standard HTTP-only cookies to manage PHP session IDs, shielding authentication sessions from Cross-Site Scripting (XSS) exposures.

### 3. Security and API Integrations
Security integrations were built directly into the development cycle:
* **Multi-Factor Authentication (MFA):** When a user triggers authentication, the [AuthController](file:///Applications/XAMPP/xamppfiles/htdocs/ai-solution/api/controllers/AuthController.php) generates a cryptographically secure 6-digit OTP code, writes it to the database with a 5-minute expiry, and dispatches it via email using the `Mailer.php` component (powered by PHPMailer). For local offline development, a fallback log file ([otp.log](file:///Applications/XAMPP/xamppfiles/htdocs/ai-solution/api/logs/otp.log)) records the OTPs to allow developer testing.
* **Google reCAPTCHA v3 Integration:** When contact forms, registration templates, or login screens are submitted, a client-side token is sent to the backend. The controller invokes `verifyRecaptcha()`, querying Google's verification servers. Submissions that do not meet the minimum verification score are blocked.

### 4. Build and Server Environment
In production, the application is hosted on Apache via XAMPP. The frontend project is compiled using the `npm run build` command, generating static output in the `dist/` directory. An `.htaccess` configuration file in the project root intercepts incoming traffic:
* API endpoints matching `/api/*` are redirected to `/api/index.php`.
* Standard static assets are served directly from the compiled frontend.
* Direct URL queries are routed back to `index.html` to allow React Router 7 to process client-side page rendering.

---

## System Evaluation
Upon completion of the development phase, the application was systematically evaluated to ensure all functional, non-functional, and security specifications were satisfied.

### 1. Blackbox Testing
Because the platform was built as a responsive prototype for AI Solution, functional verification was conducted using blackbox testing methods (without examining internal PHP code executions during test cases). A structured test grid was designed to validate:
* **Authentication Flows:** Registering a user, inputting wrong passwords, testing OTP expirations, and resending MFA codes.
* **CRUD Capabilities:** Submitting inquiry forms, editing and deleting inquiries as a client, moderating inquiries as an admin, and uploading or deleting events and gallery files.
* **Input Field Validation:** Verification that incomplete forms, incorrect email syntax, or invalid characters trigger frontend warning messages.

### 2. Security and Access Validation
Explicit penetration test cases were executed to confirm security rules:
* API endpoints were queried directly (using HTTP client utilities like Postman) without active session headers to verify that the base controller triggers a `401 Unauthorized` or `403 Forbidden` response.
* Verification that attempts to bypass administrative page routing without an admin account correctly redirect to the homepage.

### 3. Browser and Layout Compatibility
The interface was verified for responsiveness, visual layouts, and script executions across major modern browsers:
* Google Chrome
* Safari
* Mozilla Firefox
* Microsoft Edge

All tested configurations displayed consistent styling and responsiveness, executing state transitions and chatbot dialogues correctly.

---

## Conclusion
By adopting a Hybrid system development model, the **AI Solution** project successfully established a highly predictable structure during its early architectural phase while allowing flexible iterations during frontend coding, security integrations, and system styling. Testing, debugging, and verification were integrated iteratively throughout the development lifecycle, producing a secure, responsive, and robust application.
