'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import EventList from '@/components/site/EventList';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function EventsPage() {
  const { t } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Resources" />
      </div>
      <main>
        <PageSections>
          <section className="top">
            <div className="w two" style={{ alignItems: 'end' }}>
              <h1 className="h1">{t('Learn with us, live')}</h1>
              <p className="lead" style={{ maxWidth: '460px' }}>
                {t('Short sessions in plain language. Bring one task from your own work.')}
              </p>
            </div>
            <div className="w" style={{ marginTop: '56px', paddingBottom: '60px' }}>
              <EventList />
            </div>
          </section>
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Events" />
      </div>
    </div>
  );
}
