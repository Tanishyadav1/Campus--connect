# CampusConnect

**CampusConnect** is a proposed campus event-discovery platform for Lovely Professional University (LPU) students. The platform aims to help students discover and engage with campus activities, clubs, workshops, competitions, and registration opportunities — all in one place.

> **Important:** This is a concept under development for a university marketing campaign. No mobile app, live event database, user account system, or app-download service currently exists. This website represents a proposed platform only.

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 3
- **Package Manager:** npm
- **Deployment Target:** Vercel (configured in later phases)

## Prerequisites

- Node.js 18.17 or later
- npm 9 or later

## Getting Started

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Run Type Checking

```bash
npm run type-check
```

### Run Linting

```bash
npm run lint
```

## Project Structure

```
campusconnect/
├── app/
│   ├── globals.css       # Global styles with Tailwind directives
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Homepage (Phase 2 landing page)
├── components/
│   ├── navbar.tsx        # Responsive navigation with mobile menu
│   ├── hero.tsx          # Hero section with CTAs and preview
│   ├── discovery-preview.tsx  # Category discovery cards
│   ├── how-it-works.tsx  # Three-step experience flow
│   ├── features.tsx      # Key benefits grid
│   ├── interest-cta.tsx  # Early-access interest section
│   ├── faq.tsx           # Accessible FAQ accordion
│   └── footer.tsx        # Site footer
├── public/               # Static assets
├── .gitignore
├── .env.example          # Environment variable template
├── next.config.js        # Next.js configuration
├── package.json
├── postcss.config.js     # PostCSS configuration for Tailwind
├── README.md
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── eslint.config.mjs     # ESLint flat config
```

## Phase 1 Scope (Foundation)

- ✅ Next.js 15 project setup with App Router
- ✅ TypeScript strict configuration
- ✅ Tailwind CSS 3 configuration with custom primary color palette
- ✅ Root layout with proper metadata
- ✅ Minimal responsive homepage foundation
- ✅ Git hygiene (.gitignore)
- ✅ Environment variable template
- ✅ Documentation

## Phase 2 Scope (Current — Premium UI/UX & Responsive Landing Page)

- ✅ **Navigation**: Responsive navbar with wordmark, navigation links (Discover, How It Works, Features, FAQ), primary CTA, and accessible mobile menu with keyboard support
- ✅ **Hero Section**: Two-column desktop layout with eyebrow, headline, supporting text, dual CTAs (scroll to Discover and Interest sections), animated background blobs, and interactive discovery preview panel with illustrative event cards
- ✅ **Discovery Preview**: Six category cards (Technical Workshops, Hackathons, Cultural Activities, Sports & Fitness, Clubs & Communities, Career & Networking) with icons, descriptions, event counts, and hover states — all explicitly labelled as concept preview
- ✅ **How It Works**: Three-step flow (Explore → Find Your Fit → Take Part) with icons, descriptions, and visual connector — labelled as proposed experience
- ✅ **Features**: Five benefit cards (One Discovery Starting Point, Interest-Based Exploration, Clear Event Information, Easier Access to Registration, Optional Reminders) with status badges (Proposed/Planned)
- ✅ **Interest CTA**: Dark-themed section with headline, supporting text, dual CTAs, statistic cards, and explicit development status notice
- ✅ **FAQ**: Eight honest questions/answers using semantic `<details>`/`<summary>` (implemented as accessible button-controlled disclosure) covering concept status, availability, event authenticity, registration, university endorsement, student input, data collection, and timeline
- ✅ **Footer**: Wordmark, description, section links, development status disclosure, copyright, and placeholder policy links
- ✅ **Design System**: Custom primary color scale, consistent spacing/typography scale, soft shadows, rounded corners, hover/focus transitions, reduced-motion support, accessible focus states
- ✅ **Accessibility**: Semantic landmarks, logical heading order, descriptive link text, accessible names for icon buttons, visible focus states, color contrast, reduced-motion support
- ✅ **Responsive Design**: Tested breakpoints at 320px, 390px, 768px, 1024px, 1280px, 1440px
- ✅ **Code Quality**: TypeScript strict, ESLint clean, production build successful, client components only where needed (Navbar, Hero, InterestCTA)

## Deferred to Later Phases

- **Phase 3:** Event discovery content, categories, search and filtering UI
- **Phase 4:** Google Forms integration for survey and early-access signup
- **Phase 5:** Campaign analytics, UTM tracking, QR tracking, SEO and expanded testing
- **Phase 6:** GitHub workflow, Vercel deployment and live-site validation

No analytics packages, backend services, authentication systems, or databases are included in Phase 2.

## License

This project is a concept demonstration for educational and campaign purposes.