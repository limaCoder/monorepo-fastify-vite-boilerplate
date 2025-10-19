import type { Lead } from '@/models/lead';

interface OpportunityCardProps {
  opportunity: Lead;
  onOpportunityClick: (opportunity: Lead) => void;
  onEdit: (opportunity: Lead) => void;
  onDelete: (opportunity: Lead) => void;
}

export type { OpportunityCardProps };
