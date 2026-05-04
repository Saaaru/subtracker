# Project AI Overview: SubClarity

## Technical Stack
- **Framework**: React 19 + Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first approach)
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **Routing**: React Router DOM v7

## Core Architecture
The project follows a modular, feature-based architecture optimized for mobile-first user experiences. It uses path aliases (`@/*`) for clean imports and route-based code splitting for performance.

### Directory Structure & File Map

```text
/
├── src/
│   ├── App.tsx             # Main router, uses React.lazy for code splitting
│   ├── main.tsx            # React entry point
│   ├── index.css           # Tailwind 4 configuration and global styles
│   ├── components/
│   │   ├── layout/         # UI elements persistent across routes
│   │   │   ├── TopBar.tsx      # App header with profile and search
│   │   │   └── BottomNav.tsx   # Mobile-style navigation bar
│   │   ├── features/       # Feature-specific logic and UI
│   │   │   ├── AddSubscription.tsx      # Form for adding new services
│   │   │   ├── Calendar.tsx             # Interactive payment calendar
│   │   │   ├── RenewalCard.tsx          # Card for upcoming renewals
│   │   │   ├── Services.tsx             # Subscription list and filters
│   │   │   ├── Settings.tsx             # Profile and app preferences
│   │   │   ├── SubscriptionDetails.tsx  # Service detail view
│   │   │   └── SubscriptionItem.tsx     # Reusable list item component
│   │   └── ui/             # Atomic components (shadcn-ready)
│   ├── pages/
│   │   └── Dashboard.tsx   # Main landing view (Overview)
│   ├── lib/
│   │   └── utils.ts        # Tailwind merge (cn) and other utilities
│   ├── types/
│   │   └── index.ts        # Global TypeScript interfaces
│   └── constants/
│       └── index.ts        # Mock data and global configuration
├── vite.config.ts          # Build optimizations (manualChunks, aliases)
├── tsconfig.json           # TypeScript and path alias configuration
└── package.json            # Scripts and dependencies
```

## Functional Logic
- **State Management**: Uses React's `useState` for local UI state. Data is currently mocked via `src/constants/index.ts`.
- **Navigation**: Client-side routing with `react-router-dom`. Features a sticky `TopBar` and fixed `BottomNav` to mimic a native mobile app.
- **Styling Tokens**: Custom theme tokens (colors like `primary`, `surface`, etc.) are defined in `src/index.css` using CSS variables and integrated into Tailwind via `@theme`.

## UI/UX Patterns
- **Mobile-First**: Designed specifically for viewport-constrained environments.
- **Glassmorphism**: Use of `backdrop-blur` and semi-transparent backgrounds for a premium feel.
- **Bento Design**: Dashboard and Settings use a grid-based "Bento" layout for clear information hierarchy.
- **Micro-animations**: Smooth transitions between pages and interactive elements using `motion`.

## Deployment Requirements
- Requires `Node.js` and `npm`.
- Optimized for static hosting (Vercel, Netlify, Cloudflare Pages).
- Supports `.env` for sensitive keys (like `GEMINI_API_KEY`).
