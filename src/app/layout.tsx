import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DSF Global Portal - International Document Services',
  description: 'Official DSF Global Portal for international document services, appointments, and visa processing for UAE, Canada, Singapore, Germany, Australia, and UK.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
