import type { ViewsModeType } from '@/constants/views-mode';
import type { Lead } from '@/models/lead';
import type { InfiniteData, PaginatedData } from '@/types/pagination-data';

interface HomeData {
  viewMode: ViewsModeType;
  setViewMode: (mode: ViewsModeType) => void;
  editingLead: Lead | null;
  setEditingLead: (lead: Lead | null) => void;
  deletingLead: Lead | null;
  setDeletingLead: (lead: Lead | null) => void;
  isUpdating: boolean;
  isDeleting: boolean;
  handleLeadClick: (lead: Lead) => void;
  handleEdit: (lead: Lead) => void;
  handleDelete: (lead: Lead) => void;
  handleSaveLead: (lead: Lead) => Promise<void>;
  handleConfirmDelete: (lead: Lead) => Promise<void>;
  dataContainer: DataContainer;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  scoreSortOrder: 'asc' | 'desc';
  toggleScoreSortOrder: () => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
}

interface DataContainer {
  infinite: {
    leads: InfiniteData<Lead>;
    opportunities: InfiniteData<Lead>;
  };
  paginated: {
    leads: PaginatedData;
    opportunities: PaginatedData;
    currentPage: number;
    setCurrentPage: (page: number) => void;
  };
}

export type { HomeData, DataContainer };
