import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'INDUSTRIX AI',
  description: 'Industrial Intelligence. Engineered for Reality.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
