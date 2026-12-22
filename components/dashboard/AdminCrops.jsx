'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAuthData } from '@/lib/useAuthData';
import { authFetch } from '@/lib/authFetch';
import DataTable from '@/components/ui/DataTable';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import Button from '@/components/ui/Button';
import FormField, { inputClass } from '@/components/ui/FormField';

const categories = ['Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'];
const btn = 'rounded-md border border-line px-2.5 py-1 text-xs font-medium hover:border-primary hover:text-primary';

function CropModal({ crop, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: crop?.name || '',
    category: crop?.category || 'Fruit',
    image: crop?.image || '',
    season: crop?.season || '',
    description: crop?.description || '',
  });
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.image.trim() || !form.season.trim()) {
      return toast.error('Name, image and season are required');
    }
    setLoading(true);
    try {
      const body = JSON.stringify(form);
      if (crop) await authFetch(`/crops/${crop._id}`, { method: 'PATCH', body });
      else await authFetch('/crops', { method: 'POST', body });
      toast.success(crop ? 'Crop updated' : 'Crop added');
      onSaved();
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'>
      <form onSubmit={submit} className='max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-xl bg-surface p-6'>
        <h3 className='text-lg font-semibold text-ink'>{crop ? 'Edit Crop' : 'Add Crop'}</h3>
        <FormField label='Name'>
          <input name='name' value={form.name} onChange={change} className={inputClass} />
        </FormField>
        <FormField label='Category'>
          <select name='category' value={form.category} onChange={change} className={inputClass}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </FormField>
        <FormField label='Image URL'>
          <input name='image' value={form.image} onChange={change} className={inputClass} />
        </FormField>
        <FormField label='Season (e.g. May to July)'>
          <input name='season' value={form.season} onChange={change} className={inputClass} />
        </FormField>
        <FormField label='Description'>
          <textarea name='description' rows={3} value={form.description} onChange={change} className={inputClass} />
        </FormField>
        <div className='flex justify-end gap-3'>
          <Button type='button' variant='outline' onClick={onClose}>Back</Button>
          <Button type='submit' disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
        </div>
      </form>
    </div>
  );
}

export default function AdminCrops() {
  const { data, reload } = useAuthData('/crops');
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  async function toggle(crop) {
    try {
      await authFetch(`/crops/${crop._id}`, { method: 'PATCH', body: JSON.stringify({ isActive: !crop.isActive }) });
      toast.success(crop.isActive ? 'Crop deactivated' : 'Crop activated');
      reload();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      await authFetch(`/crops/${deleting._id}`, { method: 'DELETE' });
      toast.success('Crop deleted');
      reload();
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
    setDeleting(null);
  }

  const columns = [
    {
      header: 'Crop',
      render: (c) => (
        <div className='flex items-center gap-3'>
          <img src={c.image} alt={c.name} className='h-12 w-12 rounded-lg object-cover' />
          <span className='font-medium text-ink'>{c.name}</span>
        </div>
      ),
    },
    { header: 'Category', render: (c) => c.category },
    { header: 'Season', render: (c) => c.season },
    { header: 'Status', render: (c) => <StatusBadge status={c.isActive ? 'active' : 'inactive'} /> },
    {
      header: 'Actions',
      render: (c) => (
        <div className='flex flex-wrap gap-2'>
          <button className={btn} onClick={() => setModal(c)}>Edit</button>
          <button className={btn} onClick={() => toggle(c)}>{c.isActive ? 'Deactivate' : 'Activate'}</button>
          <button className={`${btn} text-red-600`} onClick={() => setDeleting(c)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className='mb-5 flex justify-end'>
        <Button onClick={() => setModal('new')}>Add Crop</Button>
      </div>
      <DataTable columns={columns} rows={data} empty={{ title: 'No crops yet', text: 'Add the first crop.' }} />

      {modal && (
        <CropModal
          crop={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            reload();
          }}
        />
      )}
      <ConfirmModal
        open={Boolean(deleting)}
        danger
        loading={busy}
        title='Delete this crop?'
        text='A crop used by any batch cannot be deleted. Deactivate it instead.'
        confirmText='Delete'
        onConfirm={remove}
        onCancel={() => setDeleting(null)}
      />
    </>
  );
}