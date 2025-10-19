import type { Lead } from '@/models/lead';

interface LeadCardProps {
  lead: Lead;
  onLeadClick: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export type { LeadCardProps };
