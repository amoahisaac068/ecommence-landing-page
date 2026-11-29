import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Try the Look — Runway',
  description: 'Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.',
  openGraph: {
    title: 'Try the Look — Runway',
    description: 'Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Try the Look — Runway',
    description: 'Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
