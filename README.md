
<!--
  ============================================================
   Compassionate4You — Home Health & Hospice Website
   California State University, Sacramento — Team Grey
   Senior Project (CSC 190 / CSC 191)
  ============================================================
-->

<div align="center">

<img src="docs/images/logo.png" alt="Compassionate Home Health & Hospice logo" width="320" />

# Compassionate4You

A website rebuild for **Compassionate Home Health & Hospice**, built by **Team Grey** at **California State University, Sacramento**.

<p>
  <img alt="Stack" src="https://img.shields.io/badge/stack-PERN-1f6feb" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" />
  <img alt="Node" src="https://img.shields.io/badge/Node-24.14-339933?logo=nodedotjs&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Supabase-4169e1?logo=postgresql&logoColor=white" />
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/hosted%20on-Vercel-000000?logo=vercel&logoColor=white" />
  <img alt="i18n" src="https://img.shields.io/badge/languages-7-yellow" />
  <img alt="Status" src="https://img.shields.io/badge/status-Complete-2ea44f" />
</p>

<sub>**Client:** Theresa Naria · **Faculty Advisor:** Kenneth Elliott (CSUS) · **Course:** CSC 190 / 191 · **Launch:** December 5, 2026</sub>

**Live site:** [compassionate4yousite.vercel.app](https://compassionate4yousite.vercel.app)

</div>

---

## Table of Contents

1. [Synopsis](#synopsis)
2. [Screenshots](#screenshots)
3. [Features](#features)
4. [Tech Stack](#tech-stack)
5. [Architecture](#architecture)
6. [Entity-Relationship Diagram](#entity-relationship-diagram-erd)
7. [Project Structure](#project-structure)
8. [Developer Instructions](#developer-instructions)
9. [Branch & Contribution Workflow](#branch--contribution-workflow)
10. [Testing](#testing)
11. [Deployment](#deployment)
12. [CSC 191 Sprint History](#csc-191-sprint-history)
13. [The Team](#the-team)
14. [Acknowledgments](#acknowledgments)

---

## Synopsis

**What it does.** Compassionate4You is the website for Compassionate Home Health & Hospice, a home health and hospice provider in Walnut Creek, California. Visitors can learn about the company's services, find the office, and book a consultation without an account. Registered customers can sign in to see, reschedule, or cancel their appointments and update their profile. Office staff get a separate admin dashboard to manage appointments, accounts, office locations, and the website's own content, all without a developer. A built-in help chatbot answers common questions, and every page can be read in seven languages with larger text, a dark theme, or high contrast.

**Why it was built.** The company's old website ran on GoDaddy. It was hard for staff to update and hard for an older audience to use, and it couldn't take appointments. Compassionate4You replaces it with a site that is accessible first, lets staff change content themselves, and has a real backend (Express, Prisma, and PostgreSQL) for scheduling, accounts, and notifications.

> Built by **Team Grey**, an eight-person CSUS senior project team, from **January to December 2026**: designed and prototyped in **CSC 190** (Spring 2026) and finished, deployed, and handed off in **CSC 191** (Fall 2026).

---

## Screenshots

Captured from the final build (December 2026).

<div align="center">

|  |  |
| :---: | :---: |
| **Welcome Page**<br/><sub>The landing page: services, philosophy, FAQ, and contact form.</sub> | **Home Health Services**<br/><sub>What home health care covers and who it's for.</sub> |
| <img src="docs/images/screenshot-landing.png" alt="Welcome page" width="420" /> | <img src="docs/images/screenshot-home-health.png" alt="Home Health page" width="420" /> |
| **Hospice Services**<br/><sub>Hospice and palliative care information.</sub> | **Locations**<br/><sub>Office map with a one-click "Get Directions" link.</sub> |
| <img src="docs/images/screenshot-hospice.png" alt="Hospice page" width="420" /> | <img src="docs/images/screenshot-locations.png" alt="Locations page" width="420" /> |
| **Appointment Scheduling**<br/><sub>Book a visit; booked time slots are marked and past dates are blocked.</sub> | **Customer Portal**<br/><sub>Upcoming visits, reschedule or cancel, and profile settings.</sub> |
| <img src="docs/images/screenshot-schedule.png" alt="Schedule page" width="420" /> | <img src="docs/images/screenshot-portal.png" alt="Customer Portal" width="420" /> |
| **Sign In**<br/><sub>Customers go to the portal; staff go to the admin dashboard.</sub> | **Create an Account**<br/><sub>Sign-up with password rules shown up front.</sub> |
| <img src="docs/images/screenshot-login.png" alt="Sign in page" width="420" /> | <img src="docs/images/screenshot-signup.png" alt="Sign up page" width="420" /> |
| **Admin: Appointments**<br/><sub>Current and past appointments; edit, confirm, or archive.</sub> | **Admin: Content Editor**<br/><sub>Edit pages, sections, cards, and colors without code.</sub> |
| <img src="docs/images/screenshot-admin.png" alt="Admin appointments tab" width="420" /> | <img src="docs/images/screenshot-admin-content.png" alt="Admin content editor" width="420" /> |
| **Admin: Locations**<br/><sub>Add, edit, or delete office locations.</sub> | **Admin: Accounts**<br/><sub>Edit or delete customer and staff accounts.</sub> |
| <img src="docs/images/screenshot-admin-locations.png" alt="Admin locations tab" width="420" /> | <img src="docs/images/screenshot-admin-accounts.png" alt="Admin accounts tab" width="420" /> |
| **Accessibility Panel**<br/><sub>Text size, light/dark theme, high contrast, and language.</sub> | **Help Chatbot**<br/><sub>Answers common questions and links to the right page.</sub> |
| <img src="docs/images/screenshot-accessibility.png" alt="Accessibility panel" width="420" /> | <img src="docs/images/screenshot-chatbot.png" alt="Chatbot" width="420" /> |
| **Mobile View**<br/><sub>Every page works on a phone.</sub> | |
| <img src="docs/images/screenshot-mobile.png" alt="Mobile view" width="220" /> | |

</div>

---

## Features

### For patients, families, and visitors

- **Public information pages:** Welcome, Home Health, Hospice, and Locations, written for a general audience. Content is managed by staff through the admin Content Editor.
- **Appointment scheduling:** pick a service, date, and time. Booked slots are marked, past dates are blocked, and signed-in users have their name, email, and phone filled in. A confirmation email (and a text message, when a phone number is given) goes out after booking.
- **Accounts:** sign up, sign in, and reset a forgotten password by email.
- **Customer Portal:** see upcoming and past appointments, reschedule or cancel them, update profile settings, and message the care team.
- **Contact form:** sends the message to the office by email.
- **Accessibility tools** (on every page):
  - Text size (default / large / extra-large)
  - Light and dark themes
  - High-contrast mode
  - Seven languages: English, Spanish, Punjabi, Hindi, Urdu, Mandarin Chinese, and Vietnamese (`react-i18next`)
  - Screen-reader-friendly markup throughout
- **Help Chatbot:** a floating helper that:
  - answers common questions and greetings, and says so when it doesn't understand
  - links to the right page and highlights the matching part of it
  - changes accessibility settings on command (e.g. *"make text bigger"*)
  - keeps the conversation across page reloads, and switches earlier messages to the new language when the site's language changes

  Answers come from a curated knowledge base in the browser. No AI model is called and no data is sent outside the site.

### For administrative staff

The **Admin Dashboard** (`/admin`) lets staff run the site without touching code:

- **Appointments:** view, add, edit, and confirm appointments. Past appointments move to a **History** tab (Completed, No-show, Cancelled), and staff archive rather than delete. Customers are emailed when an appointment is confirmed, rescheduled, or cancelled.
- **Content:** a Content Editor for pages, sections, cards, text, and theme colors, with live preview and an audit history of changes.
- **Locations:** add, edit, and delete office locations and phone numbers. The welcome page shows them automatically.
- **Accounts:** edit or delete customer and staff accounts, including role (Customer or Admin) and status.

### Under the hood

- **PERN stack** end to end (PostgreSQL · Express 5 · React 19 · Node 24).
- **Prisma 7** for the data layer and migrations, against **PostgreSQL on Supabase**.
- **Session auth:** passwords hashed with **bcryptjs**, and sessions kept in an httpOnly **JSON Web Token** cookie. Admin-only routes are protected on both the client and the server.
- **Notifications:** **SendGrid** for email and **Twilio** for text messages. Both are skipped (and logged) if their keys aren't set, so a missing key never blocks a booking.
- **Vite 8** builds, deployed to **Vercel** as a client and server pair.

---

## Tech Stack

| Layer | Tooling |
| :--- | :--- |
| **Frontend Framework** | React 19, React Router 7 |
| **Build Tool** | Vite 8 |
| **Internationalization** | i18next 25, react-i18next 16 (7 languages) |
| **Styling** | Plain CSS (global + page- and component-scoped stylesheets) |
| **Backend Framework** | Express 5 (CommonJS) |
| **Runtime** | Node.js 24.14 (pinned via `.nvmrc`) |
| **ORM** | Prisma 7 + `@prisma/client` (`pg` adapter) |
| **Database** | PostgreSQL, hosted on Supabase |
| **Authentication** | bcryptjs password hashing + JSON Web Tokens in an httpOnly cookie |
| **Email** | SendGrid (`@sendgrid/mail`) |
| **SMS** | Twilio |
| **Testing** | Vitest + React Testing Library (client), Jest + Supertest (server) |
| **Code Style** | JavaScript Standard Style (`npm run style` in `client/`) |
| **Dev Server** | `nodemon` for the API, `vite` for the client |
| **Hosting** | Vercel (client + server), Supabase (database) |
| **Version Control** | Git + GitHub (branch-per-developer workflow) |
| **Project Management** | Jira (project key **DT-**) |

---

## Architecture

```mermaid
flowchart LR
    User(["Patient / Family / Staff"])

    subgraph Browser["Browser"]
        SPA["React 19 SPA<br/>Vite · react-router · react-i18next<br/>Accessibility Panel · Chatbot Widget"]
    end

    subgraph Vercel["Vercel"]
        Static["Client service<br/>(static Vite build)"]
        API["Server service: Express 5 API<br/>/api/auth · /api/appointments · /api/portal<br/>/api/accounts · /api/locations · /api/content<br/>/api/sections · /api/contact · /api/chatbot"]
        Auth["Auth middleware<br/>(JWT session cookie)"]
        Prisma["Prisma 7 ORM"]
    end

    DB[("PostgreSQL on Supabase<br/>Users · Appointments · Locations<br/>Chat history · Site content")]
    SendGrid[("SendGrid<br/>Email")]
    Twilio[("Twilio<br/>SMS")]

    User -->|HTTPS| SPA
    SPA -->|loads from| Static
    SPA -->|fetch /api/*| API
    API --> Auth
    API --> Prisma
    Prisma --> DB
    API -->|booking, status changes,<br/>contact form, password reset| SendGrid
    API -->|booking confirmation| Twilio

    classDef browser fill:#dbeafe,stroke:#1e40af,color:#0b1f3a
    classDef server fill:#dcfce7,stroke:#166534,color:#052e16
    classDef external fill:#fef3c7,stroke:#92400e,color:#3b1d04
    classDef db fill:#ede9fe,stroke:#5b21b6,color:#1e1240
    class SPA browser
    class Static,API,Auth,Prisma server
    class DB db
    class SendGrid,Twilio external
```

How a request flows through the system:

- The **React client** is a Vite-built single-page app. Vercel serves it and sends every non-API path to `index.html`, so client-side routes work on refresh.
- All API calls go through `client/src/services/api.js`, which reads `VITE_API_URL` and sends the session cookie with each request.
- On Vercel, requests to `/api/*` are routed to the **Express server** (see `vercel.json`). Protected routes check the JWT session cookie, and admin routes also check the user's role.
- **Prisma** owns the database connection and migrations against **PostgreSQL on Supabase**.
- **Email and SMS** are sent from the server after appointment changes, contact-form submissions, and password-reset requests. A failed send is logged and never blocks the request.

---

## Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    User ||--o{ Appointment : books
    ChatSession ||--o{ ChatMessage : contains
    CardSection ||--o{ Card : contains

    User {
        uuid id PK
        string email UK
        string password "bcrypt hash"
        string name
        string phone
        string role "customer | admin"
        string accountStatus "active | inactive"
        date birthdate
        bool emailNotif
        bool smsNotif
        string resetToken UK
    }
    Appointment {
        uuid id PK
        uuid user_id FK "null for guest bookings"
        string full_name
        string email
        string phone
        string service_type
        string date
        string time_slot
        enum status "PENDING | CONFIRMED | CANCELLED | COMPLETED"
        enum history_tag "COMPLETED | NO_SHOW | ..."
        string active_slot UK "prevents double booking"
        datetime archived_at
    }
    Location {
        uuid id PK
        string name
        string street_address
        string city
        string state
        string zip_code
        string phone
    }
    ChatSession {
        uuid id PK
        string client_session_id UK
        uuid user_id
        datetime last_active_at
    }
    ChatMessage {
        uuid id PK
        uuid session_id FK
        string sender "user | bot"
        string body
        string text_key "translation key"
        json action_buttons
    }
    CardSection {
        uuid id PK
        string slug UK
        string page
        json title
        int position
    }
    Card {
        uuid id PK
        uuid section_id FK
        int position
        enum layout_type
        json header
        json paragraph
        string image_url
    }
```

Content Editor tables not shown above: **UserCreatedPage**, **UserCreatedSection**, **UserCreatedCard**, **TextEntry**, **Color**, and **AppliedChange** (the audit history), plus **AppointmentCapacityOverride**. The source of truth for the schema is [`server/prisma/schema.prisma`](server/prisma/schema.prisma), and every change to it is a migration in [`server/prisma/migrations/`](server/prisma/migrations/).

---

## Project Structure

```
Compassionate4youSite/
├── client/                            # React 19 + Vite SPA
│   ├── public/
│   ├── src/
│   │   ├── assets/                    # Images, logos
│   │   ├── components/
│   │   │   ├── accessibility/         # Accessibility panel + controls
│   │   │   ├── admin/                 # Admin dashboard tabs, header, confirm modal
│   │   │   │   └── content/           # Content Editor: page, section, card managers, audit history
│   │   │   ├── chatbot/               # Help chatbot (see Chatbot-README.md)
│   │   │   │   ├── app_imports/       # ChatbotWidget.jsx entry
│   │   │   │   ├── components/        # ChatWindow, MessageList, MessageBubble, FaqPanel…
│   │   │   │   ├── data/              # FAQ, navigation, highlights, greetings, accessibility commands
│   │   │   │   ├── engine/            # matcher · responseBuilder · pageHighlighter
│   │   │   │   ├── hooks/             # useChatbot · useChatHistory · usePageHighlight…
│   │   │   │   └── services/          # chatHistoryApi
│   │   │   ├── layout/                # Navbar, Footer
│   │   │   ├── modular/               # Sections and cards rendered from the database
│   │   │   └── RequireRole.jsx        # Route guard for /portal and /admin
│   │   ├── context/                   # AuthContext, AccessibilityContext
│   │   ├── hooks/admin/               # useAppointments, useAccounts, useLocations…
│   │   ├── locales/                   # en, es, pa, hi, ur, zh, vi translation JSON
│   │   ├── pages/                     # Schedule, Portal, AdminDashboard, ContentEditor, Login, Signup…
│   │   ├── routes/                    # AppRoutes.jsx
│   │   ├── services/                  # api.js and content storage services
│   │   ├── styles/                    # Global, page, admin, and component CSS
│   │   ├── test/                      # Vitest setup
│   │   ├── App.jsx
│   │   ├── i18n.js
│   │   └── main.jsx
│   ├── .env.example                   # VITE_API_URL
│   └── package.json
│
├── server/                            # Express 5 API
│   ├── prisma/
│   │   ├── schema.prisma              # Prisma datasource + models
│   │   ├── migrations/                # Every database change, in order
│   │   └── seed-*.js                  # Old seed scripts (disabled; content is managed in the Content Editor)
│   ├── src/
│   │   ├── config/                    # db.js (Prisma client)
│   │   ├── controllers/               # account · appointment · auth · chatbot · chatHistory ·
│   │   │                              # contact · content · location · portal · section
│   │   ├── middleware/                # authMiddleware (sessions, requireAdmin) · errorMiddleware
│   │   ├── routes/                    # One route file per controller, mounted under /api
│   │   ├── services/                  # notificationService (SendGrid + Twilio) + email templates
│   │   ├── utils/                     # token.js (JWT), errorResponse.js
│   │   ├── validators/                # auth, contact, and section input validation
│   │   ├── app.js                     # Express app wiring
│   │   └── server.js                  # Listen + graceful shutdown
│   ├── prisma.config.ts
│   ├── .env.example                   # See "Environment variables" below
│   └── package.json
│
├── docs/                              # Images, test plans and reports, sprint notes
├── database/                          # Old reference SQL from CSC 190 (Prisma is the source of truth)
├── vercel.json                        # Vercel client/server routing
├── .nvmrc                             # Node 24.14.0
└── README.md                          # ← you are here
```

---

## Developer Instructions

### Prerequisites

- **Node.js 24.14** (see `.nvmrc`; with nvm, run `nvm use`) and npm
- **Git**
- Access to a **PostgreSQL** database. The project uses Supabase; a new Supabase project's free tier is enough for development.
- Optional: a **SendGrid** account (email) and a **Twilio** account (SMS). Without them the app still runs and logs the messages instead of sending them.

### 1. Download the code

```bash
git clone https://github.com/Compassionate4you/Compassionate4youSite.git
cd Compassionate4youSite
```

### 2. Configure the server

```bash
cd server
cp .env.example .env
npm install            # also runs "prisma generate"
```

Fill in `server/.env`:

| Variable | What it's for |
| :--- | :--- |
| `DATABASE_URL` | Pooled Supabase connection string, used by the running app (Supabase → Connect → ORMs → Prisma). |
| `DIRECT_URL` | Direct Supabase connection string, used for migrations. |
| `JWT_SECRET` | Long random string used to sign login sessions. Use a different one in each environment. |
| `CLIENT_ORIGIN` | The client's URL, allowed to send cookies to the API (`http://localhost:5173` locally). |
| `PORT` | API port. Use `4000`: on macOS, port 5000 is taken by AirPlay Receiver. |
| `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL` | Email sending. The from address must be a verified sender in SendGrid. Optional. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | Text messages. The from number must be a Twilio number in `+1XXXXXXXXXX` format. Optional. |
| `CONTACT_FORM_RECIPIENT` | Inbox that receives contact-form messages. |

`AUTH0_DOMAIN` and `AUTH0_AUDIENCE` in `.env.example` are left over from an early plan and aren't used.

### 3. Set up the database

From `server/`, apply every migration to an empty database:

```bash
npx prisma migrate deploy
npx prisma migrate status      # should say "Database schema is up to date!"
```

To make the first admin account, sign up on the site, then in Supabase's Table Editor open the `User` table and change that user's `role` from `customer` to `admin`.

### 4. Configure the client

```bash
cd ../client
cp .env.example .env
npm install
```

Set `VITE_API_URL` in `client/.env` to the API's address, e.g. `http://localhost:4000`.

### 5. Run it

In two terminals:

```bash
# Terminal 1: API on http://localhost:4000
cd server
npm run dev        # applies pending migrations, then starts nodemon

# Terminal 2: site on http://localhost:5173
cd client
npm run dev
```

Open http://localhost:5173. The API's health check is at http://localhost:4000/api/health.

### Common scripts

| Where | Command | What it does |
| :--- | :--- | :--- |
| `client/` | `npm run dev` | Vite dev server with hot reload |
| `client/` | `npm run build` | Production build into `client/dist/` |
| `client/` | `npm test` | Run all client tests once |
| `client/` | `npm run test:watch` | Re-run client tests on every save |
| `client/` | `npm run style` | Check code style (JavaScript Standard Style) |
| `server/` | `npm run dev` | Apply migrations, then start the API with nodemon |
| `server/` | `npm start` | Start the API without migrating |
| `server/` | `npm test` | Run all server tests |
| `server/` | `npx prisma migrate dev --name <change>` | Create a new migration after editing `schema.prisma` |
| `server/` | `npx prisma studio` | Browse the database in a local web UI |

### Troubleshooting

- **"Port 4000 is already in use":** another copy of the API is running. Stop it, or set a different `PORT` (and update `VITE_API_URL` to match).
- **"Cannot resolve environment variable: DIRECT_URL":** `server/.env` is missing or incomplete. Copy it from `.env.example` and fill it in.
- **The site loads but nothing saves, or you're signed out on every refresh:** `VITE_API_URL` (client) and `CLIENT_ORIGIN` (server) must point at each other exactly, including the port.
- **Prisma errors after pulling new code:** run `npm install` in `server/` (this regenerates the Prisma client), then `npx prisma migrate deploy`.

---

## Branch & Contribution Workflow

Team Grey uses a **branch-per-developer** workflow with a shared `dev` integration branch in front of `main`.

```
user branch  →  dev  →  main
```

- **user branch:** each developer codes on their own branch and pushes there.
- **dev:** user branches are merged into `dev` by pull request. All conflict resolution and integration testing happens here.
- **main:** once `dev` is clean and tested, it's merged into `main`. **Vercel deploys the live site from `main`.**

Developer branches:

```
Brandon-Huynh    Christian-Alfaro    David-Gonzalez    Gandhar-Tare
Horacio-Ambriz   Mamon-Poian         Preston-Ball      Sukhraj-Sanghera
```

Conventions:

- Commit messages reference the Jira ticket(s) they fulfill, e.g.
  `DT-837: appointment history for the admin dashboard`.
- Pull requests go into `dev`, never straight into `main`.
- Run the tests (see below) before opening a pull request.
- `main` is always deployable.

---

## Testing

The project is tested two ways: **automated tests** that run from the command line, and a **manual system test** of every screen on the live site. The full results, with screenshots, testers, and dates, are in the team's **System Test Report** (November 2026).

### Requirements

| | Version |
| :--- | :--- |
| **Node.js** | 24.14.0 (pinned in `.nvmrc`) |
| **Client test tools** | Vitest 5, jsdom 29, React Testing Library 16 |
| **Server test tools** | Jest 30, Supertest 7 |
| **Browsers (manual tests)** | Chrome, Firefox, Edge, Safari, on Windows 11, macOS, Android, and iOS |

Tests run with the exact package versions in each `package-lock.json`. To check the installed versions, run `npm ls vitest jest` in `client/` or `server/`.

### Running the automated tests

The tests don't need an internet connection or a database login: the database, network, email, and SMS are all mocked. The server folder still needs a `server/.env` file (copied from `.env.example`), because `npm install` there runs `prisma generate`, which reads it.

```bash
# Client: 25 test files
cd client
npm install
npm test

# Server: 12 test files
cd ../server
npm install
npm test
```

To run a single test file, add part of its name:

```bash
# in client/
npx vitest run SchedulePage

# in server/
npm test -- authController
```

To check that the site still builds for production:

```bash
cd client
npm run build
```

### Where the automated tests are

| Folder | What it covers |
| :--- | :--- |
| `client/src/pages/__tests__/` | Sign in, forgot and reset password, scheduling form, confirmation page, content pages |
| `client/src/components/__tests__/` | Contact form |
| `client/src/components/admin/__tests__/` | Admin appointment history |
| `client/src/components/chatbot/__tests__/` | Chatbot greetings, language switching, page navigation and highlights, theming |
| `client/src/components/modular/__tests__/`, `client/src/components/modular/sections/__tests__/` | Content Editor formatting, section and card layouts, hero, maps, colors, translations |
| `server/src/controllers/__tests__/` | Sign in, password reset, contact form, content, chat history, chatbot replies, appointment history, public locations |
| `server/src/services/__tests__/`, `server/src/services/templates/__tests__/` | Email and SMS notifications, email templates |
| `server/src/validators/__tests__/` | Contact form validation |

Older test plans and reports are in [`docs/test-plan.md`](docs/test-plan.md) and [`docs/test-report.md`](docs/test-report.md).

### Manual system test

Open the live site, [compassionate4yousite.vercel.app](https://compassionate4yousite.vercel.app), in a browser (or on a phone for the mobile checks). Customer and admin test accounts are shared separately and never committed. These tests use the live database, so use dummy information and cancel or delete any test appointments, pages, and accounts afterward.

Every area below was tested by one team member with a second observing, between November 18 and 22, 2026. **All passed.**

| Area | What was checked |
| :--- | :--- |
| **Welcome page FAQ** | Each question opens its answer; clicking outside a question does nothing |
| **Chatbot** | Greetings, Common questions, page links with highlights, "make text bigger", messages it doesn't understand, empty messages blocked, language switching, history kept after reload |
| **Footer** | Phone number starts a call; address opens Google Maps directions (desktop and mobile) |
| **Customer Portal** | Upcoming and Past appointments; `/portal` redirects to Sign In when logged out |
| **Scheduling (signed in)** | Name, phone, and email pre-filled; missing fields, bad email, past dates, and booked slots are caught |
| **Reschedule / Cancel** | New date and time saved as Pending; booked slots blocked; cancelling frees the slot; Cancel buttons change nothing |
| **Profile Settings** | Contact info, emergency contact, preferences, and password change saved; invalid phone, ZIP, and mismatched passwords rejected |
| **Admin: Appointments** | Add, edit, and archive, each with Cancel and form error checks |
| **Admin: Content Editor** | Pages, sections, and cards: create, update, delete, reorder, allocate, and preview; Audit History logs, shows, and undoes changes |
| **Admin: Locations** | Add, edit, and delete, each with Cancel; changes appear on the Welcome page |
| **Admin: Accounts** | Edit and delete accounts, each with Cancel and form error checks |
| **Admin navigation** | Logo goes to the Welcome page; Admin button returns to the dashboard |
| **Accessibility toolbar** | Text size, dark theme, high contrast, and all 7 languages, including several at once |
| **Logout** | Logout from the Customer Portal and Admin Dashboard returns to Sign In |

### Quick check before a release

After the automated tests pass and the build succeeds, open the site and check:

1. Each public page loads: Welcome, Home Health, Hospice, Locations, Schedule.
2. Booking an appointment shows the confirmation page.
3. Signing in as a customer opens the portal; signing in as an admin opens the dashboard.
4. The chatbot answers "hi" and "what are your hours".
5. The accessibility panel changes text size, theme, and language.

---

## Deployment

The site is deployed on **Vercel** from the **`main`** branch, at [compassionate4yousite.vercel.app](https://compassionate4yousite.vercel.app). The database is hosted separately on **Supabase**.

- **One Vercel project, two services.** `vercel.json` builds `client/` as a Vite static site and `server/` as an Express API. Requests to `/api/*` go to the server; everything else goes to the client, which falls back to `index.html` so page routes work on refresh.
- **Environment variables** are set in Vercel under **Settings → Environment Variables**, with the same names as `server/.env` (see the table above). `VITE_API_URL` must be set for the client build.
- **Deploying a release:** merge `dev` into `main` on GitHub. Vercel builds and deploys automatically; progress and logs are under the project's **Deployments** tab.
- **Database changes:** new migrations must be applied to the production database before or with the release. From `server/`, with the production `DIRECT_URL` in `.env`, run `npx prisma migrate deploy`.
- **Rolling back:** in Vercel's **Deployments** tab, open the last good deployment and choose **Promote to Production**. To undo the code itself, revert the merge on GitHub.
- **Logs:** server errors appear in Vercel under **Logs**. Skipped or failed emails and texts are logged there too.

---

## CSC 191 Sprint History

What was actually delivered in CSC 191 (Fall 2026). Sprints are two weeks long and tracked in Jira under project key **DT-**. Dates are when each sprint's work was merged.

| Sprint | Ended | Theme | Delivered |
| :---: | :--- | :--- | :--- |
| **Sprint 5** | Sep 12, 2026 | Auth endpoints & chatbot | Server-side login validation · forgot-password and reset endpoints · chatbot close button, saved history, and FAQ bank · Admin Dashboard table and tab redesign · map and welcome-page image updates |
| **Sprint 6** | Sep 25, 2026 | Sessions & scheduling | Real sign-in sessions (JWT cookies) and sign-up · appointments saved to the database with double-booking prevention · SendGrid email and Twilio SMS · admins manage appointments and accounts · user account schema · 404 page · FAQ on the landing page · location editing · first automated test suite |
| **Sprint 7** | Oct 10, 2026 | Languages & data | Mandarin, Vietnamese, Hindi, and Punjabi added; Spanish completed · page content moved into the database · locations schema and adding locations · customers can message their care team · change password · Admin Dashboard split into components · code style linter |
| **Sprint 8** | Oct 25, 2026 | Portal & admin, deployment | Contact form with branded email · Customer Portal shows real appointments with reschedule and cancel · admin Appointments tab connected to the backend · role-based redirect after sign-in · chatbot page navigation and highlights · password-reset email · click-to-call and map links · reusable card layouts · first Vercel deployment |
| **Sprint 9** | Nov 8, 2026 | Content Editor & history | Content Editor rework · admin appointment history and archive · status-change emails · profile settings saved · schedule form pre-filled for signed-in users · admin role confirmation · location phone numbers and deletion · account birthdate and phone · chatbot messages switch language · welcome page shows locations from the database · dark mode and high-contrast fixes · Welcome page redesign |
| **Final** | Dec 5, 2026 | QA & handoff | Bug fixes from system testing · user, maintenance, and test documentation · client handoff |

> CSC 190 (Spring 2026, Sprints 1 to 4) covered research, design mockups, and the first front-end build.

---

## The Team

<div align="center">

**Team Grey** — California State University, Sacramento · CSC 190 / 191

</div>

| Member | Role | CSUS Email | GitHub Branch |
| :--- | :--- | :--- | :--- |
| Brandon Huynh | Developer | [bhuynh4@csus.edu](mailto:bhuynh4@csus.edu) | [Brandon-Huynh](https://github.com/Compassionate4you/Compassionate4youSite/tree/Brandon-Huynh) |
| Christian Alfaro | Developer | [calfaro3@csus.edu](mailto:calfaro3@csus.edu) | [Christian-Alfaro](https://github.com/Compassionate4you/Compassionate4youSite/tree/Christian-Alfaro) |
| David Gonzalez | Developer | [dgonzalez20@csus.edu](mailto:dgonzalez20@csus.edu) | [David-Gonzalez](https://github.com/Compassionate4you/Compassionate4youSite/tree/David-Gonzalez) |
| Gandhar Tare | Developer | [gtare@csus.edu](mailto:gtare@csus.edu) | [Gandhar-Tare](https://github.com/Compassionate4you/Compassionate4youSite/tree/Gandhar-Tare) |
| Horacio Ambriz | Developer | [horacioambriz@csus.edu](mailto:horacioambriz@csus.edu) | [Horacio-Ambriz](https://github.com/Compassionate4you/Compassionate4youSite/tree/Horacio-Ambriz) |
| Mamon Poian | Developer | [mpoian@csus.edu](mailto:mpoian@csus.edu) | [Mamon-Poian](https://github.com/Compassionate4you/Compassionate4youSite/tree/Mamon-Poian) |
| Preston Ball | Developer | [pmball@csus.edu](mailto:pmball@csus.edu) | [Preston-Ball](https://github.com/Compassionate4you/Compassionate4youSite/tree/Preston-Ball) |
| Sukhraj Sanghera | Developer | [sukhrajsanghera@csus.edu](mailto:sukhrajsanghera@csus.edu) | [Sukhraj-Sanghera](https://github.com/Compassionate4you/Compassionate4youSite/tree/Sukhraj-Sanghera) |

**Client:** Theresa Naria — *Compassionate Home Health & Hospice*

---

## Acknowledgments

- Theresa Naria and the team at Compassionate Home Health & Hospice — our client.
- Kenneth Elliott ([kenneth.elliott@csus.edu](mailto:kenneth.elliott@csus.edu)) — CSC 190 / 191 faculty advisor at CSUS.

---

<div align="center">
<sub>Team Grey · CSUS · 2026</sub>
</div>
