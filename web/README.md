# Blueprint Journal

The Next.js app reads published stories from the standalone Sanity Studio project (`0gnz51zo`, dataset `production`). It uses server-side GROQ requests, so a read token is never sent to the browser.

## Run locally

Start Sanity Studio from `studio/` with `npm run dev` (usually `http://localhost:3333/studio`), then start this app from `web/` with `npm run dev` (usually `http://localhost:3000`).

The project ID and dataset have code fallbacks. If the dataset is private, copy `.env.example` to `.env.local` and set `SANITY_API_READ_TOKEN` to a **read-only** token. Do not prefix it with `NEXT_PUBLIC_` or commit `.env.local`.

## Add content

In Studio, create an Article, add its title, slug, publication date, lead image and alternative text, and body content. Choose a homepage section and publish it. Published articles appear in the homepage grid and at `/news/<slug>`; Guides appear at `/guides/<slug>`, and Standard Pages use `/<slug>`.

Site Settings is a single document in the Studio navigation. Use it to set the publication name, navigation links, Stories heading, and press contact. The homepage contains an empty state until at least one article is published.
