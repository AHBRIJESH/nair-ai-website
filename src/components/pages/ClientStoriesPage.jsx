'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function ClientStoriesPage() {
  const { t, img, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="" />
      </div>
      <main>
        <PageSections>
          <section className="top">
            <div className="w">
              <p
                style={{
                  display: 'inline-block',
                  background: '#FDE9EA',
                  color: '#B10410',
                  borderRadius: '10px',
                  padding: '8px 14px',
                  fontWeight: '600',
                  fontSize: '15px',
                }}
              >
                {t('Not published. Hidden from visitors until approved.')}
              </p>
              <h1 className="h1" style={{ marginTop: '18px', maxWidth: '820px' }}>
                {t('Client stories will be told by the clients themselves')}
              </h1>
              <p className="lead" style={{ maxWidth: '600px', marginTop: '16px' }}>
                {t('This template opens when verified results and written approvals are available.')}
              </p>
              <div className="two" style={{ marginTop: '50px' }}>
                <div
                  data-picture-slot=""
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    borderRadius: '28px',
                    background: '#DCE8FC',
                    display: 'grid',
                    placeItems: 'center',
                    font: '600 18px/1.4 Manrope,sans-serif',
                    color: '#102B54',
                  }}
                >
                  {t('Approved client photo')}
                </div>
                <div>
                  <p
                    style={{
                      font: '700 clamp(26px,3vw,40px)/1.3 Manrope,sans-serif',
                      letterSpacing: '-.02em',
                    }}
                  >
                    {t('[Approved client quote]')}
                  </p>
                  <p style={{ marginTop: '20px', fontWeight: '600' }}>
                    {t('[Client name, role and company]')}
                  </p>
                  <dl
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                      gap: '18px',
                      margin: '34px 0 0',
                    }}
                  >
                    <div style={{ borderTop: '2px solid #102B54', paddingTop: '12px' }}>
                      <dt className="note">{t('Challenge')}</dt>
                      <dd style={{ margin: '4px 0 0', fontWeight: '600' }}>{t('[To be supplied]')}</dd>
                    </div>
                    <div style={{ borderTop: '2px solid #102B54', paddingTop: '12px' }}>
                      <dt className="note">{t('What we did')}</dt>
                      <dd style={{ margin: '4px 0 0', fontWeight: '600' }}>{t('[To be supplied]')}</dd>
                    </div>
                    <div style={{ borderTop: '2px solid #102B54', paddingTop: '12px' }}>
                      <dt className="note">{t('Verified result')}</dt>
                      <dd style={{ margin: '4px 0 0', fontWeight: '600' }}>{t('[To be supplied]')}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>
          <div style={{ height: '100px' }} />
          <section className="sec" style={{ paddingTop: '20px' }}>
            <div
              className="w"
              style={{
                position: 'relative',
                borderRadius: '36px',
                overflow: 'hidden',
                minHeight: '430px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div className="par" style={{ position: 'absolute', inset: '0' }}>
                <img
                  className="fit"
                  src={img('/assets/book-midtown.webp')}
                  alt="Midtown Manhattan skyline on a clear day"
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: '0',
                  background:
                    'linear-gradient(90deg,rgba(255,255,255,.97),rgba(255,255,255,.88) 55%,rgba(255,255,255,.1))',
                }}
              />
              <div style={{ position: 'relative', padding: 'clamp(30px,5vw,64px)', maxWidth: '680px' }}>
                <h2 className="h2">{t('What could AI do for your business?')}</h2>
                <p className="lead" style={{ margin: '18px 0 28px' }}>
                  {t(
                    'Take the first step toward smarter, more efficient operations with a complimentary AI readiness assessment.',
                  )}
                </p>
                <div className="row">
                  <a className="btn red" href={link('/book')}>
                    {t('Book a Free AI Assessment')}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </a>
                  <a className="btn line" href={link('/contact')}>
                    {t('Talk to an AI Expert')}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Client stories (unpublished)" />
      </div>
    </div>
  );
}
