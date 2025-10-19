import type { Lead } from '@/models/lead';

interface OpportunityEditSheetProps {
  opportunity: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (opportunity: Lead) => void;
  isLoading?: boolean;
}

export type { OpportunityEditSheetProps };
