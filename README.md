# Sitezo - Multi-Tenant Website Platform

Sitezo is a proof-of-concept (POC) multi-tenant website platform built with Next.js (App Router), Firebase, Tailwind CSS, and Framer Motion. 

It allows small business owners to instantly generate, preview, and manage a beautiful, animated website for their business without writing any code.

## 🚀 Features

- **Instant Site Generation**: Business owners fill out a simple form to dynamically generate a fully-featured, animated landing page.
- **Dynamic File-based Routing**: Client sites are served dynamically at their own custom paths (e.g., `/site/[slug]`).
- **Firebase Authentication**: Integrated secure signup and login flows for business owners.
- **Protected Client Dashboard**: A dedicated dashboard where owners can securely edit their content (services, images, contact info, theme colors) and see changes live immediately.
- **Server-Side Rendering (SSR)**: Dynamic client sites are server-rendered for optimal performance and SEO using Next.js Server Components.
- **Resilient Templates**: The UI gracefully adapts to the content provided, hiding sections cleanly if a business owner hasn't added specific details (like images or services) yet.
- **Image Optimization**: Uses `next/image` to automatically serve optimized, responsive imagery.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database & Auth**: Firebase (Firestore & Authentication)

## 🌐 How It Works
1. **Sign Up**: A user creates an account and fills in their business details (name, tagline, services, theme colors).
2. **Dashboard**: They are redirected to their management dashboard where they can update their content at any time.
3. **Live Site**: Their beautiful, animated website is instantly available and fetches fresh data on every load for maximum performance.
