import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Onno role er page e dhukle nijer dashboard e pathay
export async function requireRole(role) {
  const session = await getSession();
  if (!session) redirect('/login');
  if (session.user.role !== role) redirect('/dashboard');
  return session;
}