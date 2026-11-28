# Nova Studio

A single-page website for **NOVA Studio**, an independent creative design studio. The site presents the studio's services, a selection of concept work, and a contact form in a responsive layout built with Next.js and plain CSS.

Built as part of the **Weboin internship**.

## Tech Stack

- **Next.js** (App Router): Framework and routing
- **React**: UI components
- **TypeScript (TSX)**: Typed components
- **CSS**: Plain CSS with one stylesheet per component
- **lucide-react**: Icon library
- **Google Fonts**: Space Grotesk and DM Sans

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  Navbar/
  Hero/
  Services/
  Portfolio/
  Contacts/
  Footer/
public/
  images/
```

## Setup Instructions

### Prerequisites

- Node.js (LTS version recommended)
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/PRITHIBA-G/nova-studio.git
```

2. Open the project folder:

```bash
cd nova-studio
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

## Features

- Responsive layout for desktop, tablet, and mobile
- Mobile navigation menu
- Smooth scrolling between sections
- Four service cards with hover effects
- Responsive portfolio grid
- Contact form with required-field validation and success message
- CSS-based hero artwork with floating animation
- Accessible labels for interactive elements

## Assumptions and Notes

- **Contact Form:** This is a front-end demo. Submitting the form displays a confirmation message; no data is sent or stored.
- **Portfolio:** Adlync Media, Tecron, Debongo, and Finora are concept projects and are not affiliated with real brands.
- **Images:** Portfolio images are stored in `public/images/`.
- **Navigation:** All sections are part of a single-page layout.
- **Styling:** Component stylesheets are imported through the root layout.

## Live Demo

https://nova-studio-virid-one.vercel.app/

## GitHub Repository

https://github.com/PRITHIBA-G/nova-studio

## License

All rights reserved. © 2026 NOVA Studio.

## Author

[PRITHIBA-G](https://github.com/PRITHIBA-G)
