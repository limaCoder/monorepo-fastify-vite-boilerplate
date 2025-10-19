// Queries
export { useLeads } from './queries/useLeads';
export { useOpportunities } from './queries/useOpportunities';

// Mutations
export { useCreateLead, useUpdateLead, useDeleteLead } from './mutations/useLeadMutations';
export {
  useCreateOpportunity,
  useUpdateOpportunity,
  useDeleteOpportunity,
  useConvertLeadToOpportunity,
} from './mutations/useOpportunityMutations';

// Keys
export { leadsKeys, opportunitiesKeys } from './keys';
