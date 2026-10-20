# SYSTEM REQUIREMENTS SPECIFICATION (SRS)
## Project: Sanjivani NGO & Community Development Platform (Sanjivani SNP UI)

---

### 1. PROJECT OVERVIEW
* **Project Name:** Sanjivani Community & NGO Web Portal (Sanjivani SNP UI)
* **Application Type:** Full-Stack Responsive Web Application
* **Domain:** Social Welfare, Community Problem Resolution, Public Health, and Philanthropy
* **Primary Objective:** To deliver a centralized digital portal for citizens, volunteers, and donors to track grassroots social issues, explore state/district level initiatives, contribute donations with tax-exempt benefits, verify identities via OTP, and engage through interactive maps and live grievance tracking.

---

### 2. HARDWARE REQUIREMENTS

#### 2.1 Client-Side (End User / Donor / Volunteer)
The application is designed as a responsive, lightweight web application accessible on both desktop and mobile devices.

| Parameter | Minimum Requirement | Recommended Specification |
| :--- | :--- | :--- |
| **Device Type** | Desktop PC, Laptop, Smartphone, or Tablet | Modern PC / Smartphone |
| **Processor (CPU)** | 1.0 GHz Dual-Core (x86/x64 or ARM) | 2.0 GHz Quad-Core or higher (Intel i3/i5/Ryzen/Apple Silicon/Snapdragon) |
| **System Memory (RAM)** | 2 GB RAM (PC) / 2 GB RAM (Mobile) | 4 GB to 8 GB RAM |
| **Storage Space** | 200 MB free space (for browser cache & assets) | 500 MB+ free storage |
| **Display Resolution** | 360 x 640 pixels (Mobile) / 1024 x 768 (Desktop) | 1920 x 1080 (Full HD) / High-DPI Retina Display |
| **Input Devices** | Standard Keyboard, Mouse / Touchscreen | Multi-touch display or Keyboard + Trackpad/Mouse |
| **Network Interface** | Cellular Data (3G/4G/5G) or Wi-Fi | 4G/5G or High-Speed Broadband Wi-Fi |

#### 2.2 Server-Side / Development Machine
Specifications required to develop, build, host, and run the Next.js server and MySQL database.

| Parameter | Minimum Requirement (Local Dev / Staging) | Recommended Requirement (Production Server / Cloud) |
| :--- | :--- | :--- |
| **Server / Host Machine** | Standard PC / Cloud VPS (AWS Lightsail, EC2, DigitalOcean) | High-Performance Cloud VPS / Dedicated Server / Vercel Edge |
| **Processor (CPU)** | Dual-Core 2.0 GHz (x86_64) | 4 vCPU / 8 vCPU (Intel Xeon, AMD EPYC, or AWS Graviton) |
| **System Memory (RAM)** | 4 GB RAM | 8 GB to 16 GB DDR4/DDR5 RAM |
| **Storage** | 20 GB free disk space (SSD preferred) | 50 GB to 100 GB NVMe SSD (fast database read/write) |
| **Network / Bandwidth** | 10 Mbps continuous uplink | 100 Mbps to 1 Gbps unmetered uplink with DDoS mitigation |
| **Backup Storage** | 5 GB dedicated storage for daily DB snapshots | Automated daily cloud backup bucket (AWS S3 / Google Cloud Storage) |

---

### 3. SOFTWARE REQUIREMENTS

#### 3.1 Client-Side (User Environment)
* **Supported Operating Systems:**
  * Windows 10, Windows 11
  * macOS (macOS 11 Big Sur or newer)
  * Linux (Ubuntu, Fedora, Debian, Mint)
  * Android (Android 9.0 Pie or newer)
  * iOS / iPadOS (iOS 14 or newer)
* **Supported Web Browsers:**
  * Google Chrome: Version 90 or higher *(Recommended)*
  * Mozilla Firefox: Version 88 or higher
  * Apple Safari: Version 14 or higher (supports dynamic viewport `dvh`)
  * Microsoft Edge: Version 90 or higher
  * Mobile Browsers: Chrome for Android, Safari for iOS, Samsung Internet

