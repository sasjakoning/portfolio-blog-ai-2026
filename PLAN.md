# Portfolio Site Rework — Plan

## Context

Reworking sasjakoning.com from the ground up with a new design and modern stack. This is not a migration of the old codebase — it's a fresh build informed by lessons from the original site and 2025 rework attempt.

**Reference projects:**
- **Original site:** `/Users/sasjakoning/Documents/portfolio-blog` — Nuxt 3, JS, production
- **2025 rework (partial):** `/Users/sasjakoning/Code/portfolio-blog-2025` — Nuxt 4, TS, linting configs, SCSS setup, architectural patterns
- **New project:** `/Users/sasjakoning/Code/portfolio-blog-ai-2026` — fresh start

---

## Stack

| Layer | Choice | Notes |
|---|---|---|
| **Framework** | Nuxt 4 + TypeScript | `app/` directory convention, pnpm |
| **CMS** | Storyblok (`@storyblok/nuxt` v10) | Use `deep: true` in `useAsyncStoryblok` for Nuxt 4 visual editor support |
| **Hosting** | Netlify | Free tier, zero-config Nuxt 4 support |
| **CSS** | SCSS + CSS custom properties + CSS layers + BEM | Use `api: 'modern-compiler'` in Vite SCSS config |
| **Icons** | `@nuxt/icon` | Official Nuxt module, built on Iconify, SSR-friendly |
| **Images** | `@nuxt/image` v2 | Storyblok CDN transforms + lazy loading |
| **Fonts** | `@nuxt/fonts` | Auto-detection and optimization |
| **State** | Pinia | Official Vue state management |
| **Code highlighting** | Shiki via `nuxt-shiki` | Build-time, zero client JS |
| **Analytics** | Cloudflare Web Analytics | Free, privacy-friendly, via `@nuxt/scripts` |
| **Linting** | `@antfu/eslint-config` + `@nuxt/eslint` | TAB indentation |
| **Style linting** | Stylelint | BEM enforcement, property order, strict values |
| **Rich text** | `@storyblok/richtext` VNode renderer | Type-safe rich text rendering |

---

## Pages

| Page | Route | Notes |
|---|---|---|
| Homepage | `/` | |
| Blog overview | `/blog` | Filterable listing |
| Weeknotes | `/blog/weeknotes` | Sub-category of blog |
| Blog post | `/blog/:slug` | Individual posts, rich text content |
| Projects overview | `/projects` | Filterable listing |
| Project | `/projects/:slug` | Individual project pages |
| About | `/about` | |
| Interesting links | `/links` | Curated link collection |
| Generic pages | `/:slug` | CMS-driven, allows creating new pages without code changes |

---

## Architecture (carry forward from 2025 project)

### Component organization — Atomic Design
```
app/components/
├── atoms/          → prefix: Atom,     global: true
├── molecules/      → prefix: Molecule, global: true
└── organisms/      → prefix: Organism, global: true
```
Each component in its own folder: `.vue`, `.scss`, `types.ts`

### SCSS structure
- CSS Layers: `@layer reset, default, atom, molecule, organism;`
- CSS custom properties for colors, spacing, corners, strokes
- Responsive mixins: `@mixin mobile`, `@mixin tablet`, `@mixin desktop`
- BEM naming enforced by Stylelint

### Configs to port from 2025 project
- `eslint.config.js` — @antfu/eslint-config with TAB overrides
- `stylelint.config.js` — BEM regex, property order, strict values, no floats
- SCSS variables and mixins

---

## Storyblok — Data Migration ⚠️

**This is a critical concern.** The new design will have different components than the current Storyblok setup. This means:

1. **New component schemas** will need to be defined in Storyblok to match the new design
2. **Existing content** (blog posts, projects, pages) will need to be migrated to the new schemas
3. **Rich text content** in blog posts should mostly survive as-is (it's format-agnostic), but any embedded Storyblok components within rich text will need mapping
4. **Images and assets** stay on Storyblok CDN — no migration needed there

### Migration approach (for when the time comes)
- Define new component schemas first, informed by the Figma designs
- Build a migration script using the Storyblok Management API to transform existing stories to the new schemas
- Test migration on a duplicate space before touching production
- Keep the old space intact until the new site is verified

**We'll tackle this after the designs are finalized and new components are defined.**

---

## Development Phases

### Phase 0 — Project Scaffold
- Initialize Nuxt 4 project
- Install dependencies
- Port linting configs and SCSS structure from 2025 project
- Configure Storyblok, Netlify, and other modules
- **Verify:** dev server runs, TS compiles, linting passes

### Phase 1 — Layouts & Routing
- Build layouts (will depend on designs)
- Set up all page routes
- Storyblok integration: fetching, preview mode, visual editor bridge
- SEO composable for meta/OG tags
- **Verify:** pages load from Storyblok, correct layouts apply

### Phase 2 — Design System & Core Components
- Implement atoms, molecules, organisms based on Figma designs
- Define new Storyblok component schemas to match
- **Verify:** components render with real CMS data

### Phase 3 — Blog System
- Blog overview with filtering (+ weeknotes sub-category)
- Blog post pages with rich text rendering
- Code highlighting, embeds, table of contents
- RSS feed
- **Verify:** all blog content types render correctly

### Phase 4 — Projects & Remaining Pages
- Projects overview with filtering
- Individual project pages
- About page
- Interesting links page
- Generic page support (catch-all for CMS-created pages)
- **Verify:** all pages complete

### Phase 5 — Storyblok Data Migration
- Write migration script (Management API)
- Test on duplicate Storyblok space
- Execute migration on production space
- **Verify:** all existing content renders correctly in new site

### Phase 6 — Polish & Testing
- Lighthouse audit (target: 95+ all categories)
- Cross-browser and responsive testing
- Accessibility audit
- Performance optimization

### Phase 7 — Deployment & Cutover
- Deploy to Netlify
- Configure custom domain (sasjakoning.com)
- Set up Cloudflare Web Analytics
- DNS cutover
- **Verify:** production build, analytics, domain resolution

---

## What's Needed Next

1. **Figma designs** — these will inform component structure, layouts, and Storyblok schema decisions
2. **Content audit** — review what exists in Storyblok to understand the migration scope
