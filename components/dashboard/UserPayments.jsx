'use client';
import { useAuthData } from '@/lib/useAuthData';
import { formatDate, formatBDT } from '@/lib/format';
import DataTable from '@/components/ui/DataTable';
import StatusBadge from '@/components/ui/StatusBadge';

const columns = [
  { header: 'Crop', render: (p) => p.cropName },
  { header: 'Amount', render: (p) => formatBDT(p.amount) },
  { header: 'Transaction ID', render: (p) => <span className='text-xs'>{p.tranId}</span> },
  { header: 'Method', render: (p) => p.cardType || '-' },
  { header: 'Status', render: (p) => <StatusBadge status={p.status} /> },
  { header: 'Date', render: (p) => formatDate(p.createdAt) },
];

export default function UserPayments() {
  const { data } = useAuthData('/payments/my');
  return <DataTable columns={columns} rows={data} empty={{ title: 'No payments yet', text: 'Your transactions will appear here.' }} />;
}