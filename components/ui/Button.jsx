import Link from 'next/link';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  outline: 'border border-primary text-primary hover:bg-primary-light',
  accent: 'bg-accent text-ink hover:brightness-95',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  light: 'bg-white text-primary hover:bg-primary-light',
};

export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}