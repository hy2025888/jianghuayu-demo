# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 marketing website for "Nano Banana" - an AI image editing tool. It's a clone/recreation focusing on modern web technologies and smooth user experience. The project uses TypeScript, React Server Components, Tailwind CSS, and shadcn/ui components.

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict type checking
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Special**: Same Runtime JSX integration (`jsxImportSource: "same-runtime/dist"`)
- **Package Manager**: Supports npm, yarn, pnpm, or bun
- **Deployment**: Configured for Netlify

## Development Commands

```bash
# Start development server with Turbopack
npm run dev
# or with other package managers
bun dev

# Build for production
npm run build

# Start production server
npm run start

# Lint and type check
npm run lint

# Format code with Biome
npm run format
```

## Code Quality Tools

- **TypeScript**: Strict configuration with path aliases (`@/*` → `./src/*`)
- **ESLint**: Next.js + TypeScript rules with relaxed accessibility rules
- **Biome**: Primary formatter and linter (double quotes, space indentation)
- **Accessibility**: Many a11y rules disabled for this marketing site

## Architecture

### Directory Structure
```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with fonts and Same Runtime script
│   ├── page.tsx        # Main landing page
│   ├── ClientBody.tsx  # Client-side body wrapper
│   └── globals.css     # Tailwind base + shadcn/ui variables
├── components/
│   └── ui/             # shadcn/ui components (Button, Card, Badge, etc.)
└── lib/
    └── utils.ts        # Utility functions (cn for className merging)
```

### Key Architectural Patterns

1. **Server Components First**: Main page is a Server Component with interactive elements handled by shadcn/ui
2. **Design System**: Uses CSS variables for theming with light/dark mode support
3. **Same Runtime Integration**: Special JSX runtime loaded via external script in layout
4. **Image Optimization**: Configured for external image domains (Unsplash, same-assets.com)
5. **Responsive Design**: Mobile-first with Tailwind breakpoints

### Component Organization

- **shadcn/ui components**: Pre-built, customizable UI primitives in `src/components/ui/`
- **Styling**: Uses `cn()` utility to merge Tailwind classes with CVA variants
- **Icons**: Lucide React icons throughout the interface
- **Layout**: Fixed header with gradient backgrounds and sticky navigation

## Development Guidelines

1. **Component Development**:
   - Use shadcn/ui components as base building blocks
   - Follow the existing CVA pattern for component variants
   - Maintain the yellow/orange gradient brand theme

2. **Styling**:
   - Use Tailwind utility classes primarily
   - CSS variables defined in globals.css for consistent theming
   - Prefer gradient backgrounds and rounded corners for brand consistency

3. **TypeScript**:
   - Strict type checking enabled
   - Use proper React component typing
   - Leverage path aliases for clean imports

4. **Images**:
   - External images from configured domains are optimized
   - Use Next.js Image component for performance when possible

## Deployment Configuration

- **Netlify**: Uses Bun for builds, publishes `.next` directory
- **Image Domains**: Configured for Unsplash and same-assets.com remote images
- **Environment**: Skips Netlify Next.js plugin for custom configuration

## Linting Rules

The project has relaxed linting rules suitable for a marketing site:
- Unused variables warnings disabled
- Many accessibility rules disabled
- Image alt text requirements relaxed
- TypeScript warnings for unsupported versions disabled