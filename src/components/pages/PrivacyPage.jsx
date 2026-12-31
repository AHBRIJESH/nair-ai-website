'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function PrivacyPage() {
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
                  {t('Privacy Policy')}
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
                    style={{ padding: '11px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '700' }}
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
                    {t('What we collect')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Details you give us, such as your name, email, phone number, country, company and message. If you agree, we also collect information about how you use the site.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Session recording')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Only if you turn it on. We record the pages you open, how long you stay, and your clicks and scrolling, as a visual replay. Text typed into forms is masked and is not part of the recording.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Voice assistant')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Only when you press Start talking or record a voice message for Nair, our AI assistant. Your browser turns your speech into text and may use its maker’s speech service to do it. The recording stays on the page you are viewing, and NAIR.AI does not keep the sound. What you ask Nair, and the answer, are saved so our team can follow up.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('How we use it')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'To reply to you, arrange meetings, improve the site and prepare a relevant proposal when you have asked us to contact you. A person reviews every proposal before it is sent.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Sharing')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'We use service providers for hosting, email, scheduling and analytics. They may use the information only to provide those services.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Your choices')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'You can change or withdraw consent at any time from Cookie settings in the footer. You can ask us to access, correct or delete your information.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Retention')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t(
                      'Retention periods for enquiries and recordings are to be confirmed by NAIR.AI before launch.',
                    )}
                  </p>
                </div>
                <div style={{ paddingBottom: '30px' }}>
                  <h2 className="h3" style={{ fontSize: '25px' }}>
                    {t('Contact')}
                  </h2>
                  <p className="lead" style={{ marginTop: '8px' }}>
                    {t('info@nair.ai')}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <div style={{ height: '70px' }} />
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Privacy Policy" />
      </div>
    </div>
  );
}
