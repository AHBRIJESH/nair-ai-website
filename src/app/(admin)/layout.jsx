import '@/styles/fonts.css';
import '@/styles/admin.css';

export const viewport = { width: 'device-width', initialScale: 1 };
export const metadata = {
  title: 'NAIR.AI admin',
  robots: { index: false, follow: false },
  icons: { icon: { url: '/assets/icon.svg', type: 'image/svg+xml' } },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
