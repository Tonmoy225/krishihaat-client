import Link from 'next/link';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { apiFetch } from '@/lib/api';

export default async function CropsInSeason() {
  let crops = [];
  try {
    crops = (await apiFetch('/crops?active=true')).slice(0, 6);
  } catch (err) {
    crops = [];
  }
  if (crops.length === 0) return null;

  return (
    <section className='py-16'>
      <Container>
        <SectionTitle title='Crops in Season' subtitle='Explore what our farmers are growing right now.' />
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {crops.map((c) => (
            <Link
              key={c._id}
              href={`/batches?category=${encodeURIComponent(c.category)}`}
              className='overflow-hidden rounded-xl border border-line bg-surface transition hover:shadow-md'
            >
              <img src={c.image} alt={c.name} className='h-40 w-full object-cover' />
              <div className='p-5'>
                <p className='text-xs font-semibold uppercase text-primary'>{c.category}</p>
                <h3 className='mt-1 text-lg font-semibold text-ink'>{c.name}</h3>
                <p className='mt-1 text-sm text-muted'>Season: {c.season}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}