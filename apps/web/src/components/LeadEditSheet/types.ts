import type { Lead } from '@/models/lead';

interface LeadEditSheetProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (lead: Lead) => void;
  onConvertToOpportunity?: (lead: Lead) => void;
  isLoading?: boolean;
}

export type { LeadEditSheetProps };
