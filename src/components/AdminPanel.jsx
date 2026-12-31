'use client';

import { useEffect, useRef } from 'react';
import { startAdmin } from '@/admin/start';

/** Places the admin panel on the page and stops it when the page is left. */
export default function AdminPanel({ link, brand }) {
  const container = useRef(null);

  useEffect(() => {
    // A child element is used, so that nothing is left behind when React runs this twice in development.
    const root = document.createElement('div');
    container.current.append(root);
    const started = startAdmin(root, { link, brand });
    return () => {
      started.then((stop) => stop());
      root.remove();
    };
  }, [link, brand]);

  return <div ref={container} />;
}
