import { useQueryState } from 'nuqs';
import { useEffect } from 'react';
import { LocalStorageKeys } from '@/constants/local-storage-keys';
import { useDebounce } from './use-debounce';

interface FilterState {
  searchTerm: string;
  scoreSortOrder: 'asc' | 'desc';
  statusFilter: string;
}

const loadFiltersFromStorage = (): Partial<FilterState> => {
  try {
    const stored = localStorage.getItem(LocalStorageKeys.FILTERS);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const saveFiltersToStorage = (filters: FilterState) => {
  try {
    localStorage.setItem(LocalStorageKeys.FILTERS, JSON.stringify(filters));
  } catch {
    // Silently fail if localStorage is not available
  }
};

export function useLeadsFilters() {
  const storedFilters = loadFiltersFromStorage();

  const [searchTerm, setSearchTerm] = useQueryState('search', {
    defaultValue: storedFilters.searchTerm || '',
    clearOnDefault: false,
  });

  const [scoreSortOrder, setScoreSortOrder] = useQueryState('sort', {
    defaultValue: storedFilters.scoreSortOrder || 'desc',
    clearOnDefault: false,
  });

  const [statusFilter, setStatusFilter] = useQueryState('status', {
    defaultValue: storedFilters.statusFilter || 'all',
    clearOnDefault: false,
  });

  const toggleScoreSortOrder = () => {
    setScoreSortOrder(current => {
      const newOrder = current === 'desc' ? 'asc' : 'desc';
      return newOrder;
    });
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setScoreSortOrder('desc');
    setStatusFilter('all');
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const currentFilters: FilterState = {
      searchTerm: debouncedSearchTerm,
      scoreSortOrder: scoreSortOrder as 'asc' | 'desc',
      statusFilter,
    };
    saveFiltersToStorage(currentFilters);
  }, [debouncedSearchTerm, scoreSortOrder, statusFilter]);

  return {
    searchTerm,
    debouncedSearchTerm,
    setSearchTerm,
    scoreSortOrder: scoreSortOrder as 'asc' | 'desc',
    setScoreSortOrder,
    toggleScoreSortOrder,
    statusFilter,
    setStatusFilter,
    clearAllFilters,
    clearSearch,
  };
}
