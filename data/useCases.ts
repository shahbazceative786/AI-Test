import { UseCase } from '@/types';

export const useCases: UseCase[] = [
  {
    id: 'coding',
    name: 'Coding & Development',
    icon: '💻',
    description: 'Code generation, debugging, code review, and technical documentation.',
    modelCount: 12,
  },
  {
    id: 'writing',
    name: 'Content Writing',
    icon: '✍️',
    description: 'Blog posts, articles, marketing copy, and creative writing.',
    modelCount: 15,
  },
  {
    id: 'analysis',
    name: 'Data Analysis',
    icon: '📊',
    description: 'Data processing, analysis, visualization, and insights generation.',
    modelCount: 10,
  },
  {
    id: 'research',
    name: 'Research',
    icon: '🔬',
    description: 'Literature review, fact-checking, summarization, and knowledge synthesis.',
    modelCount: 14,
  },
  {
    id: 'chat',
    name: 'Conversational AI',
    icon: '💬',
    description: 'Chatbots, virtual assistants, and customer support automation.',
    modelCount: 18,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: '🏢',
    description: 'Business intelligence, document processing, and workflow automation.',
    modelCount: 8,
  },
];