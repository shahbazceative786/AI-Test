import { UseCase } from '@/types';

export const useCases: UseCase[] = [
  {
    id: 'coding',
    name: 'Code Generation',
    icon: '💻',
    description: 'Code generation, debugging, code review, and technical documentation.',
    modelCount: 85,
  },
  {
    id: 'image',
    name: 'Image Generation',
    icon: '🎨',
    description: 'Create stunning images, artwork, and visual content with AI.',
    modelCount: 45,
  },
  {
    id: 'agents',
    name: 'AI Agents',
    icon: '🤖',
    description: 'Autonomous agents for task automation and workflow orchestration.',
    modelCount: 62,
  },
  {
    id: 'document',
    name: 'Document Analysis',
    icon: '📄',
    description: 'Extract insights from documents, PDFs, and long-form content.',
    modelCount: 78,
  },
  {
    id: 'video',
    name: 'Video Generation',
    icon: '🎬',
    description: 'Create videos, animations, and multimedia content with AI.',
    modelCount: 28,
  },
  {
    id: 'audio',
    name: 'Voice & Audio',
    icon: '🎙️',
    description: 'Speech recognition, voice synthesis, and audio processing.',
    modelCount: 35,
  },
  {
    id: 'translation',
    name: 'Multilingual/Translation',
    icon: '🌐',
    description: 'Translate and generate content in multiple languages.',
    modelCount: 52,
  },
  {
    id: 'math',
    name: 'Math & Research',
    icon: '📐',
    description: 'Mathematical reasoning, scientific research, and analysis.',
    modelCount: 40,
  },
];