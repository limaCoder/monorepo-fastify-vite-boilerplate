import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import type { LeadActionsProps } from './types';

export function LeadActions({ lead, onEdit, onDelete }: LeadActionsProps) {
  const { t } = useTranslation();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          onClick={e => e.stopPropagation()}
          aria-label={t('leadActions.options_label')}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-2" align="end">
        <div className="space-y-1">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={e => {
              e.stopPropagation();
              onEdit(lead);
            }}
            aria-label={t('leadActions.edit')}
          >
            <Edit className="h-4 w-4 mr-2" />
            {t('leadActions.edit')}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={e => {
              e.stopPropagation();
              onDelete(lead);
            }}
            aria-label={t('leadActions.delete')}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {t('leadActions.delete')}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
