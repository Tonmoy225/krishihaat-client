import { requireRole } from '@/lib/session';
import AdminBatches from '@/components/dashboard/AdminBatches';

export default async function AdminBatchesPage() {
  await requireRole('admin');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>All Batches</h1>
      <AdminBatches />
    </div>
  );
}