#### 3.2 Server-Side & Development Environment
* **Operating System:** Windows 10/11, Ubuntu 20.04/22.04 LTS, or macOS
* **Runtime Environment:** Node.js (Version **>= 20.x** LTS)
* **Package Manager:** `npm` (Node Package Manager) v10.x / `npx`
* **Web Server Framework:** Next.js 16 Built-in Server with Turbopack bundler / Reverse Proxy with Nginx (for production)
* **Database Management System (DBMS):**
  * MySQL Community Server (Version **8.0** or higher) / MariaDB (10.6+)
  * GUI Administration Tool: phpMyAdmin, MySQL Workbench, or DBeaver
* **Version Control System:** Git (GitHub repository management)
* **Code Editor / IDE:** Visual Studio Code (VS Code) with TypeScript & Tailwind extensions

---

### 4. TECHNOLOGY STACK

```
+-------------------------------------------------------------------------------+
|                             CLIENT / BROWSER TIER                             |
|  Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Redux    |
+-------------------------------------------------------------------------------+
                                      |
                           HTTPS / REST API (JSON)
                                      |
+-------------------------------------------------------------------------------+
|                            APPLICATION / API TIER                             |
|    Next.js Serverless Route Handlers (Node.js 20+) in src/app/api/             |
|    - Auth / OTP Engine (Fast2SMS & Twilio)                                    |
|    - Issues & Upvotes Controller                                              |
|    - Notices & Announcements API                                              |
|    - Donations & Campaign Handler                                             |
+-------------------------------------------------------------------------------+
                                      |
                     mysql2/promise (Connection Pool)
                                      |
+-------------------------------------------------------------------------------+
|                                 DATABASE TIER                                 |
|                       MySQL 8.0 Relational Database                           |
|         Tables: issues, notices, campaigns, users, donations                  |
+-------------------------------------------------------------------------------+
```

#### 4.1 Frontend Technologies
* **Core Framework:** **Next.js 16.1.1** (App Router architecture with Server-Side Rendering (SSR) & Static Site Generation (SSG))
* **Library:** **React 19.1.0** (Component-driven UI, Server and Client Components, React Hooks)
* **Programming Language:** **TypeScript 5.9.2** (Strict type safety, early compile-time error detection, and structured models)
* **Styling & Design System:**
  * **Tailwind CSS v4.1.13**: Utility-first modern CSS engine with modern token variables
  * **PostCSS 8.5** & **Autoprefixer 10.4**: Automated CSS vendor prefixing and browser compatibility
  * **CSS Modules & Global CSS (`globals.css`)**: Glassmorphism, custom scrollbar styling, responsive typography
* **State Management:** **Redux Toolkit 2.8.2** (`@reduxjs/toolkit` and `react-redux 9.2.0`) for global state (district filters, section switches, volunteer itinerary)
* **Iconography & Visual Assets:**
  * **Lucide React (v0.526.0)**: Modern minimalist icons
  * **Heroicons React (v2.2.0)**: Form input indicators and accessibility icons
  * **React Icons (v5.5.0)**: Social media icons (WhatsApp, Facebook, Twitter, Instagram)
* **Animations & Micro-interactions:** **Framer Motion 12.23.22** (Smooth page transitions, modal reveal animations, interactive card hover effects)

#### 4.2 Backend & API Technologies
* **Architecture:** RESTful Web APIs integrated inside Next.js App Router (`/api/*` routes)
* **Server Runtime:** Node.js 20+ asynchronous runtime
* **HTTP Client:** **Axios 1.12.2** and native `Fetch API` for client-server asynchronous communications
* **Database Driver:** **mysql2 (v3.24.5)** with Promise-based asynchronous queries (`mysql2/promise`)
* **Connection Pooling:** Configured in `src/lib/db.ts` to manage multiple simultaneous database sessions efficiently with automatic connection recycling.

