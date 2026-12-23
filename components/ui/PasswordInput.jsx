'use client';
import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { inputClass } from '@/components/ui/FormField';

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);

  return (
    <div className='relative'>
      <input {...props} type={show ? 'text' : 'password'} className={`${inputClass} pr-11`} />
      <button
        type='button'
        onClick={() => setShow(!show)}
        className='absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary'
      >
        {show ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
}