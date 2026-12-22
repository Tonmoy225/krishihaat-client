'use client';
import { useState } from 'react';
import { useAuthData } from '@/lib/useAuthData';
import { formatDate, formatBDT } from '@/lib/format';
import DataTable from '@/components/ui/DataTable';
import FilterTabs from '@/components/ui/FilterTabs';
import StatusBadge from '@/components/ui/StatusBadge';
import StatCard from '@/components/dashboard/StatCard';

const filters = [
  { label: 'All', value: '' },
  { label: 'Valid', value: 'VALID' },
  { label: 'Failed', value: 'FAILED' },
  { label: 'Cancelled', value: 'CANCELLED' },
];

const columns = [
  { header: 'Transaction ID', render: (p) => <span className='text-xs'>{p.tranId}</span> },
  { header: 'Buyer', render: (p) => p.buyerEmail },
  { header: 'Operator', render: (p) => p.operatorEmail },
  { header: 'Crop', render: (p) => p.cropName },
  { header: 'Amount', render: (p) => formatBDT(p.amount) },
  { header: 'Method', render: (p) => p.cardType || '-' },
  { header: 'Status', render: (p) => <StatusBadge status={p.status} /> },
  { header: 'Date', render: (p) => formatDate(p.createdAt) },
];

export default function AdminTransactions() {
  const [status, setStatus] = useState('');
  const { data } = useAuthData(`/admin/payments${status ? `?status=${status}` : ''}`);

  return (
    <>
      {data && (
        <div className='mb-6 max-w-xs'>
          <StatCard label='Total Valid Revenue' value={formatBDT(data.totalValid)} />
        </div>
      )}
      <FilterTabs options={filters} value={status} onChange={setStatus} />
      <DataTable
        columns={columns}
        rows={data ? data.payments : data}
        empty={{ title: 'No transactions found', text: 'Try another filter.' }}
      />
    </>
  );
}