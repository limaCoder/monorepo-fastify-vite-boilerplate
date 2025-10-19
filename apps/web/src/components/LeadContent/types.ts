import type { ViewsModeType } from '@/constants/views-mode';
import type { Lead } from '@/models/lead';
import type { InfiniteScrollContainerProps } from '../InfiniteScrollContainer/types';
import type { TablePaginationProps } from '../TablePagination/types';

interface LeadContentProps {
  data: Lead[];
  loading: boolean;
  error: boolean;
  viewMode: ViewsModeType;
  onLeadClick: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  infiniteProperties: InfiniteScrollContainerProps;
  paginatedProperties: TablePaginationProps;
}

export type { LeadContentProps };
