import '@/styles/fonts.css';
import '@/styles/site.css';
import '@/styles/sections.css';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0D2A6B' };
export const metadata = { icons: { icon: { url: '/assets/icon.svg', type: 'image/svg+xml' } } };

export default function SiteLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
