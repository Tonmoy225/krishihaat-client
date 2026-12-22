'use client';
import { useAuthData } from '@/lib/useAuthData';
import { formatBDT } from '@/lib/format';
import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import EmptyState from '@/components/ui/EmptyState';

export default function AdminOverview() {
  const { data } = useAuthData('/admin/stats');
  if (!data) return <p className='text-muted'>Loading...</p>;

  return (
    <>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <StatCard label='Total Users' value={data.totalUsers} />
        <StatCard label='Total Operators' value={data.totalOperators} note={`${data.pendingOperators} waiting for verification`} />
        <StatCard label='Total Batches' value={data.totalBatches} />
        <StatCard label='Total Revenue' value={formatBDT(data.totalRevenue)} />
      </div>

      <div className='mt-8 rounded-xl border border-line bg-surface p-5'>
        <h2 className='mb-4 text-lg font-semibold text-ink'>Revenue by Crop</h2>
        {data.revenueByCrop.length > 0 ? (
          <RevenueChart data={data.revenueByCrop} />
        ) : (
          <EmptyState title='No sales yet' text='Revenue will appear after the first paid order.' />
        )}
      </div>
    </>
  );
}