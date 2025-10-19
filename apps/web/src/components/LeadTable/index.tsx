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
import { Star } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import { LeadActions } from '../LeadActions';
import type { LeadTableProps } from './types';
import { getLeadStatusColor } from '@/utils/get-lead-status-color';

export function LeadTable({ leads, onLeadClick, onEdit, onDelete }: LeadTableProps) {
  const { t } = useTranslation();
  return (
    <div className="border rounded-lg">
      <Table>
        <TableCaption className="sr-only">{t('leadTable.caption')}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t('leadTable.client')}</TableHead>
            <TableHead>{t('leadTable.project')}</TableHead>
            <TableHead>{t('leadTable.company')}</TableHead>
            <TableHead>{t('leadTable.channel')}</TableHead>
            <TableHead>{t('leadTable.contact')}</TableHead>
            <TableHead>{t('leadTable.status')}</TableHead>
            <TableHead>{t('leadTable.score')}</TableHead>
            <TableHead className="w-[50px]">
              <span className="sr-only">{t('leadTable.actions')}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map(lead => (
            <TableRow
              key={lead.id}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => onLeadClick(lead)}
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={lead.avatar || '/placeholder.svg'} alt={lead.name} />
                    <AvatarFallback className="text-xs">
                      {lead.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{lead.name}</div>
                    <div className="text-sm text-muted-foreground">{lead.position}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="max-w-[200px] truncate">{lead.project}</div>
              </TableCell>
              <TableCell>{lead.company}</TableCell>
              <TableCell>{lead.channel}</TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="text-sm">{lead.email}</div>
                  <div className="text-sm text-muted-foreground">{lead.phone}</div>
                </div>
              </TableCell>
              <TableCell>
                {lead.status && (
                  <Badge className={getLeadStatusColor(lead.status)}>{lead.status}</Badge>
                )}
              </TableCell>
              <TableCell>
                {lead.score && (
                  <div className="flex items-center gap-1 text-sm font-medium text-amber-600">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <span>{lead.score}</span>
                  </div>
                )}
              </TableCell>
              <TableCell>
                <LeadActions lead={lead} onEdit={onEdit} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
