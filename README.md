# 📱 SubClarity

SubClarity is a premium, mobile-first subscription management application built with React 19, Vite, and Tailwind CSS v4. It helps users track their recurring expenses, visualize payment calendars, and optimize their digital budget.

## ✨ Key Features

- **Intuitive Dashboard**: Overview of monthly budget and category breakdowns.
- **Payment Calendar**: Interactive view of upcoming renewals and payment dates.
- **Subscription Management**: Detailed tracking of costs, categories, and billing cycles.
- **Mobile-Native Experience**: Designed for mobile viewports with a premium look and feel (Glassmorphism, Bento layouts).
- **Optimized Performance**: Route-based code splitting and manual chunking for fast load times.

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6
- **Styling**: Tailwind CSS v4, Motion (Animations)
- **Icons**: Lucide React
- **Routing**: React Router DOM v7

## 📂 Project Structure

```text
src/
├── components/
│   ├── features/    # Business logic & feature components
│   ├── layout/      # Persistent UI (Navbars)
│   └── ui/          # Atomic components
├── pages/           # Route views (Dashboard)
├── lib/             # Utilities (Tailwind merge)
├── types/           # TS Interfaces
└── constants/       # App data & constants
```

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm or pnpm

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build:prod
   ```

## 📖 AI Overview
For a more detailed technical breakdown intended for AI assistants, see [AI_OVERVIEW.md](./AI_OVERVIEW.md).
