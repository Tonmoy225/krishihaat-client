import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import EmptyState from '@/components/ui/EmptyState';
import BatchCard from '@/components/batch/BatchCard';
import BatchFilters from '@/components/batch/BatchFilters';
import Pagination from '@/components/batch/Pagination';
import { apiFetch } from '@/lib/api';

const one = (v) => (Array.isArray(v) ? v[0] : v) || '';

export default async function BatchesPage({ searchParams }) {
  const sp = await searchParams;
  const current = {
    search: one(sp.search),
    category: one(sp.category),
    district: one(sp.district),
    sort: one(sp.sort),
  };
  const page = Math.max(1, Number(one(sp.page)) || 1);

  const query = new URLSearchParams({ limit: '9', page: String(page) });
  Object.entries(current).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });

  let data = { batches: [], total: 0, totalPages: 0 };
  let failed = false;
  try {
    data = await apiFetch(`/batches?${query.toString()}`);
  } catch (err) {
    failed = true;
  }

  const params = Object.fromEntries(Object.entries(current).filter(([, v]) => v));

  return (
    <Container className='py-12'>
      <SectionTitle title='Harvest Batches' subtitle='Pre-order fresh produce straight from verified farmers.' />
      <BatchFilters current={current} />

      {failed ? (
        <EmptyState title='Could not load batches' text='Please try again in a moment.' />
      ) : data.batches.length === 0 ? (
        <EmptyState title='No batches found' text='Try a different search or clear the filters.' />
      ) : (
        <>
          <p className='mb-4 text-sm text-muted'>{data.total} batches found</p>
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {data.batches.map((b, i) => (
              <BatchCard key={b._id} batch={b} index={i} />
            ))}
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} params={params} />
        </>
      )}
    </Container>
  );
}