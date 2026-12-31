'use client';

import React from 'react';
import BrandLogo from '@/components/layout/BrandLogo';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const NX = [128, 296, 466, 974, 1144, 1312, 720],
  NM = ['Services', 'Industries', 'AI in Action', 'Resources', 'About Us', 'Contact', 'Book'];
const IX = [
    [
      'AI solutions by level',
      '/solutions',
      'Services',
      'Essential, Professional and Enterprise. Choose the right level.',
      'pricing price prices cost plan plans package packages tier level levels essential professional enterprise solutions',
    ],
    [
      'AI Consulting & Strategy',
      '/services/consulting',
      'Service',
      'Discover where AI can add value.',
      'strategy plan roadmap advice consultant service',
    ],
    [
      'Custom AI Solutions',
      '/services/custom-ai',
      'Service',
      'Build intelligent tools for your business.',
      'software app build develop integration tools chatbot document service',
    ],
    [
      'AI Agents & Automation',
      '/services/agents',
      'Service',
      'Automate repetitive tasks and workflows.',
      'agent bot chatbot automation automate workflow assistant service',
    ],
    [
      'AI Governance & Security',
      '/services/governance',
      'Service',
      'Protect your data and manage AI responsibly.',
      'security privacy compliance risk policy data protection service',
    ],
    [
      'AI Training & Adoption',
      '/services/training',
      'Service',
      'Empower your workforce with practical AI skills.',
      'course workshop learn employees staff workforce service',
    ],
    [
      'All services',
      '/services',
      'Services',
      'Five AI services for businesses of every size.',
      'service services what we do offer',
    ],
    [
      'Healthcare',
      '/industries/healthcare',
      'Industry',
      'Administrative workload, prior authorization delays and incomplete documentation.',
      'hospital clinic doctor medical patient dental health care nurse industry',
    ],
    [
      'Finance',
      '/industries/finance',
      'Industry',
      'Time-consuming financial document reviews, invoice discrepancies and manual reconciliation.',
      'bank banking accounting invoice money financial industry',
    ],
    [
      'Insurance',
      '/industries/insurance',
      'Industry',
      'Manual claims processing, incomplete submissions and lengthy document reviews.',
      'claims policy insurer underwriting industry',
    ],
    [
      'Construction',
      '/industries/construction',
      'Industry',
      'Time-consuming estimation, quotation preparation, project documentation and site monitoring.',
      'building contractor estimate site quote industry',
    ],
    [
      'Retail',
      '/industries/retail',
      'Industry',
      'Inventory imbalances, unpredictable demand and delayed customer responses.',
      'shop store ecommerce inventory sales industry',
    ],
    [
      'Real Estate',
      '/industries/real-estate',
      'Industry',
      'Delayed lead responses, repetitive property enquiries and extensive paperwork.',
      'property house realtor rental lease realestate industry',
    ],
    [
      'Manufacturing',
      '/industries/manufacturing',
      'Industry',
      'Equipment downtime, inconsistent quality inspections and production inefficiencies.',
      'factory production machine quality industry',
    ],
    [
      'Logistics',
      '/industries/logistics',
      'Industry',
      'Manual shipment tracking, inefficient scheduling and delivery delays.',
      'shipping truck warehouse delivery transport freight industry',
    ],
    [
      'Oil & Gas',
      '/industries/oil-gas',
      'Industry',
      'Equipment reliability, workplace safety and complex operational reporting.',
      'energy petroleum rig pipeline oilgas industry',
    ],
    [
      'Education',
      '/industries/education',
      'Industry',
      'Repetitive administrative tasks, inconsistent training and limited personalized learning.',
      'school college teacher student university learning industry',
    ],
    ['All industries', '/industries', 'Industries', 'See how AI helps ten industries.', 'industry sectors'],
    [
      'Book a free AI assessment',
      '/book',
      'Get started',
      'Choose a day and time. Thirty minutes, one task.',
      'meeting appointment schedule call consultation demo booking calendar',
    ],
    [
      'Contact',
      '/contact',
      'Company',
      'Write to us. A person reads every message.',
      'phone email address office support help reach talk human',
    ],
    [
      'About us',
      '/about',
      'Company',
      'Our founder, our team and our offices.',
      'sunil nair founder team company history new york who careers',
    ],
    [
      'AI in Action',
      '/ai-in-action',
      'Examples',
      'Interactive examples of AI at work.',
      'demo example examples case study show',
    ],
    [
      'AI readiness assessment',
      '/assessment',
      'Tool',
      'Six questions, a first recommendation.',
      'quiz ready check test',
    ],
    [
      'Savings calculator',
      '/calculator',
      'Tool',
      'Estimate hours and cost you could recover.',
      'roi savings save return investment cost',
    ],
    [
      'Help me decide',
      '/help-me-decide',
      'Tool',
      'Four questions, one matching service.',
      'choose which service recommend',
    ],
    [
      'Journal',
      '/journal',
      'Resources',
      'Practical articles you can read in minutes.',
      'blog article articles news insights read',
    ],
    [
      'Events',
      '/events',
      'Resources',
      'Live online sessions about AI at work.',
      'webinar session event workshop',
    ],
    [
      'Questions and answers',
      '/faq',
      'Resources',
      'Clear answers to common questions.',
      'faq question help support',
    ],
    ['Privacy policy', '/privacy', 'Policies', 'How we handle personal information.', 'data gdpr personal'],
    ['Terms of use', '/terms', 'Policies', 'The rules for using this website.', 'legal conditions'],
    ['Cookie policy', '/cookies', 'Policies', 'What we store in your browser.', 'cookies tracking'],
    ['AI disclaimer', '/ai-disclaimer', 'Policies', 'What AI can and cannot promise.', 'legal responsible'],
    [
      'Accessibility',
      '/accessibility',
      'Policies',
      'How we keep the website usable for everyone.',
      'disability screen reader wcag',
    ],
    [
      'Is your business ready for AI? A practical way to find out',
      '/journal/article-1',
      'Article',
      'Four things to settle before you spend anything.',
      'ai strategy article journal',
    ],
    [
      'What AI agents can do for you after closing time',
      '/journal/article-2',
      'Article',
      'A look at one missed call, and what happens to it overnight.',
      'ai agents article journal',
    ],
    [
      'AI governance: protecting your business in plain language',
      '/journal/article-3',
      'Article',
      'You do not need a hundred-page policy. You need four clear answers.',
      'ai governance article journal',
    ],
    [
      'How to choose a first AI project',
      '/journal/article-4',
      'Article',
      'Look for repeated work with a clear finish line.',
      'ai strategy article journal',
    ],
    [
      'Using AI at work: a practical checklist',
      '/journal/article-5',
      'Article',
      'Three habits that prevent most problems.',
      'training article journal',
    ],
    [
      'Turn meeting notes into action items',
      '/journal/article-6',
      'Article',
      'A twenty-minute exercise for your team, with fictional notes.',
      'training article journal',
    ],
    [
      'Is AI suitable for small businesses?',
      '/faq',
      'Answer',
      'Absolutely. Businesses of every size can benefit from AI. We help identify affordable opportunities that align with your immediate needs, available resources and long-term objectives.',
      'general question',
    ],
    [
      'What does NAIR.AI do?',
      '/faq',
      'Answer',
      'We provide AI consulting, customized AI solutions, intelligent automation, AI governance and workforce training to help businesses improve productivity, reduce costs and operate more efficiently.',
      'general question',
    ],
    [
      'Is NAIR.AI a U.S.-based company?',
      '/faq',
      'Answer',
      'Yes. NAIR.AI is a U.S.-based artificial intelligence technology company located in New York and open to working with organizations worldwide.',
      'general question',
    ],
    [
      'What industries do you serve?',
      '/faq',
      'Answer',
      'We offer customized AI solutions across all industries, including healthcare, financial services, insurance, construction, retail, real estate, manufacturing, logistics, oil and gas, and education.',
      'general question',
    ],
    [
      'Do we need technical knowledge to get started?',
      '/faq',
      'Answer',
      'No. We guide you through the process, explain your options in straightforward business language, and help your employees develop the skills to use AI confidently.',
      'general question',
    ],
    [
      'What business tasks can AI automate?',
      '/faq',
      'Answer',
      'Customer enquiries, appointment scheduling, document processing, invoice reconciliation, email follow-ups, reporting and forecasting, knowledge searches, and employee onboarding, among others.',
      'solutions question',
    ],
    [
      'What is an AI agent?',
      '/faq',
      'Answer',
      'A software assistant that can perform a series of tasks toward a defined objective. It can receive an enquiry, retrieve information, prepare a response, update a system and request employee approval when needed.',
      'solutions question',
    ],
    [
      'What is the difference between an AI chatbot and an AI agent?',
      '/faq',
      'Answer',
      'A chatbot mainly handles conversations and answers questions. An agent can also perform authorized actions, work with business applications and complete multistep workflows.',
      'solutions question',
    ],
    [
      'Can AI work with our existing software?',
      '/faq',
      'Answer',
      'Yes, depending on the available integration capabilities. We assess your applications, databases and business systems to see how AI can be added with minimal disruption.',
      'solutions question',
    ],
    [
      'Can you develop customized AI solutions for our business?',
      '/faq',
      'Answer',
      'Yes. We develop solutions tailored to your business processes, industry requirements, existing technology and operational objectives.',
      'solutions question',
    ],
    [
      'Will AI replace our employees?',
      '/faq',
      'Answer',
      'Our approach focuses on helping employees become more productive by reducing repetitive work, so they have more time for customers, decisions and higher-value responsibilities.',
      'solutions question',
    ],
    [
      'Can AI operate outside regular business hours?',
      '/faq',
      'Answer',
      'Yes. AI assistants and automated workflows can run around the clock, subject to system availability, monitoring and appropriate escalation procedures.',
      'solutions question',
    ],
    [
      'How much does it cost to implement AI?',
      '/faq',
      'Answer',
      'Pricing depends on complexity, integrations, usage, infrastructure and ongoing support. We work with you to find an approach that fits your needs and budget.',
      'pricing question',
    ],
    [
      'Do you offer a free AI consultation?',
      '/faq',
      'Answer',
      'Yes. The complimentary AI readiness assessment covers your business challenges, potential automation opportunities and suitable next steps.',
      'pricing question',
    ],
    [
      'How long does AI implementation take?',
      '/faq',
      'Answer',
      'A focused pilot may take a few weeks, while more complex implementations may require several months. We provide a proposed timeline after the initial assessment.',
      'pricing question',
    ],
    [
      'Can we start with a small project?',
      '/faq',
      'Answer',
      'Yes. We encourage a focused pilot that addresses one business challenge, so you can evaluate performance, costs and benefits before expanding.',
      'pricing question',
    ],
    [
      'How do you measure return on investment?',
      '/faq',
      'Answer',
      'We agree measures with you first, such as employee hours saved, reduced operating costs, faster response times or improved processing accuracy.',
      'pricing question',
    ],
    [
      'Are there any ongoing costs?',
      '/faq',
      'Answer',
      'There may be costs for cloud infrastructure, AI model usage, software subscriptions, maintenance and support. They are outlined in the project proposal.',
      'pricing question',
    ],
    [
      'How does NAIR.AI protect our business data?',
      '/faq',
      'Answer',
      'We design solutions with appropriate safeguards, including access controls, data protection measures, monitoring and human oversight, based on how sensitive your information is.',
      'security question',
    ],
    [
      'Will our business data be used to train public AI models?',
      '/faq',
      'Answer',
      'Data usage depends on the technology provider, deployment model, configuration and contract terms. We review these with you and recommend solutions that match your privacy requirements.',
      'security question',
    ],
    [
      'What is AI governance, and why is it important?',
      '/faq',
      'Answer',
      'It is the set of policies, responsibilities and safeguards that guide how an organization uses AI. It helps manage risk, protect information and improve accountability.',
      'security question',
    ],
    [
      'Can AI make mistakes?',
      '/faq',
      'Answer',
      'Yes. AI can generate inaccurate or incomplete information. We build in validation, approved sources, monitoring and human review to help minimize these risks.',
      'security question',
    ],
    [
      'Can you help us meet industry compliance requirements?',
      '/faq',
      'Answer',
      'We can help design solutions and governance processes aligned with applicable requirements. Specific obligations should be evaluated with your legal, security and compliance teams.',
      'security question',
    ],
    [
      'Can we control what information AI can access?',
      '/faq',
      'Answer',
      'Yes. Solutions can be configured with role-based permissions, approved data sources, access restrictions and approval workflows.',
      'security question',
    ],
    [
      'Do you provide AI training for employees?',
      '/faq',
      'Answer',
      'Yes. We offer customized AI training for business owners, executives, managers and employees across departments.',
      'training question',
    ],
    [
      'Can training be customized for our organization?',
      '/faq',
      'Answer',
      'Yes. Programs can include your branding, industry examples, internal policies, job responsibilities and approved AI tools.',
      'training question',
    ],
    [
      'Do you offer complimentary AI training?',
      '/faq',
      'Answer',
      'Complimentary AI awareness training is available as part of selected offerings. Contact us to discuss eligibility and availability.',
      'training question',
    ],
    [
      'Is your AI training available online?',
      '/faq',
      'Answer',
      'Yes. Online options can include video lessons, practical examples, interactive assessments and progress tracking.',
      'training question',
    ],
    [
      'Do you provide ongoing support after implementation?',
      '/faq',
      'Answer',
      'Yes. Depending on the agreed plan, support can include maintenance, performance monitoring, training and continuous improvement.',
      'training question',
    ],
  ],
  STOP = /^(a|an|the|of|for|and|to|in|on|is|are|do|you|your|i|me|my|we|with|how|what|can|does|page|about)$/;
