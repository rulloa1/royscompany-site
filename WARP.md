# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks

### Package Management
This project uses npm. Always use `npm install` for dependencies, not yarn or pnpm.

## Project Architecture

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict configuration
- **Styling**: Tailwind CSS v4 with custom CSS variables
- **Fonts**: Google Fonts (Inter as sans, Space Grotesk as display)
- **Animations**: Framer Motion
- **Image Optimization**: Next.js Image component

### Directory Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts and metadata
│   ├── page.tsx           # Landing page (aggregates all components)
│   ├── globals.css        # Global styles with CSS variables
│   ├── contact/           # Contact page route
│   ├── services/          # Services pages
│   │   └── web-design/    # Web design service detail page
│   └── works/             # Portfolio case study pages
│       ├── asterix-platform/
│       ├── noir-studio/
│       └── kōri-cold-brew/
└── components/            # Reusable UI components
    ├── Hero.tsx           # Landing hero section
    ├── Navbar.tsx         # Navigation (uses usePathname for active states)
    ├── FeaturedWorks.tsx  # Portfolio grid (3 featured projects)
    ├── Services.tsx       # Services overview with pricing cards
    ├── About.tsx          # About section
    ├── Clients.tsx        # Client logos/testimonials
    ├── Testimonials.tsx   # Customer testimonials
    ├── FAQ.tsx            # Frequently asked questions
    ├── Footer.tsx         # Site footer
    └── Showreel.tsx       # Video/media showcase
```

### Component Patterns
- **Landing Page Strategy**: The main page (`src/app/page.tsx`) is a composition of all major components in a specific order
- **Consistent Styling**: All components use Tailwind classes with consistent spacing (py-16 md:py-24 for sections)
- **Typography Hierarchy**: Display font (Space Grotesk) for headings, Inter for body text
- **Responsive Design**: Mobile-first approach with md: and lg: breakpoints
- **Image Handling**: All images stored in `/public/assets/` with Next.js Image optimization

### Styling System
- **CSS Variables**: Custom properties defined in `globals.css` for colors (`--background`, `--foreground`, `--accent`)
- **Theme Support**: Automatic light/dark mode support via CSS `prefers-color-scheme`
- **Color Palette**: Dark theme default (#0b0b0f background, #ededed foreground, #6ee7ff accent)
- **Tailwind Integration**: Uses `@theme inline` for CSS variable integration

### Navigation Architecture
- **Header Navigation**: Sticky navigation with backdrop blur and border
- **Route Structure**: 
  - `/` - Landing page with all sections
  - `/contact` - Contact form/information
  - `/services/web-design` - Service detail page
  - `/works/{project-name}` - Individual case studies
- **Client-Side Navigation**: Uses Next.js Link with hover states and active path detection

### Asset Management
- **Static Assets**: All images stored in `/public/assets/` with descriptive hash-based names
- **Image Optimization**: Always use Next.js Image component with proper `fill`, `alt`, and responsive props
- **Icons**: Mix of inline SVG and asset-based icons

### Development Patterns
- **TypeScript**: Strict configuration with path aliases (`@/*` maps to `./src/*`)
- **Component Structure**: Functional components with proper TypeScript interfaces
- **Imports**: Absolute imports using `@/` alias for cleaner code
- **Styling**: Utility-first Tailwind with component-specific custom styles when needed

### Build Configuration
- **Next.js Config**: Minimal configuration in TypeScript format
- **ESLint**: Uses Next.js recommended rules with TypeScript support
- **TypeScript**: ES2017 target with strict mode and incremental compilation

## Key Implementation Notes

### Custom Fonts
The site uses two Google Fonts with CSS variables:
- `--font-sans` (Inter) for body text
- `--font-display` (Space Grotesk) for headings
Use `font-[family-name:var(--font-display)]` for display typography.

### Component Composition
The landing page follows a specific section order that should be maintained:
Hero → Showreel → FeaturedWorks → Services → About → Clients → Testimonials → FAQ

### Responsive Images
Always provide proper aspect ratios and use Next.js Image with priority for above-fold content.

### Page Structure for Subpages
All subpages (contact, services, works) follow a consistent pattern:
- Sticky header with back navigation
- Main content area
- Consistent spacing and typography hierarchy
