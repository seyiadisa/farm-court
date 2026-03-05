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
- **Components**: Shadcn UI with HugeIcons
- **Fonts**: Albert Sans loaded via `next/font/google`, applied as CSS variables
- **Path alias**: `@/*` maps to the project root

## Project Layout

- `app/layout.tsx` — Root layout with metadata and font setup
- `app/globals.css` — Tailwind import and CSS custom properties for theming
- `assets/styles/tokens.css` — Design token definitions (colors, etc.)
- `public/` — Static assets (SVGs)

### Route groups

```text
app/
  auth/
    (side-image)/layout.tsx     — Split grid: cover image (desktop) + form panel
    (center-card)/layout.tsx    — Purple bg + centered white card
  (main)/layout.tsx             — Renders <TopPurpleBar /> (primary/base), wraps all main routes
    (compact-nav)/
      layout.tsx                — <MainHeaderCompact>: small logo + Home + About + Special offers
      page.tsx                  — Home page
    (full-nav)/
      layout.tsx                — <MainHeaderFullLogo>: full logo + Home + About
      (with-breadcrumbs)/
        layout.tsx              — Adds <Breadcrumbs /> above children; auto-generates from URL or accepts items prop
```

### Layout components

All in `components/layout/`:

- `top-purple-bar.tsx` — Phone + email + social icons on `bg-primary`
- `auth-side-image.tsx` — Configurable cover image with optional overlay tint
- `main-header-full-logo.tsx` — Full logo header with account/cart affordance
- `main-header-compact.tsx` — Compact header with search/account/cart cluster
- `breadcrumbs.tsx` — Client component; path-based auto-generation or explicit `items` prop
