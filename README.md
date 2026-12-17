# Confluencia Studio

Website for Confluencia, a web and brand studio from La Plata, Argentina. Built with React and Vite, deployed on Firebase Hosting.

**Live site:** [confluencia-studio.web.app](https://confluencia-studio.web.app/)

## What's inside

- **Home** with a video hero and the studio's services.
- **Web services landing** (`/servicios-web`): a long sales page with two fixed-price offers, process, past work (desktop and mobile screenshots), testimonials, FAQ and a sticky WhatsApp bar.
- **Events** (project clinic, recent dates) fed from a single agenda file.
- **Link-in-bio page** (`/enlaces`) for Instagram. Visitors who arrive through it get a floating "back to links" button on the rest of the site for that browser session.
- Animated page transitions and scroll restoration between routes.

## How it's built

- **React 19 + Vite + React Router 7.** One route per page, wrapped so each page change replays the entry animation.
- **Page → sections → components.** Long pages are split into sections (`src/sections`), and sections are built from small reusable components (`src/components`): `Title` picks the right heading level for each variant, `Card` adds dividers between its children and can render as a list or a link, `Button`, `Oferta`, `Proyecto` and more.
- **Content separated from layout.** Contact data (`src/data/contacto.js`), the monthly agenda (`src/data/agenda.js`) and lists like offers or past projects live in plain arrays, so text and prices change without touching markup.
- **Design tokens** as CSS custom properties in `src/Global.css`.
- **ESLint** with the React Hooks rules.

```
src/
├── components/   Reusable UI pieces (Title, Paragraph, Card, Button…)
├── sections/     Blocks of the web services landing
├── pages/        One file per route
├── data/         Contact info and agenda
├── assets/       Images, icons and video
├── App.jsx       Routes and page transitions
└── Global.css    Tokens, reset and base styles
```

## Run it locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run lint
```

Deploy: `npm run build` and then `firebase deploy` (hosting serves `dist/`, with all routes rewritten to `index.html`).

## How it was built

I turned Florencia's design into code, using [Claude](https://claude.ai) (Anthropic) as a coding assistant. I set up the component structure, directed the implementation, reviewed each change and handled the setup, build and deploy.

## Credits

- **Florencia**: content, brand design and UX design of the site.
- **Clara Di Sorbo**: front-end development (design to code) and deploy.
