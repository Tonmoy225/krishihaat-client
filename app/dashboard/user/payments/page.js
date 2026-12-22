import { requireRole } from '@/lib/session';
import UserPayments from '@/components/dashboard/UserPayments';

export default async function UserPaymentsPage() {
  await requireRole('user');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Payment History</h1>
      <UserPayments />
    </div>
  );
}