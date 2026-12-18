'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import RoleBadge from '@/components/ui/RoleBadge';

export default function ProfileMenu({ user }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut();
    setOpen(false);
    toast.success('Logged out successfully');
    router.push('/');
    router.refresh();
  }

  return (
    <div className='relative'>
      <button onClick={() => setOpen(!open)} className='h-10 w-10 overflow-hidden rounded-full border-2 border-primary'>
        {user.image ? (
          <img src={user.image} alt='' className='h-full w-full object-cover' />
        ) : (
          <span className='flex h-full w-full items-center justify-center bg-primary-light font-semibold text-primary'>
            {user.name?.[0]?.toUpperCase()}
          </span>
        )}
      </button>

      {open && (
        <div className='absolute right-0 mt-2 w-56 rounded-lg border border-line bg-surface p-4 shadow-lg'>
          <p className='font-semibold text-ink'>{user.name}</p>
          <div className='mt-1'>
            <RoleBadge role={user.role} />
          </div>
          <Link href='/dashboard' onClick={() => setOpen(false)} className='mt-4 block text-sm text-ink hover:text-primary'>
            Dashboard
          </Link>
          <button onClick={handleLogout} className='mt-3 text-sm font-medium text-red-600'>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}