import { requireRole } from '@/lib/session';
import BatchOrders from '@/components/dashboard/BatchOrders';

export default async function BatchOrdersPage({ params }) {
  await requireRole('operator');
  const { id } = await params;
  return <BatchOrders id={id} />;
}