import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createOpportunity, updateOpportunity, deleteOpportunity } from '@/http/opportunities';
import { allKeys, opportunitiesKeys } from '../keys';
import type { Lead } from '@/models/lead';
import type {
  CreateOpportunityRequest,
  UpdateOpportunityRequest,
  DeleteOpportunityRequest,
  GetOpportunitiesResponse,
} from '@/http/opportunities/types';

export function useCreateOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOpportunity,
    onMutate: async (newOpportunity: CreateOpportunityRequest) => {
      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      const previousOpportunities = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.opportunities },
        (old: GetOpportunitiesResponse | undefined) => {
          if (!old?.data) return old;

          const optimisticOpportunity: Lead = {
            ...newOpportunity.data,
            id: `temp-${Date.now()}`,
          };

          return {
            ...old,
            data: [optimisticOpportunity, ...old.data],
            pagination: {
              ...old.pagination,
              total: old.pagination.total + 1,
            },
          };
        },
      );

      return { previousOpportunities };
    },
    onError: (_, __, context) => {
      if (context?.previousOpportunities) {
        context.previousOpportunities.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
    },
  });
}

export function useUpdateOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOpportunity,
    onMutate: async (variables: UpdateOpportunityRequest) => {
      const { id, data: updatedData } = variables;

      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
      await queryClient.cancelQueries({ queryKey: opportunitiesKeys.detail(id) });

      const previousOpportunities = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
      const previousOpportunity = queryClient.getQueryData(opportunitiesKeys.detail(id));

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.opportunities },
        (old: GetOpportunitiesResponse | undefined) => {
          if (!old?.data) return old;

          return {
            ...old,
            data: old.data.map((opportunity: Lead) =>
              opportunity.id === id ? { ...opportunity, ...updatedData } : opportunity,
            ),
          };
        },
      );

      if (previousOpportunity) {
        queryClient.setQueryData(opportunitiesKeys.detail(id), {
          ...previousOpportunity,
          ...updatedData,
        });
      }

      return { previousOpportunities, previousOpportunity, opportunityId: id };
    },
    onError: (_, __, context) => {
      if (context?.previousOpportunities) {
        context.previousOpportunities.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
      if (context?.previousOpportunity && context?.opportunityId) {
        queryClient.setQueryData(
          opportunitiesKeys.detail(context.opportunityId),
          context.previousOpportunity,
        );
      }
    },
    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
      queryClient.invalidateQueries({ queryKey: opportunitiesKeys.detail(variables.id) });
    },
  });
}

export function useDeleteOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOpportunity,
    onMutate: async (variables: DeleteOpportunityRequest) => {
      const { id } = variables;

      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      const previousOpportunities = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.opportunities },
        (old: GetOpportunitiesResponse | undefined) => {
          if (!old?.data) return old;

          return {
            ...old,
            data: old.data.filter((opportunity: Lead) => opportunity.id !== id),
            pagination: {
              ...old.pagination,
              total: Math.max(0, old.pagination.total - 1),
            },
          };
        },
      );

      return { previousOpportunities, deletedId: id };
    },
    onError: (_, __, context) => {
      if (context?.previousOpportunities) {
        context.previousOpportunities.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
    },
  });
}

export function useConvertLeadToOpportunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOpportunity,
    onMutate: async (newOpportunity: CreateOpportunityRequest) => {
      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      const previousLeads = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      const previousOpportunities = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.opportunities },
        (old: GetOpportunitiesResponse | undefined) => {
          if (!old?.data) return old;

          const optimisticOpportunity: Lead = {
            ...newOpportunity.data,
            id: `temp-opp-${Date.now()}`,
          };

          return {
            ...old,
            data: [optimisticOpportunity, ...old.data],
            pagination: {
              ...old.pagination,
              total: old.pagination.total + 1,
            },
          };
        },
      );

      return { previousLeads, previousOpportunities };
    },
    onError: (_, __, context) => {
      if (context?.previousLeads) {
        context.previousLeads.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
      if (context?.previousOpportunities) {
        context.previousOpportunities.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.opportunities,
      });
    },
  });
}
