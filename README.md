# Chai Reader — Frontend Assessment July 2026

An AI-powered book publishing pavilion built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Based on the provided Figma design.

---

## Live Preview

Run locally at **http://localhost:3000**

---

## Setup & Running

### Prerequisites
- Node.js 18+ (tested with v22.21.1)
- npm 10+

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build && npm start
```

---

## Features Implemented

### Pages / Views
| View | Route Trigger | Description |
|------|--------------|-------------|
| **Browse** | Default (/) | Category pills, recommended columns, horizontal shelves |
| **Book Detail** | Click any book card | 2-col layout, cover, metadata, reviews, "You might also like" |
| **Author Profile** | Click any author name/avatar | Bio header, two book grid sections |

### Interactive Components
- **Sidebar**: Persistent on desktop, mobile drawer with overlay backdrop
- **Header**: Dynamic breadcrumbs, search, wishlist panel, cart drawer, user profile dropdown
- **E-Reader**: Full-screen reading mode with Light/Sepia/Night themes, font size control, chapter navigation, scroll-tracked progress bar
- **Chat Drawer**: Slide-in AI companion per book/author with typing indicators, persona-conditioned responses, and preset questions
- **Book Cover**: CSS-rendered 3D book covers — no broken images, purely gradient-based with geometric patterns

### Design Fidelity (Figma Match)
- Cream/beige sidebar (`#FAF6F0`) matching Figma
- Deep purple author link color (`#4C1D95`)
- Blue genre pill tags (`bg-[#EFF6FF]` / `text-[#1E40AF]`)
- Black primary buttons / white border secondary buttons
- Serif fonts via **Playfair Display**, sans via **Inter**
- Micro-animations: fade-in, slide-left, scale-up, bounce typing dots

---

## Architecture

```
src/
├── app/
│   ├── layout.tsx       # Root layout — fonts, SEO metadata
│   ├── page.tsx         # Main app orchestrator (view state machine, data flow)
│   └── globals.css      # Tailwind base + custom animations & scrollbars
├── components/
│   ├── Sidebar.tsx        # Navigation sidebar (persistent + mobile drawer)
│   ├── Header.tsx         # Breadcrumbs, search, wishlist, cart, user panel
│   ├── BrowseView.tsx     # Browse screen with category pills & horizontal shelves
│   ├── BookDetailView.tsx # Two-column book detail with metadata & reviews
│   ├── AuthorProfileView.tsx # Author bio + two book grids
│   ├── BookCover.tsx      # CSS 3D book cover component (no image dependencies)
│   ├── ChatDrawer.tsx     # Slide-in AI chat drawer with persona responses
│   └── EReader.tsx        # Full-screen e-reader with reading modes
└── data/
    └── books.ts           # Typed mock data: books, authors, reviews
```

### State Management
All state lives in `page.tsx` and is passed via props — no external state library needed. The single-page architecture uses a `activeView` enum (`browse | book-detail | author-profile`) as the routing mechanism, making it **Capacitor-friendly** (no Next.js router required for mobile wrapping).

---

## Libraries Used

| Library | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.9 | React framework with App Router |
| `react` | 19.2.4 | UI library |
| `typescript` | ^5 | Type safety |
| `tailwindcss` | ^4 | Utility-first CSS |
| `lucide-react` | ^1.22 | Icon set (Heart, Cart, Star, etc.) |
| `next/font/google` | built-in | Inter + Playfair Display fonts |

---

## Assumptions Made

1. **No backend/API**: All data is mocked in `src/data/books.ts` since the assessment focused on frontend quality.
2. **Author images**: Used Unsplash placeholder URLs for author photos; `onError` fallbacks render gradient-initialed circles if the URLs are unavailable.
3. **AI Chat**: Implemented as a simulated conversational UI — responses are persona-conditioned JavaScript strings. In production, this would call an LLM API.
4. **E-Reader content**: Three chapters of generated content for "Death before Breakfast". A real reader would fetch EPUB/PDF content.
5. **Routing**: Single-page state machine instead of file-based routing — this keeps the app compatible with Capacitor mobile builds without extra configuration.
6. **Cart price**: Mock price of $14.99 per book — no real payment integration.
7. **Figma design note**: The design contained some placeholder repeats (e.g., identical "Psychology of Money" text across cards) — replaced with unique, appropriate book data per card.

---

## Trade-offs

- **CSS gradients vs. real images**: Chose fully CSS-drawn book covers for reliability (no broken image 404s in assessment environment). A production version would use actual cover art via a CDN.
- **Client-side state vs. server components**: Marked the main page as `"use client"` to support interactions. With more time, I would lift static content (browse shelves) to Server Components and keep only interactive state at the leaf level.
- **No URL routing**: Navigation is view-state driven, not URL-based. With more time, I'd add Next.js dynamic routes (`/books/[id]`, `/authors/[id]`) for deep-linking and browser history support.

---

## Improvements With More Time

1. **Real Next.js routing** (`/browse`, `/books/[slug]`, `/authors/[slug]`) with SSG for SEO
2. **Keyboard Accessibility** — full `aria-*` attributes, focus management in drawers
3. **Real AI integration** — call GPT/Gemini API for the chat drawer
4. **Animations via Framer Motion** — page-level enter/exit transitions
5. **EPUB parser** — load actual book content in the E-Reader from Project Gutenberg API
6. **Capacitor integration** — wrap with Capacitor, configure native splash screen, iOS/Android safe areas
7. **User auth** — real profile via NextAuth.js or Supabase
8. **Infinite scroll or pagination** for large book catalogs
9. **Unit tests** with Vitest + React Testing Library

---

## Capacitor Readiness

- No browser-specific global APIs (`window.location.href` used only for scroll, never for routing)
- No server-side-only features on the main page
- CSS layout uses `h-screen` + `overflow-hidden` patterns compatible with native viewport constraints
- No Next.js `headers()` or `cookies()` on interactive components
- Can be wrapped with: `npx cap init && npx cap add android && npx cap add ios`
