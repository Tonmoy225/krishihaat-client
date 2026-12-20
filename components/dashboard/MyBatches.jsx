'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { authFetch } from '@/lib/authFetch';
import { formatDate, formatBDT } from '@/lib/format';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';

const btn = 'rounded-md border border-line px-2.5 py-1 text-xs font-medium hover:border-primary hover:text-primary';

export default function MyBatches() {
  const [batches, setBatches] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      setBatches(await authFetch('/batches/my'));
    } catch (err) {
      toast.error(err.message);
      setBatches([]);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function run(request, successMessage) {
    setBusy(true);
    try {
      await request();
      toast.success(successMessage);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
    setConfirm(null);
  }

  const setStatus = (batch, status) =>
    run(
      () => authFetch(`/batches/${batch._id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
      `Batch marked as ${status}`
    );

  const remove = (batch) => run(() => authFetch(`/batches/${batch._id}`, { method: 'DELETE' }), 'Batch deleted');

  if (batches === null) return <p className='text-muted'>Loading your batches...</p>;

  if (batches.length === 0) {
    return (
      <EmptyState title='No batches yet' text='Create your first harvest batch to start receiving pre-orders.' />
    );
  }

  return (
    <>
      <div className='overflow-x-auto rounded-xl border border-line bg-surface'>
        <table className='w-full min-w-[900px] text-left text-sm'>
          <thead className='bg-page text-muted'>
            <tr>
              <th className='p-3'>Batch</th>
              <th className='p-3'>Crop</th>
              <th className='p-3'>Harvest</th>
              <th className='p-3'>Sold / Total</th>
              <th className='p-3'>Price/kg</th>
              <th className='p-3'>Status</th>
              <th className='p-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => (
              <tr key={b._id} className='border-t border-line'>
                <td className='p-3'>
                  <div className='flex items-center gap-3'>
                    <img src={b.image} alt={b.title} className='h-12 w-12 rounded-lg object-cover' />
                    <span className='max-w-48 font-medium text-ink'>{b.title}</span>
                  </div>
                </td>
                <td className='p-3'>{b.cropName}</td>
                <td className='p-3'>{formatDate(b.harvestDate)}</td>
                <td className='p-3'>{b.totalKg - b.availableKg} / {b.totalKg} kg</td>
                <td className='p-3'>{formatBDT(b.pricePerKg)}</td>
                <td className='p-3'><StatusBadge status={b.status} /></td>
                <td className='p-3'>
                  <div className='flex flex-wrap gap-2'>
                    <Link href={`/dashboard/operator/my-batches/${b._id}`} className={btn}>View Orders</Link>
                    {b.status === 'open' && <Link href={`/dashboard/operator/my-batches/${b._id}/edit`} className={btn}>Edit</Link>}
                    {b.status === 'open' && <button className={btn} onClick={() => setStatus(b, 'dispatched')}>Mark Dispatched</button>}
                    {b.status === 'dispatched' && <button className={btn} onClick={() => setStatus(b, 'delivered')}>Mark Delivered</button>}
                    {b.status === 'open' && <button className={btn} onClick={() => setConfirm({ type: 'cancel', batch: b })}>Cancel Batch</button>}
                    <button className={`${btn} text-red-600`} onClick={() => setConfirm({ type: 'delete', batch: b })}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={confirm?.type === 'cancel'}
        danger
        loading={busy}
        title='Cancel this batch?'
        text='All paid orders of this batch will become Refund Pending. This cannot be undone.'
        confirmText='Cancel Batch'
        onConfirm={() => setStatus(confirm.batch, 'cancelled')}
        onCancel={() => setConfirm(null)}
      />
      <ConfirmModal
        open={confirm?.type === 'delete'}
        danger
        loading={busy}
        title='Delete this batch?'
        text='A batch with paid orders cannot be deleted.'
        confirmText='Delete'
        onConfirm={() => remove(confirm.batch)}
        onCancel={() => setConfirm(null)}
      />
    </>
  );
}