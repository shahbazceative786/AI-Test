# NexusAI - AI Model Directory

A comprehensive directory of AI models built with Next.js 14, TypeScript, and Material-UI v5.

## Features

- **Model Directory**: Browse 150+ AI models from 25+ labs
- **Comparison Table**: Side-by-side model comparisons with pricing
- **Use Case Filters**: Find models by coding, writing, analysis, and more
- **Budget Filters**: Filter models by pricing tiers
- **AI Labs**: Explore models by organization
- **Trending News**: Latest AI industry updates
- **Newsletter**: Subscribe for updates
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Material-UI v5
- **Styling**: Emotion (CSS-in-JS)
- **Form Handling**: React Hook Form + Zod
- **Progress Bar**: nextjs-toploader

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nexusai
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your email service (optional):
   - For Mailchimp: Add `MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID`
   - For SendGrid: Add `SENDGRID_API_KEY` and `SENDGRID_LIST_ID`

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
nexusai/
├── app/                    # Next.js App Router
│   ├── api/                # API routes
│   │   └── subscribe/      # Newsletter subscription
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout with MUI theme
│   └── page.tsx            # Homepage
├── components/
│   ├── home/               # Homepage sections
│   ├── layout/             # Layout components
│   └── ui/                 # Reusable UI components
├── data/                   # Static data files
├── theme/                  # MUI theme configuration
├── types/                  # TypeScript interfaces
└── utils/                  # Utility functions
```

## Data Management

All content is stored as TypeScript files in the `data/` directory:

- `models.ts` - AI model data
- `labs.ts` - AI lab/organization data
- `comparisons.ts` - Comparison table data
- `news.ts` - News items
- `useCases.ts` - Use case categories
- `stats.ts` - Statistics
- `budgetCategories.ts` - Budget filter options

To add or modify content, simply edit the corresponding file.

## ISR (Incremental Static Regeneration)

The homepage uses ISR with a 1-hour revalidation period:

```typescript
export const revalidate = 3600; // 1 hour
```

This ensures the page is regenerated periodically while maintaining fast load times.

## Newsletter API

The `/api/subscribe` endpoint handles newsletter subscriptions:

- Validates email using Zod
- Supports Mailchimp and SendGrid
- Falls back to console logging in development

## Customization

### Theme

Edit `theme/theme.ts` to customize:
- Color palette
- Typography
- Component styles
- Dark/light mode colors

### Adding New Models

Edit `data/models.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Model Name',
  lab: 'Lab Name',
  description: 'Description...',
  pricing: '$X / 1M tokens',
  features: ['Feature 1', 'Feature 2'],
  useCases: ['coding', 'writing'],
  isNew: false,
  isFeatured: false,
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.