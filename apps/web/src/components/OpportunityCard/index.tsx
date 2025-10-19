import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, Mail, Globe, DollarSign } from 'lucide-react';
import { LeadActions } from '../LeadActions';
import type { OpportunityCardProps } from './types';
import { getOpportunityStageColor } from '@/utils/get-opportunity-stage-color';
import { formatCurrencyBRL } from '@/utils/format-currency';

export function OpportunityCard({
  opportunity,
  onOpportunityClick,
  onEdit,
  onDelete,
}: OpportunityCardProps) {
  return (
    <Card
      className="hover:shadow-lg transition-shadow duration-200 cursor-pointer"
      onClick={() => onOpportunityClick(opportunity)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${opportunity.name}`}
      aria-describedby={`View details for ${opportunity.name}`}
    >
      <CardContent className="h-full flex flex-col">
        <div className="flex flex-col">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={opportunity.avatar || '/placeholder.svg'} alt={opportunity.name} />
              <AvatarFallback className="bg-zinc-300 text-zinc-800">
                {opportunity.name
                  ?.split(' ')
                  ?.map(n => n[0])
                  ?.join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-foreground truncate">{opportunity.name}</h3>
              <p className="text-sm text-muted-foreground truncate">{opportunity.position}</p>
            </div>
            <LeadActions lead={opportunity} onEdit={onEdit} onDelete={onDelete} />
          </div>

          <div className="space-y-3 mb-4 py-4">
            <h4 className="font-medium text-foreground">{opportunity.project}</h4>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="sr-only">Email</span>
                <span className="truncate">{opportunity.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="sr-only">Phone</span>
                <span>{opportunity.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden="true">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="sr-only">Channel</span>
                <span>{opportunity.channel}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto h-full">
          {opportunity.stage && (
            <Badge className={getOpportunityStageColor(opportunity.stage)}>
              {opportunity.stage}
            </Badge>
          )}
          {opportunity.amount !== undefined && (
            <div className="flex items-center gap-1 text-sm font-medium text-green-600">
              <DollarSign className="h-4 w-4 text-green-500" />
              <span>{formatCurrencyBRL(opportunity.amount)}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
