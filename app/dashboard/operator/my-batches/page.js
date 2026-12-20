import { requireRole } from '@/lib/session';
import MyBatches from '@/components/dashboard/MyBatches';
import Button from '@/components/ui/Button';

export default async function MyBatchesPage() {
  await requireRole('operator');
  return (
    <div>
      <div className='mb-6 flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-2xl font-bold text-ink'>My Batches</h1>
        <Button href='/dashboard/operator/add-batch'>Add Batch</Button>
      </div>
      <MyBatches />
    </div>
  );
}