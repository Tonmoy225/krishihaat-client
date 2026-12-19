'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { districts } from '@/lib/districts';
import Button from '@/components/ui/Button';
import { inputClass } from '@/components/ui/FormField';

const categories = ['Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'];

export default function BatchFilters({ current }) {
  const router = useRouter();
  const [search, setSearch] = useState(current.search || '');

  // filter badlale page abar 1 e jabe
  function update(changes) {
    const next = { ...current, ...changes, page: '' };
    const params = new URLSearchParams();
    Object.entries(next).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    router.push(`/batches?${params.toString()}`);
  }

  function clearAll() {
    setSearch('');
    router.push('/batches');
  }

  return (
    <div className='mb-8 rounded-xl border border-line bg-surface p-4'>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          update({ search: search.trim() });
        }}
        className='flex flex-col gap-3 lg:flex-row'
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search by batch title or crop name'
          className={`${inputClass} lg:flex-1`}
        />
        <select value={current.category || ''} onChange={(e) => update({ category: e.target.value })} className={`${inputClass} lg:w-44`}>
          <option value=''>All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={current.district || ''} onChange={(e) => update({ district: e.target.value })} className={`${inputClass} lg:w-44`}>
          <option value=''>All Districts</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <select value={current.sort || ''} onChange={(e) => update({ sort: e.target.value })} className={`${inputClass} lg:w-56`}>
          <option value=''>Latest</option>
          <option value='price-asc'>Price: Low to High</option>
          <option value='price-desc'>Price: High to Low</option>
          <option value='harvest-soon'>Harvest Date: Soonest</option>
        </select>
        <Button type='submit'>Search</Button>
        <Button type='button' variant='outline' onClick={clearAll}>Clear</Button>
      </form>
    </div>
  );
}