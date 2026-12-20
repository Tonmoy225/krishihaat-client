'use client';
import { useEffect, useState } from 'react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { authFetch } from '@/lib/authFetch';
import { formatBDT } from '@/lib/format';

export default function PaymentSuccessPage() {
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const tranId = new URLSearchParams(window.location.search).get('tranId');
    if (!tranId) {
      setError('Transaction not found');
      return;
    }
    authFetch(`/orders/tran/${tranId}`).then(setOrder).catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <Container className='py-20 text-center text-red-600'>{error}</Container>;
  }
  if (!order) {
    return <Container className='py-20 text-center text-muted'>Loading your order...</Container>;
  }

  const refund = order.paymentStatus === 'refund_pending';

  return (
    <Container className='py-20'>
      <div className='mx-auto max-w-lg rounded-xl border border-line bg-surface p-10 text-center'>
        {refund ? (
          <>
            <h1 className='text-2xl font-bold text-amber-600'>Sold out, refund pending</h1>
            <p className='mt-3 text-muted'>
              Someone else booked the last kg a moment before you. Your payment is safe and your refund is pending.
            </p>
          </>
        ) : (
          <>
            <h1 className='text-2xl font-bold text-primary'>Payment Successful</h1>
            <p className='mt-3 text-muted'>Your pre-order is confirmed. The farmer will dispatch it after harvest.</p>
          </>
        )}

        <div className='mt-6 space-y-2 rounded-lg bg-page p-4 text-left text-sm'>
          <p><span className='text-muted'>Batch:</span> {order.batchTitle}</p>
          <p><span className='text-muted'>Quantity:</span> {order.quantityKg} kg</p>
          <p><span className='text-muted'>Amount:</span> {formatBDT(order.totalAmount)}</p>
          <p><span className='text-muted'>Transaction ID:</span> {order.tranId}</p>
        </div>

        <div className='mt-6'>
          <Button href='/dashboard/user/orders'>My Orders</Button>
        </div>
      </div>
    </Container>
  );
}