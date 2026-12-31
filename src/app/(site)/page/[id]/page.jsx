import { notFound } from 'next/navigation';
import CustomPageView from '@/components/site/CustomPageView';
import { findCustomPage } from '@/server/services/site';
import { buildMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const page = findCustomPage(id);
  return page
    ? buildMetadata({ path: `/page/${id}`, title: `${page.t} | NAIR.AI`, description: page.sum })
    : {};
}

export default async function CustomPage({ params }) {
  const { id } = await params;
  const page = findCustomPage(id);
  if (!page) notFound();
  return (
    <SitePage path={`/page/${id}`}>
      <CustomPageView page={page} />
    </SitePage>
  );
}
