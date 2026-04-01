// AI Model Types
export interface AIModel {
  id: string;
  name: string;
  lab: string;
  description: string;
  pricing: string;
  features: string[];
  useCases: string[];
  image?: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

// AI Lab Types
export interface AILab {
  id: string;
  name: string;
  logo?: string;
  description: string;
  modelCount: number;
  website: string;
}

// Comparison Table Types
export interface ComparisonRow {
  feature: string;
  models: Record<string, string | boolean>;
}

export interface ModelComparison {
  id: string;
  name: string;
  lab: string;
  pricing: {
    input: string;
    output: string;
    notes?: string;
  };
  context: string;
  features: string[];
}

// News Types
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  source: string;
  url: string;
  image?: string;
  category: string;
}

// Use Case Types
export interface UseCase {
  id: string;
  name: string;
  icon: string;
  description: string;
  modelCount: number;
}

// Budget Category Types
export interface BudgetCategory {
  id: string;
  name: string;
  range: string;
  description: string;
}

// Stats Types
export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

// Newsletter Types
export interface NewsletterFormData {
  email: string;
}

export interface NewsletterResponse {
  success: boolean;
  message: string;
}

// Chat Types
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  model?: string;
  tokens?: {
    input: number;
    output: number;
  };
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  model: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'enterprise';
  createdAt: Date;
}

// Filter Types
export interface Filters {
  search: string;
  labs: string[];
  useCases: string[];
  budget: string | null;
  sortBy: 'name' | 'pricing' | 'context';
  sortOrder: 'asc' | 'desc';
}

// Pagination Types
export interface Pagination {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
}