import type { ViewsModeType } from '@/constants/views-mode';
import type { Lead } from '@/models/lead';
import type { DataContainer } from '@/pages/home/types';
import type { LeadsTabsType } from '@/constants/leads-tabs';

interface TabsWithCountersProps {
  viewMode: ViewsModeType;
  dataContainer: DataContainer;
  onLeadClick: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  onTabChange?: (tab: LeadsTabsType) => void;
}

type useTabsWithCountersProps = Pick<
  TabsWithCountersProps,
  'dataContainer' | 'viewMode' | 'onTabChange'
>;

export type { TabsWithCountersProps, useTabsWithCountersProps };
