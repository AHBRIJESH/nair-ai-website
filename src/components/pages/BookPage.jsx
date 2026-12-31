'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import MeetingPicker from '@/components/sections/MeetingPicker';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function BookPage() {
  const { t, img } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Book" />
      </div>
      <main>
        <PageSections>
          <section className="top" style={{ paddingBottom: '90px', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '0', opacity: '.7' }}>
              <img className="fit" src={img('/assets/sky.jpg')} alt="" />
            </div>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                background: 'linear-gradient(90deg,rgba(255,255,255,.95) 40%,rgba(255,255,255,.2))',
              }}
            />
            <div className="w two" style={{ position: 'relative', alignItems: 'start' }}>
              <div style={{ paddingTop: '10px' }}>
                <h1 className="h1">{t('Thirty minutes that could save you hours')}</h1>
                <p className="lead" style={{ marginTop: '20px', maxWidth: '480px' }}>
                  {t('A complimentary AI readiness assessment with a person, not a sales script.')}
                </p>
                <ol style={{ marginTop: '34px', maxWidth: '520px' }}>
                  <li
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '52px 1fr',
                      padding: '20px 0',
                      borderTop: '2px solid #102B54',
                    }}
                  >
                    <b style={{ font: '800 30px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('1')}</b>
                    <span>
                      <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                        {t('Tell us about one task')}
                      </b>
                      <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                        {t('Something your team does often that takes too long.')}
                      </span>
                    </span>
                  </li>
                  <li
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '52px 1fr',
                      padding: '20px 0',
                      borderTop: '2px solid #102B54',
                    }}
                  >
                    <b style={{ font: '800 30px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <span>
                      <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                        {t('We look at it together')}
                      </b>
                      <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                        {t('What AI could save, what it might cost, and the risks to manage.')}
                      </span>
                    </span>
                  </li>
                  <li
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '52px 1fr',
                      padding: '20px 0',
                      borderTop: '2px solid #102B54',
                    }}
                  >
                    <b style={{ font: '800 30px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <span>
                      <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                        {t('You leave with a first step')}
                      </b>
                      <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                        {t('A suggested pilot and how to measure it. Yours to keep.')}
                      </span>
                    </span>
                  </li>
                </ol>
              </div>
              <div>
                <MeetingPicker />
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="w">
              <h2 className="h2">{t('Three things worth bringing')}</h2>
              <div style={{ marginTop: '36px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                    gap: '30px 40px',
                  }}
                >
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('One task')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('Something your team repeats every week.')}
                    </p>
                  </div>
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('A rough number')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('How long it takes, or how often it goes wrong.')}
                    </p>
                  </div>
                  <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                    <h3 className="h3">{t('A fair question')}</h3>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                      {t('Ask us anything, including whether you need AI at all.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="sec pearl">
            <div className="w two" style={{ alignItems: 'start' }}>
              <h2 className="h2">{t('Before you book')}</h2>
              <div>
                <details className="fq" open>
                  <summary>
                    {t('Do you offer a free AI consultation?')}
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5v14" />
                    </svg>
                  </summary>
                  <p className="lead">
                    {t(
                      'Yes. The complimentary AI readiness assessment covers your business challenges, potential automation opportunities and suitable next steps.',
                    )}
                  </p>
                </details>
                <details className="fq">
                  <summary>
                    {t('Do we need technical knowledge to get started?')}
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5v14" />
                    </svg>
                  </summary>
                  <p className="lead">
                    {t(
                      'No. We guide you through the process, explain your options in straightforward business language, and help your employees develop the skills to use AI confidently.',
                    )}
                  </p>
                </details>
                <details className="fq">
                  <summary>
                    {t('Can we start with a small project?')}
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5v14" />
                    </svg>
                  </summary>
                  <p className="lead">
                    {t(
                      'Yes. We encourage a focused pilot that addresses one business challenge, so you can evaluate performance, costs and benefits before expanding.',
                    )}
                  </p>
                </details>
                <details className="fq">
                  <summary>
                    {t('How much does it cost to implement AI?')}
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5v14" />
                    </svg>
                  </summary>
                  <p className="lead">
                    {t(
                      'Pricing depends on complexity, integrations, usage, infrastructure and ongoing support. We work with you to find an approach that fits your needs and budget.',
                    )}
                  </p>
                </details>
              </div>
            </div>
          </section>
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Book a meeting" />
      </div>
    </div>
  );
}
