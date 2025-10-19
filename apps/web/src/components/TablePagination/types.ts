import type { Pagination as PaginationType } from '@/types/pagination';

interface TablePaginationProps {
  pagination: PaginationType;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export type { TablePaginationProps };
