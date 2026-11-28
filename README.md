# Nova Studio

A single-page website for **NOVA Studio**, an independent creative design studio. The site presents the studio's services, a selection of concept work, and a contact form, in a responsive layout built with Next.js and plain CSS.

Built as part of the **Weboin internship**.

## Tech Stack

- **Next.js** (App Router): framework and routing
- **React**: UI components
- **TypeScript** (TSX): typed components
- **CSS**: plain CSS with one stylesheet per component, plus `globals.css` for the reset and base styles
- **lucide-react**: icon set (arrows, menu, service icons)
- **Google Fonts**: Space Grotesk (headings) and DM Sans (body text)

## Project Structure

```
app/          Next.js app files (layout, page, globals.css)
components/   Navbar, Hero, Services, Portfolio, Contact, Footer
              (each with its own .css file)
public/       Static assets
  images/     Portfolio cover images (see below)
```

## Setup Instructions

### Prerequisites

- A current LTS version of [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

1. Clone the repository and open the project folder:

   ```bash
   git clone https://github.com/PRITHIBA-G/nova-studio.git
   cd nova-studio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Make sure the portfolio images exist in `public/images/`:

   - `adlync.jpg`
   - `tecron.jpg`
   - `debongo.jpg`
   - `finora.jpg`

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

## Features

- Fully responsive layout with breakpoints for tablet and mobile
- Mobile navigation menu that opens and closes with a toggle button and closes after a link is tapped
- Smooth scrolling between sections using anchor links
- Services section with four service cards and hover effects
- Portfolio grid: 3 cards per row on desktop, 2 on tablet, 1 on mobile
- Contact form with required-field validation and a success message
- Hero artwork built entirely with CSS (grid, orb, ring and block shapes) with a floating orb animation
- Accessible labels on icon-only links and the mobile menu button

## Assumptions and Notes

- **The contact form is a front-end demo.** Submitting it only shows a confirmation message. No data is sent or stored. To make it functional, connect it to an email service or an API route.
- **The portfolio projects are concept work.** Adlync Media, Tecron, Debongo and Finora are independent concept projects, and the site states that they are not affiliated with real brands.
- **Fonts** (Space Grotesk and DM Sans) are assumed to be loaded in `app/layout.tsx`, for example with `next/font` or a Google Fonts link. Without them, the browser falls back to `sans-serif`.
- **Portfolio images** are referenced from `public/images/` and must be present for the cover images to display.
- **The design is single-page.** All navigation links point to section anchors (`#services`, `#work`, `#contact`) rather than separate routes.
- **Global CSS is shared across components.** For example, the `.eyebrow` and `.logo` classes are defined in one stylesheet and reused in others, so all component stylesheets need to be imported.

## License

All rights reserved. © 2026 NOVA Studio.

## Author

[PRITHIBA-G](https://github.com/PRITHIBA-G)
