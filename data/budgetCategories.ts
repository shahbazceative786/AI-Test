import { BudgetCategory } from '@/types';

export const budgetCategories: BudgetCategory[] = [
  {
    id: 'free',
    name: 'Free & Open Source',
    range: '$0',
    description: 'Completely free models, often with self-hosting options. Examples: Llama 4 Maverick, DeepSeek-V3, DeepSeek-R1.',
  },
  {
    id: 'budget',
    name: 'Budget — Under $0.50/1M',
    range: '< $0.50/1M',
    description: 'Cost-effective models for high-volume applications. Examples: Gemini 3.1 Flash-Lite, Mistral Medium, Nemotron Nano.',
  },
  {
    id: 'midrange',
    name: 'Mid-Range — $1–$5/1M',
    range: '$1–$5/1M',
    description: 'Balanced pricing for most use cases. Examples: Claude Sonnet 4.6, Claude Haiku 4.5, Gemini 3.1 Pro, GPT-5.4.',
  },
  {
    id: 'premium',
    name: 'Premium — $5+/1M',
    range: '$5+/1M',
    description: 'Top-tier models for demanding applications. Examples: Claude Opus 4.6, Sora 2 Pro, gpt-image-1.5.',
  },
];