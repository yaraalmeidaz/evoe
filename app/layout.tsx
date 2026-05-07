import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Evoé - Cafeteria Boêmia | Goiânia',
  description:
    'Um refúgio no coração de Goiânia. Café de qualidade, arte, livros e natureza em um ambiente único.',
  keywords: 'cafeteria, café, Goiânia, boêmia, arte, livros, natureza, jardim',
  authors: [{ name: 'Evoé Cafeteria' }],
  openGraph: {
    title: 'Evoé - Cafeteria Boêmia',
    description: 'Café de qualidade em ambiente único com arte, livros e natureza',
    type: 'website',
    locale: 'pt_BR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
