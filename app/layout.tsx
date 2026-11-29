import type { Metadata } from 'next';
import { Geist, Outfit, Noto_Sans_Math } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/ThemeProvider';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const notoSansMath = Noto_Sans_Math({
  weight: '400',
  variable: '--font-noto-math',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://invisiblecharacters.io'),
  title: 'Invisible Text & Blank Space Generator — Copy Empty Text',
  description: 'Create invisible text, empty blank characters for WhatsApp, Discord, Instagram, Free Fire nicknames, mirror text, reverse text, Unicode font converter, and text spacing tools.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Invisible Text & Blank Space Generator — Copy Empty Text',
    description: 'Create invisible text, empty blank characters for WhatsApp, Discord, Instagram, Free Fire nicknames, mirror text, reverse text, Unicode font converter, and text spacing tools.',
    type: 'website',
    images: [
      {
        url: '/images/Invisible-Text.jpg',
        width: 1200,
        height: 630,
        alt: 'InvisibleCharacters.io — Invisible Text & Blank Space Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Invisible Text & Blank Space Generator — Copy Empty Text',
    description: 'Create invisible text, empty blank characters for WhatsApp, Discord, Instagram, Free Fire nicknames, mirror text, reverse text, Unicode font converter, and text spacing tools.',
    images: ['/images/Invisible-Text.jpg'],
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${outfit.variable} ${notoSansMath.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-[#00a884]/20 selection:text-slate-900 dark:selection:text-slate-100">
        <ThemeProvider>
          <div className="fixed inset-0 bg-radial from-emerald-100/30 dark:from-emerald-950/35 via-transparent to-transparent pointer-events-none -z-10" />
          <Navbar />
          <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 max-w-7xl">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
