'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import IndustryHall from '@/components/sections/IndustryHall';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function IndustriesPage() {
  const { t, img, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Industries" />
      </div>
      <main>
        <PageSections>
          <section className="top" style={{ paddingBottom: '0' }}>
            <div className="w two" style={{ alignItems: 'end' }}>
              <h1 className="h1">{t('Ten industries, each with its own work')}</h1>
              <p className="lead" style={{ maxWidth: '460px' }}>
                {t('Point to an industry to see its challenge. Click to open it.')}
              </p>
            </div>
            <div style={{ marginTop: '44px' }}>
              <div>
                <IndustryHall />
              </div>
            </div>
          </section>
          <section className="sec pearl">
            <div className="w">
              <h2 className="h2" style={{ maxWidth: '640px' }}>
                {t('What slows each industry down')}
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,520px),1fr))',
                  gap: '0 60px',
                  marginTop: '30px',
                }}
              >
                <a
                  className="rv"
                  href={link('/industries/healthcare')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-healthcare.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Healthcare')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Administrative workload, prior authorization delays and incomplete documentation.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/finance')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-finance.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Finance')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t(
                        'Time-consuming financial document reviews, invoice discrepancies and manual reconciliation.',
                      )}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/insurance')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-insurance.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Insurance')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Manual claims processing, incomplete submissions and lengthy document reviews.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/construction')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-construction.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Construction')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t(
                        'Time-consuming estimation, quotation preparation, project documentation and site monitoring.',
                      )}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/retail')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-retail.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Retail')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Inventory imbalances, unpredictable demand and delayed customer responses.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/real-estate')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-real-estate.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Real Estate')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Delayed lead responses, repetitive property enquiries and extensive paperwork.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/manufacturing')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-manufacturing.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Manufacturing')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t(
                        'Equipment downtime, inconsistent quality inspections and production inefficiencies.',
                      )}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/logistics')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-logistics.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Logistics')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Manual shipment tracking, inefficient scheduling and delivery delays.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/oil-gas')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-oil-gas.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Oil & Gas')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t('Equipment reliability, workplace safety and complex operational reporting.')}
                    </span>
                  </span>
                </a>
                <a
                  className="rv"
                  href={link('/industries/education')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '96px minmax(0,1fr)',
                    gap: '20px',
                    padding: '22px 0',
                    borderBottom: '1px solid #C5D5EF',
                    alignItems: 'center',
                  }}
                >
                  <span className="zoom" style={{ height: '96px', borderRadius: '16px' }}>
                    <img className="fit" src={img('/assets/ind-education.webp')} alt="" />
                  </span>
                  <span>
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Education')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', fontSize: '16px', marginTop: '4px' }}>
                      {t(
                        'Repetitive administrative tasks, inconsistent training and limited personalized learning.',
                      )}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="w">
              <h2 className="h2" style={{ maxWidth: '700px' }}>
                {t('What almost every business shares')}
              </h2>
              <p className="lead" style={{ maxWidth: '560px', margin: '14px 0 36px' }}>
                {t('The industry changes. These four jobs rarely do.')}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                  gap: '30px 40px',
                }}
              >
                <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                  <h3 className="h3">{t('Answering the same questions')}</h3>
                  <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                    {t('Drafted replies, day or night, from approved information.')}
                  </p>
                </div>
                <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                  <h3 className="h3">{t('Typing from paper to screen')}</h3>
                  <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                    {t('Documents read once and saved in the right place.')}
                  </p>
                </div>
                <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                  <h3 className="h3">{t('Remembering to follow up')}</h3>
                  <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                    {t('Reminders and next steps that do not depend on memory.')}
                  </p>
                </div>
                <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                  <h3 className="h3">{t('Looking for the right file')}</h3>
                  <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                    {t('Answers in seconds, with the source beside them.')}
                  </p>
                </div>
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
                <h2 className="h2">{t('Do not see your industry?')}</h2>
                <p className="lead" style={{ margin: '18px 0 28px' }}>
                  {t(
                    'We welcome every industry. Tell us about one task that takes too long, and we will look at it together.',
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
        <SiteFooter page="Industries" />
      </div>
    </div>
  );
}
