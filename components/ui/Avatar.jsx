export default function Avatar({ src, name, size = 'h-10 w-10' }) {
  return (
    <div className={`${size} shrink-0 overflow-hidden rounded-full border-2 border-primary`}>
      {src ? (
        <img src={src} alt='' className='h-full w-full object-cover' />
      ) : (
        <span className='flex h-full w-full items-center justify-center bg-primary-light font-semibold text-primary'>
          {name?.[0]?.toUpperCase()}
        </span>
      )}
    </div>
  );
}