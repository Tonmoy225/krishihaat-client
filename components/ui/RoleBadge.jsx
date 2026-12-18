const styles = {
  user: 'bg-blue-100 text-blue-700',
  operator: 'bg-amber-100 text-amber-700',
  admin: 'bg-purple-100 text-purple-700',
};
const labels = { user: 'User', operator: 'Operator', admin: 'Admin' };

export default function RoleBadge({ role }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[role] || styles.user}`}>
      {labels[role] || 'User'}
    </span>
  );
}