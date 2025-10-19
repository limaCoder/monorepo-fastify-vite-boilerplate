import { useState } from 'react';

import type { useTabsWithCountersProps } from './types';
import { ViewsMode } from '@/constants/views-mode';
import { type LeadsTabsType, LeadsTabs } from '@/constants/leads-tabs';

function useTabsWithCounters({ dataContainer, viewMode, onTabChange }: useTabsWithCountersProps) {
  const [activeTab, setActiveTab] = useState<LeadsTabsType>(LeadsTabs.LEADS);

  const { infinite, paginated } = dataContainer;

  const leadsData = viewMode === ViewsMode.CARDS ? infinite?.leads?.data : paginated?.leads?.data;
  const opportunitiesData =
    viewMode === ViewsMode.CARDS ? infinite?.opportunities?.data : paginated?.opportunities?.data;

  const totalLeadsCount =
    viewMode === ViewsMode.CARDS
      ? infinite?.leads?.totalCount || infinite?.leads?.data?.length
      : paginated?.leads?.pagination?.total;
  const totalOpportunitiesCount =
    viewMode === ViewsMode.CARDS
      ? infinite?.opportunities?.totalCount || infinite?.opportunities?.data?.length
      : paginated?.opportunities?.pagination?.total;

  const isLoadingLeads =
    viewMode === ViewsMode.CARDS ? infinite?.leads?.isLoading : paginated?.leads?.isLoading;
  const isLoadingOpportunities =
    viewMode === ViewsMode.CARDS
      ? infinite?.opportunities?.isLoading
      : paginated?.opportunities?.isLoading;

  const isErrorLeads =
    viewMode === ViewsMode.CARDS ? infinite?.leads?.isError : paginated?.leads?.isError;
  const isErrorOpportunities =
    viewMode === ViewsMode.CARDS
      ? infinite?.opportunities?.isError
      : paginated?.opportunities?.isError;

  const infiniteLeadsProperties = {
    hasNextPage: infinite?.leads?.hasNextPage,
    isFetchingNextPage: infinite?.leads?.isFetchingNextPage,
    fetchNextPage: infinite?.leads?.fetchNextPage,
    isLoading: infinite?.leads?.isLoading,
  };

  const paginatedLeadsProperties = {
    pagination: paginated?.leads?.pagination,
    currentPage: paginated?.currentPage,
    onPageChange: paginated?.setCurrentPage,
  };

  const infiniteOpportunitiesProperties = {
    hasNextPage: infinite?.opportunities?.hasNextPage,
    isFetchingNextPage: infinite?.opportunities?.isFetchingNextPage,
    fetchNextPage: infinite?.opportunities?.fetchNextPage,
    isLoading: infinite?.opportunities?.isLoading,
  };

  const paginatedOpportunitiesProperties = {
    pagination: paginated?.opportunities?.pagination,
    currentPage: paginated?.currentPage,
    onPageChange: paginated?.setCurrentPage,
  };

  const handleTabChange = (value: string) => {
    const tab = value as LeadsTabsType;

    if (tab !== activeTab) {
      onTabChange?.(tab);
      setActiveTab(tab);
    }
  };

  return {
    activeTab,
    handleTabChange,
    leadsData,
    opportunitiesData,
    totalLeadsCount,
    totalOpportunitiesCount,
    isLoadingLeads,
    isLoadingOpportunities,
    isErrorLeads,
    isErrorOpportunities,
    infiniteLeadsProperties,
    paginatedLeadsProperties,
    infiniteOpportunitiesProperties,
    paginatedOpportunitiesProperties,
  };
}

export { useTabsWithCounters };
