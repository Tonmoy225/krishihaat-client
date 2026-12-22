import { requireRole } from '@/lib/session';
import UserOrders from '@/components/dashboard/UserOrders';

export default async function UserOrdersPage() {
  await requireRole('user');
  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>My Orders</h1>
      <UserOrders />
    </div>
  );
}