'use client';

import { useSite } from '@/components/site/SiteProvider';

const RATIO = 20 / 94.4;

/** The NAIR.AI logo, or the logo uploaded in the admin panel. */
export default function BrandLogo({ width = '150' }) {
  const brand = useSite()?.site.brand || {};
  const isPercent = String(width).includes('%');
  if (brand.logo) {
    return (
      <img
        src={brand.logo}
        alt={brand.name || 'NAIR.AI'}
        style={{
          display: 'block',
          maxWidth: '100%',
          objectFit: 'contain',
          width: isPercent ? width : `${width}px`,
          maxHeight: isPercent ? 'none' : `${Math.round(parseFloat(width) * 0.42)}px`,
        }}
      />
    );
  }
  return (
    <svg
      width={width}
      height={isPercent ? '100%' : (parseFloat(width) * RATIO).toFixed(1)}
      viewBox="0 0 94.4 20"
      role="img"
      aria-label="NAIR.AI"
    >
      <path fill="#0D2A6B" d="M0 20V0h4.2l7.6 12.5V0H16v20h-4.2L4.2 7.5V20zM39.4 0h4.2v20h-4.2z" />
      <path
        fill="#0D2A6B"
        fillRule="evenodd"
        d="M46 20V0h9.2a6.1 6.1 0 0 1 2.3 11.8L61.6 20h-4.7l-3.6-7.6h-3.1V20zM50.2 3.9v4.8h4.7a2.4 2.4 0 0 0 0-4.8z"
      />
      <path
        fill="#E3101E"
        d="M18 20L25.5 0h4.2l7.5 20h-4.4L27.6 5.6 22.4 20zM63.4 15.8h4.2V20h-4.2zM69 20L76.5 0h4.2l7.5 20h-4.4L78.6 5.6 73.4 20zM90.2 0h4.2v20h-4.2z"
      />
    </svg>
  );
}
