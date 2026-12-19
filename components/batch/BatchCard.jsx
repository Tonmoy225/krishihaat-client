'use client';
import { motion } from 'framer-motion';
import { FaLocationDot, FaCalendarDays, FaWeightHanging } from 'react-icons/fa6';
import Button from '@/components/ui/Button';
import { formatDate, formatBDT } from '@/lib/format';

export default function BatchCard({ batch, index = 0 }) {
  const soldOut = batch.availableKg <= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
      className='flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-sm'
    >
      <div className='relative'>
        <img src={batch.image} alt={batch.title} className='h-48 w-full object-cover' />
        <span className='absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white'>
          {batch.cropName}
        </span>
        {soldOut && (
          <span className='absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white'>
            Sold Out
          </span>
        )}
      </div>

      <div className='flex flex-1 flex-col p-5'>
        <h3 className='line-clamp-2 min-h-14 text-lg font-semibold text-ink'>{batch.title}</h3>
        <p className='mt-1 text-sm text-muted'>{batch.farmName}</p>

        <ul className='mt-4 space-y-2 text-sm text-muted'>
          <li className='flex items-center gap-2'><FaLocationDot className='text-primary' /> {batch.district}</li>
          <li className='flex items-center gap-2'><FaCalendarDays className='text-primary' /> Harvest: {formatDate(batch.harvestDate)}</li>
          <li className='flex items-center gap-2'><FaWeightHanging className='text-primary' /> {batch.availableKg} kg available</li>
        </ul>

        <div className='mt-auto pt-5'>
          <p className='mb-3 text-xl font-bold text-primary'>
            {formatBDT(batch.pricePerKg)} <span className='text-sm font-normal text-muted'>/ kg</span>
          </p>
          <Button href={`/batches/${batch._id}`} className='w-full'>View Details</Button>
        </div>
      </div>
    </motion.div>
  );
}