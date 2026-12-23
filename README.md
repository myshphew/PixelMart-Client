<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/pixelmart-primary-reversed.svg">
  <img src="public/brand/pixelmart-primary-color.svg" alt="PixelMart" height="48">
</picture>

A multi-vendor marketplace for digital products. Independent creators sell UI kits,
templates, fonts, icons, 3D assets and audio. Buyers pay by card and download right
away.

This repository is the web app, built with Next.js. The API lives in
[PixelMart-Server](https://github.com/myshphew/PixelMart-Server).

**Live site:** https://pixelmart-myshphew.vercel.app<br>
**Live API:** https://pixelmart-backend-myshphew.vercel.app

![The PixelMart home page](docs/screenshots/home.jpg)

## Features

**Buyers** search and filter the catalogue, or describe what they need and let the AI
finder suggest products with a reason for each. They pay with Stripe, download from
their purchases, and can review only what they bought. There is also a wishlist and a
side-by-side comparison of up to three products.

**Sellers** apply for a store, then submit products for approval. They follow sales,
monthly earnings and reviews from their dashboard, and keep 90% of every sale.

**Admins** review applications and products, manage users and roles, moderate reviews,
and trace every order and payment.

| Shop | Seller dashboard | Admin dashboard |
|---|---|---|
| ![Product search with filters](docs/screenshots/shop.jpg) | ![Sales and earnings charts](docs/screenshots/seller-dashboard.jpg) | ![Orders and revenue charts](docs/screenshots/admin-dashboard.jpg) |

## Tech stack

| Area | Packages |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components), React 19 with the React Compiler, TypeScript |
| Interface | HeroUI 3, Tailwind CSS 4, Motion, Recharts, Lucide, React Icons |
| Data | TanStack Query |
| Forms | React Hook Form, Zod |
| Login | Better Auth with its MongoDB adapter and JWT plugin |

## Architecture

```mermaid
flowchart LR
  Browser -->|pages, login| Next[Next.js app]
  Browser -->|requests with a JWT| API[Express API]
  Browser -->|product file uploads| Storage[(Supabase Storage)]
  Next -->|public data| API
  API -->|public keys| Next
  Next -->|accounts, sessions| DB[(MongoDB)]
  API --> DB
  API --> Storage
  API --> Stripe
  API --> Gemini
```

The app renders pages and handles login. The API owns every business rule, and nothing
the interface hides or shows is treated as a security check.

### Login and access

Better Auth keeps the session in a cookie on this app's domain. For API calls, the
browser exchanges it for a JWT that lasts 15 minutes. The API verifies that token with
Better Auth's public keys, so the two services share no signing secret.

Access is checked in three places, and only the last one is trusted:

1. [`proxy.ts`](src/proxy.ts) sends visitors without a session cookie to login.
2. [`requireRole`](src/lib/require-role.ts) keeps other roles out of a dashboard.
3. The API loads the user on every request. A block or role change applies at once,
   even while an older token is still valid.

### Loading data

- **Public pages** are Server Components. The page's frame is prerendered, and live
  data streams in behind a skeleton.
- **Dashboards** use TanStack Query through one [`api`](src/lib/api.ts) helper. It
  attaches the token, renews it once after a 401, and turns failures into messages that
  are safe to show.

### Design decisions

- **The URL is the state.** The shop's search, filters, sorting and page live in the
  address, so results can be shared and the back button works.
  [`product-query.ts`](src/lib/product-query.ts) reads and writes all of them, and drops
  invalid values.
- **Product files skip the API.** The browser uploads them straight to private storage
  with an address the API issues. Large files never pass through a server.
- **Optional services fail softly.** Without Google keys, the button isn't rendered.
  When Gemini can't answer, the finder shows keyword matches and says so.
- **Prices are integer cents** until they are displayed, which avoids rounding errors.
- **System preferences are respected.** The theme follows the device without a flash on
  load, and animations honour reduced motion.

## Project structure

```text
src/
├── app/
│   ├── (site)/       Public pages, cart and checkout
│   ├── dashboard/    One area each for buyers, sellers and admins
│   └── api/auth/     Better Auth's routes
├── components/       Grouped by feature. Shared pieces are in ui/ and dashboard/
├── hooks/            Cart, wishlist, profile and paged lists
├── lib/              API access, login, validation, URL state and formatting
├── types/            Shapes of the API's answers
└── proxy.ts          Redirects guests before a page renders
```

## Getting started

You need Node.js 22 or later, a MongoDB database, and the
[API](https://github.com/myshphew/PixelMart-Server) running on port 4000. Its README
covers categories, sample products, test payments and creating the first admin.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `BETTER_AUTH_SECRET` | Yes | Signs sessions. Use 32 or more random characters |
| `BETTER_AUTH_URL` | Yes | This app's address |
| `MONGODB_URI` | Yes | The same database the API uses |
| `NEXT_PUBLIC_API_URL` | In production | The API's address, ending in `/api`. Sent to the browser |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | No | Turns on Google login |

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Deployment

The app runs on any host that supports Next.js. Three settings have to agree:

- `BETTER_AUTH_URL` here and `CLIENT_URL` on the API must be the same address. The API
  uses it to verify tokens and to allow browser requests.
- `NEXT_PUBLIC_API_URL` is read at build time, so rebuild after changing it.
- Google needs `<BETTER_AUTH_URL>/api/auth/callback/google` as a redirect address.

`vercel.json` runs the app in Mumbai, next to its database. Change it if yours is elsewhere.
