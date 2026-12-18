import { authClient } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';

export async function authFetch(path, options = {}) {
  const { data } = await authClient.token();
  return apiFetch(path, {
    ...options,
    headers: { Authorization: `Bearer ${data?.token}`, ...options.headers },
  });
}