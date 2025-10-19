import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DollarSign } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import { LeadActions } from '../LeadActions';
import type { OpportunityTableProps } from './types';
import { getOpportunityStageColor } from '@/utils/get-opportunity-stage-color';
import { formatCurrencyBRL } from '@/utils/format-currency';

export function OpportunityTable({
  opportunities,
  onOpportunityClick,
  onEdit,
  onDelete,
}: OpportunityTableProps) {
  const { t } = useTranslation();
  return (
    <div className="border rounded-lg">
      <Table>
        <TableCaption className="sr-only">{t('opportunityTable.caption')}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t('opportunityTable.client')}</TableHead>
            <TableHead>{t('opportunityTable.project')}</TableHead>
            <TableHead>{t('opportunityTable.company')}</TableHead>
            <TableHead>{t('opportunityTable.channel')}</TableHead>
            <TableHead>{t('opportunityTable.contact')}</TableHead>
            <TableHead>{t('opportunityTable.stage')}</TableHead>
            <TableHead>{t('opportunityTable.value')}</TableHead>
            <TableHead className="w-[50px]">
              <span className="sr-only">{t('opportunityTable.actions')}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {opportunities.map(opportunity => (
            <TableRow
              key={opportunity.id}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => onOpportunityClick(opportunity)}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={opportunity.avatar || '/placeholder.svg'}
                      alt={opportunity.name}
                    />
                    <AvatarFallback className="text-xs">
                      {opportunity.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{opportunity.name}</div>
                    <div className="text-sm text-muted-foreground">{opportunity.position}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="max-w-[200px] truncate">{opportunity.project}</div>
              </TableCell>
              <TableCell>{opportunity.company}</TableCell>
              <TableCell>{opportunity.channel}</TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="text-sm">{opportunity.email}</div>
                  <div className="text-sm text-muted-foreground">{opportunity.phone}</div>
                </div>
              </TableCell>
              <TableCell>
                {opportunity.stage && (
                  <Badge className={getOpportunityStageColor(opportunity.stage)}>
                    {opportunity.stage}
                  </Badge>
                )}
              </TableCell>
              <TableCell>
                {opportunity.amount !== undefined && (
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span>{formatCurrencyBRL(opportunity.amount)}</span>
                  </div>
                )}
              </TableCell>
              <TableCell>
                <LeadActions lead={opportunity} onEdit={onEdit} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
