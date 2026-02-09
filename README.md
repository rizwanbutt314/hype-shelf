# HypeShelf

A shared recommendations hub where friends log in and share their favorite movies in one clean, public shelf.

**Stack:** Next.js (App Router) | Clerk | Convex | TypeScript | Tailwind CSS

## Prerequisites

- Node.js v22+

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create accounts

- [Clerk](https://dashboard.clerk.com) — create an app and get your API keys
- [Convex](https://dashboard.convex.dev) — create a project

### 3. Configure environment variables

Copy the example and fill in your keys:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
CLERK_JWT_ISSUER_DOMAIN=https://your-instance.clerk.accounts.dev
```

### 4. Set up Clerk JWT for Convex

1. Clerk Dashboard → **Configure** → **Sessions** → **JWT Templates**
2. **New Template** → select **Convex** → **Save**

### 5. Set Clerk issuer on Convex

```bash
npx convex env set CLERK_JWT_ISSUER_DOMAIN "https://your-instance.clerk.accounts.dev"
```

### 6. Deploy Convex schema

```bash
npx convex login
npx convex dev --once
```

### 7. Run

```bash
npx convex dev &
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Roles

- **Admin** — first user to sign up. Can delete any recommendation and toggle Staff Pick.
- **User** — can create and delete only their own recommendations.

Role checks are enforced server-side in Convex mutations.
