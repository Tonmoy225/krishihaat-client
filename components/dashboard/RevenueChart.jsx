'use client';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { formatBDT } from '@/lib/format';

export default function RevenueChart({ data }) {
  return (
    <div className='h-72 w-full'>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray='3 3' vertical={false} />
          <XAxis dataKey='crop' tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => formatBDT(value)} />
          <Bar dataKey='revenue' fill='var(--color-primary)' radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}