# Dinesh Pawar Portfolio - React JS

Converted from the original Next.js App Router project to a Vite + React + TypeScript application.

## Stack
- React 18
- Vite
- TypeScript
- React Router DOM
- Tailwind CSS
- Framer Motion
- React Icons
- EmailJS
- React Helmet Async

## Run
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Main changes
- Next.js App Router pages converted to React Router routes.
- `next/link` converted to React Router `Link`.
- `next/image` converted to normal React `<img>` elements using `/public/images`.
- Next metadata converted to `react-helmet-async`.
- Next dynamic import for Resume replaced with a normal React import.
- Next navigation pathname replaced with React Router `useLocation`.
- Vercel Analytics/Speed Insights removed because they are Next/Vercel-specific.
- Existing portfolio components, assets, styling, animations, and content were retained.
