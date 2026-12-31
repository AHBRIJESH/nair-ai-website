'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SavingsCalculator from '@/components/sections/SavingsCalculator';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function CalculatorPage() {
  const { t, img, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Resources" />
      </div>
      <main>
        <PageSections>
          <section className="top">
            <div className="w">
              <h1 className="h1" style={{ maxWidth: '820px' }}>
                {t('What is your team’s time really worth?')}
              </h1>
              <p className="lead" style={{ maxWidth: '600px', margin: '18px 0 50px' }}>
                {t(
                  'Move the sliders to match one task. The estimate already includes the time a person spends checking.',
                )}
              </p>
              <div>
                <SavingsCalculator />
              </div>
            </div>
          </section>
          <section className="sec pearl" style={{ marginTop: '90px' }}>
            <div className="w two" style={{ alignItems: 'start' }}>
              <h2 className="h2">{t('How we work it out')}</h2>
              <div>
                <p style={{ padding: '18px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}>
                  {t('Hours today are tasks per week multiplied by minutes per task.')}
                </p>
                <p style={{ padding: '18px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}>
                  {t('Hours with AI use the time a person still needs to review each result.')}
                </p>
                <p style={{ padding: '18px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}>
                  {t('The yearly value multiplies the hours recovered by working weeks and hourly cost.')}
                </p>
                <p style={{ padding: '18px 0', borderBottom: '1px solid #C5D5EF', fontWeight: '500' }}>
                  {t('Setup, licences and support are not included. We estimate those with you.')}
                </p>
              </div>
            </div>
          </section>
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
                <h2 className="h2">{t('Bring your numbers to the call')}</h2>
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
        <SiteFooter page="Savings calculator" />
      </div>
    </div>
  );
}
