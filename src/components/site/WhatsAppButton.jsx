'use client';

import { useSite } from './SiteProvider';

export default function WhatsAppButton() {
  const { feat } = useSite().site;
  if (!feat.wa || !feat.wan) return null;
  return (
    <a
      href={`https://wa.me/${feat.wan}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        left: '20px',
        bottom: '20px',
        zIndex: 88,
        background: '#0B7A4B',
        color: '#fff',
        borderRadius: '16px',
        padding: '15px 20px',
        font: '700 16px/1 Inter,sans-serif',
        textDecoration: 'none',
      }}
    >
      WhatsApp
    </a>
  );
}
