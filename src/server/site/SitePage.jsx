import { notFound } from 'next/navigation';
import AnnouncementBar from '@/components/site/AnnouncementBar';
import PageEditorBridge from '@/components/site/PageEditorBridge';
import SiteProvider from '@/components/site/SiteProvider';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { currentUser } from '../auth/sessions';
import { isHiddenPage, pageContent, pageData, publicSite } from '../services/site';
import { structuredData } from './metadata';

const NO_CONTENT = { page: {}, global: {} };

/** Rules for parts that were switched off. Selectors are written by the page editor. */
function hiddenParts(content, site) {
  const rules = Object.entries(content.page)
    .filter(([key, selector]) => key.startsWith('h:') && /^[\w\s>:()\-]+$/.test(selector))
    .map(([, selector]) => selector);
  site.off.forEach((number) => rules.push(`a[href="/journal/article-${number}"]`));
  if (site.feat.nair === false) rules.push('.nl');
  return rules.length ? `${rules.join(',')}{display:none!important}` : '';
}

/**
 * Wraps the design of one page with everything it needs from the database.
 * `cms=edit` and `cms=replay` are used by the admin panel, which shows the page inside itself.
 */
export default async function SitePage({ path, searchParams, data, children }) {
  const mode = (await searchParams)?.cms;
  const isPreview = (mode === 'edit' || mode === 'replay') && !!(await currentUser());
  if (!isPreview && isHiddenPage(path)) notFound();

  const site = publicSite();
  const isEditing = isPreview && mode === 'edit';
  const content = isEditing ? NO_CONTENT : pageContent(path);
  const styles = isEditing ? '' : hiddenParts(content, site);
  const facts = structuredData(path);

  return (
    <SiteProvider value={{ path, site, content, data: data || pageData(path) }}>
      {styles ? <style>{styles}</style> : null}
      {facts ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: facts }} /> : null}
      {isEditing ? null : <AnnouncementBar />}
      {children}
      {isEditing ? <PageEditorBridge /> : <WhatsAppButton />}
    </SiteProvider>
  );
}
