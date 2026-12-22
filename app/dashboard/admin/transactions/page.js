import { requireRole } from '@/lib/session';
import AdminTransactions from '@/components/dashboard/AdminTransactions';

export default async function AdminTransactionsPage() {
  await requireRole('admin');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Transactions</h1>
      <AdminTransactions />
    </div>
  );
}