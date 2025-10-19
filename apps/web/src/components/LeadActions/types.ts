import type { Lead } from '@/models/lead';

interface LeadActionsProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export type { LeadActionsProps };
