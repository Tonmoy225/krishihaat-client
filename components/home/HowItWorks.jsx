'use client';
import { motion } from 'framer-motion';
import { FaSeedling, FaWeightHanging, FaShieldHalved, FaTruckFast } from 'react-icons/fa6';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';

const steps = [
  { icon: FaSeedling, title: 'Choose a Harvest', text: 'Browse open batches from verified farmer groups.' },
  { icon: FaWeightHanging, title: 'Pre-order in kg', text: 'Pick how many kg you need before it is harvested.' },
  { icon: FaShieldHalved, title: 'Pay Securely', text: 'Complete your payment online with SSLCommerz.' },
  { icon: FaTruckFast, title: 'Get It Delivered', text: 'Fresh produce reaches you right after harvest.' },
];

export default function HowItWorks() {
  return (
    <section className='bg-surface py-16'>
      <Container>
        <SectionTitle title='How KrishiHaat Works' subtitle='From the farm to your door in four simple steps.' />
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className='rounded-xl border border-line bg-page p-6 text-center'
            >
              <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-light text-2xl text-primary'>
                <s.icon />
              </div>
              <p className='mt-4 text-sm font-semibold text-primary'>Step {i + 1}</p>
              <h3 className='mt-1 text-lg font-semibold text-ink'>{s.title}</h3>
              <p className='mt-2 text-sm text-muted'>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}