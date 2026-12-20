import PaymentResult from '@/components/payment/PaymentResult';

export default async function PaymentCancelPage({ searchParams }) {
  const sp = await searchParams;
  return (
    <PaymentResult
      title='Payment Cancelled'
      text='You cancelled the payment. Nothing was charged. Your pre-order was not placed.'
      batchId={sp.batch}
    />
  );
}