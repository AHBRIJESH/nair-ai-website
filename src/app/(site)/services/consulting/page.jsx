import ConsultingPage from '@/components/pages/service/ConsultingPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/services/consulting';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <ConsultingPage />
    </SitePage>
  );
}
