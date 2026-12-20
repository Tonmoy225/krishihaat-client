'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { authFetch } from '@/lib/authFetch';
import { formatBDT } from '@/lib/format';
import StatCard from '@/components/dashboard/StatCard';
import StatusBadge from '@/components/ui/StatusBadge';
import EmptyState from '@/components/ui/EmptyState';

export default function BatchOrders({ id }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    authFetch(`/batches/${id}/orders`)
      .then(setData)
      .catch((err) => {
        toast.error(err.message);
        setData({ failed: true });
      });
  }, [id]);

  if (!data) return <p className='text-muted'>Loading orders...</p>;
  if (data.failed) return <EmptyState title='Could not load orders' text='This batch may not belong to you.' />;

  const { batch, orders, summary } = data;

  return (
    <div>
      <h1 className='text-2xl font-bold text-ink'>{batch.title}</h1>
      <p className='mt-1 text-muted'>Buyers who paid for this batch</p>

      <div className='my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <StatCard label='Total Orders' value={summary.totalOrders} />
        <StatCard label='Kg Sold' value={`${summary.totalKgSold} kg`} />
        <StatCard label='Kg Left' value={`${summary.kgLeft} kg`} />
        <StatCard label='Revenue' value={formatBDT(summary.revenue)} />
      </div>

      {orders.length === 0 ? (
        <EmptyState title='No orders yet' text='Paid orders will appear here.' />
      ) : (
        <div className='overflow-x-auto rounded-xl border border-line bg-surface'>
          <table className='w-full min-w-[800px] text-left text-sm'>
            <thead className='bg-page text-muted'>
              <tr>
                <th className='p-3'>Buyer</th>
                <th className='p-3'>Phone</th>
                <th className='p-3'>Delivery</th>
                <th className='p-3'>Kg</th>
                <th className='p-3'>Amount</th>
                <th className='p-3'>Order</th>
                <th className='p-3'>Payment</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className='border-t border-line'>
                  <td className='p-3 font-medium text-ink'>{o.buyerName}</td>
                  <td className='p-3'>{o.buyerPhone}</td>
                  <td className='p-3'>{o.deliveryDistrict}, {o.deliveryAddress}</td>
                  <td className='p-3'>{o.quantityKg}</td>
                  <td className='p-3'>{formatBDT(o.totalAmount)}</td>
                  <td className='p-3'><StatusBadge status={o.status} /></td>
                  <td className='p-3'><StatusBadge status={o.paymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}