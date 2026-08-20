# Sitezo - Multi-Tenant Website Platform

Sitezo is a proof-of-concept (POC) multi-tenant website platform built with Next.js (App Router), Firebase (Firestore & Authentication), Tailwind CSS, and Framer Motion. 

It allows business owners to instantly generate, preview, and manage a beautiful, animated website for their business without writing any code.

## 🚀 Features

- **Instant Site Generation**: Business owners fill out a simple form to dynamically generate a fully-featured, animated landing page.
- **Dynamic File-based Routing**: Client sites are served dynamically at `/site/[slug]`.
- **Firebase Authentication**: Integrated secure signup and login flows for business owners.
- **Protected Client Dashboard**: A dedicated `/dashboard` where owners can securely edit their content (services, images, contact info, theme colors).
- **Server-Side Rendering (SSR)**: Dynamic client sites are server-rendered for optimal performance and SEO using Next.js Server Components.
- **Resilient Templates**: The UI gracefully hides sections if the business owner hasn't provided content for them yet.
- **Image Optimization**: Uses `next/image` to automatically serve optimized, responsive imagery.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database & Auth**: Firebase (Firestore, Authentication)

## 📦 Getting Started

### 1. Prerequisites
You will need a Firebase project set up with the following enabled:
- **Firestore Database** (started in Test Mode or with proper Security Rules)
- **Authentication** (Email/Password Sign-in Method enabled)

### 2. Environment Variables
Create a `.env.local` file in the root of the project and add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Installation & Setup
Run the following commands to install dependencies and start the development server:

```bash
npm install
npm run dev
```

### 4. Security Rules (Important)
Before deploying to production, secure your Firestore database so clients can only edit their own sites. Go to the Rules tab in Firestore and apply:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /clients/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🌐 Usage
1. Go to `http://localhost:3000/create` to create an account and generate a test site.
2. Visit `http://localhost:3000/login` to access the dashboard of an existing site.
3. Visit `http://localhost:3000/site/[your-slug]` to view the generated live site.
