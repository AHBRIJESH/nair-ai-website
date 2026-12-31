import MeetingConfirmedPage from '@/components/pages/MeetingConfirmedPage';
import { pageMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

const PATH = '/meeting-confirmed';

export const dynamic = 'force-dynamic';
export const generateMetadata = () => pageMetadata(PATH);

export default function Page({ searchParams }) {
  return (
    <SitePage path={PATH} searchParams={searchParams}>
      <MeetingConfirmedPage />
    </SitePage>
  );
}
