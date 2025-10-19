import { useQuery } from '@tanstack/react-query';
import { getLeads } from '@/http/leads';
import { leadsKeys } from '../keys';
import type { GetLeadsRequest } from '@/http/leads/types';

export function useLeads(request: GetLeadsRequest = {}) {
  return useQuery({
    queryKey: leadsKeys.list(JSON.stringify(request.params)),
    queryFn: () => getLeads(request),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });
}
