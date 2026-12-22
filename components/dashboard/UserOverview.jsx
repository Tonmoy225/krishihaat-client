'use client';
import { useAuthData } from '@/lib/useAuthData';
import { formatBDT } from '@/lib/format';
import StatCard from '@/components/dashboard/StatCard';

export default function UserOverview() {
  const { data } = useAuthData('/orders/my');
  if (data === null) return <p className='text-muted'>Loading...</p>;

  const orders = (data || []).filter((o) => o.paymentStatus !== 'unpaid');
  const paid = orders.filter((o) => o.paymentStatus === 'paid');
  const active = orders.filter((o) => ['confirmed', 'dispatched'].includes(o.status)).length;
  const kg = paid.reduce((sum, o) => sum + o.quantityKg, 0);
  const spent = paid.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
      <StatCard label='Total Orders' value={orders.length} />
      <StatCard label='Active Orders' value={active} note='Confirmed and dispatched' />
      <StatCard label='Total Kg Purchased' value={`${kg} kg`} />
      <StatCard label='Total Spent' value={formatBDT(spent)} />
    </div>
  );
}