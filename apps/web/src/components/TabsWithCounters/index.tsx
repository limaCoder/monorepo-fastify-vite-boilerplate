import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { LeadContent } from '@/components/LeadContent';
import { OpportunityContent } from '@/components/OpportunityContent';
import type { TabsWithCountersProps } from './types';
import { Loader2 } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import { useTabsWithCounters } from './hook';
import { LeadsTabs } from '@/constants/leads-tabs';

export function TabsWithCounters({
  viewMode,
  dataContainer,
  onLeadClick,
  onEdit,
  onDelete,
  onTabChange,
}: TabsWithCountersProps) {
  const { t } = useTranslation();
  const {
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
  } = useTabsWithCounters({ dataContainer, viewMode, onTabChange });

  return (
    <Tabs defaultValue={LeadsTabs.LEADS} className="w-full" onValueChange={handleTabChange}>
      <TabsList className="grid w-fit grid-cols-2">
        <TabsTrigger
          value={LeadsTabs.LEADS}
          className="flex items-center gap-2"
          aria-controls="leads-content"
        >
          {t('tabs.leads')}
          <Badge variant="secondary" className="ml-1">
            {isLoadingLeads ? <Loader2 className="w-4 h-4 animate-spin" /> : totalLeadsCount}
          </Badge>
        </TabsTrigger>
        <TabsTrigger
          value={LeadsTabs.OPPORTUNITIES}
          className="flex items-center gap-2"
          aria-controls="opportunities-content"
        >
          {t('tabs.opportunities')}
          <Badge variant="secondary" className="ml-1">
            {isLoadingOpportunities ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              totalOpportunitiesCount
            )}
          </Badge>
        </TabsTrigger>
      </TabsList>

      <TabsContent value={LeadsTabs.LEADS} className="mt-6" id="leads-content">
        <LeadContent
          data={leadsData}
          loading={isLoadingLeads}
          error={isErrorLeads}
          viewMode={viewMode}
          onLeadClick={onLeadClick}
          onEdit={onEdit}
          onDelete={onDelete}
          infiniteProperties={infiniteLeadsProperties}
          paginatedProperties={paginatedLeadsProperties}
        />
      </TabsContent>

      <TabsContent value={LeadsTabs.OPPORTUNITIES} className="mt-6" id="opportunities-content">
        <OpportunityContent
          data={opportunitiesData}
          loading={isLoadingOpportunities}
          error={isErrorOpportunities}
          viewMode={viewMode}
          onOpportunityClick={onLeadClick}
          onEdit={onEdit}
          onDelete={onDelete}
          infiniteProperties={infiniteOpportunitiesProperties}
          paginatedProperties={paginatedOpportunitiesProperties}
        />
      </TabsContent>
    </Tabs>
  );
}
