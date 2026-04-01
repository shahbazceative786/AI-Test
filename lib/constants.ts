// Application constants

export const APP_NAME = 'NexusAI';
export const APP_DESCRIPTION = 'Your comprehensive directory for AI models';

// Routes
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  MARKETPLACE: '/marketplace',
} as const;

// Pagination
export const ITEMS_PER_PAGE = 12;
export const MAX_COMPARE_MODELS = 4;

// Storage keys
export const STORAGE_KEYS = {
  THEME: 'nexusai_theme',
  SELECTED_MODEL: 'nexusai_selected_model',
  RECENT_CHATS: 'nexusai_recent_chats',
} as const;

// API endpoints
export const API_ENDPOINTS = {
  SUBSCRIBE: '/api/subscribe',
  CHAT: '/api/chat',
  MODELS: '/api/models',
} as const;