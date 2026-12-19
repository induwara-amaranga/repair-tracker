# HomeCare: web front end

The light-theme front end for the HomeCare MVP described in [`../MVP_IMPLEMENTATION_GUIDE.md`](../MVP_IMPLEMENTATION_GUIDE.md).
It is built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
Every screen runs on **mock data** (`lib/mock-data.ts`), so you can click through the whole app before Supabase and the Claude API are connected.

## Run it

```bash
npm install      # needs about 500 MB free disk space
npm run dev      # http://localhost:3000
```

`npm run build` makes a production build, and `npm run lint` checks the code.

## Screens

| Route | Screen |
|---|---|
| `/` | Landing page |
| `/login` | Magic-link sign-in (mock) |
| `/dashboard` | Overdue and upcoming tasks, spending, recent repairs |
| `/ai` | **AI assistant** (sidebar): pick an appliance, then Maintenance schedule or Repair help |
| `/appliances`, `/appliances/new`, `/appliances/[id]` | Appliance list, add form (model-number autocomplete), detail page with tasks, **AI schedule suggestions**, repair history and known parts |
| `/appliances/[id]/assistant` | **AI repair troubleshooting chat** (simulated streaming) |
| `/maintenance` | All recurring tasks, with a "Mark done" dialog that rolls the due date forward |
| `/repairs`, `/repairs/new` | Repair log and form |
| `/expenses` | Spending per month and per appliance (bar charts with a table view) |
| `/parts`, `/parts/components/[id]` | Search by model, part number or specification. The part page shows nearby shops, replacements with compatibility badges, and the "check before buying" list. |
| `/suppliers`, `/suppliers/[id]` | Shop map (Leaflet + OpenStreetMap), distance filter, WhatsApp, call and directions |
| `/requests` | Part requests and shop replies |
| `/supplier` | Supplier portal: one-tap stock and price updates |
| `/admin` | Moderation queues and AI cost tiles |

## Where things live

```
app/                 routes; (app)/ holds the signed-in screens that share the sidebar
components/ui.tsx    buttons, cards, badges, form fields, stat tiles
components/domain.tsx  compatibility, stock, safety and due-date badges
components/charts.tsx  bar charts (no chart library)
lib/mock-data.ts     sample data; swap for Supabase queries
lib/types.ts         types matching the database tables in the guide
```

## Connecting the real backend

1. Replace the imports from `lib/mock-data.ts` with Supabase queries (guide sections 6, 7 and 10). The types in `lib/types.ts` already match the tables.
2. In `components/schedule-suggestions.tsx`, replace the mock with the `suggestScheduleAction` server action (guide 10.9.5).
3. In `components/repair-assistant.tsx`, replace the fake stream with a `fetch` to `/api/ai/troubleshoot` (guide 10.9.6).
4. `TODAY` in `lib/mock-data.ts` pins the date so the demo looks the same every day. Use the real date once data is live.
