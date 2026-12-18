'use client';
import { useState } from 'react';
import { authFetch } from '@/lib/authFetch';
import Button from '@/components/ui/Button';

export default function ApiTest() {
  const [result, setResult] = useState('');

  async function test() {
    try {
      setResult(JSON.stringify(await authFetch('/users/me'), null, 2));
    } catch (err) {
      setResult(err.message);
    }
  }

  return (
    <div className='mt-6'>
      <Button onClick={test}>Test server token</Button>
      <pre className='mt-4 rounded-lg bg-surface p-4 text-sm'>{result}</pre>
    </div>
  );
}