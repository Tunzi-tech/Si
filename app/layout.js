import './globals.css';

export const metadata = {
  title: 'Si',
  description: 'A new space for ideas and possibilities.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
