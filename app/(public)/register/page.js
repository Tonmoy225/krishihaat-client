'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { districts } from '@/lib/districts';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';

import PasswordInput from '@/components/ui/PasswordInput';

export default function RegisterPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', district: '', role: 'user', farmName: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) router.replace('/dashboard');
  }, [session, router]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@') || !form.email.includes('.')) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'At least 6 characters';
    else if (!/[A-Z]/.test(form.password)) e.password = 'Need at least one uppercase letter';
    else if (!/[a-z]/.test(form.password)) e.password = 'Need at least one lowercase letter';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.district) e.district = 'Select a district';
    if (form.role === 'operator' && !form.farmName.trim()) e.farmName = 'Farm / group name is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const { error } = await authClient.signUp.email({
      ...form,
      farmName: form.role === 'operator' ? form.farmName : '',
    });
    setLoading(false);
    if (error) return toast.error(error.message || 'Registration failed');
    toast.success('Account created successfully');
    router.push('/dashboard');
  }

  return (
    <Container className='py-12'>
      <div className='mx-auto max-w-lg rounded-xl border border-line bg-surface p-8 shadow-sm'>
        <h1 className='text-2xl font-bold text-ink'>Create your account</h1>
        <p className='mt-1 text-sm text-muted'>Join KrishiHaat as a buyer or a farmer group.</p>

        <form onSubmit={handleSubmit} className='mt-6 space-y-4'>
          <FormField label='Full Name' error={errors.name}>
            <input name='name' value={form.name} onChange={change} className={inputClass} />
          </FormField>
          <FormField label='Email' error={errors.email}>
            <input name='email' type='email' value={form.email} onChange={change} className={inputClass} />
          </FormField>
          <FormField label='Password' error={errors.password}>
            <PasswordInput name='password' value={form.password} onChange={change} />
          </FormField>
          <FormField label='Phone' error={errors.phone}>
            <input name='phone' value={form.phone} onChange={change} className={inputClass} />
          </FormField>
          <FormField label='District' error={errors.district}>
            <select name='district' value={form.district} onChange={change} className={inputClass}>
              <option value=''>Select district</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </FormField>
          <FormField label='Account Type'>
            <select name='role' value={form.role} onChange={change} className={inputClass}>
              <option value='user'>User (Buyer)</option>
              <option value='operator'>Operator (Farmer group)</option>
            </select>
          </FormField>
          {form.role === 'operator' && (
            <FormField label='Farm / Group Name' error={errors.farmName}>
              <input name='farmName' value={form.farmName} onChange={change} className={inputClass} />
            </FormField>
          )}
          <Button type='submit' className='w-full' disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </Button>
        </form>

        <p className='mt-5 text-center text-sm text-muted'>
          Already have an account? <Link href='/login' className='font-semibold text-primary'>Login</Link>
        </p>
      </div>
    </Container>
  );
}