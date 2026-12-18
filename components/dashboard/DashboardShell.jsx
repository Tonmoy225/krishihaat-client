'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaHouse, FaLeaf } from 'react-icons/fa6';
import { menus } from '@/lib/menus';
import RoleBadge from '@/components/ui/RoleBadge';

export default function DashboardShell({ user, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = menus[user.role] || [];

  const isActive = (href) => {
    const isRoot = href === `/dashboard/${user.role}`;
    return isRoot ? pathname === href : pathname.startsWith(href);
  };

  return (
    <div className='flex min-h-screen bg-page'>
      <aside className={`${open ? 'w-56' : 'w-16'} shrink-0 bg-primary-dark text-white transition-all`}>
        <Link href='/' className='flex h-16 items-center gap-2 px-5 text-lg font-bold'>
          <FaLeaf className='shrink-0' />
          {open && <span>KrishiHaat</span>}
        </Link>
        <nav className='mt-2'>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-5 py-3 text-sm transition hover:bg-white/10 ${
                isActive(item.href) ? 'bg-white/15 font-semibold' : ''
              }`}
            >
              <item.icon className='shrink-0 text-base' />
              {open && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>

      <div className='flex min-w-0 flex-1 flex-col'>
        <header className='flex h-16 items-center justify-between border-b border-line bg-surface px-4 sm:px-6'>
          <div className='flex items-center gap-4'>
            <button onClick={() => setOpen(!open)} className='text-xl text-ink'>
              <FaBars />
            </button>
            <Link href='/' className='flex items-center gap-2 text-sm font-medium text-muted hover:text-primary'>
              <FaHouse /> Home
            </Link>
          </div>
          <div className='flex items-center gap-3'>
            <div className='hidden text-right sm:block'>
              <p className='text-sm font-semibold text-ink'>{user.name}</p>
              <RoleBadge role={user.role} />
            </div>
            <div className='h-10 w-10 overflow-hidden rounded-full border-2 border-primary'>
              {user.image ? (
                <img src={user.image} alt='' className='h-full w-full object-cover' />
              ) : (
                <span className='flex h-full w-full items-center justify-center bg-primary-light font-semibold text-primary'>
                  {user.name?.[0]?.toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </header>
        <main className='flex-1 p-4 sm:p-6'>{children}</main>
      </div>
    </div>
  );
}