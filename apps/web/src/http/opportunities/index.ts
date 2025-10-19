import { api } from '../api';
import type { Lead } from '@/models/lead';
import type {
  GetOpportunitiesRequest,
  GetOpportunitiesResponse,
  GetOpportunityRequest,
  GetOpportunityResponse,
  CreateOpportunityRequest,
  CreateOpportunityResponse,
  UpdateOpportunityRequest,
  UpdateOpportunityResponse,
  DeleteOpportunityRequest,
  DeleteOpportunityResponse,
} from './types';

export async function getOpportunities({
  params,
  signal,
}: GetOpportunitiesRequest): Promise<GetOpportunitiesResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const opportunities = await api.get<Lead[]>('opportunities', {
      searchParams: params,
      signal,
    });

    return {
      data: opportunities,
      pagination: {
        total: opportunities.length,
        page: 1,
        limit: opportunities.length,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    };
  } catch (error) {
    throw new Error(`Failed to get opportunities: ${error}`);
  }
}

export async function getOpportunity({
  id,
  signal,
}: GetOpportunityRequest): Promise<GetOpportunityResponse> {
  try {
    const data = await api.get<GetOpportunityResponse>(`opportunities/${id}`, {
      signal,
    });

    return data;
  } catch (error) {
    throw new Error(`Failed to get opportunity: ${error}`);
  }
}

export async function createOpportunity({
  data,
  signal,
}: CreateOpportunityRequest): Promise<CreateOpportunityResponse> {
  try {
    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated create opportunity error');

    const response = await api.post<CreateOpportunityResponse>('opportunities', {
      json: data,
      signal,
    });

    return response;
  } catch (error) {
    throw new Error(`Failed to create opportunity: ${error}`);
  }
}

export async function updateOpportunity({
  id,
  data,
  signal,
}: UpdateOpportunityRequest): Promise<UpdateOpportunityResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));

    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated update opportunity error');

    const response = await api.put<UpdateOpportunityResponse>(`opportunities/${id}`, {
      json: data,
      signal,
    });

    return response;
  } catch (error) {
    throw new Error(`Failed to update opportunity: ${error}`);
  }
}

export async function deleteOpportunity({
  id,
  signal,
}: DeleteOpportunityRequest): Promise<DeleteOpportunityResponse> {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));

    // To test optimistic rollback, uncomment the line below
    // throw new Error('Simulated delete opportunity error');

    await api.delete(`opportunities/${id}`, {
      signal,
    });
  } catch (error) {
    throw new Error(`Failed to delete opportunity: ${error}`);
  }
}
