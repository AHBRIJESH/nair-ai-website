'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const F = [
  [
    'General',
    'Is AI suitable for small businesses?',
    'Absolutely. Businesses of every size can benefit from AI. We help identify affordable opportunities that align with your immediate needs, available resources and long-term objectives.',
  ],
  [
    'General',
    'What does NAIR.AI do?',
    'We provide AI consulting, customized AI solutions, intelligent automation, AI governance and workforce training to help businesses improve productivity, reduce costs and operate more efficiently.',
  ],
  [
    'General',
    'Is NAIR.AI a U.S.-based company?',
    'Yes. NAIR.AI is a U.S.-based artificial intelligence technology company located in New York and open to working with organizations worldwide.',
  ],
  [
    'General',
    'What industries do you serve?',
    'We offer customized AI solutions across all industries, including healthcare, financial services, insurance, construction, retail, real estate, manufacturing, logistics, oil and gas, and education.',
  ],
  [
    'General',
    'Do we need technical knowledge to get started?',
    'No. We guide you through the process, explain your options in straightforward business language, and help your employees develop the skills to use AI confidently.',
  ],
  [
    'Solutions',
    'What business tasks can AI automate?',
    'Customer enquiries, appointment scheduling, document processing, invoice reconciliation, email follow-ups, reporting and forecasting, knowledge searches, and employee onboarding, among others.',
  ],
  [
    'Solutions',
    'What is an AI agent?',
    'A software assistant that can perform a series of tasks toward a defined objective. It can receive an enquiry, retrieve information, prepare a response, update a system and request employee approval when needed.',
  ],
  [
    'Solutions',
    'What is the difference between an AI chatbot and an AI agent?',
    'A chatbot mainly handles conversations and answers questions. An agent can also perform authorized actions, work with business applications and complete multistep workflows.',
  ],
  [
    'Solutions',
    'Can AI work with our existing software?',
    'Yes, depending on the available integration capabilities. We assess your applications, databases and business systems to see how AI can be added with minimal disruption.',
  ],
  [
    'Solutions',
    'Can you develop customized AI solutions for our business?',
    'Yes. We develop solutions tailored to your business processes, industry requirements, existing technology and operational objectives.',
  ],
  [
    'Solutions',
    'Will AI replace our employees?',
    'Our approach focuses on helping employees become more productive by reducing repetitive work, so they have more time for customers, decisions and higher-value responsibilities.',
  ],
  [
    'Solutions',
    'Can AI operate outside regular business hours?',
    'Yes. AI assistants and automated workflows can run around the clock, subject to system availability, monitoring and appropriate escalation procedures.',
  ],
  [
    'Pricing',
    'How much does it cost to implement AI?',
    'Pricing depends on complexity, integrations, usage, infrastructure and ongoing support. We work with you to find an approach that fits your needs and budget.',
  ],
  [
    'Pricing',
    'Do you offer a free AI consultation?',
    'Yes. The complimentary AI readiness assessment covers your business challenges, potential automation opportunities and suitable next steps.',
  ],
  [
    'Pricing',
    'How long does AI implementation take?',
    'A focused pilot may take a few weeks, while more complex implementations may require several months. We provide a proposed timeline after the initial assessment.',
  ],
  [
    'Pricing',
    'Can we start with a small project?',
    'Yes. We encourage a focused pilot that addresses one business challenge, so you can evaluate performance, costs and benefits before expanding.',
  ],
  [
    'Pricing',
    'How do you measure return on investment?',
    'We agree measures with you first, such as employee hours saved, reduced operating costs, faster response times or improved processing accuracy.',
  ],
  [
    'Pricing',
    'Are there any ongoing costs?',
    'There may be costs for cloud infrastructure, AI model usage, software subscriptions, maintenance and support. They are outlined in the project proposal.',
  ],
  [
    'Security',
    'How does NAIR.AI protect our business data?',
    'We design solutions with appropriate safeguards, including access controls, data protection measures, monitoring and human oversight, based on how sensitive your information is.',
  ],
  [
    'Security',
    'Will our business data be used to train public AI models?',
    'Data usage depends on the technology provider, deployment model, configuration and contract terms. We review these with you and recommend solutions that match your privacy requirements.',
  ],
  [
    'Security',
    'What is AI governance, and why is it important?',
    'It is the set of policies, responsibilities and safeguards that guide how an organization uses AI. It helps manage risk, protect information and improve accountability.',
  ],
  [
    'Security',
    'Can AI make mistakes?',
    'Yes. AI can generate inaccurate or incomplete information. We build in validation, approved sources, monitoring and human review to help minimize these risks.',
  ],
  [
    'Security',
    'Can you help us meet industry compliance requirements?',
    'We can help design solutions and governance processes aligned with applicable requirements. Specific obligations should be evaluated with your legal, security and compliance teams.',
  ],
  [
    'Security',
    'Can we control what information AI can access?',
    'Yes. Solutions can be configured with role-based permissions, approved data sources, access restrictions and approval workflows.',
  ],
  [
    'Training',
    'Do you provide AI training for employees?',
    'Yes. We offer customized AI training for business owners, executives, managers and employees across departments.',
  ],
  [
    'Training',
    'Can training be customized for our organization?',
    'Yes. Programs can include your branding, industry examples, internal policies, job responsibilities and approved AI tools.',
  ],
  [
    'Training',
    'Do you offer complimentary AI training?',
    'Complimentary AI awareness training is available as part of selected offerings. Contact us to discuss eligibility and availability.',
  ],
  [
    'Training',
    'Is your AI training available online?',
    'Yes. Online options can include video lessons, practical examples, interactive assessments and progress tracking.',
  ],
  [
    'Training',
    'Do you provide ongoing support after implementation?',
    'Yes. Depending on the agreed plan, support can include maintenance, performance monitoring, training and continuous improvement.',
  ],
];

