import CalculatorPage from '@/components/pages/CalculatorPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/calculator';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <CalculatorPage />
    </SitePage>
  );
}
