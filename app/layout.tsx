import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingCTA } from '@/components/FloatingCTA';

export const metadata: Metadata = {
  title: 'Virth Sándor Ács- Állványozó és Bádogos | Veszprém, Balaton régió',
  description:
    'Minőségi tetőszerkezetek, korcolt lemezfedés, hőszigetelés és bádogosmunka Veszprém vármegyében és a Balaton régióban. Bramac, PREFA, VMZINC, Bachl anyagok. Hívjon: +36 70 944 0231',
  keywords:
    'ácsmester, bádogos, állványozó, tetőszerkezet, korcolt lemezfedés, hőszigetelés, Veszprém, Balaton, Bramac, PREFA, VMZINC',
  authors: [{ name: 'Virth Sándor' }],
  openGraph: {
    type: 'website',
    locale: 'hu_HU',
    siteName: 'Virth Sándor Ács- Állványozó és Bádogos',
    title: 'Virth Sándor Ács- Állványozó és Bádogos | Veszprém, Balaton régió',
    description:
      'Minőségi tetőszerkezetek, korcolt lemezfedés, hőszigetelés és bádogosmunka Veszprém vármegyében és a Balaton régióban.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Virth Sándor Ács- állványozó és bádogos',
  telephone: '+36709440231',
  email: 'virthsanya@gmail.com',
  url: 'https://virthsandor.hu',
  sameAs: ['https://www.facebook.com/virthsandoracs'],
  areaServed: [
    'Veszprém',
    'Kádárta',
    'Herend',
    'Márkó',
    'Papkeszi',
    'Vilonya',
    'Balatonkenese',
  ],
  priceRange: '$$',
  description:
    'Minőségi tetőszerkezetek, korcolt lemezfedés, hőszigetelés és bádogosmunka Veszprém vármegyében és a Balaton régióban.',
  serviceType: [
    'Ácsmesterség',
    'Tetőszerkezet építés',
    'Bádogosipar',
    'Korcolt lemezfedés',
    'Hőszigetelés',
    'Állványozás',
  ],
  openingHours: 'Mo-Sa 07:00-18:00',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+36709440231',
    contactType: 'customer service',
    availableLanguage: 'Hungarian',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
