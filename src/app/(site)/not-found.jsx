import NotFoundPage from '@/components/pages/NotFoundPage';
import { buildMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

export const generateMetadata = () =>
  buildMetadata({ path: '/not-found', title: '404, page not found | NAIR.AI', isPrivate: true });

export default function NotFound() {
  return (
    <SitePage path="/not-found">
      <NotFoundPage />
    </SitePage>
  );
}
