import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <Container className='py-20 text-center'>
          <svg viewBox='0 0 240 140' className='mx-auto h-44 w-72' fill='none'>
            <ellipse cx='120' cy='122' rx='100' ry='10' fill='var(--color-primary-light)' />
            <path d='M120 120 C120 90 120 70 120 50' stroke='var(--color-primary)' strokeWidth='5' strokeLinecap='round' />
            <path d='M120 80 C95 80 80 65 78 45 C102 45 118 58 120 80Z' fill='var(--color-primary)' />
            <path d='M120 62 C145 62 160 47 162 27 C138 27 122 40 120 62Z' fill='var(--color-accent)' />
          </svg>
          <p className='mt-4 text-6xl font-bold text-primary'>404</p>
          <h1 className='mt-2 text-2xl font-semibold text-ink'>This field is empty</h1>
          <p className='mx-auto mt-2 max-w-md text-muted'>
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className='mt-6'>
            <Button href='/'>Back to Home</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}