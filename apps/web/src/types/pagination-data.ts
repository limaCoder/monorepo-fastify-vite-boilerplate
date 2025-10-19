import type { Lead } from '@/models/lead';
import type { Pagination } from './pagination';

interface InfiniteData<T> {
  data: T[];
  isLoading: boolean;
  isError: boolean;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  totalCount?: number;
}

interface PaginatedData {
  data: Lead[];
  pagination: Pagination;
  isLoading: boolean;
  isError: boolean;
}

export type { InfiniteData, PaginatedData };
