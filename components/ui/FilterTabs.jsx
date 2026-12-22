export default function FilterTabs({ options, value, onChange }) {
  return (
    <div className='mb-5 flex flex-wrap gap-2'>
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            value === o.value ? 'border-primary bg-primary text-white' : 'border-line bg-surface text-ink hover:border-primary'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}