const styles = {
  open: 'bg-green-100 text-green-700',
  dispatched: 'bg-blue-100 text-blue-700',
  delivered: 'bg-teal-100 text-teal-700',
  cancelled: 'bg-red-100 text-red-700',
  pending: 'bg-gray-100 text-gray-700',
  confirmed: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  unpaid: 'bg-gray-100 text-gray-700',
  paid: 'bg-green-100 text-green-700',
  refund_pending: 'bg-amber-100 text-amber-700',
  VALID: 'bg-green-100 text-green-700',
  FAILED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-700',
    active: 'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-700',
  verified: 'bg-green-100 text-green-700',
  unverified: 'bg-amber-100 text-amber-700',
};

const labels = { refund_pending: 'Refund Pending' };

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${styles[status] || styles.pending}`}>
      {labels[status] || status}
    </span>
  );
}