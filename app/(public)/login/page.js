'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FaGoogle } from 'react-icons/fa6';
import { authClient } from '@/lib/auth-client';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';
import PasswordInput from '@/components/ui/PasswordInput';

function getRedirect() {
  const redirect = new URLSearchParams(window.location.search).get('redirect');
  return redirect && redirect.startsWith('/') ? redirect : '/dashboard';
}

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) router.replace(getRedirect());
  }, [session, router]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = {};
    if (!form.email.includes('@')) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    const { error } = await authClient.signIn.email(form);
    setLoading(false);
    if (error) return toast.error(error.message || 'Wrong email or password');
    toast.success('Logged in successfully');
    router.push(getRedirect());
  }

  async function handleGoogle() {
    await authClient.signIn.social({ provider: 'google', callbackURL: getRedirect() });
  }

  return (
    <Container className='py-12'>
      <div className='mx-auto max-w-md rounded-xl border border-line bg-surface p-8 shadow-sm'>
        <h1 className='text-2xl font-bold text-ink'>Welcome back</h1>
        <p className='mt-1 text-sm text-muted'>Login to your KrishiHaat account.</p>

        <form onSubmit={handleSubmit} className='mt-6 space-y-4'>
          <FormField label='Email' error={errors.email}>
            <input name='email' type='email' value={form.email} onChange={change} className={inputClass} />
          </FormField>
          <FormField label='Password' error={errors.password}>
            <PasswordInput name='password' value={form.password} onChange={change} />
          </FormField>
          <Button type='submit' className='w-full' disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <div className='my-5 text-center text-sm text-muted'>or</div>

        <Button type='button' variant='outline' className='w-full' onClick={handleGoogle}>
          <FaGoogle /> Continue with Google
        </Button>

        <p className='mt-5 text-center text-sm text-muted'>
          New here? <Link href='/register' className='font-semibold text-primary'>Create an account</Link>
        </p>
      </div>
    </Container>
  );
}