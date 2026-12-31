'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function PricingPage() {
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
              <h1 className="h1" style={{ marginTop: '18px' }}>
                {t('Pay for what the work needs')}
              </h1>
              <p className="lead" style={{ maxWidth: '600px', marginTop: '16px' }}>
                {t('Four ways to begin. Every proposal separates setup from ongoing costs.')}
              </p>
              <div style={{ marginTop: '40px' }}>
                <div
                  className="rv"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                    gap: '18px 36px',
                    alignItems: 'center',
                    padding: '30px 0',
                    borderTop: '2px solid #102B54',
                  }}
                >
                  <div>
                    <h2 className="h2" style={{ fontSize: '36px' }}>
                      {t('Essential')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '4px' }}>{t('One focused pilot')}</p>
                  </div>
                  <ul style={{ display: 'grid', gap: '8px' }}>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('One task, one team')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Setup and testing')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Staff handover')}
                    </li>
                  </ul>
                  <div>
                    <p style={{ font: '700 24px/1.3 Manrope,sans-serif' }}>{t('[Price to be confirmed]')}</p>
                    <a className="go" href={link('/contact')}>
                      {t('Request a Proposal')}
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
                  </div>
                </div>
                <div
                  className="rv"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                    gap: '18px 36px',
                    alignItems: 'center',
                    padding: '30px 0',
                    borderTop: '2px solid #102B54',
                  }}
                >
                  <div>
                    <h2 className="h2" style={{ fontSize: '36px' }}>
                      {t('Professional')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '4px' }}>{t('Several connected workflows')}</p>
                  </div>
                  <ul style={{ display: 'grid', gap: '8px' }}>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Up to agreed workflows')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('System integrations')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Role-based training')}
                    </li>
                  </ul>
                  <div>
                    <p style={{ font: '700 24px/1.3 Manrope,sans-serif' }}>{t('[Price to be confirmed]')}</p>
                    <a className="go" href={link('/contact')}>
                      {t('Request a Proposal')}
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
                  </div>
                </div>
                <div
                  className="rv"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                    gap: '18px 36px',
                    alignItems: 'center',
                    padding: '30px 0',
                    borderTop: '2px solid #102B54',
                  }}
                >
                  <div>
                    <h2 className="h2" style={{ fontSize: '36px' }}>
                      {t('Enterprise')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '4px' }}>{t('AI across the organization')}</p>
                  </div>
                  <ul style={{ display: 'grid', gap: '8px' }}>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Governance framework')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Multiple departments')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Ongoing monitoring')}
                    </li>
                  </ul>
                  <div>
                    <p style={{ font: '700 24px/1.3 Manrope,sans-serif' }}>{t('[Price to be confirmed]')}</p>
                    <a className="go" href={link('/contact')}>
                      {t('Request a Proposal')}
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
                  </div>
                </div>
                <div
                  className="rv"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                    gap: '18px 36px',
                    alignItems: 'center',
                    padding: '30px 0',
                    borderTop: '2px solid #102B54',
                  }}
                >
                  <div>
                    <h2 className="h2" style={{ fontSize: '36px' }}>
                      {t('Custom')}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '4px' }}>{t('Built around your request')}</p>
                  </div>
                  <ul style={{ display: 'grid', gap: '8px' }}>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Scope agreed together')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Flexible support')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Clear cost breakdown')}
                    </li>
                  </ul>
                  <div>
                    <p style={{ font: '700 24px/1.3 Manrope,sans-serif' }}>{t('[Price to be confirmed]')}</p>
                    <a className="go" href={link('/contact')}>
                      {t('Request a Proposal')}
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
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div style={{ height: '80px' }} />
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
                <h2 className="h2">{t('Not sure which one fits?')}</h2>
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
        <SiteFooter page="Pricing (unpublished)" />
      </div>
    </div>
  );
}
