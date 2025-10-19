import { useQuery } from '@tanstack/react-query';
import { getOpportunities } from '@/http/opportunities';
import { opportunitiesKeys } from '../keys';
import type { GetOpportunitiesRequest } from '@/http/opportunities/types';

export function useOpportunities(request: GetOpportunitiesRequest = {}) {
  return useQuery({
    queryKey: opportunitiesKeys.list(JSON.stringify(request.params)),
    queryFn: () => getOpportunities(request),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
