import { ModelComparison } from '@/types';

export const comparisonModels: ModelComparison[] = [
  {
    id: 'claude-opus-4-6',
    name: 'Claude Opus 4.6',
    lab: 'Anthropic',
    pricing: {
      input: '$15/1M',
      output: '$75/1M',
      notes: '*Most capable Claude',
    },
    context: '1M tokens',
    features: ['Adaptive Thinking', 'Vision', 'Tool use', 'Artifacts', '1M context'],
  },
  {
    id: 'claude-sonnet-4-6',
    name: 'Claude Sonnet 4.6',
    lab: 'Anthropic',
    pricing: {
      input: '$3/1M',
      output: '$15/1M',
      notes: '*Best value',
    },
    context: '1M tokens',
    features: ['Adaptive Thinking', 'Vision', 'Fast inference', 'Tool use', '1M context'],
  },
  {
    id: 'gpt-5-4',
    name: 'GPT-5.4',
    lab: 'OpenAI',
    pricing: {
      input: '$10/1M',
      output: '$30/1M',
      notes: '*Computer-use agents',
    },
    context: '1M tokens',
    features: ['Vision', 'Computer-use agents', 'Function calling', 'JSON mode'],
  },
  {
    id: 'gemini-3-1-pro',
    name: 'Gemini 3.1 Pro',
    lab: 'Google',
    pricing: {
      input: '$3.50/1M',
      output: '$10.50/1M',
      notes: '*5M context',
    },
    context: '5M tokens',
    features: ['Thought signatures', 'Video understanding', 'Multimodal', 'Code execution'],
  },
  {
    id: 'grok-4-1',
    name: 'Grok-4-1',
    lab: 'xAI',
    pricing: {
      input: '$8/1M',
      output: '$24/1M',
      notes: '*Real-time X data',
    },
    context: '2M tokens',
    features: ['4-agent architecture', 'Real-time X data', 'Vision', 'Function calling'],
  },
  {
    id: 'llama-4-maverick',
    name: 'Llama 4 Maverick',
    lab: 'Meta',
    pricing: {
      input: 'Free',
      output: 'Free',
      notes: '*Self-hosted',
    },
    context: '128K tokens',
    features: ['Open source', 'Commercial use', '400B MoE', 'Fine-tuning'],
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1',
    lab: 'DeepSeek',
    pricing: {
      input: 'Free',
      output: 'Free',
      notes: '*Self-hosted',
    },
    context: '128K tokens',
    features: ['Open source', 'Chain-of-thought', 'Self-verification', 'Strong reasoning'],
  },
  {
    id: 'devstral-2',
    name: 'Devstral 2',
    lab: 'Mistral',
    pricing: {
      input: '$4/1M',
      output: '$12/1M',
      notes: '*Fastest coding',
    },
    context: '256K tokens',
    features: ['Multi-file edits', 'Fastest coding', 'Tool use', '256K context'],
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
  'Adaptive Thinking',
  'Computer-Use',
  'Open Source',
];