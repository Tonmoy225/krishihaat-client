import { requireRole } from '@/lib/session';
import VerificationBanner from '@/components/dashboard/VerificationBanner';
import Button from '@/components/ui/Button';
import OperatorStats from '@/components/dashboard/OperatorStats';

export default async function OperatorDashboard() {
  const session = await requireRole('operator');

  return (
    <div>
      {!session.user.isVerified && <VerificationBanner />}
      <h1 className='text-2xl font-bold text-ink'>Operator Dashboard</h1>
      <p className='mt-1 text-muted'>Welcome, {session.user.name}. {session.user.farmName}</p>
      <div className='mt-6'>
        <OperatorStats />
      </div>
      <div className='mt-6 flex flex-wrap gap-3'>
        <Button href='/dashboard/operator/add-batch'>Add a Batch</Button>
        <Button href='/dashboard/operator/my-batches' variant='outline'>My Batches</Button>
      </div>
    </div>
  );
}