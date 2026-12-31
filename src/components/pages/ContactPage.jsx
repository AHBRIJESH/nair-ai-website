'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import ContactForm from '@/components/sections/ContactForm';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function ContactPage() {
  const { t, img, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Contact" />
      </div>
      <main>
        <PageSections>
          <section
            className="top"
            style={{ position: 'relative', paddingBottom: '100px', overflow: 'hidden' }}
          >
            <div className="hide-s" style={{ position: 'absolute', inset: '0', overflow: 'hidden' }}>
              <div className="par" style={{ height: '100%' }}>
                <img className="fit" src={img('/assets/ai-blocks.webp')} alt="" />
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                background: 'linear-gradient(90deg,rgba(255,255,255,.96) 30%,rgba(255,255,255,.55))',
              }}
            />
            <div className="w two" style={{ position: 'relative', alignItems: 'start' }}>
              <div>
                <h1 className="h1">{t('Tell us what slows your team down')}</h1>
                <p className="lead" style={{ marginTop: '20px', maxWidth: '480px' }}>
                  {t(
                    'Describe one task in your own words. A person reads every message and replies with a practical next step.',
                  )}
                </p>
                <div style={{ marginTop: '36px', maxWidth: '500px' }}>
                  <div style={{ padding: '18px 0', borderTop: '1px solid #9FB3D3' }}>
                    <h2 className="h3" style={{ fontSize: '20px' }}>
                      {t('Email')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '2px' }}>
                      <a href={link('mailto:info@nair.ai')} style={{ textDecoration: 'underline' }}>
                        {t('info@nair.ai')}
                      </a>
                    </p>
                  </div>
                  <div style={{ padding: '18px 0', borderTop: '1px solid #9FB3D3' }}>
                    <h2 className="h3" style={{ fontSize: '20px' }}>
                      {t('Location')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '2px' }}>
                      {t('New York, United States. Serving businesses worldwide.')}
                    </p>
                  </div>
                  <div style={{ padding: '18px 0', borderTop: '1px solid #9FB3D3' }}>
                    <h2 className="h3" style={{ fontSize: '20px' }}>
                      {t('Not sure what you need?')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '2px' }}>
                      <a href={link('/help-me-decide')} style={{ textDecoration: 'underline' }}>
                        {t('Answer four questions')}
                      </a>
                    </p>
                  </div>
                  <div style={{ padding: '18px 0', borderTop: '1px solid #9FB3D3' }}>
                    <h2 className="h3" style={{ fontSize: '20px' }}>
                      {t('Prefer to talk?')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '2px' }}>
                      <a href={link('/book')} style={{ textDecoration: 'underline' }}>
                        {t('Choose a meeting time')}
                      </a>
                    </p>
                  </div>
                  <div style={{ padding: '18px 0', borderTop: '1px solid #9FB3D3' }}>
                    <h2 className="h3" style={{ fontSize: '20px' }}>
                      {t('Follow us')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '2px' }}>
                      <a
                        href={link('https://www.linkedin.com/in/nairai/')}
                        style={{ textDecoration: 'underline' }}
                      >
                        {t('LinkedIn')}
                      </a>
                      {','}{' '}
                      <a
                        href={link('https://www.instagram.com/naircorp')}
                        style={{ textDecoration: 'underline' }}
                      >
                        {t('Instagram')}
                      </a>
                      {','}{' '}
                      <a
                        href={link('https://www.youtube.com/@NAIRCORP')}
                        style={{ textDecoration: 'underline' }}
                      >
                        {t('YouTube')}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <ContactForm />
              </div>
            </div>
          </section>
          <section className="sec pearl">
            <div className="w">
              <h2 className="h2">{t('What happens next')}</h2>
              <div style={{ marginTop: '36px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                    gap: '30px 40px',
                  }}
                >
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('We read it')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('A person, not a bot, looks at your message.')}
                    </p>
                  </div>
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('We ask one or two questions')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('Only what we need to understand the task.')}
                    </p>
                  </div>
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('We suggest a first step')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('It may be a small pilot, a tool you already own, or nothing at all.')}
                    </p>
                  </div>
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('You decide')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('No pressure, and no obligation to continue.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Contact us" />
      </div>
    </div>
  );
}
