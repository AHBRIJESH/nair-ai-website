'use client';

import { useSite } from './SiteProvider';

export default function PartnerLogos() {
  const logos = useSite().data.logos || [];
  if (!logos.length) return null;
  return (
    <section className="sec">
      <div className="w">
        <h2 className="h2">Certificates and partners</h2>
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', marginTop: '32px' }}
        >
          {logos.map((logo) => (
            <img
              key={logo.id}
              src={logo.src}
              alt={logo.n}
              style={{ height: '64px', maxWidth: '200px', objectFit: 'contain' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
