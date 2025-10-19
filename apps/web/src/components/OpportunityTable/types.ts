import type { Lead } from '@/models/lead';

interface OpportunityTableProps {
  opportunities: Lead[];
  onOpportunityClick: (opportunity: Lead) => void;
  onEdit: (opportunity: Lead) => void;
  onDelete: (opportunity: Lead) => void;
}

export type { OpportunityTableProps };
