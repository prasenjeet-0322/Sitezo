# Sitezo ⚡
> **AI-Powered Multi-Tenant Website Builder & Headless Catalog Commerce Engine**

[![Sitezo CI Pipeline](https://github.com/prasenjeet-0322/Sitezo/actions/workflows/ci.yml/badge.svg)](https://github.com/prasenjeet-0322/Sitezo/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/AI-Google_Gemini_Flash-4285F4?logo=google)](https://ai.google.dev/)

Sitezo empowers small businesses, direct-to-consumer creators, and artisans to generate, visually customize, and launch production-ready catalog websites in under 60 seconds.

Built with **Next.js 16 App Router**, **React 19 Portals inside an iframe sandbox**, **Google Gemini AI**, and **Firebase Firestore**.

---

## 🌟 Key Features

### 1. 🚀 60-Second AI Site Generation
- Generates a responsive multi-page storefront tailored to your business niche from a single prompt.
- Powered by a cascading Google Gemini Flash AI pipeline (`2.5-flash` → `2.0-flash` → `1.5-pro`).

### 2. 🎨 Live Sandboxed Visual Editor
- **Zero Style Leakage**: The live canvas mounts inside an isolated `<iframe>` using `ReactDOM.createPortal`, preventing editor sidebar styles from polluting the preview.
- **Targeted AI Refinement**: Select any specific section (Hero, Products, Navbar) to rewrite copy, tweak colors, or restructure items without altering the rest of the site.
- **Undo / Redo History**: In-memory revision stack supporting up to 30 snapshot states.
- **Device Viewport Toggle**: Switch instantly between full-width Desktop View and a 390px mobile device frame.

### 3. 🏢 Multi-Tenant Document Architecture
- Logical multi-tenancy backed by Firebase Firestore.
- Each tenant is partitioned by a unique `slug` supporting dynamic routing (`/site/[slug]`), subdomains, and custom domains.
- **Virtual Page & Alias Resolver**: Automatically resolves commerce subpages (`wishlist`, `cart`, `product-detail`) even on templates without explicit pages declared, borrowing the site's existing Navbar and Footer for visual continuity.

### 4. 🛍️ WhatsApp Commerce Concierge
- Zero-friction checkout system that converts shopping cart items into pre-formatted, deep-linked WhatsApp orders.
- Direct merchant-to-customer communication without heavy payment gateway transaction fees.

### 5. 💳 Subscriptions & Plan Enforcements
- Built-in subscription tiers and trial tracking powered by Razorpay.
- Automatic trial expiration alerts and paywall enforcements.

### 6. 🛡️ Automated CI/CD Regression Suite
- GitHub Actions continuous integration verifying TypeScript types and automated test suites across all 6 business templates on every commit.

---

## 🏗️ Architecture & System Design

```mermaid
flowchart TD
    subgraph ClientLayer["Client & End-User Layer"]
        User["End Consumer / Visitor"]
        Merchant["Tenant Merchant / Admin"]
    end

    subgraph RoutingLayer["Routing & Server Layer (Next.js 16 App Router)"]
        SiteRoute["/site/[slug]/[[...pageId]]<br/>(SSR Server Component)"]
        EditorRoute["/preview/[slug]<br/>(CSR Visual Editor)"]
        ApiRoutes["/api/* (Edge & Node Runtime)<br/>- /api/ai-modify<br/>- /api/auth/*<br/>- /api/create-order"]
    end

    subgraph CoreEngine["Core Engine & State"]
        PageResolver["lib/pageResolver.js<br/>(Virtual Page & Alias Mapping)"]
        SectionRenderer["SectionRenderer.jsx<br/>(Code-Split Component Registry)"]
        IframePortal["IframePreview Sandbox<br/>(Isolated Document & Event Capture)"]
        GeminiFallback["Gemini AI Cascade<br/>(2.5-flash -> 2.0-flash -> 1.5-pro)"]
    end

    subgraph DataLayer["Storage & External Providers"]
        Firestore[("Firebase Firestore<br/>clients Collection")]
        GeminiAPI["Google Generative AI"]
        Razorpay["Razorpay Payment Gateway"]
        WhatsApp["WhatsApp Order Concierge"]
    end

    User --> SiteRoute
    Merchant --> EditorRoute
    Merchant --> ApiRoutes

    SiteRoute --> PageResolver
    SiteRoute --> Firestore
    PageResolver --> SectionRenderer

    EditorRoute --> IframePortal
    IframePortal --> SectionRenderer
    EditorRoute --> Firestore

    ApiRoutes --> GeminiFallback
    GeminiFallback --> GeminiAPI
    ApiRoutes --> Razorpay
    SiteRoute -. Checkout .-> WhatsApp
```

---

## 💻 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16.3 (App Router)** | Hybrid SSR for tenant websites & CSR for the Visual Editor |
| **Frontend** | **React 19.2 + Tailwind CSS v4** | UI primitives, portal rendering, and responsive styling |
| **Animation** | **Framer Motion + GSAP + OGL** | Spring physics drawers, scroll transitions, and WebGL canvas shaders |
| **Database & Auth** | **Firebase Firestore & Auth** | Tenant schema storage, user authentication, and page view counters |
| **AI Engine** | **Google Gemini SDK** | Structured JSON generation with strict schema enforcement |
| **Payments** | **Razorpay** | Subscription plans and trial checkout |
| **Testing & CI** | **Node.js Native Test Runner + GitHub Actions** | Native ESM test execution and continuous validation |

---

## 📁 Repository Structure

```text
├── .github/workflows/    # CI/CD pipeline (GitHub Actions)
├── app/                  # Next.js App Router
│   ├── (marketing)/      # Landing page, plans, policies
│   ├── api/              # AI endpoints, auth OTP, and Razorpay webhooks
│   ├── dashboard/        # Merchant admin dashboard & billing
│   ├── preview/[slug]/   # Interactive Visual Editor route
│   ├── site/[slug]/      # High-performance SSR tenant storefronts
│   └── template-preview/ # Catalog template demo viewports
├── components/           # Reusable UI & Visual Editor core
│   └── sections/         # 70+ modular section variants (Hero, Products, Navbar, Footer, etc.)
├── lib/                  # Core domain logic
│   ├── businessTypes.js  # Template definitions & default schemas
│   ├── firebase.js       # Database initialization
│   ├── pageResolver.js   # Commerce fallback & alias routing engine
│   ├── plans.js          # Pricing tiers and feature flags
│   └── whatsapp.js       # Order message formatting
└── tests/                # Automated regression test suites
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `20.x` or higher
- npm `10.x` or higher

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/prasenjeet-0322/Sitezo.git
   cd Sitezo
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure environment:**
   Create a `.env.local` file in the root directory with your required database, AI, and authentication keys.

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

5. **Run the automated test suite:**
   ```bash
   npm test
   ```

---

## 🧪 Testing & Code Quality

- **Type Checking**: `npx tsc --noEmit`
- **Linting**: `npm run lint`
- **Regression Suite**: `npm test` (Runs tests in `tests/` verifying template integrity, alias resolution, and virtual commerce page fallbacks)

---

## 🔒 Security Practices

- **Zero Secret Exposure**: All sensitive credentials are strictly loaded via server-side environment variables and excluded from version control via `.gitignore`.
- **Sandboxed Portal Preview**: External scripts and links inside merchant previews are guarded against cross-site contamination using capture-phase event interception.
- **Client-Side Image Optimization**: Large assets are compressed client-side before upload to prevent database payload bloat.

---

## 📄 License

Proprietary and confidential. All rights reserved.
