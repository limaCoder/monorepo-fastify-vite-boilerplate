import { useMemo, useState, useEffect } from 'react';
import { ViewsMode, type ViewsModeType } from '@/constants/views-mode';
import type { Lead } from '@/models/lead';
import { useUpdateLead, useCreateLead } from '@/hooks/network/mutations/useLeadMutations';
import {
  useUpdateOpportunity,
  useConvertLeadToOpportunity,
} from '@/hooks/network/mutations/useOpportunityMutations';
import { useDeleteLead } from '@/hooks/network/mutations/useLeadMutations';
import { useDeleteOpportunity } from '@/hooks/network/mutations/useOpportunityMutations';
import { useLeads, useOpportunities } from '@/hooks/network';
import { useLeadsFilters } from '@/hooks/use-leads-filters';
import { usePagination } from '@/hooks/use-pagination';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import type { DataContainer } from './types';
import { LeadsTabs, type LeadsTabsType } from '@/constants/leads-tabs';
import { LeadsTypes } from '@/constants/leads-types';

function useHome() {
  const [viewMode, setViewMode] = useState<ViewsModeType>(ViewsMode.CARDS);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [editingOpportunity, setEditingOpportunity] = useState<Lead | null>(null);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);
  const [isCreatingLead, setIsCreatingLead] = useState(false);
  const [activeTab, setActiveTab] = useState<LeadsTabsType>(LeadsTabs.LEADS);

  const {
    searchTerm,
    debouncedSearchTerm,
    setSearchTerm,
    scoreSortOrder,
    toggleScoreSortOrder,
    statusFilter,
    setStatusFilter,
    clearAllFilters,
  } = useLeadsFilters();

  const { data: leadsData, isLoading: isLoadingLeads, isError: isErrorLeads } = useLeads();
  const {
    data: opportunitiesData,
    isLoading: isLoadingOpportunities,
    isError: isErrorOpportunities,
  } = useOpportunities();

  const filteredLeads = useMemo(() => {
    if (!leadsData) return [];

    return leadsData?.data
      ?.filter(
        item =>
          (item?.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            item?.company?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            item?.project?.toLowerCase().includes(debouncedSearchTerm.toLowerCase())) &&
          (statusFilter === 'all' || (item?.status && item?.status === statusFilter)),
      )
      .sort((a, b) => {
        const scoreA = a?.score || 0;
        const scoreB = b?.score || 0;
        return scoreSortOrder === 'desc' ? scoreB - scoreA : scoreA - scoreB;
      });
  }, [leadsData, debouncedSearchTerm, scoreSortOrder, statusFilter]);

  const filteredOpportunities = useMemo(() => {
    if (!opportunitiesData) return [];

    return opportunitiesData?.data
      .filter(
        item =>
          (item?.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            item?.company?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            item?.project?.toLowerCase().includes(debouncedSearchTerm.toLowerCase())) &&
          (statusFilter === 'all' || (item?.status && item?.status === statusFilter)),
      )
      .sort((a, b) => {
        const scoreA = a?.score || 0;
        const scoreB = b?.score || 0;
        return scoreSortOrder === 'desc' ? scoreB - scoreA : scoreA - scoreB;
      });
  }, [opportunitiesData, debouncedSearchTerm, scoreSortOrder, statusFilter]);

  const updateLeadMutation = useUpdateLead();
  const createLeadMutation = useCreateLead();
  const updateOpportunityMutation = useUpdateOpportunity();
  const convertLeadToOpportunityMutation = useConvertLeadToOpportunity();
  const deleteLeadMutation = useDeleteLead();
  const deleteOpportunityMutation = useDeleteOpportunity();

  const isUpdating =
    updateLeadMutation?.isPending ||
    updateOpportunityMutation?.isPending ||
    convertLeadToOpportunityMutation?.isPending;
  const isCreating = createLeadMutation?.isPending;
  const isDeleting = deleteLeadMutation?.isPending || deleteOpportunityMutation?.isPending;

  const handleLeadClick = (lead: Lead) => {
    if (lead.type === LeadsTypes.LEAD) {
      setEditingLead(lead);
    } else {
      setEditingOpportunity(lead);
    }
  };

  const handleEdit = (lead: Lead) => {
    if (lead.type === LeadsTypes.LEAD) {
      setEditingLead(lead);
    } else {
      setEditingOpportunity(lead);
    }
  };

  const handleDelete = (lead: Lead) => {
    setDeletingLead(lead);
  };

  const handleSaveLead = async (updatedLead: Lead) => {
    try {
      if (updatedLead.type === LeadsTypes.LEAD) {
        await updateLeadMutation.mutateAsync({
          id: String(updatedLead?.id),
          data: updatedLead,
        });
      } else {
        await updateOpportunityMutation.mutateAsync({
          id: String(updatedLead?.id),
          data: updatedLead,
        });
      }
      if (updatedLead.type === LeadsTypes.LEAD) {
        setEditingLead(null);
      } else {
        setEditingOpportunity(null);
      }
    } catch (error) {
      console.error('Failed to update lead:', error);
    }
  };

  const handleConfirmDelete = async (leadToDelete: Lead) => {
    try {
      if (leadToDelete.type === LeadsTypes.LEAD) {
        await deleteLeadMutation.mutateAsync({
          id: String(leadToDelete?.id),
        });
      } else {
        await deleteOpportunityMutation.mutateAsync({
          id: String(leadToDelete?.id),
        });
      }
      setDeletingLead(null);
    } catch (error) {
      console.error('Failed to delete lead:', error);
    }
  };

  const handleConvertToOpportunity = async (leadData: Lead) => {
    try {
      const { id, status, score, ...opportunityData } = leadData;

      await convertLeadToOpportunityMutation.mutateAsync({
        data: {
          ...opportunityData,
          type: LeadsTypes.OPPORTUNITY,
          stage: 'Prospecting',
          amount: 0,
        },
      });

      await deleteLeadMutation.mutateAsync({
        id: String(leadData.id),
      });

      setEditingLead(null);
    } catch (error) {
      console.error('Failed to convert lead to opportunity:', error);
    }
  };

  const handleCreateLead = () => {
    setIsCreatingLead(true);
  };

  const handleSaveNewLead = async (leadData: Omit<Lead, 'id'>) => {
    try {
      const cleanLeadData = { ...leadData };
      delete (cleanLeadData as Partial<Lead>).id;

      await createLeadMutation.mutateAsync({
        data: cleanLeadData,
      });
      setIsCreatingLead(false);
    } catch (error) {
      console.error('Failed to create lead:', error);
    }
  };

  const leadsPagination = usePagination({
    totalItems: filteredLeads?.length,
    itemsPerPage: 10,
  });

  const opportunitiesPagination = usePagination({
    totalItems: filteredOpportunities?.length,
    itemsPerPage: 10,
  });

  const leadsInfiniteScroll = useInfiniteScroll({
    allData: filteredLeads,
    itemsPerPage: 12,
  });

  const opportunitiesInfiniteScroll = useInfiniteScroll({
    allData: filteredOpportunities,
    itemsPerPage: 12,
  });

  useEffect(() => {
    leadsInfiniteScroll.resetPages();
    opportunitiesInfiniteScroll.resetPages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    debouncedSearchTerm,
    scoreSortOrder,
    statusFilter,
    leadsInfiniteScroll.resetPages,
    opportunitiesInfiniteScroll.resetPages,
  ]);

  const paginatedLeads = useMemo(() => {
    const { startIndex, endIndex } = leadsPagination.paginatedData;
    return filteredLeads?.slice(startIndex, endIndex);
  }, [filteredLeads, leadsPagination?.paginatedData]);

  const paginatedOpportunities = useMemo(() => {
    const { startIndex, endIndex } = opportunitiesPagination.paginatedData;
    return filteredOpportunities?.slice(startIndex, endIndex);
  }, [filteredOpportunities, opportunitiesPagination?.paginatedData]);

  const handleTabChange = (newTab: LeadsTabsType) => {
    setActiveTab(newTab);
    clearAllFilters();

    leadsInfiniteScroll?.resetPages?.();
    opportunitiesInfiniteScroll?.resetPages?.();

    leadsPagination?.setCurrentPage?.(1);
    opportunitiesPagination?.setCurrentPage?.(1);
  };

  const dataContainer: DataContainer = useMemo(
    () => ({
      infinite: {
        leads: {
          data: leadsInfiniteScroll?.data,
          isLoading: isLoadingLeads,
          isError: isErrorLeads,
          fetchNextPage: leadsInfiniteScroll?.fetchNextPage,
          hasNextPage: leadsInfiniteScroll?.hasNextPage,
          isFetchingNextPage: leadsInfiniteScroll?.isFetchingNextPage,
          totalCount: leadsInfiniteScroll?.totalCount,
        },
        opportunities: {
          data: opportunitiesInfiniteScroll?.data,
          isLoading: isLoadingOpportunities,
          isError: isErrorOpportunities,
          fetchNextPage: opportunitiesInfiniteScroll?.fetchNextPage,
          hasNextPage: opportunitiesInfiniteScroll?.hasNextPage,
          isFetchingNextPage: opportunitiesInfiniteScroll?.isFetchingNextPage,
          totalCount: opportunitiesInfiniteScroll?.totalCount,
        },
      },
      paginated: {
        leads: {
          data: paginatedLeads,
          pagination: leadsPagination?.pagination,
          isLoading: isLoadingLeads,
          isError: isErrorLeads,
        },
        opportunities: {
          data: paginatedOpportunities,
          pagination: opportunitiesPagination?.pagination,
          isLoading: isLoadingOpportunities,
          isError: isErrorOpportunities,
        },
        currentPage: leadsPagination?.currentPage, // Using leads pagination as primary
        setCurrentPage: leadsPagination?.setCurrentPage,
      },
    }),
    [
      leadsInfiniteScroll,
      opportunitiesInfiniteScroll,
      paginatedLeads,
      paginatedOpportunities,
      leadsPagination,
      opportunitiesPagination,
      isLoadingLeads,
      isLoadingOpportunities,
      isErrorLeads,
      isErrorOpportunities,
    ],
  );

  return {
    viewMode,
    setViewMode,
    editingLead,
    setEditingLead,
    editingOpportunity,
    setEditingOpportunity,
    deletingLead,
    setDeletingLead,
    isCreatingLead,
    setIsCreatingLead,
    isUpdating,
    isCreating,
    isDeleting,
    activeTab,
    handleLeadClick,
    handleEdit,
    handleDelete,
    handleCreateLead,
    handleSaveLead,
    handleSaveNewLead,
    handleConfirmDelete,
    handleConvertToOpportunity,
    handleTabChange,
    dataContainer,
    searchTerm,
    setSearchTerm,
    scoreSortOrder,
    toggleScoreSortOrder,
    statusFilter,
    setStatusFilter,
  };
}

export { useHome };
