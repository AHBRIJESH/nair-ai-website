'use client';

import { useEffect } from 'react';
import { startPageEditor } from '@/lib/client/page-editor';

/** Lets the page editor of the admin panel read and change the words on this page. */
export default function PageEditorBridge() {
  useEffect(() => startPageEditor(), []);
  return null;
}
