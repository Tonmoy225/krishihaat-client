import { requireRole } from '@/lib/session';
import ApiTest from '@/components/dashboard/ApiTest';

export default async function UserDashboard() {
  await requireRole('user');
  return (
    <div>
      <h1 className='text-2xl font-bold text-ink'>User Dashboard</h1>
      <ApiTest />
    </div>
  );
}