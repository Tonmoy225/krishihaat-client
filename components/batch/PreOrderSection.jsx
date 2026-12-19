'use client';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import Button from '@/components/ui/Button';

export default function PreOrderSection({ batch }) {
  const { data: session, isPending } = authClient.useSession();

  let reason = '';
  if (batch.status !== 'open') reason = 'This batch is not open for orders.';
  else if (batch.availableKg <= 0) reason = 'This batch is sold out.';
  else if (new Date(batch.harvestDate) <= new Date()) reason = 'Orders are closed because the harvest date has passed.';

  if (isPending) return <div className='h-12' />;

  if (reason) {
    return (
      <div>
        <Button disabled className='w-full opacity-50'>Pre-order Now</Button>
        <p className='mt-2 text-sm text-red-600'>{reason}</p>
      </div>
    );
  }
  if (!session) {
    return <Button href={`/login?redirect=/batches/${batch._id}`} className='w-full'>Login to Pre-order</Button>;
  }
  if (session.user.role !== 'user') {
    return <p className='rounded-lg bg-primary-light p-3 text-sm text-primary'>Only buyers can place orders.</p>;
  }
  return <Button className='w-full' onClick={() => toast.info('Order form will be added on Day 4')}>Pre-order Now</Button>;
}