import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createLead, updateLead, deleteLead } from '@/http/leads';
import { allKeys, leadsKeys } from '../keys';
import type { Lead } from '@/models/lead';
import type { CreateLeadRequest, UpdateLeadRequest, DeleteLeadRequest } from '@/http/leads/types';
import type { GetLeadsResponse } from '@/http/leads/types';

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLead,
    onMutate: async (newLead: CreateLeadRequest) => {
      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });

      const previousLeads = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.leads },
        (old: GetLeadsResponse | undefined) => {
          if (!old?.data) return old;

          const optimisticLead: Lead = {
            ...newLead.data,
            id: `temp-${Date.now()}`,
          };

          return {
            ...old,
            data: [optimisticLead, ...old.data],
            pagination: {
              ...old.pagination,
              total: old.pagination.total + 1,
            },
          };
        },
      );

      return { previousLeads };
    },
    onError: (_, __, context) => {
      if (context?.previousLeads) {
        context.previousLeads.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLead,
    onMutate: async (variables: UpdateLeadRequest) => {
      const { id, data: updatedData } = variables;

      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      await queryClient.cancelQueries({ queryKey: leadsKeys.detail(id) });

      const previousLeads = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      const previousLead = queryClient.getQueryData(leadsKeys.detail(id));

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.leads },
        (old: GetLeadsResponse | undefined) => {
          if (!old?.data) return old;

          return {
            ...old,
            data: old.data.map((lead: Lead) =>
              lead.id === id ? { ...lead, ...updatedData } : lead,
            ),
          };
        },
      );

      if (previousLead) {
        queryClient.setQueryData(leadsKeys.detail(id), {
          ...previousLead,
          ...updatedData,
        });
      }

      return { previousLeads, previousLead, leadId: id };
    },
    onError: (_, __, context) => {
      if (context?.previousLeads) {
        context.previousLeads.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
      if (context?.previousLead && context?.leadId) {
        queryClient.setQueryData(leadsKeys.detail(context.leadId), context.previousLead);
      }
    },
    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
      queryClient.invalidateQueries({ queryKey: leadsKeys.detail(variables.id) });
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLead,
    onMutate: async (variables: DeleteLeadRequest) => {
      const { id } = variables;

      await queryClient.cancelQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });

      const previousLeads = queryClient.getQueriesData({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });

      queryClient.setQueriesData(
        { predicate: query => query.queryKey[0] === allKeys.leads },
        (old: GetLeadsResponse | undefined) => {
          if (!old?.data) return old;

          return {
            ...old,
            data: old.data.filter((lead: Lead) => lead.id !== id),
            pagination: {
              ...old.pagination,
              total: Math.max(0, old.pagination.total - 1),
            },
          };
        },
      );

      return { previousLeads, deletedId: id };
    },
    onError: (_, __, context) => {
      if (context?.previousLeads) {
        context.previousLeads.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        predicate: query => query.queryKey[0] === allKeys.leads,
      });
    },
  });
}
