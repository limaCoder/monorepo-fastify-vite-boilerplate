import { api } from '../api';
import type { GetExampleRequest, GetExampleResponse } from './types';

export async function getExample({
  params,
  signal,
}: GetExampleRequest): Promise<GetExampleResponse> {
  try {
    const data = await api.get<GetExampleResponse>('example', {
      searchParams: params,
      signal,
    });

    return data;
  } catch (error) {
    throw new Error(`Failed to get example: ${error}`);
  }
}
