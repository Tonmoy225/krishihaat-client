import PaymentResult from '@/components/payment/PaymentResult';

export default async function PaymentFailPage({ searchParams }) {
  const sp = await searchParams;
  return (
    <PaymentResult
      title='Payment Failed'
      text='Something went wrong with your payment. Nothing was charged. You can try again.'
      batchId={sp.batch}
    />
  );
}