'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { useAuthData } from '@/lib/useAuthData';
import { authFetch } from '@/lib/authFetch';
import { formatDate } from '@/lib/format';
import DataTable from '@/components/ui/DataTable';
import FilterTabs from '@/components/ui/FilterTabs';
import StatusBadge from '@/components/ui/StatusBadge';
import RoleBadge from '@/components/ui/RoleBadge';
import Avatar from '@/components/ui/Avatar';

const filters = [
  { label: 'All', value: '' },
  { label: 'Users', value: 'user' },
  { label: 'Operators', value: 'operator' },
  { label: 'Admins', value: 'admin' },
];

export default function AdminUsers() {
  const [role, setRole] = useState('');
  const { data, reload } = useAuthData(`/admin/users${role ? `?role=${role}` : ''}`);

  async function setVerified(user) {
    try {
      await authFetch(`/admin/users/${user._id}/verify`, { method: 'PATCH', body: JSON.stringify({ isVerified: !user.isVerified }) });
      toast.success(user.isVerified ? 'Operator unverified' : 'Operator verified');
      reload();
    } catch (err) {
      toast.error(err.message);
    }
  }

  const columns = [
    {
      header: 'User',
      render: (u) => (
        <div className='flex items-center gap-3'>
          <Avatar src={u.image} name={u.name} />
          <div>
            <p className='font-medium text-ink'>{u.name}</p>
            <p className='text-xs text-muted'>{u.email}</p>
          </div>
        </div>
      ),
    },
    { header: 'Role', render: (u) => <RoleBadge role={u.role} /> },
    { header: 'District', render: (u) => u.district || '-' },
    { header: 'Joined', render: (u) => formatDate(u.createdAt) },
    {
      header: 'Verification',
      render: (u) =>
        u.role === 'operator' ? (
          <div className='flex items-center gap-3'>
            <StatusBadge status={u.isVerified ? 'verified' : 'unverified'} />
            <button
              onClick={() => setVerified(u)}
              className='rounded-md border border-line px-2.5 py-1 text-xs font-medium hover:border-primary hover:text-primary'
            >
              {u.isVerified ? 'Unverify' : 'Verify'}
            </button>
          </div>
        ) : (
          '-'
        ),
    },
  ];

  return (
    <>
      <FilterTabs options={filters} value={role} onChange={setRole} />
      <DataTable columns={columns} rows={data} empty={{ title: 'No users found', text: 'Try another filter.' }} />
    </>
  );
}