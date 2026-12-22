import { requireRole } from '@/lib/session';
import AdminCrops from '@/components/dashboard/AdminCrops';

export default async function AdminCropsPage() {
  await requireRole('admin');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Manage Crops</h1>
      <AdminCrops />
    </div>
  );
}