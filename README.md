# Cake Shop (Antikode Frontend Developer Test)

A cake e-commerce front end: browse cakes, manage a cart with cake wording and
greeting card messages, set delivery details, sign in and check out.

This is a developer test built from the provided design. It is not an official
Union Bakery site.

**Stack:** Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4,
shadcn/ui (Base UI).

## Setup

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm test`.

> **Windows 11:** if Next.js fails with "Failed to load SWC binary" and "An
> Application Control policy has blocked this file", Smart App Control is
> blocking the unsigned native binary. Use WSL, or turn Smart App Control off.

## Environment variables

| Name | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the shop API | `https://api-natron.antikode.dev/api` |

The value is inlined at build time, so set it before building.

## Tests

```bash
npm test                # Jest + Testing Library
npm run test:coverage
```

Unit tests sit in `__tests__` folders next to the code. They cover price
formatting, the HTTP service (errors and rate-limit retry), cart messages,
delivery validation, the checkout flow (guest, success, failure, expired
session) and the "Add to Cart" stock rule.

## Project structure

Feature-driven, with a domain / infrastructure / presentation split.

```
src/
  app/          Routes only; each page re-exports from a feature
  commons/      HTTP service, auth core, shared types and utilities
  commons-ui/   shadcn components (systems/), shared molecules, layout
  features/     Auth, Cart, Checkout, Home, Product
    <Feature>/
      domain/          Types, repository contract, use cases, controller
      infrastructure/  API implementation, hooks, storage
      presentation/    Pages, organisms, molecules
```

## Implementation notes

- **Checkout:** guests can fill a cart. The drawer says up front that signing
  in is needed, and the button reads "Sign in to checkout". A guest is then
  sent to `/login?checkout=1`. The delivery details are
  kept in `sessionStorage`, and the order is placed automatically after login or
  registration. Success shows a toast and an order summary inside the cart
  drawer (no checkout page). If it fails, the cart reopens with the details
  filled in and the error shown. The API returns no order number, so none is
  displayed.
- **Session:** the access token is stored in `localStorage` because the API
  returns it in the response body. A production app should prefer an httpOnly
  cookie set by a server.
- **Data:** product data is fetched on the server and cached for a few minutes.
  Cart, auth and checkout call the API from the browser.
- **Rate limits:** requests answered with 429 are retried, except login and
  register.
- **API behaviour worked around:**
  - Each cart endpoint wraps the cart differently; use cases unwrap it.
  - Updating a line replaces both messages, and sending both empty changes
    nothing, so a single space is sent to clear them.
- **Accessibility:** semantic landmarks, skip link, labelled form controls with
  linked error messages, keyboard-operable size picker and dialogs, reduced
  motion respected.

## Creative additions

The brief invites ideas beyond the design:

- Order confirmation inside the cart drawer, summarising the items and delivery
  details, with "Continue shopping" leading to the shop.
- Skeletons while data and images load.
- A loading line at the top during page navigation and API requests.
- **Live cake preview:** wording appears on a drawn cake as it is typed, and a
  greeting card swings open to show the message.
- **Fly to cart:** the product photo arcs into the cart button, which bumps.
- **Shared element transition** from a product card to its detail photo
  (React `<ViewTransition>`; the page is fetched when the card is hovered or
  focused, to stay within the API's rate limit).
- **Signature cakes carousel:** moves every 4 seconds and loops. It pauses on
  hover or keyboard focus, has see-through arrows over the photos, supports
  swipe, and does not auto-play for reduced motion.
- **Home page motion:** headline revealed line by line, layered scroll-driven
  parallax and section reveals (CSS only; browsers without support show it statically).
- **Shop:** All / Best seller / Seasonal filters with a sliding underline and
  cards that glide into place, a "View cake" ribbon on hover, and cards that
  appear as they are scrolled into view.
- **Checkout progress:** a delivery truck drives along Cart, Delivery and Done.
- **Illustrated empty states:** a cake box opens when the cart is empty, and a
  cake gets nibbled on the "not found" page.
- **Sign in and register:** a cake mascot watches you type and covers its eyes
  for the password, the form shakes when something is wrong, and each password
  rule gets a self-drawing tick.
- **Order celebration:** a self-drawing check mark with a sprinkle burst.
- Small touches: a gliding size selector, rolling quantity digits and cart rows
  that collapse when removed.
- All motion is built with CSS, the Web Animations API and React, with no
  animation library, and is switched off for reduced motion.
- Live password rule checklist on registration.

## Assumptions

- Phone numbers are entered with a country code (Indonesia by default, plus a
  few nearby and common ones) and sent as one number, e.g. `+6281234567890`.
- "Stock is 0" means the selected variant has `availableForSale: false`; the API
  gives no stock count.
- The home page shows 4 products, as the brief says (the design shows 3).
- Prices are shown in thousands of rupiah, as in the design. Listing cards show
  the highest variant price, the only one the list endpoint returns.
- Delivery starts from the next day, in three fixed time slots.
- Cake wording is limited to 30 characters and card messages to 120.
- Best seller / seasonal labels are hardcoded where the API sends none.
- Photos on the home page are product photos standing in for the design artwork,
  and the logo is set in type.
- Not backed by the API, so not functional: forgot password, the newsletter
  checkbox, FAQ, terms, privacy and social links.
- Tablet layout has no design and was adapted from the mobile and desktop ones.
