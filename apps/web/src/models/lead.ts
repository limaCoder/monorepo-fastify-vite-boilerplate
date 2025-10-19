type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Unqualified';
type OpportunityStage =
  | 'Prospecting'
  | 'Qualification'
  | 'Proposal'
  | 'Negotiation'
  | 'Closed Won'
  | 'Closed Lost';
type LeadType = 'lead' | 'opportunity';

interface Lead {
  id: string;
  name: string;
  company: string;
  position: string;
  project: string;
  email: string;
  phone: string;
  channel: string;
  status?: LeadStatus;
  avatar: string;
  type: LeadType;
  score?: number;
  leadId?: string;

  stage?: OpportunityStage;
  amount?: number;
}

export type { Lead, LeadStatus, OpportunityStage, LeadType };
