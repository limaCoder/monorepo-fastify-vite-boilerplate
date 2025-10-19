import type { Lead } from '@/models/lead';
import type { Pagination } from '@/types/pagination';

export type GetOpportunitiesRequest = {
  params?: {
    search?: string;
    sortBy?: string;
  };
  signal?: AbortSignal;
};

export type GetOpportunitiesResponse = {
  data: Lead[];
  pagination: Pagination;
};

export type GetOpportunityRequest = {
  id: string;
  signal?: AbortSignal;
};

export type GetOpportunityResponse = Lead;

export type CreateOpportunityRequest = {
  data: Omit<Lead, 'id'>;
  signal?: AbortSignal;
};

export type CreateOpportunityResponse = Lead;

export type UpdateOpportunityRequest = {
  id: string;
  data: Partial<Lead>;
  signal?: AbortSignal;
};

export type UpdateOpportunityResponse = Lead;

export type DeleteOpportunityRequest = {
  id: string;
  signal?: AbortSignal;
};

export type DeleteOpportunityResponse = void;
