import { requireRole } from '@/lib/session';
import UserOverview from '@/components/dashboard/UserOverview';
import Button from '@/components/ui/Button';

export default async function UserDashboard() {
  const session = await requireRole('user');
  return (
    <div>
      <h1 className='text-2xl font-bold text-ink'>Welcome, {session.user.name}</h1>
      <p className='mb-6 mt-1 text-muted'>Here is a quick look at your pre-orders.</p>
      <UserOverview />
      <div className='mt-8'>
        <Button href='/batches'>Browse Harvest Batches</Button>
      </div>
    </div>
  );
}