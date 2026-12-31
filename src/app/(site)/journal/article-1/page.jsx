import Article1Page from '@/components/pages/journal/Article1Page';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/journal/article-1';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <Article1Page />
    </SitePage>
  );
}
