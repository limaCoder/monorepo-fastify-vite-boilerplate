import type { Lead } from '@/models/lead';

interface LeadCreateSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (lead: Omit<Lead, 'id'>) => void;
  isLoading?: boolean;
}

export type { LeadCreateSheetProps };
