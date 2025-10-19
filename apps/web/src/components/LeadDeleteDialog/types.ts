import type { Lead } from '@/models/lead';

interface LeadDeleteDialogProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (lead: Lead) => void;
  isLoading?: boolean;
}

export type { LeadDeleteDialogProps };
