import { notFound } from 'next/navigation';
import Container from '@/components/ui/Container';
import PreOrderSection from '@/components/batch/PreOrderSection';
import { apiFetch } from '@/lib/api';
import { formatDate, formatBDT } from '@/lib/format';

export default async function BatchDetailsPage({ params }) {
  const { id } = await params;

  let batch;
  try {
    batch = await apiFetch(`/batches/${id}`);
  } catch (err) {
    if (err.status === 404) notFound();
    throw err;
  }

  const sold = batch.totalKg - batch.availableKg;
  const percent = Math.round((sold / batch.totalKg) * 100);

  const facts = [
    { label: 'District', value: batch.district },
    { label: 'Harvest Date', value: formatDate(batch.harvestDate) },
    { label: 'Price per kg', value: formatBDT(batch.pricePerKg) },
    { label: 'Minimum Order', value: `${batch.minOrderKg} kg` },
    { label: 'Delivery Charge', value: formatBDT(batch.deliveryCharge) },
    { label: 'Status', value: batch.status },
  ];

  return (
    <Container className='py-12'>
      <div className='grid gap-10 lg:grid-cols-2'>
        <img src={batch.image} alt={batch.title} className='h-80 w-full rounded-xl object-cover lg:h-full lg:max-h-130' />

        <div>
          <div className='flex flex-wrap gap-2'>
            <span className='rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white'>{batch.cropName}</span>
            <span className='rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary'>{batch.category}</span>
          </div>
          <h1 className='mt-4 text-3xl font-bold text-ink'>{batch.title}</h1>
          <p className='mt-3 text-muted'>{batch.description}</p>

          <div className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3'>
            {facts.map((f) => (
              <div key={f.label} className='rounded-lg border border-line bg-surface p-3'>
                <p className='text-xs text-muted'>{f.label}</p>
                <p className='mt-1 text-sm font-semibold capitalize text-ink'>{f.value}</p>
              </div>
            ))}
          </div>

          <div className='mt-6'>
            <div className='flex justify-between text-sm'>
              <span className='font-medium text-ink'>{batch.availableKg} kg available of {batch.totalKg} kg</span>
              <span className='text-muted'>{percent}% booked</span>
            </div>
            <div className='mt-2 h-3 overflow-hidden rounded-full bg-line'>
              <div className='h-full rounded-full bg-primary' style={{ width: `${percent}%` }} />
            </div>
          </div>

          <div className='mt-6 rounded-lg border border-line bg-surface p-4'>
            <p className='text-xs text-muted'>Sold by</p>
            <p className='font-semibold text-ink'>{batch.farmName}</p>
            <p className='text-sm text-muted'>{batch.operatorName} · {batch.district}</p>
          </div>

          <div className='mt-6'>
            <PreOrderSection batch={batch} />
          </div>
        </div>
      </div>
    </Container>
  );
}