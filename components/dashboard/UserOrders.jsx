'use client';
import { useState } from 'react';
import { useAuthData } from '@/lib/useAuthData';
import { formatDate, formatBDT } from '@/lib/format';
import DataTable from '@/components/ui/DataTable';
import FilterTabs from '@/components/ui/FilterTabs';
import StatusBadge from '@/components/ui/StatusBadge';

const filters = [
  { label: 'All', value: '' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Dispatched', value: 'dispatched' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
  { label: 'Failed', value: 'failed' },
];

export default function UserOrders() {
  const { data } = useAuthData('/orders/my');
  const [status, setStatus] = useState('');

  // abandoned (pending) order dekhai na
  const rows = data ? data.filter((o) => o.status !== 'pending' && (!status || o.status === status)) : data;

  const columns = [
    {
      header: 'Batch',
      render: (o) => (
        <div className='flex items-center gap-3'>
          <img src={o.image} alt={o.batchTitle} className='h-12 w-12 rounded-lg object-cover' />
          <div>
            <p className='max-w-48 font-medium text-ink'>{o.batchTitle}</p>
            <p className='text-xs text-muted'>{o.farmName}</p>
          </div>
        </div>
      ),
    },
    { header: 'Kg', render: (o) => `${o.quantityKg} kg` },
    { header: 'Total', render: (o) => formatBDT(o.totalAmount) },
    { header: 'Harvest', render: (o) => formatDate(o.harvestDate) },
    { header: 'Order', render: (o) => <StatusBadge status={o.status} /> },
    { header: 'Payment', render: (o) => <StatusBadge status={o.paymentStatus} /> },
  ];

  return (
    <>
      <FilterTabs options={filters} value={status} onChange={setStatus} />
      <DataTable columns={columns} rows={rows} empty={{ title: 'No orders found', text: 'Your pre-orders will appear here.' }} />
    </>
  );
}