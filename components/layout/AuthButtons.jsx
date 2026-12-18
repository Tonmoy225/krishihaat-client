'use client';
import { authClient } from '@/lib/auth-client';
import Button from '@/components/ui/Button';
import ProfileMenu from './ProfileMenu';

export default function AuthButtons() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <div className='h-10 w-24' />;
  if (!session) {
    return (
      <div className='flex items-center gap-3'>
        <Button href='/login' variant='outline'>Login</Button>
        <Button href='/register'>Register</Button>
      </div>
    );
  }
  return <ProfileMenu user={session.user} />;
}