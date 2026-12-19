export default function EmptyState({ title, text }) {
  return (
    <div className='rounded-xl border border-dashed border-line bg-surface px-6 py-14 text-center'>
      <h3 className='text-lg font-semibold text-ink'>{title}</h3>
      <p className='mt-2 text-sm text-muted'>{text}</p>
    </div>
  );
}