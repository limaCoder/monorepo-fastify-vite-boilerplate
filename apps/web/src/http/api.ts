import ky, { type Options } from 'ky';
import { env } from '@/lib/env';

const baseConfig = {
  prefixUrl: env.VITE_BASE_URL_API,
  headers: {
    'Content-Type': 'application/json',
  },
  // credentials: "include" as RequestCredentials,
  mode: 'cors' as RequestMode,
  timeout: 30000,
};

const apiInstance = ky.create(baseConfig);

export const api = {
  get: <T>(url: string, options?: Options) => apiInstance.get(url, options).json<T>(),

  post: <T>(url: string, options?: Options) => apiInstance.post(url, options).json<T>(),

  put: <T>(url: string, options?: Options) => apiInstance.put(url, options).json<T>(),

  patch: <T>(url: string, options?: Options) => apiInstance.patch(url, options).json<T>(),

  delete: <T>(url: string, options?: Options) => apiInstance.delete(url, options).json<T>(),
};
