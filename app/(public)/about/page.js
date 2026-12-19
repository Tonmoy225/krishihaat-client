import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import HowItWorks from '@/components/home/HowItWorks';

const trust = [
  { title: 'Fair price for farmers', text: 'No middlemen. Farmers set the price and get paid before harvest.' },
  { title: 'Traceable produce', text: 'You know the farm, the district and the harvest date of what you buy.' },
  { title: 'Verified operators', text: 'Only admin-verified farmer groups can post harvest batches.' },
  { title: 'Secure payment', text: 'Every payment is validated with SSLCommerz before an order is confirmed.' },
];

export default function AboutPage() {
  return (
    <>
      <section className='bg-primary-dark py-16 text-center text-white'>
        <Container>
          <h1 className='text-4xl font-bold'>About KrishiHaat</h1>
          <p className='mx-auto mt-4 max-w-2xl text-white/80'>
            In Bangladesh, mango, lychee, rice, honey and fish pass through 3 to 4 middlemen before reaching the city.
            KrishiHaat connects verified farmer groups directly with buyers through harvest pre-orders.
          </p>
        </Container>
      </section>

      <HowItWorks />

      <section className='py-16'>
        <Container>
          <SectionTitle title='Why Buy From Farmers' subtitle='Better for the farmer, better for you.' />
          <div className='grid gap-6 sm:grid-cols-2'>
            {trust.map((t) => (
              <div key={t.title} className='rounded-xl border border-line bg-surface p-6'>
                <h3 className='text-lg font-semibold text-ink'>{t.title}</h3>
                <p className='mt-2 text-sm text-muted'>{t.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}