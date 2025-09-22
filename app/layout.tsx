import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Zakaria Moufid - Développeur Full-Stack',
  description: 'Portfolio professionnel de Zakaria Moufid, développeur full-stack spécialisé en React, Next.js, Node.js et MongoDB',
  keywords: ['développeur', 'full-stack', 'React', 'Next.js', 'Node.js', 'MongoDB', 'portfolio'],
  authors: [{ name: 'Zakaria Moufid', url: 'mailto:moufidzakaria92@gmail.com' }],
  openGraph: {
    title: 'Zakaria Moufid - Développeur Full-Stack',
    description: 'Portfolio professionnel de Zakaria Moufid',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}