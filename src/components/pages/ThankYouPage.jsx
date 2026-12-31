'use client';

import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { useSiteContent } from '@/components/site/SiteProvider';

export default function ThankYouPage() {
  const { t, link } = useSiteContent();
  return (
    <div className="pg">
      <div>
        <SiteHeader active="" />
      </div>
      <main>
        <PageSections>
          <section className="top pearl" style={{ paddingBottom: '120px', textAlign: 'center' }}>
            <div className="w">
              <svg
                width="300"
                height="180"
                viewBox="0 0 300 180"
                aria-hidden="true"
                style={{ maxWidth: '100%' }}
              >
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(-72)" fill="#102B54" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(-48)" fill="#102B54" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(-24)" fill="#102B54" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(0)" fill="#E30613" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(24)" fill="#102B54" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(48)" fill="#102B54" />
                <path d="M-9 -66L9 -66L0 -142Z" transform="translate(150 172) rotate(72)" fill="#102B54" />
                <path d="M92 176A58 58 0 0 1 208 176Z" fill="#fff" stroke="#102B54" strokeWidth="3" />
                <path
                  d="M130 150l14 14 28-32"
                  fill="none"
                  stroke="#E30613"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 className="h1" style={{ marginTop: '30px' }}>
                {t('Thank you for contacting NAIR.AI')}
              </h1>
              <p className="lead" style={{ maxWidth: '600px', margin: '18px auto 28px' }}>
                {t(
                  'We have received your enquiry and look forward to learning more about your business. A member of our team will contact you shortly.',
                )}
              </p>
              <div className="row" style={{ justifyContent: 'center' }}>
                <a className="btn red" href={link('/journal')}>
                  {t('Read the Journal')}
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
                <a className="btn line" href={link('/ai-in-action')}>
                  {t('See AI in action')}
                </a>
              </div>
            </div>
          </section>
        </PageSections>
      </main>
      <div>
        <SiteFooter page="Thank you, enquiry received" />
      </div>
    </div>
  );
}
