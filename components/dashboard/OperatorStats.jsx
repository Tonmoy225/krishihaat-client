'use client';
import { useAuthData } from '@/lib/useAuthData';
import { formatBDT } from '@/lib/format';
import StatCard from '@/components/dashboard/StatCard';

export default function OperatorStats() {
  const { data } = useAuthData('/operator/stats');
  if (!data) return <p className='text-muted'>Loading...</p>;

  return (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
      <StatCard label='Total Batches' value={data.totalBatches} />
      <StatCard label='Open Batches' value={data.openBatches} />
      <StatCard label='Total Kg Sold' value={`${data.totalKgSold} kg`} />
      <StatCard label='Total Revenue' value={formatBDT(data.totalRevenue)} />
    </div>
  );
}