import type { Lead } from '@/models/lead';
import type { Pagination } from '@/types/pagination';

export type GetLeadsRequest = {
  params?: {
    search?: string;
    sortBy?: string;
  };
  signal?: AbortSignal;
};

export type GetLeadsResponse = {
  data: Lead[];
  pagination: Pagination;
};

export type GetLeadRequest = {
  id: string;
  signal?: AbortSignal;
};

export type GetLeadResponse = Lead;

export type CreateLeadRequest = {
  data: Omit<Lead, 'id'>;
  signal?: AbortSignal;
};

export type CreateLeadResponse = Lead;

export type UpdateLeadRequest = {
  id: string;
  data: Partial<Lead>;
  signal?: AbortSignal;
};

export type UpdateLeadResponse = Lead;

export type DeleteLeadRequest = {
  id: string;
  signal?: AbortSignal;
};

export type DeleteLeadResponse = void;
