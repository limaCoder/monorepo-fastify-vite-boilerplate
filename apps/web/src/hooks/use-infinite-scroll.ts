import { useQueryState } from 'nuqs';
import { useMemo, useCallback, useState, useTransition, useRef, useEffect } from 'react';
import type { Lead } from '@/models/lead';

interface UseInfiniteScrollProps {
  allData: Lead[];
  itemsPerPage?: number;
}

export function useInfiniteScroll({ allData, itemsPerPage = 12 }: UseInfiniteScrollProps) {
  const [isPending, startTransition] = useTransition();
  const [isManualLoading, setIsManualLoading] = useState(false);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [visiblePages, setVisiblePages] = useQueryState('visiblePages', {
    defaultValue: 1,
    parse: value => {
      const parsed = parseInt(value, 10);
      return isNaN(parsed) || parsed < 1 ? 1 : parsed;
    },
    serialize: value => value.toString(),
    clearOnDefault: true,
  });

  const { visibleData, hasNextPage } = useMemo(() => {
    const totalItemsToShow = visiblePages * itemsPerPage;
    const visible = allData.slice(0, totalItemsToShow);
    const hasMore = allData.length > totalItemsToShow;

    return {
      visibleData: visible,
      hasNextPage: hasMore,
    };
  }, [allData, visiblePages, itemsPerPage]);

  const fetchNextPage = useCallback(() => {
    if (hasNextPage && !isPending && !isManualLoading) {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }

      setIsManualLoading(true);

      // Simulate a realistic loading delay for better UX
      loadingTimeoutRef.current = setTimeout(() => {
        startTransition(() => {
          setVisiblePages(current => current + 1);
        });

        loadingTimeoutRef.current = setTimeout(() => {
          setIsManualLoading(false);
        }, 100);
      }, 500); // Slightly longer delay for more realistic feeling
    }
  }, [hasNextPage, isPending, isManualLoading, setVisiblePages]);

  const resetPages = useCallback(() => {
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = null;
    }

    setVisiblePages(1);
    setIsManualLoading(false);
  }, [setVisiblePages]);

  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, []);

  return {
    data: visibleData,
    hasNextPage,
    isFetchingNextPage: isPending || isManualLoading,
    fetchNextPage,
    resetPages,
    currentVisiblePages: visiblePages,
    totalCount: allData?.length,
  };
}
