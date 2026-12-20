'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { authFetch } from '@/lib/authFetch';
import { districts } from '@/lib/districts';
import { formatBDT } from '@/lib/format';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';

export default function PreOrderSection({ batch }) {
  const { data: session, isPending } = authClient.useSession();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ buyerPhone: '', deliveryDistrict: '', deliveryAddress: '', quantityKg: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  let reason = '';
  if (batch.status !== 'open') reason = 'This batch is not open for orders.';
  else if (batch.availableKg <= 0) reason = 'This batch is sold out.';
  else if (new Date(batch.harvestDate) <= new Date()) reason = 'Orders are closed because the harvest date has passed.';

  if (isPending) return <div className='h-12' />;

  if (reason) {
    return (
      <div>
        <Button disabled className='w-full opacity-50'>Pre-order Now</Button>
        <p className='mt-2 text-sm text-red-600'>{reason}</p>
      </div>
    );
  }
  if (!session) {
    return <Button href={`/login?redirect=/batches/${batch._id}`} className='w-full'>Login to Pre-order</Button>;
  }
  if (session.user.role !== 'user') {
    return <p className='rounded-lg bg-primary-light p-3 text-sm text-primary'>Only buyers can place orders.</p>;
  }

  function openForm() {
    setForm({
      buyerPhone: session.user.phone || '',
      deliveryDistrict: session.user.district || '',
      deliveryAddress: session.user.address || '',
      quantityKg: String(batch.minOrderKg),
    });
    setShowForm(true);
  }

  if (!showForm) {
    return <Button className='w-full' onClick={openForm}>Pre-order Now</Button>;
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const qty = Number(form.quantityKg);
  const subtotal = qty > 0 ? qty * batch.pricePerKg : 0;
  const total = subtotal + (qty > 0 ? batch.deliveryCharge : 0);

  function validate() {
    const e = {};
    if (!form.buyerPhone.trim()) e.buyerPhone = 'Phone is required';
    if (!form.deliveryDistrict) e.deliveryDistrict = 'Select a district';
    if (!form.deliveryAddress.trim()) e.deliveryAddress = 'Address is required';
    if (!Number.isInteger(qty)) e.quantityKg = 'Enter a whole number';
    else if (qty < batch.minOrderKg) e.quantityKg = `Minimum order is ${batch.minOrderKg} kg`;
    else if (qty > batch.availableKg) e.quantityKg = `Only ${batch.availableKg} kg is available`;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const order = await authFetch('/orders', {
        method: 'POST',
        body: JSON.stringify({ batchId: batch._id, ...form, quantityKg: qty }),
      });
      const { url } = await authFetch('/payment/init', {
        method: 'POST',
        body: JSON.stringify({ orderId: order._id }),
      });
      window.location.href = url;
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4 rounded-xl border border-line bg-surface p-5'>
      <h3 className='text-lg font-semibold text-ink'>Place your pre-order</h3>
      <FormField label='Name'>
        <input value={session.user.name} readOnly className={`${inputClass} bg-page`} />
      </FormField>
      <FormField label='Email'>
        <input value={session.user.email} readOnly className={`${inputClass} bg-page`} />
      </FormField>
      <FormField label='Phone' error={errors.buyerPhone}>
        <input name='buyerPhone' value={form.buyerPhone} onChange={change} className={inputClass} />
      </FormField>
      <FormField label='Delivery District' error={errors.deliveryDistrict}>
        <select name='deliveryDistrict' value={form.deliveryDistrict} onChange={change} className={inputClass}>
          <option value=''>Select district</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </FormField>
      <FormField label='Delivery Address' error={errors.deliveryAddress}>
        <textarea name='deliveryAddress' rows={2} value={form.deliveryAddress} onChange={change} className={inputClass} />
      </FormField>
      <FormField label={`Quantity (kg), min ${batch.minOrderKg}, max ${batch.availableKg}`} error={errors.quantityKg}>
        <input name='quantityKg' type='number' value={form.quantityKg} onChange={change} className={inputClass} />
      </FormField>

      <div className='rounded-lg bg-primary-light p-4 text-sm text-ink'>
        <div className='flex justify-between'><span>{qty > 0 ? qty : 0} kg x {formatBDT(batch.pricePerKg)}</span><span>{formatBDT(subtotal)}</span></div>
        <div className='mt-1 flex justify-between'><span>Delivery charge</span><span>{formatBDT(qty > 0 ? batch.deliveryCharge : 0)}</span></div>
        <div className='mt-2 flex justify-between border-t border-primary/20 pt-2 font-bold text-primary'><span>Total</span><span>{formatBDT(total)}</span></div>
      </div>

      <div className='flex gap-3'>
        <Button type='submit' className='flex-1' disabled={loading}>{loading ? 'Please wait...' : 'Confirm and Pay'}</Button>
        <Button type='button' variant='outline' onClick={() => setShowForm(false)}>Cancel</Button>
      </div>
    </form>
  );
}