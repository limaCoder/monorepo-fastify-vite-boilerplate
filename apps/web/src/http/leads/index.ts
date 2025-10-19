import { api } from '../api';
import type { Lead } from '@/models/lead';
import type {
  GetLeadsRequest,
  GetLeadsResponse,
  GetLeadRequest,
  GetLeadResponse,
  CreateLeadRequest,
  CreateLeadResponse,
  UpdateLeadRequest,
  UpdateLeadResponse,
  DeleteLeadRequest,
  DeleteLeadResponse,
} from './types';

export async function getLeads({ params, signal }: GetLeadsRequest): Promise<GetLeadsResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 1500));

    // To simulate an error
    // throw new Error('Failed to get leads');

    const leads = await api.get<Lead[]>('leads', {
      searchParams: params,
      signal,
    });

    return {
      data: leads,
      pagination: {
        total: leads?.length,
        page: 1,
        limit: leads?.length,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    };
  } catch (error) {
    throw new Error(`Failed to get leads: ${error}`);
  }
}

export async function getLead({ id, signal }: GetLeadRequest): Promise<GetLeadResponse> {
  try {
    const data = await api.get<GetLeadResponse>(`leads/${id}`, {
      signal,
    });

    return data;
  } catch (error) {
    throw new Error(`Failed to get lead: ${error}`);
  }
}

export async function createLead({ data, signal }: CreateLeadRequest): Promise<CreateLeadResponse> {
  try {
    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated create error');

    const response = await api.post<CreateLeadResponse>('leads', {
      json: data,
      signal,
    });

    return response;
  } catch (error) {
    throw new Error(`Failed to create lead: ${error}`);
  }
}

export async function updateLead({
  id,
  data,
  signal,
}: UpdateLeadRequest): Promise<UpdateLeadResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));

    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated update error');

    const response = await api.put<UpdateLeadResponse>(`leads/${id}`, {
      json: data,
      signal,
    });

    return response;
  } catch (error) {
    throw new Error(`Failed to update lead: ${error}`);
  }
}

export async function deleteLead({ id, signal }: DeleteLeadRequest): Promise<DeleteLeadResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));

    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated delete error');

    await api.delete(`leads/${id}`, {
      signal,
    });
  } catch (error) {
    throw new Error(`Failed to delete lead: ${error}`);
  }
}
