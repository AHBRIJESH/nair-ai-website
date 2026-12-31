'use client';

import { useSite } from './SiteProvider';

const HEIGHT = 44;

/** One line above the menu, switched on under Site features in the admin panel. */
export default function AnnouncementBar() {
  const { feat } = useSite().site;
  if (!feat.bar || !feat.bart) return null;
  return (
    <>
      <style>{`body{padding-top:${HEIGHT}px}.cn,.cn-w,header.cnx{top:${HEIGHT}px!important}`}</style>
      <a
        href={feat.barl || '/'}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 89,
          minHeight: HEIGHT,
          display: 'grid',
          placeItems: 'center',
          padding: '8px 16px',
          background: '#0D2A6B',
          color: '#fff',
          font: '600 15.5px/1.35 Inter,sans-serif',
          textAlign: 'center',
          textDecoration: 'none',
        }}
      >
        {feat.bart}
      </a>
    </>
  );
}
