import './globals.css';
import AuthProvider from '@/components/auth/AuthProvider';

export const metadata = {
  title: 'FreeTicket Oostende — Gratis naar events in Oostende',
  description: 'FreeTicket is een solidariteitsplatform waar lokale Oostendse ondernemers gratis tickets aanbieden voor evenementen, concerten en sportwedstrijden. Geen kosten, geen verplichtingen — wel solidariteit.',
  keywords: 'gratis tickets, Oostende, evenementen, solidariteit, community, lokale ondernemers',
  icons: {
    shortcut: '/favicon.ico',
    apple: { url: '/logo-icon.png', sizes: '180x180' },
  },
  openGraph: {
    title: 'FreeTicket Oostende',
    description: 'Gratis naar events in Oostende. Mogelijk gemaakt door jouw lokale ondernemers.',
    type: 'website',
    locale: 'nl_BE',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl-BE" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
