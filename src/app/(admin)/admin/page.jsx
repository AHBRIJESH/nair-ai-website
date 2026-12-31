import AdminPanel from '@/components/AdminPanel';
import { publicSite } from '@/server/services/site';

export const dynamic = 'force-dynamic';

export default async function AdminPage({ searchParams }) {
  const { link } = await searchParams;
  return <AdminPanel link={typeof link === 'string' ? link : ''} brand={publicSite().brand} />;
}
