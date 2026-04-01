'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AIModel } from '@/types';
import { models as allModels } from '@/data';

interface Filters {
  search: string;
  labs: string[];
  useCases: string[];
  budget: string | null;
  sortBy: 'name' | 'pricing' | 'context';
  sortOrder: 'asc' | 'desc';
}

interface MarketplaceState {
  filters: Filters;
  filteredModels: AIModel[];
  selectedModels: AIModel[];
  currentPage: number;
  itemsPerPage: number;
}

interface MarketplaceContextType extends MarketplaceState {
  setSearch: (query: string) => void;
  toggleLab: (lab: string) => void;
  toggleUseCase: (useCase: string) => void;
  setBudget: (budget: string | null) => void;
  setSort: (sortBy: Filters['sortBy'], sortOrder: Filters['sortOrder']) => void;
  addToCompare: (model: AIModel) => void;
  removeFromCompare: (modelId: string) => void;
  clearCompare: () => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

const defaultFilters: Filters = {
  search: '',
  labs: [],
  useCases: [],
  budget: null,
  sortBy: 'name',
  sortOrder: 'asc',
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MarketplaceState>({
    filters: defaultFilters,
    filteredModels: allModels,
    selectedModels: [],
    currentPage: 1,
    itemsPerPage: 12,
  });

  const applyFilters = useCallback((filters: Filters) => {
    let filtered = [...allModels];

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(
        (model) =>
          model.name.toLowerCase().includes(query) ||
          model.description.toLowerCase().includes(query) ||
          model.lab.toLowerCase().includes(query)
      );
    }

    // Lab filter
    if (filters.labs.length > 0) {
      filtered = filtered.filter((model) => filters.labs.includes(model.lab));
    }

    // Use case filter
    if (filters.useCases.length > 0) {
      filtered = filtered.filter((model) =>
        model.useCases.some((uc) => filters.useCases.includes(uc))
      );
    }

    // Budget filter
    if (filters.budget) {
      // Add budget filtering logic based on pricing
      filtered = filtered.filter((model) => {
        if (filters.budget === 'free') {
          return model.pricing.toLowerCase().includes('free');
        }
        // Add more budget logic as needed
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (filters.sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      }
      // Add more sorting logic as needed
      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, []);

  const setSearch = useCallback((query: string) => {
    setState((prev) => {
      const newFilters = { ...prev.filters, search: query };
      return {
        ...prev,
        filters: newFilters,
        filteredModels: applyFilters(newFilters),
        currentPage: 1,
      };
    });
  }, [applyFilters]);

  const toggleLab = useCallback((lab: string) => {
    setState((prev) => {
      const newLabs = prev.filters.labs.includes(lab)
        ? prev.filters.labs.filter((l) => l !== lab)
        : [...prev.filters.labs, lab];
      const newFilters = { ...prev.filters, labs: newLabs };
      return {
        ...prev,
        filters: newFilters,
        filteredModels: applyFilters(newFilters),
        currentPage: 1,
      };
    });
  }, [applyFilters]);

  const toggleUseCase = useCallback((useCase: string) => {
    setState((prev) => {
      const newUseCases = prev.filters.useCases.includes(useCase)
        ? prev.filters.useCases.filter((uc) => uc !== useCase)
        : [...prev.filters.useCases, useCase];
      const newFilters = { ...prev.filters, useCases: newUseCases };
      return {
        ...prev,
        filters: newFilters,
        filteredModels: applyFilters(newFilters),
        currentPage: 1,
      };
    });
  }, [applyFilters]);

  const setBudget = useCallback((budget: string | null) => {
    setState((prev) => {
      const newFilters = { ...prev.filters, budget };
      return {
        ...prev,
        filters: newFilters,
        filteredModels: applyFilters(newFilters),
        currentPage: 1,
      };
    });
  }, [applyFilters]);

  const setSort = useCallback((sortBy: Filters['sortBy'], sortOrder: Filters['sortOrder']) => {
    setState((prev) => {
      const newFilters = { ...prev.filters, sortBy, sortOrder };
      return {
        ...prev,
        filters: newFilters,
        filteredModels: applyFilters(newFilters),
      };
    });
  }, [applyFilters]);

  const addToCompare = useCallback((model: AIModel) => {
    setState((prev) => {
      if (prev.selectedModels.find((m) => m.id === model.id)) {
        return prev;
      }
      if (prev.selectedModels.length >= 4) {
        return prev; // Max 4 models for comparison
      }
      return {
        ...prev,
        selectedModels: [...prev.selectedModels, model],
      };
    });
  }, []);

  const removeFromCompare = useCallback((modelId: string) => {
    setState((prev) => ({
      ...prev,
      selectedModels: prev.selectedModels.filter((m) => m.id !== modelId),
    }));
  }, []);

  const clearCompare = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selectedModels: [],
    }));
  }, []);

  const setPage = useCallback((page: number) => {
    setState((prev) => ({ ...prev, currentPage: page }));
  }, []);

  const resetFilters = useCallback(() => {
    setState((prev) => ({
      ...prev,
      filters: defaultFilters,
      filteredModels: allModels,
      currentPage: 1,
    }));
  }, []);

  return (
    <MarketplaceContext.Provider
      value={{
        ...state,
        setSearch,
        toggleLab,
        toggleUseCase,
        setBudget,
        setSort,
        addToCompare,
        removeFromCompare,
        clearCompare,
        setPage,
        resetFilters,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}