import { Header } from '@/components/header';
import { SectionHeader } from '@/components/SectionHeader';
import { SearchAndFilters } from '@/components/SearchAndFilters';
import { TabsWithCounters } from '@/components/TabsWithCounters';
import { LeadEditSheet } from '@/components/LeadEditSheet';
import { OpportunityEditSheet } from '@/components/OpportunityEditSheet';
import { LeadCreateSheet } from '@/components/LeadCreateSheet';
import { LeadDeleteDialog } from '@/components/LeadDeleteDialog';
import { useHome } from './hook';

export default function Home() {
  const homeData = useHome();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <SectionHeader
            onCreateLead={homeData?.handleCreateLead}
            activeTab={homeData?.activeTab}
          />
          <SearchAndFilters
            searchTerm={homeData?.searchTerm}
            onSearchChange={homeData?.setSearchTerm}
            scoreSortOrder={homeData?.scoreSortOrder}
            onScoreSortToggle={homeData?.toggleScoreSortOrder}
            statusFilter={homeData?.statusFilter}
            onStatusFilterChange={homeData?.setStatusFilter}
            viewMode={homeData?.viewMode}
            onViewModeChange={homeData?.setViewMode}
            activeTab={homeData?.activeTab}
          />

          <TabsWithCounters
            dataContainer={homeData?.dataContainer}
            viewMode={homeData?.viewMode}
            onLeadClick={homeData?.handleLeadClick}
            onEdit={homeData?.handleEdit}
            onDelete={homeData?.handleDelete}
            onTabChange={homeData?.handleTabChange}
          />
        </div>
      </main>

      <LeadEditSheet
        lead={homeData?.editingLead}
        isOpen={!!homeData?.editingLead}
        onClose={() => homeData?.setEditingLead(null)}
        onSave={homeData?.handleSaveLead}
        onConvertToOpportunity={homeData?.handleConvertToOpportunity}
        isLoading={homeData?.isUpdating}
      />

      <OpportunityEditSheet
        opportunity={homeData?.editingOpportunity}
        isOpen={!!homeData?.editingOpportunity}
        onClose={() => homeData?.setEditingOpportunity(null)}
        onSave={homeData?.handleSaveLead}
        isLoading={homeData?.isUpdating}
      />

      <LeadCreateSheet
        isOpen={homeData?.isCreatingLead || false}
        onClose={() => homeData?.setIsCreatingLead(false)}
        onSave={homeData?.handleSaveNewLead}
        isLoading={homeData?.isCreating}
      />

      <LeadDeleteDialog
        lead={homeData?.deletingLead}
        isOpen={!!homeData?.deletingLead}
        onClose={() => homeData?.setDeletingLead(null)}
        onConfirm={homeData?.handleConfirmDelete}
        isLoading={homeData?.isDeleting}
      />
    </div>
  );
}
