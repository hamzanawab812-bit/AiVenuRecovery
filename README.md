# AI Revenue Recovery Agent (Next.js)

AI-powered revenue recovery dashboard using **Next.js 16**, **TypeScript**, **Tailwind CSS**, **Supabase** (auth + data + RLS), and **Groq** (server-side AI).

## Setup

```bash
npm install
```

Create `.env.local` (see `.env.example`). **Do not commit secrets.**

- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `GROQ_API_KEY` / `GROQ_MODEL` (server-side only; used by API routes)

Run:

```bash
npm run dev
```

## AI features (Groq, real data)

- **Rescue My Revenue** (`/api/ai/rescue`): fetches the authenticated user’s store data from Supabase and returns Groq-generated recommendations.
- **Investigation** (`/api/ai/investigation`): AI revenue-leak/risk/root-cause analysis grounded in Supabase data.
- **Recovery Plan** (`/api/ai/recovery-plan`): prioritized actions and follow-up recommendations (merchant review only; no automatic payments/refunds/messages).

API routes validate the Supabase bearer token and query via the user’s JWT so **RLS is respected**. Groq keys stay server-side.

## Data/schema notes

The current schema (migrations in `supabase/migrations/`) includes stores, customers, products, orders, and order_items. It does **not** include cart/checkout abandonment sessions or customer feedback/support tables; the AI discloses these gaps and infers only from available data.

## Vercel

Add env vars in Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `GROQ_API_KEY`, `GROQ_MODEL`.

## Checks

```bash
npx tsc --noEmit
npm run build
```
