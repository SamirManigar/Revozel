# Revozel

**Create. Showcase. Sell. Discover.**

Revozel is a global creator storefront and digital business systems marketplace built on top of the MIT-licensed GetVik Next.js repository.

## What's Implemented

- **Brand Identity & Design System**: Deep Teal (`#17645F`), Evergreen (`#244C3B`), Warm Ivory (`#F3EEE8`), Muted Sage (`#789575`), Coral Accent (`#FF6845`), with custom SVG logo lockups in `/public/brand/`.
- **Homepage (`/`)**: Hero showcase, 9 marketplace categories, featured solutions, working creator & agency operating systems spotlight, AI & developer tools, courses/assets, featured creators, seller benefits, how it works, and CTA.
- **Central Marketplace (`/marketplace` & `/marketplace/[category]`)**: Live search, category filtering, product-type filtering, price filtering, creator filtering, and sorting across shared catalogue records.
- **Product Detail Pages (`/product/[slug]`)**: Full Markdown overview, working system specifications (problem solved, expected result, dependencies, API costs, setup difficulty, changelog, last-tested date), course curriculum, and Self-install vs Assisted installation selection.
- **Creator Storefronts (`/store/[handle]` & `/creators`)**: Personal branded websites supporting 3 themes (`editorial-ivory`, `evergreen-studio`, `sage-minimal`), custom section ordering and visibility, portfolio showcase, free resources, courses, tools, services, about, and testimonials.
- **Seller Dashboard (`/dashboard/...`)**: Shared product CRUD (`/dashboard/products`, `/new`, `/[id]`), Draft / Published & Listed / Published & Unlisted visibility toggles, visual Store Editor (`/dashboard/store`), Orders, Customers, Earnings, Analytics, Settings, and Support.
- **Buyer Account (`/account/...`)**: Orders, Downloads (entitlement preview), Courses, Settings.
- **Demo Checkout (`/checkout`, `/order-complete`)**: Honest test-mode checkout flow with zero fake payment claims.
- **Admin Console (`/admin/...`)**: Overview, users & creators, listing moderation, orders, payouts, reports, platform settings.
- **Backend Foundation**: Complete PostgreSQL + Row Level Security migration at `supabase/migrations/0001_revozel_schema.sql`.

## Demo Credentials

On `/login`, password is `password`:
- **Seller**: `demo@revozel.com`
- **Buyer**: `buyer@revozel.com`
- **Admin**: `admin@revozel.com`

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production Integration Checklist

1. Create a Supabase project and apply `supabase/migrations/0001_revozel_schema.sql`.
2. Populate Supabase env vars in `.env.local` (and Vercel project settings once connected).
3. Replace demo credentials provider in `lib/auth.ts` with Supabase Auth.
4. Create private bucket `revozel-private-assets` and add a server route that verifies `product_entitlements` before generating short-lived signed download URLs.
5. Configure a marketplace-eligible payment provider (`RAZORPAY`, `CASHFREE`, or `STRIPE`), server-side signature verification, and idempotent webhook handlers.
6. Connect the Vercel plugin to deploy.

## License

MIT License — original GetVik copyright notice preserved in [LICENSE](LICENSE).
