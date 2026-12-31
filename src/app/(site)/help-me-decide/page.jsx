import HelpMeDecidePage from '@/components/pages/HelpMeDecidePage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/help-me-decide';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <HelpMeDecidePage />
    </SitePage>
  );
}
