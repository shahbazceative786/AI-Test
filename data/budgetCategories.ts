import { BudgetCategory } from '@/types';

export const budgetCategories: BudgetCategory[] = [
  {
    id: 'free',
    name: 'Free',
    range: '$0',
    description: 'Completely free models, often with usage limits.',
  },
  {
    id: 'budget',
    name: 'Budget-Friendly',
    range: '< $1/1M',
    description: 'Cost-effective models for high-volume applications.',
  },
  {
    id: 'standard',
    name: 'Standard',
    range: '$1-10/1M',
    description: 'Balanced pricing for most use cases.',
  },
  {
    id: 'premium',
    name: 'Premium',
    range: '$10-50/1M',
    description: 'Top-tier models for demanding applications.',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    range: 'Custom',
    description: 'Custom pricing for enterprise deployments.',
  },
];