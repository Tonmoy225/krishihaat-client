import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import BatchCard from '@/components/batch/BatchCard';
import { apiFetch } from '@/lib/api';

export default async function OpenBatches() {
  let batches = [];
  try {
    const data = await apiFetch('/batches?limit=6&available=true');
    batches = data.batches;
  } catch (err) {
    batches = [];
  }

  return (
    <section className='py-16'>
      <Container>
        <SectionTitle title='Open Harvest Batches' subtitle='The latest batches you can pre-order right now.' />
        {batches.length === 0 ? (
          <EmptyState title='No open batches yet' text='Please check back soon.' />
        ) : (
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {batches.map((b, i) => (
              <BatchCard key={b._id} batch={b} index={i} />
            ))}
          </div>
        )}
        <div className='mt-10 text-center'>
          <Button href='/batches' variant='outline'>View All Batches</Button>
        </div>
      </Container>
    </section>
  );
}