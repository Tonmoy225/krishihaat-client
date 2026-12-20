import Button from '@/components/ui/Button';

export default function ConfirmModal({ open, title, text, confirmText = 'Confirm', danger, loading, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'>
      <div className='w-full max-w-md rounded-xl bg-surface p-6'>
        <h3 className='text-lg font-semibold text-ink'>{title}</h3>
        <p className='mt-2 text-sm text-muted'>{text}</p>
        <div className='mt-6 flex justify-end gap-3'>
          <Button variant='outline' onClick={onCancel}>Back</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} disabled={loading}>
            {loading ? 'Please wait...' : confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}