#### 4.3 Database Architecture
* **Engine:** MySQL 8.0 (InnoDB Storage Engine for ACID transaction compliance)
* **Key Tables & Structure:**
  1. `issues`: Stores citizen grievances and community issues (ID, title, description, category, author, upvotes, comments, status, created_at).
  2. `notices`: Stores administrative bulletins, event announcements, and dates.
  3. `campaigns`: Data for medical emergencies, food relief, and child welfare projects.
  4. `users` / `volunteers`: Registered citizen profiles, donor details, and partner organizations.

#### 4.4 Third-Party Services & External Integrations
* **SMS Gateway Integration for OTP Authentication:**
  * **Fast2SMS Bulk V2 API**: High-speed real-time OTP delivery for Indian domestic mobile numbers (+91).
  * **Twilio Programmable SMS API**: Global SMS gateway fallback for international mobile numbers.
  * **In-Memory OTP Engine**: In-memory cache with automatic 5-minute timeout window and 60-second cooldown protection.
* **Geographical Information & Interactive Maps:**
  * Vector-based SVG Interactive Map of India (States and Union Territories).
  * Vector-based SVG Interactive Map of Maharashtra (36 Districts with centroids and detailed region profiles).
* **Payment & Donation Gateway:**
  * Ready for Razorpay / UPI / Net Banking integration for instant online contributions with Section 80G tax benefit calculation.
* **AI Chatbot Assistant:**
  * Interactive floating virtual assistant (`ChatBot.tsx`) to answer user FAQs, guide donors, and facilitate quick grievance logging.

---

### 5. OTHER NECESSARY SPECIFICATIONS & NON-FUNCTIONAL REQUIREMENTS

#### 5.1 Network & Connectivity Specifications
* **Protocol:** HTTP/1.1 and HTTP/2 over **HTTPS (TLS 1.3 encryption)**
* **Network Bandwidth:**
  * Minimum: 512 Kbps (accessible on basic mobile connections)
  * Recommended: 2 Mbps or higher (for smooth banner video & high-resolution campaign galleries)
* **Latency:** Low latency (< 150 ms) to ensure real-time upvoting, OTP delivery, and dynamic page routing.

#### 5.2 Security Specifications
* **SQL Injection Prevention:** Every query in `/api/` executes using parameterized statements (`connection.query(sql, [values])`), preventing arbitrary SQL injection attacks.
* **Environment Secret Isolation:** All sensitive credentials (DB passwords, Fast2SMS API key, Twilio tokens) are stored in `.env.local` and never exposed to the client bundle.
* **OTP Rate-Limiting & Anti-Abuse:**
  * OTPs expire strictly after 5 minutes (300,000 ms).
  * 60-second resend cooldown timer to prevent SMS flooding.
  * Maximum 3 attempts limit to defend against brute-force attacks.
* **CORS & CSRF Safeguards:** Next.js Server Components isolate backend API interactions; strict origin checking prevents unauthorized cross-origin requests.

#### 5.3 Performance & Reliability Specifications
* **Next.js Turbopack:** Fast hot module replacement (HMR) and optimized production bundles for minimal JavaScript payload.
* **Server-Side Rendering (SSR) & Static Optimization:** Pre-renders landing pages and campaign listings for near-instant First Contentful Paint (FCP < 1.5s).
* **Database Connection Pooling:** Limits active connections to 5 with automatic release, avoiding thread exhaustion under traffic surges.
* **Asset Optimization:** Next-generation WebP image formats, SVG vectors, and responsive image sizing for low bandwidth consumption.

#### 5.4 Usability & Responsive Design Standards
* **Mobile-First Approach:** Fully adaptive layouts scaling seamlessly from 360px mobile viewports up to 4K ultra-wide displays.
* **Dynamic Viewport Height (`dvh`):** Handles iOS Safari address bar collapse and expand behavior for mobile drawer navigation.
* **Accessibility (a11y):** Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), descriptive ARIA labels, and high contrast color palettes for visually impaired users.
