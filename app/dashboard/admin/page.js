import { requireRole } from '@/lib/session';
import AdminOverview from '@/components/dashboard/AdminOverview';

export default async function AdminDashboard() {
  await requireRole('admin');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Admin Overview</h1>
      <AdminOverview />
    </div>
  );
}