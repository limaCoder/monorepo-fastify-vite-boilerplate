import { useQueryState } from 'nuqs';
import { useMemo } from 'react';
import type { Pagination } from '@/types/pagination';

interface UsePaginationProps {
  totalItems: number;
  itemsPerPage?: number;
}

export function usePagination({ totalItems, itemsPerPage = 10 }: UsePaginationProps) {
  const [currentPage, setCurrentPage] = useQueryState('page', {
    defaultValue: 1,
    parse: value => {
      const parsed = parseInt(value, 10);
      return isNaN(parsed) || parsed < 1 ? 1 : parsed;
    },
    serialize: value => value.toString(),
    clearOnDefault: true,
  });

  const pagination: Pagination = useMemo(() => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const safePage = Math.min(Math.max(1, currentPage), totalPages || 1);

    return {
      total: totalItems,
      page: safePage,
      limit: itemsPerPage,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    };
  }, [totalItems, itemsPerPage, currentPage]);

  const paginatedData = useMemo(() => {
    const startIndex = (pagination.page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return { startIndex, endIndex };
  }, [pagination.page, itemsPerPage]);

  return {
    pagination,
    currentPage: pagination.page,
    setCurrentPage,
    paginatedData,
  };
}
