/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Eclair & Délice | French Pastry Shop',
  description:
    'Discover our artisanal éclairs, French tarts, delicate macarons, and refined desserts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Great+Vibes&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="bg-decoration bg-1" />
        <div className="bg-decoration bg-2" />
        {children}
      </body>
    </html>
  );
}
