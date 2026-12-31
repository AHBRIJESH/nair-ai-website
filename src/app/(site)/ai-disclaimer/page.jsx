import AiDisclaimerPage from '@/components/pages/AiDisclaimerPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/ai-disclaimer';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <AiDisclaimerPage />
    </SitePage>
  );
}
