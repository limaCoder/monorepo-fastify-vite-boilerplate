const LeadsTypes = {
  LEAD: 'lead',
  OPPORTUNITY: 'opportunity',
} as const;

type LeadsTypesType = (typeof LeadsTypes)[keyof typeof LeadsTypes];

export { LeadsTypes };
export type { LeadsTypesType };
