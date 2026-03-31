import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Navbar } from '@/components/layout/navbar';
import { BottomNav } from '@/components/layout/bottom-nav';
import { FloatingQuickAddButton } from '@/components/layout/fab';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'LifeTrack – Your personal data logger',
  description:
    'Track everything in your life: eating, workouts, gaming, work shifts, self-care, and more.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        {/* Top nav — desktop only */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1">{children}</main>

        {/* Mobile nav */}
        <BottomNav />

        {/* Mobile FAB — quick add; not shown on /log page itself */}
        <FloatingQuickAddButton />
      </body>
    </html>
  );
}
