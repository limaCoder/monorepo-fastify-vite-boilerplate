import { OpportunityCard } from '../OpportunityCard';
import { OpportunityCardSkeleton } from '../OpportunityCard/skeleton';
import { OpportunityTable } from '../OpportunityTable';
import { LoadingSpinner } from '../ui/loading-spinner';
import { useTranslation } from '@/i18n/hooks';
import type { OpportunityContentProps } from './types';
import { LottieAnimation } from '../LottieAnimation';
import errorAnimation from '@/assets/lottie/error.json';
import emptyAnimation from '@/assets/lottie/empty.json';
import { InfiniteScrollContainer } from '../InfiniteScrollContainer';
import { TablePagination } from '../TablePagination';
import { ViewsMode } from '@/constants/views-mode';
import { LeadsTypes } from '@/constants/leads-types';

export function OpportunityContent({
  data,
  loading,
  error,
  viewMode,
  onOpportunityClick,
  onEdit,
  onDelete,
  infiniteProperties,
  paginatedProperties,
}: OpportunityContentProps) {
  const { t } = useTranslation();

  const dataType = LeadsTypes.OPPORTUNITY;
  const emptyData = data.length === 0 && !loading && !error;

  if (emptyData) {
    return (
      <div
        className="max-w-md mx-auto flex flex-col items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <LottieAnimation animationData={emptyAnimation} />
        <p className="mt-4 text-muted-foreground font-bold text-lg">{t('globals.empty')}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="max-w-md mx-auto flex flex-col items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <LottieAnimation animationData={errorAnimation} />
        <p className="mt-4 text-muted-foreground font-bold text-lg">{t('globals.error')}</p>
      </div>
    );
  }

  if (viewMode === ViewsMode.CARDS) {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <OpportunityCardSkeleton key={index} />
          ))}
        </div>
      );
    }

    return (
      <InfiniteScrollContainer
        hasNextPage={infiniteProperties.hasNextPage}
        isFetchingNextPage={infiniteProperties.isFetchingNextPage}
        fetchNextPage={infiniteProperties.fetchNextPage}
        isLoading={infiniteProperties.isLoading}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {data.map(opportunity => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onOpportunityClick={onOpportunityClick}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </InfiniteScrollContainer>
    );
  }

  if (loading) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12"
        aria-live="polite"
        aria-atomic="true"
      >
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-muted-foreground text-lg">{t(`loading.${dataType}`)}</p>
      </div>
    );
  }

  return (
    <>
      <OpportunityTable
        opportunities={data}
        onOpportunityClick={onOpportunityClick}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <TablePagination
        pagination={paginatedProperties.pagination}
        currentPage={paginatedProperties.currentPage}
        onPageChange={paginatedProperties.onPageChange}
      />
    </>
  );
}
