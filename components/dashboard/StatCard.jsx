export default function StatCard({ label, value }) {
  return (
    <div className='rounded-xl border border-line bg-surface p-5'>
      <p className='text-sm text-muted'>{label}</p>
      <p className='mt-2 text-2xl font-bold text-primary'>{value}</p>
    </div>
  );
}