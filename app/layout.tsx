import { Montserrat, Playfair_Display, Space_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
});

export const metadata = {
  title: 'HamemayuJogja - Nusantara Digital City',
  description: 'Representasi Digital Nusantara - Yogyakarta',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${montserrat.variable} ${playfair.variable} ${spaceMono.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans bg-[#F4F0EA] dark:bg-[#0B1426] text-slate-900 dark:text-slate-100 antialiased transition-colors duration-500">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}