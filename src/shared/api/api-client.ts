import type { ProblemDetail, ValidationProblem } from './types';

const API_BASE = '/api/v1';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly problem: ProblemDetail | ValidationProblem
  ) {
    super(problem.message);
    this.name = 'ApiError';
  }
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json, application/problem+json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers
    }
  });

  if (!response.ok) {
    const problem = (await response.json()) as ProblemDetail | ValidationProblem;
    throw new ApiError(response.status, problem);
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
