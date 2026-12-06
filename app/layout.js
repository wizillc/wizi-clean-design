import './globals.css';

export const metadata = {
  title: 'WIZI | Global Marketplace',
  description: 'Shop the latest trends.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
