import type { ViewsModeType } from '@/constants/views-mode';
import type { Lead } from '@/models/lead';
import type { InfiniteScrollContainerProps } from '../InfiniteScrollContainer/types';
import type { TablePaginationProps } from '../TablePagination/types';

interface OpportunityContentProps {
  data: Lead[];
  loading: boolean;
  error: boolean;
  viewMode: ViewsModeType;
  onOpportunityClick: (opportunity: Lead) => void;
  onEdit: (opportunity: Lead) => void;
  onDelete: (opportunity: Lead) => void;
  infiniteProperties: InfiniteScrollContainerProps;
  paginatedProperties: TablePaginationProps;
}

export type { OpportunityContentProps };
