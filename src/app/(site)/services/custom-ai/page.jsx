import CustomAiPage from '@/components/pages/service/CustomAiPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/services/custom-ai';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <CustomAiPage />
    </SitePage>
  );
}
