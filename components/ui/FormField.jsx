export const inputClass =
  'w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary';

export default function FormField({ label, error, children }) {
  return (
    <div>
      <label className='mb-1 block text-sm font-medium text-ink'>{label}</label>
      {children}
      {error && <p className='mt-1 text-xs text-red-600'>{error}</p>}
    </div>
  );
}