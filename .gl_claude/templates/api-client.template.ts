
project_name={project_name}

/**
 * API Client Template for {project_name} Frontend
 *
 * Use this template for creating service clients that call backend APIs.
 * Pair with TanStack Query hooks for React components.
 *
 * Replace {{Resource}} with your resource name (e.g., Aircraft, Mission)
 * Replace {{resource}} with lowercase version (e.g., aircraft, mission)
 */

import type {
  {{Resource}},
  Create{{Resource}}Dto,
  Update{{Resource}}Dto,
  SuccessResponse,
  ErrorResponse,
} from '@{project_name}/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Handle API response
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error: ErrorResponse = await response.json();
    throw new Error(error.error.message || 'API request failed');
  }

  const data: SuccessResponse<T> = await response.json();
  return data.data;
}

/**
 * {{Resource}} Service
 */
export const {{resource}}Service = {
  /**
   * Get all {{resource}}s
   */
  async getAll(): Promise<{{Resource}}[]> {
    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s`);
    return handleResponse<{{Resource}}[]>(response);
  },

  /**
   * Get {{resource}} by ID
   */
  async getById(id: string): Promise<{{Resource}}> {
    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s/${id}`);
    return handleResponse<{{Resource}}>(response);
  },

  /**
   * Create new {{resource}}
   */
  async create(data: Create{{Resource}}Dto): Promise<{{Resource}}> {
    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse<{{Resource}}>(response);
  },

  /**
   * Update existing {{resource}}
   */
  async update(id: string, data: Update{{Resource}}Dto): Promise<{{Resource}}> {
    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse<{{Resource}}>(response);
  },

  /**
   * Delete {{resource}}
   */
  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s/${id}`, {
      method: 'DELETE',
    });
    await handleResponse<{ deleted: boolean }>(response);
  },

  /**
   * Example: Query with parameters
   */
  interface GetOptions {
    limit?: number;
    offset?: number;
    status?: string;
  }

  async query(options: GetOptions): Promise<{{Resource}}[]> {
    const params = new URLSearchParams();
    if (options.limit) params.set('limit', options.limit.toString());
    if (options.offset) params.set('offset', options.offset.toString());
    if (options.status) params.set('status', options.status);

    const response = await fetch(`${API_BASE_URL}/api/{{resource}}s?${params}`);
    return handleResponse<{{Resource}}[]>(response);
  },
};

/**
 * TanStack Query Hooks
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

/**
 * Hook to fetch all {{resource}}s
 */
export function use{{Resource}}s() {
  return useQuery({
    queryKey: ['{{resource}}s'],
    queryFn: {{resource}}Service.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch single {{resource}}
 */
export function use{{Resource}}(id: string) {
  return useQuery({
    queryKey: ['{{resource}}s', id],
    queryFn: () => {{resource}}Service.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook to create {{resource}}
 */
export function useCreate{{Resource}}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: {{resource}}Service.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['{{resource}}s'] });
    },
  });
}

/**
 * Hook to update {{resource}}
 */
interface Update{{Resource}}Variables {
  id: string;
  data: Update{{Resource}}Dto;
}

export function useUpdate{{Resource}}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: Update{{Resource}}Variables) =>
      {{resource}}Service.update(id, data),
    onSuccess: (updatedData) => {
      queryClient.invalidateQueries({ queryKey: ['{{resource}}s'] });
      queryClient.setQueryData(['{{resource}}s', updatedData.id], updatedData);
    },
  });
}

/**
 * Hook to delete {{resource}}
 */
export function useDelete{{Resource}}() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: {{resource}}Service.delete,
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['{{resource}}s'] });
      queryClient.removeQueries({ queryKey: ['{{resource}}s', deletedId] });
    },
  });
}
