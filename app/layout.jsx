import './globals.css';

export const metadata = {
  title: 'Wayang Kulit Interaktif',
  description: 'Website interaktif tentang Wayang Kulit',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
