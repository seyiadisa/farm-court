# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm start        # Start production server
npm run lint     # ESLint with Next.js core-web-vitals + typescript rules
```

## Architecture

- **Next.js 16** with App Router (not Pages Router), React 19, TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS v4 via PostCSS; dark mode via CSS custom properties and `prefers-color-scheme`
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google`, applied as CSS variables
- **Path alias**: `@/*` maps to the project root

## Project Layout

- `app/layout.tsx` — Root layout with metadata and font setup
- `app/page.tsx` — Home page (server component by default)
- `app/globals.css` — Tailwind import and CSS custom properties for theming
- `public/` — Static assets (SVGs)

This is a fresh Next.js bootstrap — no database, API routes, auth, or state management configured yet.
