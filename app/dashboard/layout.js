import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import DashboardShell from '@/components/dashboard/DashboardShell';

export default async function DashboardLayout({ children }) {
  const session = await getSession();
  if (!session) redirect('/login');
  const { name, image, role } = session.user;

  return <DashboardShell user={{ name, image, role }}>{children}</DashboardShell>;
}