import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CampusConnect | Your Campus, Your People',
  description: 'Explore the CampusConnect concept for discovering campus activities, clubs, workshops and competitions.',
  metadataBase: new URL('http://localhost:3000'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}