'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { districts } from '@/lib/districts';
import Avatar from '@/components/ui/Avatar';
import RoleBadge from '@/components/ui/RoleBadge';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';

async function uploadImage(file) {
  const body = new FormData();
  body.append('image', file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: 'POST', body });
  const json = await res.json();
  if (!json.success) throw new Error('Image upload failed');
  return json.data.url;
}

export default function ProfileForm({ user }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: user.name,
    image: user.image,
    phone: user.phone,
    district: user.district,
    address: user.address,
    farmName: user.farmName,
  });
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const isOperator = user.role === 'operator';

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, image: url }));
      toast.success('Photo uploaded. Press Save to keep it.');
    } catch (err) {
      toast.error(err.message);
    }
    setUploading(false);
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.district) e.district = 'Select a district';
    if (isOperator && !form.farmName.trim()) e.farmName = 'Farm name is required';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    const payload = { name: form.name, phone: form.phone, district: form.district, address: form.address };
    if (form.image) payload.image = form.image;
    if (isOperator) payload.farmName = form.farmName;

    const { error } = await authClient.updateUser(payload);
    setLoading(false);
    if (error) return toast.error(error.message || 'Could not update profile');
    toast.success('Profile updated');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className='max-w-2xl space-y-5 rounded-xl border border-line bg-surface p-6'>
      <div className='flex items-center gap-4'>
        <Avatar src={form.image} name={form.name} size='h-20 w-20' />
        <div>
          <RoleBadge role={user.role} />
          <label className='mt-2 block cursor-pointer text-sm font-medium text-primary'>
            {uploading ? 'Uploading...' : 'Change photo'}
            <input type='file' accept='image/*' onChange={handleFile} className='hidden' />
          </label>
        </div>
      </div>

      <div className='grid gap-4 sm:grid-cols-2'>
        <FormField label='Email (read only)'>
          <input value={user.email} readOnly className={`${inputClass} bg-page`} />
        </FormField>
        <FormField label='Role (read only)'>
          <input value={user.role} readOnly className={`${inputClass} bg-page capitalize`} />
        </FormField>
        <FormField label='Full Name' error={errors.name}>
          <input name='name' value={form.name} onChange={change} className={inputClass} />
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
        {isOperator && (
          <FormField label='Farm / Group Name' error={errors.farmName}>
            <input name='farmName' value={form.farmName} onChange={change} className={inputClass} />
          </FormField>
        )}
      </div>

      <FormField label={isOperator ? 'Farm Address' : 'Delivery Address'}>
        <textarea name='address' rows={3} value={form.address} onChange={change} className={inputClass} />
      </FormField>

      <Button type='submit' disabled={loading || uploading}>{loading ? 'Saving...' : 'Save Changes'}</Button>
    </form>
  );
}