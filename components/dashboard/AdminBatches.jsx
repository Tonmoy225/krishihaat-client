'use client';
import { useState } from 'react';
import { useAuthData } from '@/lib/useAuthData';
import { formatDate, formatBDT } from '@/lib/format';
import DataTable from '@/components/ui/DataTable';
import FilterTabs from '@/components/ui/FilterTabs';
import StatusBadge from '@/components/ui/StatusBadge';

const filters = [
  { label: 'All', value: '' },
  { label: 'Open', value: 'open' },
  { label: 'Dispatched', value: 'dispatched' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

const columns = [
  {
    header: 'Batch',
    render: (b) => (
      <div className='flex items-center gap-3'>
        <img src={b.image} alt={b.title} className='h-12 w-12 rounded-lg object-cover' />
        <span className='max-w-48 font-medium text-ink'>{b.title}</span>
      </div>
    ),
  },
  {
    header: 'Operator',
    render: (b) => (
      <div>
        <p className='text-ink'>{b.farmName}</p>
        <p className='text-xs text-muted'>{b.operatorEmail}</p>
      </div>
    ),
  },
  { header: 'Crop', render: (b) => b.cropName },
  { header: 'Harvest', render: (b) => formatDate(b.harvestDate) },
  { header: 'Sold / Total', render: (b) => `${b.totalKg - b.availableKg} / ${b.totalKg} kg` },
  { header: 'Price/kg', render: (b) => formatBDT(b.pricePerKg) },
  { header: 'Status', render: (b) => <StatusBadge status={b.status} /> },
];

export default function AdminBatches() {
  const [status, setStatus] = useState('');
  const { data } = useAuthData(`/admin/batches${status ? `?status=${status}` : ''}`);

  return (
    <>
      <FilterTabs options={filters} value={status} onChange={setStatus} />
      <DataTable columns={columns} rows={data} empty={{ title: 'No batches found', text: 'Try another filter.' }} />
    </>
  );
}