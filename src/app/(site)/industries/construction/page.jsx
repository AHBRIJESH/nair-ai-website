import ConstructionPage from '@/components/pages/industry/ConstructionPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/industries/construction';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <ConstructionPage />
    </SitePage>
  );
}
