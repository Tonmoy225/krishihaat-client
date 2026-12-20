import { requireRole } from '@/lib/session';
import { apiFetch } from '@/lib/api';
import VerificationBanner from '@/components/dashboard/VerificationBanner';
import BatchForm from '@/components/dashboard/BatchForm';

export default async function AddBatchPage() {
  const session = await requireRole('operator');
  if (!session.user.isVerified) return <VerificationBanner />;

  let crops = [];
  try {
    crops = await apiFetch('/crops?active=true');
  } catch (err) {
    crops = [];
  }
  const { name, email, farmName } = session.user;

  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>Add a Batch</h1>
      <BatchForm crops={crops} user={{ name, email, farmName }} />
    </div>
  );
}