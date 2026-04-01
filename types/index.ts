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
  rating?: number;
  category?: 'language' | 'image' | 'video' | 'audio' | 'multimodal';
  reviews?: number;
  benchmark?: {
    mmlu?: number;
    humanEval?: number;
    math?: number;
  };
}

// AI Lab Types
export interface AILab {
  id: string;
  name: string;
  logo?: string;
  description: string;
  modelCount: number;
  website: string;
  featuredModels?: string[];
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

// Review Types
export interface ModelReview {
  id: string;
  modelId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  verified: boolean;
  createdAt: Date;
  helpful: number;
}

// Agent Template Types
export interface AgentTemplate {
  id: string;
  name: string;
  description: string;
  category: 'research' | 'customer-support' | 'code-review' | 'data-analysis' | 'content-writer';
  icon: string;
  features: string[];
  steps: AgentStep[];
  compatibleModels: string[];
}

export interface AgentStep {
  id: string;
  title: string;
  description: string;
  fields: AgentField[];
}

export interface AgentField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'multiselect' | 'textarea' | 'number';
  options?: string[];
  required: boolean;
  placeholder?: string;
}

// Research Feed Types
export interface ResearchArticle {
  id: string;
  title: string;
  excerpt: string;
  source: string;
  url: string;
  date: string;
  category: 'release' | 'research' | 'breakthrough' | 'industry';
  tags: string[];
  imageUrl?: string;
}

// Prompt Template Types
export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  template: string;
  variables: PromptVariable[];
  modelId?: string;
  examples: string[];
}

export interface PromptVariable {
  name: string;
  description: string;
  defaultValue?: string;
  required: boolean;
}

// Quick Action Types
export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}