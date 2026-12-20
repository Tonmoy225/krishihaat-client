'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authFetch } from '@/lib/authFetch';
import { districts } from '@/lib/districts';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';

const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

export default function BatchForm({ crops = [], user, batch }) {
  const router = useRouter();
  const editing = Boolean(batch);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    cropId: batch?.cropId || '',
    title: batch?.title || '',
    description: batch?.description || '',
    image: batch?.image || '',
    district: batch?.district || '',
    harvestDate: toDateInput(batch?.harvestDate),
    totalKg: batch?.totalKg ?? '',
    pricePerKg: batch?.pricePerKg ?? '',
    minOrderKg: batch?.minOrderKg ?? '',
    deliveryCharge: batch?.deliveryCharge ?? '',
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const whole = (v) => Number.isInteger(Number(v)) && Number(v) >= 1;

  function validate() {
    const e = {};
    if (!editing && !form.cropId) e.cropId = 'Select a crop';
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.image.trim()) e.image = 'Image URL is required';
    if (!form.district) e.district = 'Select a district';
    if (!form.harvestDate) e.harvestDate = 'Pick a harvest date';
    else if (!editing && new Date(form.harvestDate) <= new Date()) e.harvestDate = 'Harvest date must be in the future';
    if (!whole(form.totalKg)) e.totalKg = 'Whole number, at least 1';
    if (!(Number(form.pricePerKg) > 0)) e.pricePerKg = 'Must be more than 0';
    if (!whole(form.minOrderKg)) e.minOrderKg = 'Whole number, at least 1';
    else if (Number(form.minOrderKg) > Number(form.totalKg)) e.minOrderKg = 'Cannot be more than total kg';
    if (form.deliveryCharge === '' || Number(form.deliveryCharge) < 0) e.deliveryCharge = 'Enter 0 or more';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const body = JSON.stringify(form);
      if (editing) {
        await authFetch(`/batches/${batch._id}`, { method: 'PATCH', body });
        toast.success('Batch updated');
      } else {
        await authFetch('/batches', { method: 'POST', body });
        toast.success('Batch created');
      }
      router.push('/dashboard/operator/my-batches');
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  }

  const field = (name, label, props = {}) => (
    <FormField label={label} error={errors[name]}>
      <input name={name} value={form[name]} onChange={change} className={inputClass} {...props} />
    </FormField>
  );

  return (
    <form onSubmit={handleSubmit} className='max-w-3xl space-y-5 rounded-xl border border-line bg-surface p-6'>
      <div className='grid gap-4 rounded-lg bg-page p-4 text-sm sm:grid-cols-3'>
        <div><p className='text-muted'>Operator</p><p className='font-semibold text-ink'>{user.name}</p></div>
        <div><p className='text-muted'>Email</p><p className='font-semibold text-ink'>{user.email}</p></div>
        <div><p className='text-muted'>Farm</p><p className='font-semibold text-ink'>{user.farmName}</p></div>
      </div>

      <div className='grid gap-4 sm:grid-cols-2'>
        {!editing && (
          <FormField label='Crop' error={errors.cropId}>
            <select name='cropId' value={form.cropId} onChange={change} className={inputClass}>
              <option value=''>Select crop</option>
              {crops.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </FormField>
        )}
        {field('title', 'Title')}
        {field('image', 'Image URL')}
        <FormField label='District' error={errors.district}>
          <select name='district' value={form.district} onChange={change} className={inputClass}>
            <option value=''>Select district</option>
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </FormField>
        {field('harvestDate', 'Harvest Date', { type: 'date' })}
        {field('totalKg', 'Total Kg', { type: 'number' })}
        {field('pricePerKg', 'Price per Kg (BDT)', { type: 'number' })}
        {field('minOrderKg', 'Minimum Order (kg)', { type: 'number' })}
        {field('deliveryCharge', 'Delivery Charge (BDT)', { type: 'number' })}
      </div>

      <FormField label='Description' error={errors.description}>
        <textarea name='description' rows={4} value={form.description} onChange={change} className={inputClass} />
      </FormField>

      <Button type='submit' disabled={loading}>
        {loading ? 'Saving...' : editing ? 'Update Batch' : 'Create Batch'}
      </Button>
    </form>
  );
}