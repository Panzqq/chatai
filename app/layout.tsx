import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neo AI Chat',
  description: 'Multi-provider AI chat built with Next.js, neobrutalism, and smooth animation.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
