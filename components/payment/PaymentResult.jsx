import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function PaymentResult({ title, text, batchId }) {
  return (
    <Container className='py-20'>
      <div className='mx-auto max-w-lg rounded-xl border border-line bg-surface p-10 text-center'>
        <h1 className='text-2xl font-bold text-red-600'>{title}</h1>
        <p className='mt-3 text-muted'>{text}</p>
        <div className='mt-6 flex flex-wrap justify-center gap-3'>
          {batchId && <Button href={`/batches/${batchId}`}>Back to Batch</Button>}
          <Button href='/batches' variant='outline'>Browse Batches</Button>
        </div>
      </div>
    </Container>
  );
}