'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function AccessibilityPage() {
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
                  {t('Accessibility')}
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
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '700' }}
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
                    {t('Our aim')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t('We are designing this website toward WCAG 2.2 level AA.')}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('What that means here')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Pages work with a keyboard, images have descriptions, text has clear contrast, and motion is reduced when your device asks for it.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Tell us about a problem')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t('If something is hard to use, write to info@nair.ai with the page and what happened.')}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <div style={{ height: '70px' }} />
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Accessibility" />
      </div>
    </div>
  );
}
