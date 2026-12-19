import Link from 'next/link';

export default function Pagination({ page, totalPages, params }) {
  if (totalPages <= 1) return null;

  const href = (p) => {
    const q = new URLSearchParams(params);
    q.set('page', String(p));
    return `/batches?${q.toString()}`;
  };

  const pages = [];
  for (let p = Math.max(1, page - 2); p <= Math.min(totalPages, page + 2); p++) pages.push(p);

  const base = 'rounded-lg border px-4 py-2 text-sm font-medium';
  const off = `${base} border-line text-muted opacity-50`;
  const on = `${base} border-line bg-surface hover:border-primary`;

  return (
    <div className='mt-10 flex flex-wrap items-center justify-center gap-2'>
      {page > 1 ? <Link href={href(page - 1)} className={on}>Previous</Link> : <span className={off}>Previous</span>}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          className={`${base} ${p === page ? 'border-primary bg-primary text-white' : 'border-line bg-surface hover:border-primary'}`}
        >
          {p}
        </Link>
      ))}
      {page < totalPages ? <Link href={href(page + 1)} className={on}>Next</Link> : <span className={off}>Next</span>}
    </div>
  );
}