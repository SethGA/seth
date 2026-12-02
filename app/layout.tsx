import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';

import Navbar from '../components/molecules/Navbar';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sethgriefalbert.com'),
  title: 'Seth Grief-Albert - About',
  description:
    'Seth Grief-Albert: about and writing.',
  openGraph: {
    title: 'Seth Grief-Albert - About',
    description:
    'Seth Grief-Albert: about and writing.',
    url: 'https://www.sethgriefalbert.com',
    siteName: 'Seth Grief-Albert',
    images: [
      {
        url: '/bell.jpg',
        width: 1181,
        height: 860,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="no-scrollbar min-h-screen flex flex-col overflow-y-auto">
        {children}
        <Navbar />
        <Analytics />
      </body>
    </html>
  );
}
