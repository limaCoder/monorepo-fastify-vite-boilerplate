import { ArrowDown, ArrowUp, Grid3X3, List, Search, Star } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { SearchAndFiltersProps } from './types';
import { ViewsMode } from '@/constants/views-mode';
import { LeadsTabs } from '@/constants/leads-tabs';

export function SearchAndFilters({
  searchTerm,
  onSearchChange,
  scoreSortOrder,
  onScoreSortToggle,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
  activeTab = LeadsTabs.LEADS,
}: SearchAndFiltersProps) {
  const { t } = useTranslation();
  const viewModeGridIcon = viewMode === ViewsMode.CARDS ? 'default' : 'outline';
  const viewModeListIcon = viewMode === ViewsMode.TABLE ? 'default' : 'outline';

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-4">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 flex-1 w-full">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="search" className="sr-only">
            {t('searchAndFilters.search_placeholder')}
          </label>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            id="search"
            placeholder={t('searchAndFilters.search_placeholder')}
            value={searchTerm}
            onChange={e => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {activeTab === LeadsTabs.LEADS && (
          <>
            <Button
              variant="outline"
              onClick={onScoreSortToggle}
              className="w-full md:w-[150px] flex items-center justify-center"
            >
              <Star className="h-4 w-4 mr-2 fill-amber-500 text-amber-500" />
              {t('searchAndFilters.score_button')}
              {scoreSortOrder === 'desc' ? (
                <ArrowDown className="h-4 w-4 ml-2" />
              ) : (
                <ArrowUp className="h-4 w-4 ml-2" />
              )}
            </Button>

            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger
                className="w-full md:w-[180px]"
                aria-label={t('searchAndFilters.status_filter_placeholder')}
              >
                <SelectValue placeholder={t('searchAndFilters.status_filter_placeholder')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('searchAndFilters.status_filter_all')}</SelectItem>
                <SelectItem value="New">{t('searchAndFilters.status_filter_new')}</SelectItem>
                <SelectItem value="Contacted">
                  {t('searchAndFilters.status_filter_contacted')}
                </SelectItem>
                <SelectItem value="Qualified">
                  {t('searchAndFilters.status_filter_qualified')}
                </SelectItem>
                <SelectItem value="Unqualified">
                  {t('searchAndFilters.status_filter_unqualified')}
                </SelectItem>
              </SelectContent>
            </Select>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={viewModeGridIcon}
          size="sm"
          onClick={() => onViewModeChange(ViewsMode.CARDS)}
          aria-label={t('searchAndFilters.view_mode_grid')}
        >
          <Grid3X3 className="h-4 w-4" />
        </Button>
        <Button
          variant={viewModeListIcon}
          size="sm"
          onClick={() => onViewModeChange(ViewsMode.TABLE)}
          aria-label={t('searchAndFilters.view_mode_list')}
        >
          <List className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
