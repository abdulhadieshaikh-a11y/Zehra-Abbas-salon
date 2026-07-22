import './globals.css';

export const metadata = {
  title: 'Zehra Abbas | Makeup · Hair · Spa — Karachi, Lahore, Dubai',
  description:
    'Zehra Abbas Salon — bridal & party makeup, hair colour, keratin, spa and skincare. Rated 4.8 from 1,063+ reviews. Book your appointment in Karachi, Lahore or Dubai.',
  keywords: [
    'Zehra Abbas Salon',
    'bridal makeup Karachi',
    'PECHS salon',
    'keratin treatment Karachi',
    'party makeup',
    'balayage Karachi',
  ],
  openGraph: {
    title: 'Zehra Abbas | Makeup · Hair · Spa',
    description:
      'Bridal & party makeup, hair colour, keratin and spa rituals. Karachi · Lahore · Dubai.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Oranienbaum&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-text-dark font-body antialiased">{children}</body>
    </html>
  );
}
