import { useCallback, useEffect, useRef } from 'react';
import { useTranslation } from '@/i18n/hooks';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import type { InfiniteScrollContainerProps } from './types';

export function InfiniteScrollContainer({
  children,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  isLoading = false,
  className = '',
}: InfiniteScrollContainerProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;

      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage && !isLoading) {
        fetchNextPage();
      }
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage, isLoading],
  );

  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: '200px',
    });

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [handleIntersection, hasNextPage]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className={className}>
      {children}

      {hasNextPage && (
        <div ref={loadMoreRef} className="flex justify-center py-6">
          {isFetchingNextPage && (
            <div className="flex items-center gap-2" role="status" aria-live="polite">
              <LoadingSpinner size="sm" />
              <span className="text-sm text-muted-foreground">
                {t('infiniteScroll.loading_more')}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
