//General Config Types:

import {
  API_URL,
  AsyncFunctionWithMultipleArgs,
  FunctionWithMultipleArgs,
} from '@interfaces/interfaces';
export type FetchBuilderProps<T, K> = AsyncFunctionWithMultipleArgs<[T, K]>;
export type FetchByIdBuilderProps<R, S, T> = AsyncFunctionWithMultipleArgs<[R, S, T]>;
export type OptionsBuilder<T, K> = FunctionWithMultipleArgs<[T, K]>;

// Shared Common Options:

export const GetOptions = (): RequestInit => ({
  method: 'GET',
  headers: { Accept: 'application/json' },
});
export const DeleteOptions = (): RequestInit => ({
  method: 'DELETE',
  headers: { Accept: 'application/json' },
});

// Single Responsibility Methods:

export const UrlBuilder = (endpoint: string) => `${API_URL}/${endpoint}`;
export const handleResponse = async <T>(res: Response, action: string): Promise<T> => {
  if (!res.ok) {
    console.warn(`[API] ${action} error ${res.statusText}`);
    throw new Error(res.statusText);
  }
  return (await res.json()) as T;
};