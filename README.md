# KTG Veda — Website

Public storefront and brand website for **KTG Veda**, built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Validation & HTTP:** Zod, Axios

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Create `.env.local` based on `.env.example` (if provided) and set your backend API base URL (`NEXT_PUBLIC_API_URL`) and public site URL.

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

## Available Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint checks
