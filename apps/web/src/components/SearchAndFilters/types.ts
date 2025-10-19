import { type ViewsModeType } from '@/constants/views-mode';

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  scoreSortOrder: 'asc' | 'desc';
  onScoreSortToggle: () => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  viewMode: ViewsModeType;
  onViewModeChange: (mode: ViewsModeType) => void;
  activeTab?: string;
}

export type { SearchAndFiltersProps };
