import { ModelComparison } from '@/types';

export const comparisonModels: ModelComparison[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    lab: 'OpenAI',
    pricing: {
      input: '$10/1M',
      output: '$30/1M',
      notes: '*Pricing for standard tier',
    },
    context: '128K tokens',
    features: ['Vision', 'Function calling', 'JSON mode', 'Assistants API'],
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    lab: 'Anthropic',
    pricing: {
      input: '$15/1M',
      output: '$75/1M',
      notes: '*Most capable Claude',
    },
    context: '200K tokens',
    features: ['Vision', 'Tool use', 'Multilingual', 'Large context'],
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    lab: 'Anthropic',
    pricing: {
      input: '$3/1M',
      output: '$15/1M',
      notes: '*Best value',
    },
    context: '200K tokens',
    features: ['Vision', 'Fast inference', 'Tool use', 'Artifacts'],
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    lab: 'Google',
    pricing: {
      input: '$3.50/1M',
      output: '$10.50/1M',
      notes: '*Free tier available',
    },
    context: '1M tokens',
    features: ['Video understanding', 'Multimodal', 'Code execution', 'Large context'],
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    lab: 'OpenAI',
    pricing: {
      input: '$5/1M',
      output: '$15/1M',
      notes: '*Multimodal native',
    },
    context: '128K tokens',
    features: ['Vision', 'Audio', 'Real-time', 'Function calling'],
  },
  {
    id: 'llama-3-70b',
    name: 'Llama 3 70B',
    lab: 'Meta',
    pricing: {
      input: 'Free',
      output: 'Free',
      notes: '*Self-hosted only',
    },
    context: '128K tokens',
    features: ['Open source', 'Commercial use', 'Fine-tuning', 'Self-hosted'],
  },
  {
    id: 'mistral-large',
    name: 'Mistral Large',
    lab: 'Mistral AI',
    pricing: {
      input: '$4/1M',
      output: '$12/1M',
      notes: '*European hosting',
    },
    context: '32K tokens',
    features: ['Multilingual', 'Function calling', 'Fast', 'EU hosting'],
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude 3 Haiku',
    lab: 'Anthropic',
    pricing: {
      input: '$0.25/1M',
      output: '$1.25/1M',
      notes: '*Most affordable',
    },
    context: '200K tokens',
    features: ['Fastest', 'Cost-effective', 'Vision', 'High throughput'],
  },
];

export const comparisonFeatures = [
  'Context Window',
  'Vision Capability',
  'Function Calling',
  'Multilingual',
  'Fine-tuning',
  'Self-hosting',
  'Real-time API',
  'Training Data Cutoff',
];