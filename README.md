# Orange Food Expert – Jhang

A separate restaurant storefront project for **Orange Food Expert**, not BD FOOD POINT.

## Brand and source details
- TikTok: `@orange.food.expert.jhang`
- Business description: Frozen Food Hub
- Location shown: Jhang City, Pakistan
- Contact shown: `03207063798`
- Brand promise: Quality • Taste • Freshness

The supplied social screenshots visibly show two bundle prices (Rs. 1,250 and Rs. 1,950) and product/pack descriptions. Individual product prices were not legible/provided, so the catalogue marks those as **Ask for price** rather than inventing prices. Confirm the exact contents of each deal before publishing.

## Run locally
Requires Node.js 18.17.0 and npm.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The storefront works in demo mode without Supabase. The order API validates order details but does not persist orders until Supabase is configured. WhatsApp handoff opens a prefilled message to the displayed contact.

## Full-stack database setup (Supabase)
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy Project URL and anon key into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Set `NEXT_PUBLIC_WHATSAPP_NUMBER=923207063798`.
5. Restart the dev server.

The API reads products from Supabase when configured and stores orders in the `orders` table. Without Supabase it uses the local demo catalogue.

## Admin API
An initial protected read endpoint is available at `GET /api/admin/orders`. Configure `ADMIN_API_KEY` as a server-only environment variable and send it in the `x-admin-key` header. Never expose the key with a `NEXT_PUBLIC_` prefix.

A starter admin screen is available at `/admin`. It uses the server-only `ADMIN_API_KEY` to read recent orders and update their status. Before public production use, replace the shared API key with Supabase Auth and role-based access, add product CRUD and rate limiting, and recalculate totals from trusted database prices. Do not rely on client-submitted totals for payment or accounting.

## Deployment to Vercel
1. Push this folder to a new GitHub repository.
2. Import that repository into Vercel.
3. Add the Supabase and WhatsApp environment variables in Vercel Project Settings.
4. Deploy.

## Important production checklist
- Replace stock food photography with real Orange Food Expert product photos.
- Confirm the exact deal contents, current prices, address and delivery coverage.
- Verify the WhatsApp number is correct and active.
- Add real product stock and pricing in Supabase.
- Configure admin authentication and permissions before managing real customer orders.
- Add privacy policy, terms, food handling/allergen information and delivery policy as appropriate.
