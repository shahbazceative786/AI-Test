import { AILab } from '@/types';

export const labs: AILab[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'Creators of GPT models and ChatGPT. Leading AI research organization.',
    modelCount: 8,
    website: 'https://openai.com',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'AI safety company building reliable, interpretable, and steerable AI systems.',
    modelCount: 6,
    website: 'https://anthropic.com',
  },
  {
    id: 'google',
    name: 'Google DeepMind',
    description: 'Google\'s AI division combining DeepMind and Google Brain research.',
    modelCount: 5,
    website: 'https://deepmind.google',
  },
  {
    id: 'meta',
    name: 'Meta AI',
    description: 'Open-source AI research from Meta. Creators of LLaMA models.',
    modelCount: 4,
    website: 'https://ai.meta.com',
  },
  {
    id: 'mistral',
    name: 'Mistral AI',
    description: 'European AI company focused on efficient, open models.',
    modelCount: 4,
    website: 'https://mistral.ai',
  },
  {
    id: 'cohere',
    name: 'Cohere',
    description: 'Enterprise AI platform with multilingual models optimized for business.',
    modelCount: 3,
    website: 'https://cohere.com',
  },
  {
    id: 'databricks',
    name: 'Databricks',
    description: 'Lakehouse AI platform with open models for enterprise.',
    modelCount: 2,
    website: 'https://databricks.com',
  },
  {
    id: 'stability',
    name: 'Stability AI',
    description: 'Open AI company known for Stable Diffusion and open generative models.',
    modelCount: 3,
    website: 'https://stability.ai',
  },
];