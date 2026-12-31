'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function TermsPage() {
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
                  {t('Terms & Conditions')}
                </h1>
                <p className="note" style={{ marginTop: '14px' }}>
                  {t('Draft for legal review before launch.')}
                </p>
                <div style={{ marginTop: '26px', display: 'grid' }}>
                  <a
                    href={link('/terms')}
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '700' }}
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
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}
                  >
                    {t('AI Disclaimer')}
                  </a>
                </div>
              </div>
              <div style={{ gridColumn: 'span 1' }}>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Using this website')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'You may use this website to learn about NAIR.AI, read our articles, try demonstrations and request a meeting. Please do not misuse the site, attempt to disrupt it or submit information you are not allowed to share.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Demonstrations and estimates')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Interactive examples use fictional or sample data. Calculator results and assessment recommendations are illustrative. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('No professional advice')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Content on this site is general information. It is not legal, financial, medical or compliance advice.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Proposals and services')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Services are provided only under a signed proposal or agreement. A proposal prepared after your visit is reviewed by a member of our team before it is sent to you.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Content ownership')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Text, design and materials on this site belong to NAIR.AI or its licensors. You may share links to our articles.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Comments')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Keep Journal comments respectful and relevant. We may remove comments that are unlawful, misleading or promotional.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Changes and contact')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'We may update these terms and will show the date of the latest version. Questions: info@nair.ai.',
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
        <SiteFooter page="Terms & Conditions" />
      </div>
    </div>
  );
}
