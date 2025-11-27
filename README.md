Crypto Indices Dashboard

This is a small full-stack project built with Next.js 16. It displays a few sample crypto indices and shows a simple 30-day history chart for each one. The project uses mock data right now, but the structure is set up so it can easily be replaced with a real crypto API later.

I built this to demonstrate basic full-stack functionality: server routes, caching, frontend pages, and a simple chart.

Live Demo

Deployed link:
https://crypto-6flfnqdkg-ashrithas-projects-73eb5b4d.vercel.app

Source code:
https://github.com/ashrithag1126/crypto-indices-app

What the app does

Shows a small list of crypto indices (BTC, ETH, SOL)

Lets you click on an index to view its 30-day price history

Renders the history as a line chart

Uses server-side API routes to return data

Caches responses for 60 seconds to simulate real API rate-limit handling

The goal was to replicate the type of workflow used when working with crypto/financial data.

Tech used

Next.js 16 (App Router)

React

Tailwind CSS for styling

Recharts for the line chart

Vercel for deployment

Project structure
app/
  api/
    indices/
      route.ts
      [id]/
        history/
          route.ts
  components/
    HistoryChart.tsx
  page.tsx


api/indices/route.ts returns the list of indices (mocked)

api/indices/[id]/history/route.ts returns 30-day history with caching

HistoryChart.tsx displays the data as a line chart

page.tsx handles the main UI

Running the project locally
git clone https://github.com/ashrithag1126/crypto-indices-app
cd crypto-indices-app
npm install
npm run dev


Open http://localhost:3000
 in your browser.

Notes

The API layer is set up so real API keys can be added later via .env.local.

Caching is simple in-memory caching with a 60-second TTL.

Since mock data is used, the app stays within any rate limits automatically.

Loom Video (what I will explain)

In the walkthrough video I will cover:

How the indices list loads

How the 30-day detail view works

How the caching logic works

How the API routes are structured

How the chart is rendered

How the app was deployed on Vercel