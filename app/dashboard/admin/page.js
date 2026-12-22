import { requireRole } from '@/lib/session';
import AdminUsers from '@/components/dashboard/AdminUsers';

export default async function AdminUsersPage() {
  await requireRole('admin');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Manage Users</h1>
      <AdminUsers />
    </div>
  );
}