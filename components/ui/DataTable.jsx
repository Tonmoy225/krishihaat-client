import EmptyState from '@/components/ui/EmptyState';

export default function DataTable({ columns, rows, empty }) {
  if (rows === null) return <p className='text-muted'>Loading...</p>;
  if (!rows) return <EmptyState title='Could not load data' text='Please refresh the page.' />;
  if (rows.length === 0) {
    return <EmptyState title={empty?.title || 'Nothing here yet'} text={empty?.text || ''} />;
  }

  return (
    <div className='overflow-x-auto rounded-xl border border-line bg-surface'>
      <table className='w-full min-w-[800px] text-left text-sm'>
        <thead className='bg-page text-muted'>
          <tr>
            {columns.map((c) => (
              <th key={c.header} className='p-3'>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id} className='border-t border-line'>
              {columns.map((c) => (
                <td key={c.header} className='p-3 align-middle'>{c.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}