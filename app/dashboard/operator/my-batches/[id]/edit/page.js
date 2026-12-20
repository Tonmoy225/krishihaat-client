import { redirect, notFound } from 'next/navigation';
import { requireRole } from '@/lib/session';
import { apiFetch } from '@/lib/api';
import BatchForm from '@/components/dashboard/BatchForm';

export default async function EditBatchPage({ params }) {
  const session = await requireRole('operator');
  const { id } = await params;

  let batch;
  try {
    batch = await apiFetch(`/batches/${id}`);
  } catch (err) {
    if (err.status === 404) notFound();
    throw err;
  }
  if (batch.operatorEmail !== session.user.email || batch.status !== 'open') {
    redirect('/dashboard/operator/my-batches');
  }
  const { name, email, farmName } = session.user;

  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Edit Batch</h1>
      <BatchForm batch={batch} user={{ name, email, farmName }} />
    </div>
  );
}