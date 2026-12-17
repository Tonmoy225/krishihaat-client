import { Poppins } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export const metadata = {
  title: 'KrishiHaat | Farm-to-Home Harvest Pre-Order',
  description: 'Pre-order this season harvest straight from verified farmers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={poppins.className}>
        {children}
        <Toaster richColors position='top-right' />
      </body>
    </html>
  );
}