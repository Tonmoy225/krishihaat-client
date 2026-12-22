import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import ProfileForm from '@/components/dashboard/ProfileForm';

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect('/login');
  const { name, email, image, role, phone, district, address, farmName } = session.user;

  return (
    <div>
      <h1 className='mb-6 text-2xl font-bold text-ink'>My Profile</h1>
      <ProfileForm
        user={{
          name,
          email,
          role,
          image: image || '',
          phone: phone || '',
          district: district || '',
          address: address || '',
          farmName: farmName || '',
        }}
      />
    </div>
  );
}