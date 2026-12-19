'use client';
import { motion } from 'framer-motion';
import { FaSeedling, FaShieldHalved, FaTruckFast } from 'react-icons/fa6';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const heroImage = '';

const points = [
  { icon: FaSeedling, title: 'Verified farmer groups', text: 'Every operator is checked by our admin.' },
  { icon: FaShieldHalved, title: 'Secure online payment', text: 'Pay safely with SSLCommerz.' },
  { icon: FaTruckFast, title: 'Delivered after harvest', text: 'Fresh produce, straight from the farm.' },
];

export default function Hero() {
  const style = heroImage
    ? { backgroundImage: `linear-gradient(rgba(27,94,32,0.85), rgba(27,94,32,0.85)), url(${heroImage})` }
    : undefined;

  return (
    <section className='bg-primary-dark bg-cover bg-center text-white' style={style}>
      <Container className='grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24'>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className='inline-block rounded-full bg-white/10 px-4 py-1 text-sm text-accent'>Farm-to-Home Pre-Orders</span>
          <h1 className='mt-5 text-4xl font-bold leading-tight sm:text-5xl'>
            Pre-order this season&apos;s harvest, straight from the farmer
          </h1>
          <p className='mt-5 max-w-xl text-white/80'>
            Mango, lychee, aromatic rice, honey and river fish. Book your kg before harvest and get fresh produce at a fair price.
          </p>
          <div className='mt-8 flex flex-wrap gap-4'>
            <Button href='/batches' variant='accent'>Browse Harvests</Button>
            <Button href='/register' variant='light'>Sell Your Harvest</Button>
          </div>
        </motion.div>

        <div className='space-y-4'>
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
              className='flex items-center gap-4 rounded-xl bg-white/10 p-5'
            >
              <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-ink'>
                <p.icon />
              </div>
              <div>
                <h3 className='font-semibold'>{p.title}</h3>
                <p className='text-sm text-white/80'>{p.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}