import type { Metadata } from 'next';
import { Fraunces, Sora } from 'next/font/google';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const body = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Lucidia — Convierte lo complejo en claro',
  description:
    'Lucidia transforma textos densos, académicos o técnicos en explicaciones claras, a la medida de quien las lee. / Lucidia turns dense, academic or technical text into clear explanations, tailored to your reader.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${body.variable} font-body grain antialiased`}>
        {children}
      </body>
    </html>
  );
}
