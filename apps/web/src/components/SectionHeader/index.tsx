import { Plus } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import { Button } from '../ui/button';
import type { SectionHeaderProps } from './types';
import { LeadsTabs } from '@/constants/leads-tabs';

function SectionHeader({ onCreateLead, activeTab = LeadsTabs.LEADS }: SectionHeaderProps) {
  const { t } = useTranslation();

  const getTitle = () => {
    if (activeTab === LeadsTabs.LEADS) {
      return t('sectionHeader.title_leads');
    }
    return t('sectionHeader.title_opportunities');
  };

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{getTitle()}</h1>
        <p className="text-muted-foreground">{t('sectionHeader.description')}</p>
      </div>
      {activeTab === LeadsTabs.LEADS && (
        <Button className="bg-primary hover:bg-primary/90" onClick={onCreateLead}>
          <Plus className="h-4 w-4 mr-2" />
          {t('sectionHeader.button')}
        </Button>
      )}
    </div>
  );
}

export { SectionHeader };
