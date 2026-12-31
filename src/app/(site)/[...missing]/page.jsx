import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

/** Any other address shows the "page not found" page. */
export default function MissingPage() {
  notFound();
}