const near = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0,
    j = 0,
    d = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++d > 1) return false;
    if (a[i + 1] === b[j] && a[i] === b[j + 1]) {
      i += 2;
      j += 2;
    } else if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return d + (a.length - i) + (b.length - j) <= 1;
};
const WD = (t) =>
  String(t || '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .split(' ')
    .filter(Boolean);
const find = (q, site) => {
  let w = WD(q);
  const k = w.filter((x) => !STOP.test(x));
  if (k.length) w = k;
  if (!w.length) return [];
  const S = site,
    sh = S.show || [],
    now = Date.now(),
    off = S.off || [];
  const L = [
    ...IX.filter((x) => {
      const m = /journal\/article-(\d)|Journal-(\d)/i.exec(x[1]);
      return !(m && off.includes(+(m[1] || m[2])));
    }),
    ...(sh.includes('/pricing')
      ? [['Pricing', '/pricing', 'Services', 'Plans and prices.', 'price cost plan plans']]
      : []),
    ...(sh.includes('/stories')
      ? [
          [
            'Client stories',
            '/stories',
            'Company',
            'What clients say.',
            'testimonial review reviews client customer',
          ],
        ]
      : []),
    ...(S.posts || [])
      .filter((p) => p.at <= now)
      .map((p) => [p.t, '/journal/post/' + p.id, 'Article', p.sum || '', String(p.cat || '').toLowerCase()]),
    ...(S.pages || [])
      .filter((p) => p.id && (p.t || p.n))
      .map((p) => [p.t || p.n, '/page/' + p.id, 'Page', p.seoD || '', '']),
  ];
  return L.map((x) => {
    const T = WD(x[0]),
      K = WD(x[4]),
      D = WD(x[3]);
    let s = 0,
      n = 0;
    w.forEach((a) => {
      const h = T.includes(a)
        ? 14
        : T.some((t) => t.startsWith(a))
          ? 10
          : K.includes(a)
            ? 9
            : K.some((t) => t.startsWith(a))
              ? 6
              : a.length > 3 && T.some((t) => near(a, t))
                ? 6
                : a.length > 3 && K.some((t) => near(a, t))
                  ? 4
                  : a.length > 2 && D.some((t) => t.startsWith(a))
                    ? 2
                    : 0;
      if (h) n++;
      s += h;
    });
    if (n < w.length) s = n * 2 >= w.length && w.length > 2 ? s * 0.4 : 0;
    if (s && x[2] === 'Answer') s *= 0.55;
    if (s && x[2] === 'Article') s *= 0.7;
    if (s && T.length === w.length && n === w.length) s += 4;
    return [s, x];
  })
    .filter((x) => x[0] > 1)
    .sort((a, b) => b[0] - a[0])
    .slice(0, 7)
    .map((x) => x[1]);
};

export default class SiteHeader extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { o: '', y: 0, p: 0, m: false, lit: -1, w: 1440, so: false, sq: '', si: 0 };
  }

  sShow() {
    this.sf = document.activeElement;
    this.setState({ so: true, sq: '', si: 0, o: '', m: false });
    setTimeout(() => {
      if (this.si_) this.si_.focus();
    }, 60);
  }
  sHide() {
    this.setState({ so: false });
    const f = this.sf;
    setTimeout(() => {
      if (f && f.isConnected && f.focus) f.focus();
    }, 30);
  }
  tone(a, b, D) {
    try {
      const C = window.AudioContext || window.webkitAudioContext,
        c = this.ac || (this.ac = new C());
      if (c.resume) c.resume();
      const t = c.currentTime + 0.01,
        d = D / 1000,
        n = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate),
        x = n.getChannelData(0);
      for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
      const out = c.createStereoPanner ? c.createStereoPanner() : c.createGain();
      if (out.pan) {
        out.pan.setValueAtTime((a / 720 - 1) * 0.7, t);
        out.pan.linearRampToValueAtTime((b / 720 - 1) * 0.7, t + d);
      }
      out.connect(c.destination);
      const s = c.createBufferSource(),
        f = c.createBiquadFilter(),
        g = c.createGain();
      s.buffer = n;
      f.type = 'bandpass';
      f.Q.value = 1.1;
      f.frequency.setValueAtTime(420, t);
      f.frequency.exponentialRampToValueAtTime(3000, t + d * 0.75);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + d * 0.42);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
      s.connect(f);
      f.connect(g);
      g.connect(out);
      s.start(t);
      for (const [h, w, l] of [
        [1318, 0.012, 0.4],
        [2637, 0.005, 0.28],
      ]) {
        const o = c.createOscillator(),
          v = c.createGain(),
          q = t + d * 0.66;
        o.frequency.setValueAtTime(h * 0.94, q);
        o.frequency.exponentialRampToValueAtTime(h, q + 0.03);
        v.gain.setValueAtTime(0.0001, q);
        v.gain.exponentialRampToValueAtTime(w, q + 0.008);
        v.gain.exponentialRampToValueAtTime(0.0001, q + l);
        o.connect(v);
        v.connect(out);
        o.start(q);
        o.stop(q + l + 0.02);
      }
    } catch (e) {}
  }
  swing(k, ev) {
    const el = ev.currentTarget;
    if (this.pass || ev.metaKey || ev.ctrlKey || ev.shiftKey || calm() || !this.g || k === this.act) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (this.busy) return;
    this.busy = true;
    this.setState({ o: '' });
    const fr = this.act,
      a = fr < 0 ? 720 : NX[fr],
      b = NX[k],
      dir = Math.sign(b - a) || 1,
      D = Math.min(760, 560 + Math.abs(b - a) * 0.17),
      Lb = [...this.nv.querySelectorAll('.cn-l')],
      Y = [...this.nv.querySelectorAll('.cn-r')],
      K = this.nv.querySelector('.cn-c'),
      t0 = performance.now();
    const S = (x) => {
        x = Math.min(1, Math.max(0, x));
        return x * x * (3 - 2 * x);
      },
      let_ = (i) => {
        const l = Lb[i];
        if (!l) return [];
        const q = [...l.querySelectorAll('.lt')];
        return dir > 0 ? q : q.reverse();
      },
      A = let_(fr),
      Z = let_(k),
      pc = (p, q, z) => Math.round(p + (q - p) * z),
      paint = (e, z) => {
        e.style.fontSize = (16 + 3 * z).toFixed(2) + 'px';
        e.style.fontWeight = Math.round(600 + 200 * z);
        e.style.color = 'rgb(' + pc(6, 196, z) + ',' + pc(20, 5, z) + ',' + pc(46, 17, z) + ')';
      },
      ray = (i, z) => {
        if (i === 6) {
          K.style.transform = 'scaleY(' + (0.5 + 0.5 * z) + ')';
          K.style.fill = z > 0.5 ? '#E30613' : '#2563EB';
        } else if (Y[i]) {
          Y[i].style.transform = 'scaleY(' + (1 + 0.4 * z) + ')';
          Y[i].style.fill = 'rgb(' + pc(16, 227, z) + ',' + pc(43, 6, z) + ',' + pc(84, 19, z) + ')';
        }
      };
    A.forEach((e) => paint(e, 1));
    Z.forEach((e) => paint(e, 0));
    this.nv.classList.add('mov');
    this.tone(a, b, D);
    const step = (n) => {
      const t = Math.min(1, (n - t0) / D);
      A.forEach((e, i) => paint(e, 1 - S((t - (0.34 * i) / A.length) / 0.14)));
      Z.forEach((e, i) => paint(e, S((t - 0.5 - (0.36 * i) / Z.length) / 0.14)));
      ray(fr, 1 - S((t - 0.1) / 0.3));
      ray(k, S((t - 0.68) / 0.3));
      const c = S((t - 0.1) / 0.62),
        x = a + (b - a) * c,
        u = x / 1440,
        y = 52 + 2 * u * (1 - u) * 96,
        w = Math.sin(Math.min(1, Math.max(0, (t - 0.1) / 0.62)) * 3.1416),
        o = Math.min(1, Math.max(0, (t - 0.08) * 14)) * Math.min(1, Math.max(0, (0.8 - t) * 12)),
        tail = 6 + 64 * w;
      this.g.style.opacity = o;
      this.p1.setAttribute('x1', x - dir * tail);
      this.p1.setAttribute('x2', x);
      this.p2.setAttribute(
        'stroke-dasharray',
        '0 ' + Math.max(0, dir > 0 ? x - tail : x) + ' ' + tail + ' 3000',
      );
      this.d.style.left = u * 100 + '%';
      this.d.style.top = y + 'px';
      this.d.style.opacity = o;
      if (t < 1) this.r = requestAnimationFrame(step);
      else {
        this.act = k;
        this.setState({ lit: k }, () => {
          for (const e of A.concat(Z)) e.style.cssText = '';
          setTimeout(() => {
            if (this.nv) this.nv.classList.remove('mov');
          }, 60);
        });
        this.t = setTimeout(() => {
          this.pass = true;
          el.click();
          this.t = setTimeout(() => {
            this.pass = false;
            this.busy = false;
          }, 900);
        }, 80);
      }
    };
    this.r = requestAnimationFrame(step);
  }
  componentDidMount() {
    this.act = NM.indexOf(this.props.active);
    this.setState({ lit: this.act });
    this.rz = () => {
      const w = this.nv ? this.nv.clientWidth : 1440;
      if (w && w !== this.state.w) this.setState({ w });
    };
    addEventListener('resize', this.rz);
    this.rz();
    this.f = () => {
      const d = document.scrollingElement || document.documentElement,
        h = d.scrollHeight - innerHeight;
      const y = d.scrollTop > 260,
        p = h > 0 ? Math.round((d.scrollTop / h) * 6) : 0;
      if (y !== this.state.y || p !== this.state.p) this.setState({ y, p, o: '' });
    };
    addEventListener('scroll', this.f, { passive: true });
    this.f();
    this.sk = (e) => {
      const t = e.target,
        ty = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
      if (
        !this.state.so &&
        ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !ty && !e.metaKey && !e.ctrlKey))
      ) {
        e.preventDefault();
        this.sShow();
      }
    };
    addEventListener('keydown', this.sk);
  }
  componentWillUnmount() {
    removeEventListener('keydown', this.sk);
    removeEventListener('scroll', this.f);
    removeEventListener('resize', this.rz);
    clearTimeout(this.t);
    cancelAnimationFrame(this.r);
    if (this.ac)
      try {
        this.ac.close();
      } catch (e) {}
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      q6: (e) => this.swing(6, e),
      bk: state.lit === 6 ? ' on' : '',
      cc: state.lit === 6 ? '#E30613' : '#2563EB',
      cz: state.lit === 6 ? 1 : 0.5,
      nv: (el) => {
        this.nv = el;
      },
      fg: (el) => {
        this.g = el;
      },
      ga: (el) => {
        this.p1 = el;
      },
      gb: (el) => {
        this.p2 = el;
      },
      fd: (el) => {
        this.d = el;
      },
      ...Object.fromEntries(
        ['Services', 'Industries', 'AI in Action', 'Resources', 'About Us', 'Contact'].flatMap((n, k) => {
          const on = state.lit === k;
          return [
            ['r' + k, (Math.atan((192 * (1 - NX[k] / 720)) / state.w) * 57.3).toFixed(2) + 'deg'],
            ['c' + k, on ? '#E30613' : '#102B54'],
            ['z' + k, on ? 1.4 : state.o === n ? 1.3 : 1],
            ['t' + k, on ? '#C40511' : '#06142E'],
            ['f' + k, on ? '19px' : '16px'],
            ['w' + k, on ? 800 : 600],
            [
              'h' + k,
              () => {
                if (!this.busy) update({ o: n });
              },
            ],
            ['q' + k, (e) => this.swing(k, e)],
          ];
        }),
      ),
      ...Object.fromEntries(
        [0, 1, 2, 3, 4, 5, 6].map((i) => [
          'd' + i,
          i === state.p ? '#E30613' : i < state.p ? '#102B54' : '#B9C6DC',
        ]),
      ),
      oS: state.o === 'Services',
      oI: state.o === 'Industries',
      oR: state.o === 'Resources',
      leave: () => update({ o: '' }),
      small: !!state.y,
      top: () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }),
      menu: () => update({ m: !state.m }),
      mopen: state.m,
      mlabel: state.m ? 'Close' : 'Menu',
      ...(() => {
        const R = state.so && state.sq.trim() ? find(state.sq, this.context.site) : [],
          q = state.sq.trim(),
          n = R.length,
          i = Math.min(state.si, Math.max(0, n - 1));
        return {
          sOn: state.so,
          sq: state.sq,
          sOpen: () => this.sShow(),
          sClose: () => this.sHide(),
          sBack: (e) => {
            if (e.target === e.currentTarget) this.sHide();
          },
          sIn: (el) => {
            this.si_ = el;
          },
          sLi: (el) => {
            this.sl_ = el;
          },
          sSet: (e) => update({ sq: e.target.value, si: 0 }),
          sE: !q,
          sH: n > 0,
          sZ: !!q && !n,
          sN: q ? (n ? n + (n === 1 ? ' result' : ' results') : 'No results') : '',
          sKey: (e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              this.sHide();
            } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              if (!n) return;
              e.preventDefault();
              update({ si: (i + (e.key === 'ArrowDown' ? 1 : n - 1)) % n });
            } else if (e.key === 'Enter' && e.target === this.si_) {
              e.preventDefault();
              const a = this.sl_ && this.sl_.querySelectorAll('a')[i];
              if (a) a.click();
            } else if (e.key === 'Tab') {
              const F = [...e.currentTarget.querySelectorAll('a,button,input')],
                a = F[0],
                z = F[F.length - 1];
              if (e.shiftKey && document.activeElement === a) {
                e.preventDefault();
                z.focus();
              } else if (!e.shiftKey && document.activeElement === z) {
                e.preventDefault();
                a.focus();
              }
            }
          },
          sRs: R.map((x, k) => ({
            t: x[0],
            h: x[1],
            g: x[2],
            d: x[3].length > 104 ? x[3].slice(0, 102).replace(/ \S*$/, '') + '…' : x[3],
            c: k === i ? 'on' : '',
            m: () => {
              if (k !== i) update({ si: k });
            },
          })),
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context, 'global');
    return (
      <div className="pg" style={{ background: 'transparent', minHeight: '0' }}>
        <nav className="cn" ref={view.nv} aria-label="Main" onMouseLeave={view.leave}>
          <svg
            width="100%"
            height="210"
            viewBox="0 0 1440 210"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ position: 'absolute', inset: '0', pointerEvents: 'none' }}
          >
            <path d="M0 0H1440V60Q720 156 0 60Z" fill="#102B54" opacity=".07" />
            <g transform="translate(128 59.5) rotate(31.2)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c0}
                style={css(`transform:scaleY(${view.z0})`)}
              />
            </g>
            <g transform="translate(296 75.4) rotate(22.4)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c1}
                style={css(`transform:scaleY(${view.z1})`)}
              />
            </g>
            <g transform="translate(466 86.0) rotate(13.4)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c2}
                style={css(`transform:scaleY(${view.z2})`)}
              />
            </g>
            <g transform="translate(974 86.0) rotate(-13.4)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c3}
                style={css(`transform:scaleY(${view.z3})`)}
              />
            </g>
            <g transform="translate(1144 75.4) rotate(-22.4)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c4}
                style={css(`transform:scaleY(${view.z4})`)}
              />
            </g>
            <g transform="translate(1312 59.5) rotate(-31.2)">
              <path
                className="cn-r"
                d="M-6 0L6 0L0 52Z"
                fill={view.c5}
                style={css(`transform:scaleY(${view.z5})`)}
              />
            </g>
            <g transform="translate(720 110)">
              <path
                className="cn-c"
                d="M-5.500 0L5.500 0L0 62Z"
                fill={view.cc}
                style={css(`transform:scaleY(${view.cz})`)}
              />
            </g>
            <path d="M0 0H1440V52Q720 148 0 52Z" fill="#fff" />
            <path d="M0 52Q720 148 1440 52" fill="none" stroke="#102B54" strokeWidth="3.500" />
            <g ref={view.fg} style={{ opacity: '0' }} fill="none" strokeLinecap="butt">
              <defs>
                <linearGradient
                  ref={view.ga}
                  id="cmt"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  x2="1"
                  y1="0"
                  y2="0"
                >
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset=".55" stopColor="#fff" stopOpacity=".45" />
                  <stop offset="1" stopColor="#fff" />
                </linearGradient>
              </defs>
              <path
                ref={view.gb}
                pathLength="1440"
                d="M0 52Q720 148 1440 52"
                stroke="url(#cmt)"
                strokeWidth="3.200"
              />
            </g>
          </svg>
          <span ref={view.fd} aria-hidden="true" className="spark" />{' '}
          <a
            className="cn-l"
            aria-label="Services"
            href={link('/services')}
            onClick={view.q0}
            onMouseEnter={view.h0}
            onFocus={view.h0}
            style={css(
              `left:8.89%;top:60.5px;transform:translate(-50%,-100%) rotate(${view.r0});color:${view.t0};font-size:${view.f0};font-weight:${view.w0}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('S')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('e')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('r')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('v')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('i')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('c')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('e')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
          </a>
          <a
            className="cn-l"
            aria-label="Industries"
            href={link('/industries')}
            onClick={view.q1}
            onMouseEnter={view.h1}
            onFocus={view.h1}
            style={css(
              `left:20.56%;top:76.4px;transform:translate(-50%,-100%) rotate(${view.r1});color:${view.t1};font-size:${view.f1};font-weight:${view.w1}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('I')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('n')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('d')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('u')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('t')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('r')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('i')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('e')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
          </a>
          <a
            className="cn-l"
            aria-label="AI in Action"
            href={link('/ai-in-action')}
            onClick={view.q2}
            onMouseEnter={view.h2}
            onFocus={view.h2}
            style={css(
              `left:32.36%;top:87.0px;transform:translate(-50%,-100%) rotate(${view.r2});color:${view.t2};font-size:${view.f2};font-weight:${view.w2}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('A')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('I')}
            </span>
            <span className="lt" aria-hidden="true">
              {' '}
            </span>
            <span className="lt" aria-hidden="true">
              {t('i')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('n')}
            </span>
            <span className="lt" aria-hidden="true">
              {' '}
            </span>
            <span className="lt" aria-hidden="true">
              {t('A')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('c')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('t')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('i')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('o')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('n')}
            </span>
          </a>
          <a
            className="cn-l"
            aria-label="Resources"
            href={link('/journal')}
            onClick={view.q3}
            onMouseEnter={view.h3}
            onFocus={view.h3}
            style={css(
              `left:67.64%;top:87.0px;transform:translate(-50%,-100%) rotate(${view.r3});color:${view.t3};font-size:${view.f3};font-weight:${view.w3}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('R')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('e')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('o')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('u')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('r')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('c')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('e')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
          </a>
          <a
            className="cn-l"
            aria-label="About Us"
            href={link('/about')}
            onClick={view.q4}
            onMouseEnter={view.h4}
            onFocus={view.h4}
            style={css(
              `left:79.44%;top:76.4px;transform:translate(-50%,-100%) rotate(${view.r4});color:${view.t4};font-size:${view.f4};font-weight:${view.w4}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('A')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('b')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('o')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('u')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('t')}
            </span>
            <span className="lt" aria-hidden="true">
              {' '}
            </span>
            <span className="lt" aria-hidden="true">
              {t('U')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('s')}
            </span>
          </a>
          <a
            className="cn-l"
            aria-label="Contact"
            href={link('/contact')}
            onClick={view.q5}
            onMouseEnter={view.h5}
            onFocus={view.h5}
            style={css(
              `left:91.11%;top:60.5px;transform:translate(-50%,-100%) rotate(${view.r5});color:${view.t5};font-size:${view.f5};font-weight:${view.w5}`,
            )}
          >
            <span className="lt" aria-hidden="true">
              {t('C')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('o')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('n')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('t')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('a')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('c')}
            </span>
            <span className="lt" aria-hidden="true">
              {t('t')}
            </span>
          </a>{' '}
          <a
            href={link('/')}
            aria-label="NAIR.AI home"
            style={{ position: 'absolute', left: '50%', top: '24px', transform: 'translateX(-50%)' }}
          >
            <BrandLogo width="160" />
          </a>{' '}
          <a className={`btn red cn-b${view.bk}`} href={link('/book')} onClick={view.q6}>
            {t('Book a Free AI Assessment')}
          </a>
          {view.oS ? (
            <div
              className="fade"
              style={{ position: 'absolute', top: '176px', left: '0', right: '0', paddingTop: '20px' }}
            >
              <div
                className="card w"
                style={{
                  padding: '20px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
                  gap: '14px',
                }}
              >
                <a
                  href={link('/services/consulting')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/svc-strategy.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('AI Consulting & Strategy')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Discover where AI can add value.')}
                  </span>
                </a>
                <a
                  href={link('/services/custom-ai')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/svc-custom.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('Custom AI Solutions')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Build intelligent tools for your business.')}
                  </span>
                </a>
                <a
                  href={link('/services/agents')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/svc-agents.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('AI Agents & Automation')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Automate repetitive tasks and workflows.')}
                  </span>
                </a>
                <a
                  href={link('/services/governance')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/svc-governance.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('AI Governance & Security')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Protect your data and manage AI responsibly.')}
                  </span>
                </a>
                <a
                  href={link('/services/training')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/svc-training.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('AI Training & Adoption')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Empower your workforce with practical AI skills.')}
                  </span>
                </a>
              </div>
            </div>
          ) : null}
          {view.oI ? (
            <div
              className="fade"
              style={{ position: 'absolute', top: '176px', left: '0', right: '0', paddingTop: '20px' }}
            >
              <div
                className="card w"
                style={{
                  padding: '20px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
                  gap: '14px',
                }}
              >
                <a
                  href={link('/industries/healthcare')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-healthcare.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Healthcare')}
                  </b>
                </a>
                <a
                  href={link('/industries/finance')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-finance.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Finance')}
                  </b>
                </a>
                <a
                  href={link('/industries/insurance')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-insurance.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Insurance')}
                  </b>
                </a>
                <a
                  href={link('/industries/construction')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-construction.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Construction')}
                  </b>
                </a>
                <a
                  href={link('/industries/retail')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-retail.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Retail')}
                  </b>
                </a>
                <a
                  href={link('/industries/real-estate')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-real-estate.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Real Estate')}
                  </b>
                </a>
                <a
                  href={link('/industries/manufacturing')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-manufacturing.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Manufacturing')}
                  </b>
                </a>
                <a
                  href={link('/industries/logistics')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-logistics.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Logistics')}
                  </b>
                </a>
                <a
                  href={link('/industries/oil-gas')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-oil-gas.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Oil & Gas')}
                  </b>
                </a>
                <a
                  href={link('/industries/education')}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '118px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                  className="zoom"
                >
                  <img className="fit" src={img('/assets/ind-education.webp')} alt="" />
                  <b
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0',
                      background: '#fff',
                      padding: '8px 12px',
                      font: '700 15px/1.3 Manrope,sans-serif',
                    }}
                  >
                    {t('Education')}
                  </b>
                </a>
              </div>
            </div>
          ) : null}
          {view.oR ? (
            <div
              className="fade"
              style={{ position: 'absolute', top: '176px', left: '0', right: '0', paddingTop: '20px' }}
            >
              <div
                className="card w"
                style={{
                  padding: '20px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
                  gap: '14px',
                }}
              >
                <a
                  href={link('/journal')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/art-guide.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('Journal')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Practical articles you can read in minutes.')}
                  </span>
                </a>
                <a
                  href={link('/faq')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/meeting.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('FAQ')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Clear answers to common questions.')}
                  </span>
                </a>
                <a
                  href={link('/help-me-decide')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/ai-branch.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('Help me decide')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Four questions, one matching service.')}
                  </span>
                </a>
                <a
                  href={link('/assessment')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/art-check.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('AI readiness assessment')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Six questions, a first recommendation.')}
                  </span>
                </a>
                <a
                  href={link('/calculator')}
                  className="zoom"
                  style={{ display: 'block', borderRadius: '16px', padding: '10px' }}
                >
                  <span
                    style={{ display: 'block', height: '150px', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    <img className="fit" src={img('/assets/ind-finance.webp')} alt="" />
                  </span>
                  <b style={{ display: 'block', marginTop: '14px', font: '700 18px/1.3 Manrope,sans-serif' }}>
                    {t('Savings calculator')}
                  </b>
                  <span className="note" style={{ display: 'block', marginTop: '4px' }}>
                    {t('Estimate hours and cost you could recover.')}
                  </span>
                </a>
              </div>
            </div>
          ) : null}
          <button
            type="button"
            className="sic"
            onClick={view.sOpen}
            aria-label="Search the website"
            aria-haspopup="dialog"
            title="Search"
            style={{ position: 'absolute', right: '16px', top: '3px' }}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.400"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="10.500" cy="10.500" r="6.500" />
              <path d="M15.500 15.500L21 21" />
            </svg>
          </button>
        </nav>
        {view.small ? (
          <div className="cs">
            <svg
              width="100%"
              height="124"
              viewBox="280 0 880 124"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ position: 'absolute', inset: '0' }}
            >
              <path
                d="M280 0H1160Q1130 58 1060 70Q720 124 380 70Q310 58 280 0Z"
                fill="#102B54"
                opacity=".12"
              />
              <path
                d="M280 0H1160Q1130 52 1060 62Q720 114 380 62Q310 52 280 0Z"
                fill="#fff"
                stroke="#102B54"
                strokeWidth="1.5"
              />
            </svg>{' '}
            <a
              href={link('/')}
              aria-label="NAIR.AI home"
              style={{ position: 'absolute', left: '11%', top: '20px' }}
            >
              <BrandLogo width="112" />
            </a>{' '}
            <button
              type="button"
              onClick={view.top}
              aria-label="Back to the top menu"
              style={{
                position: 'absolute',
                left: '50%',
                top: '4px',
                transform: 'translateX(-50%)',
                width: '120px',
                height: '78px',
              }}
            >
              <svg width="120" height="50" viewBox="0 0 150 63" aria-hidden="true">
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(-72)" fill={view.d0} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(-48)" fill={view.d1} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(-24)" fill={view.d2} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(0)" fill={view.d3} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(24)" fill={view.d4} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(48)" fill={view.d5} />
                <path d="M-3.6 -24L3.6 -24L0 -50Z" transform="translate(75 58) rotate(72)" fill={view.d6} />
                <path d="M55 58A20 20 0 0 1 95 58" fill="none" stroke="#102B54" strokeWidth="2.5" />
              </svg>
              <span
                style={{
                  display: 'block',
                  textAlign: 'center',
                  font: '700 13px/1.4 Manrope,sans-serif',
                  marginTop: '2px',
                }}
              >
                {t('Menu')}
              </span>
            </button>{' '}
            <button
              type="button"
              className="sic"
              onClick={view.sOpen}
              aria-label="Search the website"
              aria-haspopup="dialog"
              title="Search"
              style={{ position: 'absolute', left: '64%', top: '13px' }}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.400"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="10.500" cy="10.500" r="6.500" />
                <path d="M15.500 15.500L21 21" />
              </svg>
            </button>
            <a
              className="btn red"
              href={link('/book')}
              style={{ position: 'absolute', right: '11%', top: '14px' }}
            >
              {t('Book a meeting')}
            </a>
          </div>
        ) : null}
        <div className="cm">
          <div style={{ position: 'fixed', inset: '0 0 auto', height: '98px', zIndex: '70' }}>
            <svg
              width="100%"
              height="98"
              viewBox="0 0 390 98"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ position: 'absolute', inset: '0' }}
            >
              <path d="M0 0H390V74Q195 118 0 74Z" fill="#fff" />
              <path d="M0 74Q195 118 390 74" fill="none" stroke="#102B54" strokeWidth="1.5" />
            </svg>
            <a
              href={link('/')}
              aria-label="NAIR.AI home"
              style={{ position: 'absolute', left: '24px', top: '28px' }}
            >
              <BrandLogo width="118" />
            </a>
            <button
              type="button"
              onClick={view.menu}
              aria-expanded={view.mopen}
              style={{
                position: 'absolute',
                right: '14px',
                top: '14px',
                minWidth: '76px',
                minHeight: '48px',
                textAlign: 'center',
                font: '700 16px/1 Manrope,sans-serif',
              }}
            >
              {view.mlabel}
            </button>
            <button
              type="button"
              className="sic"
              onClick={view.sOpen}
              aria-label="Search the website"
              aria-haspopup="dialog"
              title="Search"
              style={{ position: 'absolute', right: '88px', top: '15px' }}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.400"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="10.500" cy="10.500" r="6.500" />
                <path d="M15.500 15.500L21 21" />
              </svg>
            </button>
          </div>
          {view.mopen ? (
            <div
              className="fade"
              style={{
                position: 'fixed',
                inset: '0',
                zIndex: '65',
                background: '#EFF5FF',
                padding: '124px 28px 104px',
                overflow: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <a
                href={link('/services')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('Services')}
              </a>
              <a
                href={link('/industries')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('Industries')}
              </a>
              <a
                href={link('/ai-in-action')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('AI in Action')}
              </a>
              <a
                href={link('/journal')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('Resources')}
              </a>
              <a
                href={link('/about')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('About Us')}
              </a>
              <a
                href={link('/contact')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  minHeight: '62px',
                  font: '700 28px/1.2 Manrope,sans-serif',
                }}
              >
                <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                  <path d="M0 0V14L34 7Z" fill="#102B54" />
                </svg>
                {t('Contact')}
              </a>
              <a className="btn red" href={link('/book')} style={{ marginTop: 'auto' }}>
                {t('Book a Free AI Assessment')}
              </a>
            </div>
          ) : null}
        </div>
        {view.sOn ? (
          <div className="ssc" onMouseDown={view.sBack}>
            <div
              className="ssh"
              role="dialog"
              aria-modal="true"
              aria-label="Search the website"
              onKeyDown={view.sKey}
            >
              <div className="w">
                <div className="ssr">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.400"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="10.500" cy="10.500" r="6.500" />
                    <path d="M15.500 15.500L21 21" />
                  </svg>
                  <input
                    ref={view.sIn}
                    type="text"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    spellCheck="false"
                    aria-label="Search"
                    placeholder="Search"
                    value={view.sq}
                    onChange={view.sSet}
                  />
                  <button type="button" className="ssx" onClick={view.sClose}>
                    {t('Close')}
                  </button>
                </div>
                {view.sE ? (
                  <div className="ssp">
                    <p>{t('People often look for')}</p>
                    <div className="row">
                      <a className="ssg" href={link('/industries/healthcare')}>
                        {t('Healthcare')}
                      </a>
                      <a className="ssg" href={link('/solutions')}>
                        {t('Pricing and levels')}
                      </a>
                      <a className="ssg" href={link('/services/agents')}>
                        {t('AI agents')}
                      </a>
                      <a className="ssg" href={link('/services/training')}>
                        {t('Staff training')}
                      </a>
                      <a className="ssg" href={link('/contact')}>
                        {t('Contact')}
                      </a>
                    </div>
                  </div>
                ) : null}
                <p className="sro2" role="status">
                  {view.sN}
                </p>
                {view.sH ? (
                  <div className="ssl" ref={view.sLi}>
                    {(view.sRs || []).map((r, i) => (
                      <a key={i} className={r.c} href={link(r.h)} onMouseEnter={r.m}>
                        <span>
                          <b>{r.t}</b>
                          <small>{r.d}</small>
                        </span>
                        <em>{r.g}</em>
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
                    ))}
                  </div>
                ) : null}
                {view.sZ ? (
                  <div className="ssp">
                    <p>
                      <b>{t('Nothing matches that yet.')}</b>{' '}
                      {t('Try one word, such as training, or ask a person.')}
                    </p>
                    <div className="row">
                      <a className="ssg" href={link('/faq')}>
                        {t('Questions and answers')}
                      </a>
                      <a className="ssg" href={link('/contact')}>
                        {t('Contact')}
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
              <svg className="ssa" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0H1440Q720 138 0 0Z" fill="#fff" />
                <path
                  d="M0 0Q720 138 1440 0"
                  fill="none"
                  stroke="#102B54"
                  strokeWidth="3.500"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
