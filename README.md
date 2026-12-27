# QuoteDesk

A lightweight quote calculator for sales teams. Pick products, set quantities and watch the total update as you go. Everything runs in the browser, with no backend or database.

**Live demo:** `https://Uriarte-Anyl.github.io/tiny-quote-calc/`

## Features

### Quote building
- Catalog of 10 NVIDIA products with prices in US dollars
- Type a quantity or use the add and remove buttons
- Clear a product's quantity in one click
- Limit of 10,000 units per product
- Unavailable products are clearly marked and cannot be added

### Totals and discount
- Live line amounts, subtotal, discount and total
- 10% discount on orders of 100 units or more, counted across all products
- Progress bar showing how close the order is to the discount
- Summary section anchored to the bottom of the screen

### Finding products
- Filter by availability: all, available or unavailable
- Sort by price: low to high, high to low or default order

### Saved quotes
- Save a quote with the customer's name
- View saved quotes with their items, date and total
- Quotes survive a page refresh and are cleared when the browser tab is closed

### Interface
- Admin-panel layout with a collapsible sidebar
- Fixed table column widths, so the layout stays steady as amounts grow
- Greyed-out controls (such as Print, Send and Reports) are visual placeholders

> Product prices and availability are sample data.

## Built with

- React and TypeScript
- Vite
- Tailwind CSS and shadcn/ui
- Lucide icons
- Oxlint
- GitHub Pages

## Getting started

You need [Node.js](https://nodejs.org) installed.

```bash
npm install
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Type-checks and builds the app |
| `npm run preview` | Previews the built app |
| `npm run lint` | Checks the code with Oxlint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
  components/   Interface sections (sidebar, header, table, summary, saved quotes)
  data/         Product list
  utils/        Calculations, filtering and quote storage
  types.ts      Shared data types
  App.tsx       Main app and state
```
