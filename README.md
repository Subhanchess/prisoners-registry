# Azerbaijani Political Prisoners Registry

A Next.js web platform for documenting and raising awareness about Azerbaijani political prisoners — journalists, activists, lawyers, politicians, and others imprisoned for the peaceful exercise of their fundamental rights.

## Features

- **Prisoner Registry** — Searchable, filterable list of documented cases
- **Case Detail Pages** — Individual profiles with charges, timeline, affiliations, and awards
- **Statistics Dashboard** — Aggregate data by status, category, and year
- **About / Methodology** — Transparent sourcing and selection criteria

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- Static data in `lib/prisoners-data.ts`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  page.tsx              # Homepage with stats & highlights
  prisoners/
    page.tsx            # Filterable prisoner list
    [id]/page.tsx       # Individual case detail
  statistics/page.tsx   # Statistics dashboard
  about/page.tsx        # About & methodology
components/
  Header.tsx
  Footer.tsx
  PrisonerCard.tsx
  StatCard.tsx
lib/
  prisoners-data.ts     # Data & helper functions
types/
  prisoner.ts           # TypeScript types
```

## Data Sources

Cases are sourced from reputable human rights organizations including Amnesty International, Human Rights Watch, CPJ, RSF, and Freedom Now.

## Adding Cases

Edit `lib/prisoners-data.ts` and add a new entry to the `prisoners` array following the `Prisoner` type in `types/prisoner.ts`.
