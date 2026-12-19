import Hero from '@/components/home/Hero';
import OpenBatches from '@/components/home/OpenBatches';
import HowItWorks from '@/components/home/HowItWorks';
import CropsInSeason from '@/components/home/CropsInSeason';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function HomePage() {
  return (
    <>
      <Hero />
      <OpenBatches />
      <HowItWorks />
      <CropsInSeason />
      <section className='pb-4'>
        <Container>
          <div className='rounded-2xl bg-primary px-6 py-12 text-center text-white'>
            <h2 className='text-3xl font-bold'>Are you a farmer group?</h2>
            <p className='mx-auto mt-3 max-w-xl text-white/80'>Sell your upcoming harvest directly to city buyers and get paid before it is picked.</p>
            <div className='mt-6'>
              <Button href='/register' variant='light'>Register as Operator</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}