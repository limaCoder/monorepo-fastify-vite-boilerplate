const LeadsTabs = {
  LEADS: 'leads',
  OPPORTUNITIES: 'opportunities',
} as const;

type LeadsTabsType = (typeof LeadsTabs)[keyof typeof LeadsTabs];

export { LeadsTabs };
export type { LeadsTabsType };
