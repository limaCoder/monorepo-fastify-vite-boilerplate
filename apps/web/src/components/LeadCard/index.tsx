import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, Mail, Globe, Star } from 'lucide-react';
import { LeadActions } from '../LeadActions';
import type { LeadCardProps } from './types';
import { getLeadStatusColor } from '@/utils/get-lead-status-color';

export function LeadCard({ lead, onLeadClick, onEdit, onDelete }: LeadCardProps) {
  return (
    <Card
      className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
      onClick={() => onLeadClick(lead)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${lead.name}`}
      aria-describedby={`View details for ${lead.name}`}
    >
      <CardContent className="h-full flex flex-col">
        <div className="flex flex-col">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={lead.avatar || '/placeholder.svg'} alt={lead.name} />
              <AvatarFallback className="bg-zinc-300 text-zinc-800">
                {lead.name
                  ?.split(' ')
                  ?.map(n => n[0])
                  ?.join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-foreground truncate">{lead.name}</h3>
              <p className="text-sm text-muted-foreground truncate">{lead.position}</p>
            </div>
            <LeadActions lead={lead} onEdit={onEdit} onDelete={onDelete} />
          </div>

          <div className="space-y-3 mb-4 py-4">
            <h4 className="font-medium text-foreground">{lead.project}</h4>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="sr-only">Email</span>
                <span className="truncate">{lead.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="sr-only">Phone</span>
                <span>{lead.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="sr-only">Channel</span>
                <span>{lead.channel}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto h-full">
          {lead.status && <Badge className={getLeadStatusColor(lead.status)}>{lead.status}</Badge>}
          {lead.score && (
            <div className="flex items-center gap-1 text-sm font-medium text-amber-600">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              <span>{lead.score}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