export default class FaqPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { c: 'All', q: '' };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const C = ['All', ...new Set(F.map((f) => f[0]))],
          k = state.q.trim().toLowerCase(),
          L = F.filter(
            (f) => (state.c === 'All' || f[0] === state.c) && (f[1] + ' ' + f[2]).toLowerCase().includes(k),
          );
        return {
          q: state.q,
          sq: (e) => update({ q: e.target.value }),
          cs: C.map((n) => ({ n, cls: 'pill' + (n === state.c ? ' on' : ''), go: () => update({ c: n }) })),
          fs: L.map((f) => ({ q: f[1], a: f[2] })),
          ct: L.length ? L.length + ' questions' : 'Nothing found. Try another word, or ask a person.',
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="Resources" />
        </div>
        <main>
          <PageSections>
            <section className="top pearl" style={{ paddingBottom: '70px' }}>
              <div className="w">
                <h1 className="h1">{t('Your questions. Clear answers.')}</h1>
                <label style={{ display: 'block', marginTop: '34px', font: '600 16px/1.5 Inter,sans-serif' }}>
                  {t('Type a word, such as cost or privacy')}
                  <input
                    type="search"
                    name="q"
                    value={view.q}
                    onChange={view.sq}
                    style={{
                      minHeight: '92px',
                      font: '700 clamp(26px,3.6vw,48px)/1.2 Manrope,sans-serif',
                      border: '0',
                      borderBottom: '4px solid #102B54',
                      borderRadius: '0',
                      background: 'transparent',
                      padding: '8px 0',
                      marginTop: '6px',
                    }}
                  />
                </label>
                <div className="row" style={{ marginTop: '24px' }}>
                  {(view.cs || []).map((c, i) => (
                    <button key={i} type="button" className={c.cls} onClick={c.go}>
                      {t(c.n)}
                    </button>
                  ))}
                </div>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: '40px' }}>
              <div className="w" style={{ maxWidth: '980px' }}>
                <p className="note" aria-live="polite">
                  {t(view.ct)}
                </p>
                {(view.fs || []).map((f, i) => (
                  <details key={i} className="fq">
                    <summary>
                      {t(f.q)}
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
                    <p className="lead">{t(f.a)}</p>
                  </details>
                ))}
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
                  <h2 className="h2">{t('Still have questions?')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t('Let us discuss how AI can work for your business.')}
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
          <SiteFooter page="FAQ" />
        </div>
      </div>
    );
  }
}
