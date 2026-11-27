# Pila

Blueprint Journal: a standalone Sanity Studio with a Next.js website.

## Project layout

- `studio/` — Sanity Studio for project `0gnz51zo`, dataset `production`.
- `web/` — Next.js newsroom frontend. It reads published Sanity content on the server.
- `Homepage.jpg` and `Single Page.jpg` — visual references for the homepage and article layout.

## Run locally

Run the Studio and website in separate terminals:

```sh
cd studio && npm run dev
```

```sh
cd web && npm run dev
```

The Studio runs at `http://localhost:3333/studio` and the website at `http://localhost:3000` by default. Publish articles in Studio to populate the website. If the dataset is private, copy `web/.env.example` to `web/.env.local` and add a read-only Sanity API token.
