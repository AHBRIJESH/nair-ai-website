'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function CookiesPage() {
  const { t, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="" />
      </div>
      <main>
        <PageSections>
          <section className="top">
            <div
              className="w"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                gap: '40px 70px',
              }}
            >
              <div>
                <h1 className="h1" style={{ fontSize: 'clamp(38px,4.4vw,60px)' }}>
                  {t('Cookie Policy')}
                </h1>
                <p className="note" style={{ marginTop: '14px' }}>
                  {t('Draft for legal review before launch.')}
                </p>
                <div style={{ marginTop: '26px', display: 'grid' }}>
                  <a
                    href={link('/terms')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
                  >
                    {t('Terms & Conditions')}
                  </a>
                  <a
                    href={link('/privacy')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
                  >
                    {t('Privacy Policy')}
                  </a>
                  <a
                    href={link('/cookies')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '700' }}
                  >
                    {t('Cookie Policy')}
                  </a>
                  <a
                    href={link('/accessibility')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
                  >
                    {t('Accessibility')}
                  </a>
                  <a
                    href={link('/ai-disclaimer')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
                  >
                    {t('AI Disclaimer')}
                  </a>
                </div>
              </div>
              <div style={{ gridColumn: 'span 1' }}>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Necessary')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Needed for the site to work, for example to remember your cookie choice. These are always on.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Analytics')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t('Help us understand which pages are useful. Off until you agree.')}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Session recording')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Creates a replay of your visit: pages, time on each page, clicks and scrolling. Form entries are masked. Off until you agree.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Changing your mind')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Open Cookie settings in the footer at any time. Turning recording off stops it immediately.',
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <div style={{ height: '70px' }} />
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Cookie Policy" />
      </div>
    </div>
  );
}
