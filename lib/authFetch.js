import { authClient } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';

export async function authFetch(path, options = {}) {
  const { data, error } = await authClient.token();
  if (!data?.token) {
    throw new Error(error?.message || 'Could not get a login token. Please login again.');
  }
  return apiFetch(path, {
    ...options,
    headers: { Authorization: `Bearer ${data.token}`, ...options.headers },
  });
}