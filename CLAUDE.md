# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NexusAI is a multi-page SaaS application for browsing and comparing AI models. Built with Next.js 14 (App Router), TypeScript, and Material-UI v5.

## Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

### App Structure (Next.js App Router)

```
app/
├── page.tsx              # Landing page (/)
├── layout.tsx            # Root layout with MUI theme + LanguageProvider
├── dashboard/page.tsx    # Chat Hub - AI model recommendations
├── marketplace/page.tsx # Browse/filter AI models
├── discover/page.tsx   # New/featured models discovery
├── agents/page.tsx     # Pre-built AI agent templates
├── signin/page.tsx     # Authentication
├── signup/page.tsx
└── api/subscribe/      # Newsletter API endpoint
```

### State Management

Three React contexts for global state:

1. **LanguageProvider** (`contexts/LanguageContext.tsx`)
   - i18n support with `useTranslation()` hook
   - Translation files in `locales/*.json`
   - Currently supports: EN, ES, FR, DE, ZH, JA

2. **ChatProvider** (`contexts/ChatContext.tsx`)
   - Selected model state
   - Chat messages history
   - Used in: `/dashboard`

3. **MarketplaceProvider** (`contexts/MarketplaceContext.tsx`)
   - Filter state (labs, useCases, budget, search)
   - Model comparison selection
   - Used in: `/marketplace`

### Data Layer

All static content lives in `data/` as TypeScript files:
- `models.ts` - AI models (150+ entries)
- `labs.ts` - AI organizations
- `comparisons.ts` - Model comparison data
- `news.ts` - News items
- `useCases.ts` - Use case categories
- `stats.ts` - Statistics
- `budgetCategories.ts` - Budget filter options

Import via barrel: `import { models, labs } from '@/data'`

### Theme

Single light theme (no dark mode) defined in `theme/theme.ts`:
- Primary: `#7c3aed` (purple)
- Secondary: `#ec4899` (pink)
- Background: `#fafbfc`
- Uses MUI v5 with custom shadows array

### Component Organization

```
components/
├── common/      # Reusable UI (Button, Card, Modal, SearchBar, EmptyState)
├── cards/       # Data display cards (ModelCard)
├── chat/        # Chat Hub components (ChatArea, ChatInput, SidebarModelsList)
├── home/        # Landing page sections (Hero, Stats, FeaturedModels, etc.)
├── layout/      # Shared layout (Header, Footer, Container, LanguageSelector)
├── marketplace/ # Marketplace components (FilterBar, ModelGrid, CompareDrawer)
└── ui/          # Legacy UI components (SectionTitle, LabCard, NewsCard)
```

### Path Aliases

Configured in `tsconfig.json`:
- `@/` → root directory
- Use: `import { models } from '@/data'`

### Key Patterns

**Page with Context:**
```tsx
export default function Page() {
  return (
    <SomeProvider>
      <PageContent />
    </SomeProvider>
  );
}
```

**Using translations:**
```tsx
import { useTranslation } from '@/contexts/LanguageContext';

function Component() {
  const t = useTranslation();
  return <h1>{t('nav.marketplace')}</h1>;
}
```

**Adding new model data:**
```tsx
// data/models.ts
{
  id: 'unique-id',
  name: 'Model Name',
  lab: 'Lab Name',
  description: '...',
  pricing: '$X / 1M tokens',
  features: ['Feature 1', 'Feature 2'],
  useCases: ['coding', 'writing'],
  isNew: boolean,
  isFeatured: boolean,
}
```

## ISR Configuration

Homepage uses ISR with 1-hour revalidation:
```tsx
export const revalidate = 3600; // In page.tsx
```

## API Routes

- `POST /api/subscribe` - Newsletter subscription
  - Validates email with Zod
  - Supports Mailchimp/SendGrid (env vars)
  - Falls back to console.log in dev

## Environment Variables

Required for newsletter:
```
MAILCHIMP_API_KEY=xxx
MAILCHIMP_LIST_ID=xxx
# OR
SENDGRID_API_KEY=xxx
SENDGRID_LIST_ID=xxx
```

## Adding a New Page

1. Create `app/newpage/page.tsx`
2. Add route to Header navigation (`components/layout/Header.tsx`)
3. Add translation keys to `locales/en.json` (and other locales)
4. If page needs context, wrap with appropriate Provider

## Adding a New Component

1. Create in appropriate `components/` subdirectory
2. Export from `components/*/index.ts`
3. Import via `@/components/path/Component`