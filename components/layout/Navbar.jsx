'use client';

import AuthButtons from './AuthButtons';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaLeaf, FaBars, FaXmark } from 'react-icons/fa6';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const links = [
  { href: '/', label: 'Home' },
  { href: '/batches', label: 'Harvest Batches' },
  { href: '/ai-assistant', label: 'AI Assistant' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-primary"
        >
          <FaLeaf /> KrishiHaat
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`border-b-2 py-1 text-sm font-medium transition hover:text-primary ${
                isActive(l.href)
                  ? "border-primary text-primary"
                  : "border-transparent text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <AuthButtons />
        </div>

        <button
          className="text-2xl text-ink md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-surface md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium ${isActive(l.href) ? "text-primary" : "text-ink"}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3">
              <Button href="/login" variant="outline">
                Login
              </Button>
              <Button href="/register">Register</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}