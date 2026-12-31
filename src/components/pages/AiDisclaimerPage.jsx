'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function AiDisclaimerPage() {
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
                  {t('AI Disclaimer')}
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
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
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
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '700' }}
                  >
                    {t('AI Disclaimer')}
                  </a>
                </div>
              </div>
              <div style={{ gridColumn: 'span 1' }}>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('AI can be wrong')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'The assistant on this site can give incomplete or inaccurate answers. Please check important information with our team.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Illustrative examples')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Industry examples show potential applications. They are not completed client projects or promised results.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Do not share sensitive data')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Please keep patient, customer, financial and other confidential details out of forms and the assistant.',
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
        <SiteFooter page="AI Disclaimer" />
      </div>
    </div>
  );
}
