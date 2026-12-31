'use client';

import React from 'react';
import storage from '@/lib/client/storage';
import { submit } from '@/lib/client/api';
import { visitId } from '@/lib/client/visit';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class ContactForm extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {
      topic: 'Complimentary AI Readiness Assessment',
      name: '',
      company: '',
      email: '',
      cc: 'US',
      phone: '',
      msg: '',
      ok: false,
      er: {},
      st: '',
    };
  }
  chk(k, v) {
    if (k === 'name') return v.trim() ? '' : 'Please enter your name.';
    if (k === 'email')
      return !v.trim()
        ? 'Please enter your email.'
        : /^\S+@\S+\.\S+$/.test(v)
          ? ''
          : 'This email looks incomplete. Example: name@company.com';
    if (k === 'phone')
      return !v.trim() || v.replace(/\D/g, '').length > 5 ? '' : 'This number looks too short.';
    if (k === 'msg') return v.trim() ? '' : 'Please describe the task in a few words.';
    if (k === 'ok') return v ? '' : 'Please tick this box so we can reply.';
    return '';
  }
  componentDidMount() {
    if (/[?&]for=proposal/.test(location.search)) this.setState({ topic: 'Request a Proposal' });
  }
  go(ev) {
    ev.preventDefault();
    const state = this.state,
      er = {};
    for (const k of ['name', 'email', 'phone', 'msg', 'ok']) {
      const m = this.chk(k, state[k]);
      if (m) er[k] = m;
    }
    this.setState({ er, st: '' });
    if (Object.keys(er).length) {
      const n = Object.keys(er)[0];
      setTimeout(() => {
        const el = this.f && this.f.querySelector(n === 'ok' ? 'input[type=checkbox]' : '[name=' + n + ']');
        if (el) el.focus();
      }, 30);
      return;
    }
    if (!navigator.onLine) return this.setState({ st: 'offline' });
    this.setState({ st: 'sending' });
    storage.set('visitor', {
      name: state.name,
      company: state.company,
      email: state.email,
      query: state.msg,
    });
    submit('/api/enquiries', {
      source: 'contact',
      topic: state.topic,
      name: state.name.trim(),
      company: state.company,
      email: state.email.trim(),
      phone: state.phone,
      country: state.cc,
      message: state.msg.trim(),
      page: location.pathname,
      visit: visitId(),
    })
      .then(() => this.setState({ st: 'success' }))
      .catch(() => this.setState({ st: navigator.onLine ? 'failed' : 'offline' }));
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...Object.fromEntries(
        ['topic', 'name', 'company', 'email', 'cc', 'phone', 'msg'].flatMap((k) => [
          [k, state[k]],
          [
            's_' + k,
            (e) => {
              const v = e.target.value;
              this.setState((o) => ({ [k]: v, er: { ...o.er, [k]: o.er[k] ? this.chk(k, v) : '' } }));
            },
          ],
          [
            'b_' + k,
            () => {
              if (state[k]) this.setState((o) => ({ er: { ...o.er, [k]: this.chk(k, o[k]) } }));
            },
          ],
          ['e_' + k, state.er[k] || ''],
          ['i_' + k, !!state.er[k]],
          ['c_' + k, state.er[k] ? 'bad' : ''],
        ]),
      ),
      ok: state.ok,
      s_ok: (e) => {
        const v = e.target.checked;
        this.setState((o) => ({ ok: v, er: { ...o.er, ok: '' } }));
      },
      e_ok: state.er.ok || '',
      rf: (el) => {
        this.f = el;
      },
      go: (e) => this.go(e),
      fm: state.st !== 'success',
      done: state.st === 'success',
      busy: state.st === 'sending' || state.st === 'slow',
      isOff: state.st === 'offline',
      isFail: state.st === 'failed',
      isSlow: state.st === 'slow',
      lbl:
        state.st === 'sending' || state.st === 'slow'
          ? 'Sending'
          : state.st === 'failed' || state.st === 'offline'
            ? 'Try again'
            : 'Send message',
      hd: state.topic === 'Request a Proposal' ? 'Request a proposal' : 'Send us a message',
      first: state.name.trim() ? ', ' + state.name.trim().split(' ')[0] : '',
      again: () => update({ st: '', msg: '', ok: false, er: {} }),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg card" style={{ padding: 'clamp(24px,3vw,40px)', minHeight: '0' }}>
        {view.fm ? (
          <form onSubmit={view.go} noValidate ref={view.rf} style={{ display: 'grid', gap: '18px' }}>
            <h2 className="h3" style={{ fontSize: '28px' }}>
              {t(view.hd)}
            </h2>
            <label className="f">
              {t('What is it about?')}
              <select name="topic" value={view.topic} onChange={view.s_topic}>
                <option>{t('AI Consulting & Strategy')}</option>
                <option>{t('Custom AI Solutions')}</option>
                <option>{t('AI Agents & Automation')}</option>
                <option>{t('AI Governance & Security')}</option>
                <option>{t('AI Training & Adoption')}</option>
                <option>{t('Complimentary AI Readiness Assessment')}</option>
                <option>{t('Request a Demo')}</option>
                <option>{t('Business Partnership')}</option>
                <option>{t('General Enquiry')}</option>
                <option>{t('Not Sure, Help Me Decide')}</option>
                <option>{t('Request a Proposal')}</option>
              </select>
            </label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,210px),1fr))',
                gap: '18px',
                alignItems: 'start',
              }}
            >
              <label className="f">
                {t('Full name')}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={view.name}
                  onChange={view.s_name}
                  onBlur={view.b_name}
                  className={view.c_name}
                  aria-invalid={view.i_name}
                />
                {view.e_name ? <span className="fe">{t(view.e_name)}</span> : null}
              </label>
              <label className="f">
                {t('Company (optional)')}
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={view.company}
                  onChange={view.s_company}
                  onBlur={view.b_company}
                  className={view.c_company}
                  aria-invalid={view.i_company}
                />
                {view.e_company ? <span className="fe">{t(view.e_company)}</span> : null}
              </label>
            </div>
            <label className="f">
              {t('Business email')}
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={view.email}
                onChange={view.s_email}
                onBlur={view.b_email}
                className={view.c_email}
                aria-invalid={view.i_email}
              />
              {view.e_email ? <span className="fe">{t(view.e_email)}</span> : null}
            </label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)',
                gap: '14px',
                alignItems: 'start',
              }}
            >
              <label className="f">
                {t('Country and code')}
                <select name="cc" value={view.cc} onChange={view.s_cc}>
                  <option value="US">{t('United States (+1)')}</option>
                  <option value="IN">{t('India (+91)')}</option>
                  <option value="CA">{t('Canada (+1)')}</option>
                  <option value="GB">{t('United Kingdom (+44)')}</option>
                  <option value="AE">{t('United Arab Emirates (+971)')}</option>
                  <option value="AU">{t('Australia (+61)')}</option>
                  <option value="SG">{t('Singapore (+65)')}</option>
                  <option value="DE">{t('Germany (+49)')}</option>
                  <option value="FR">{t('France (+33)')}</option>
                  <option value="IE">{t('Ireland (+353)')}</option>
                  <option value="NL">{t('Netherlands (+31)')}</option>
                  <option value="ES">{t('Spain (+34)')}</option>
                  <option value="IT">{t('Italy (+39)')}</option>
                  <option value="CH">{t('Switzerland (+41)')}</option>
                  <option value="SE">{t('Sweden (+46)')}</option>
                  <option value="SA">{t('Saudi Arabia (+966)')}</option>
                  <option value="QA">{t('Qatar (+974)')}</option>
                  <option value="KW">{t('Kuwait (+965)')}</option>
                  <option value="OM">{t('Oman (+968)')}</option>
                  <option value="MY">{t('Malaysia (+60)')}</option>
                  <option value="ID">{t('Indonesia (+62)')}</option>
                  <option value="PH">{t('Philippines (+63)')}</option>
                  <option value="JP">{t('Japan (+81)')}</option>
                  <option value="KR">{t('South Korea (+82)')}</option>
                  <option value="HK">{t('Hong Kong (+852)')}</option>
                  <option value="NZ">{t('New Zealand (+64)')}</option>
                  <option value="ZA">{t('South Africa (+27)')}</option>
                  <option value="NG">{t('Nigeria (+234)')}</option>
                  <option value="KE">{t('Kenya (+254)')}</option>
                  <option value="BR">{t('Brazil (+55)')}</option>
                  <option value="MX">{t('Mexico (+52)')}</option>
                  <option value="LK">{t('Sri Lanka (+94)')}</option>
                  <option value="BD">{t('Bangladesh (+880)')}</option>
                  <option value="NP">{t('Nepal (+977)')}</option>
                </select>
              </label>
              <label className="f">
                {t('Phone (optional)')}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  value={view.phone}
                  onChange={view.s_phone}
                  onBlur={view.b_phone}
                  className={view.c_phone}
                  aria-invalid={view.i_phone}
                />
                {view.e_phone ? <span className="fe">{t(view.e_phone)}</span> : null}
              </label>
            </div>
            <label className="f">
              {t('Which task would you like to improve?')}
              <textarea
                name="msg"
                value={view.msg}
                onChange={view.s_msg}
                onBlur={view.b_msg}
                className={view.c_msg}
                aria-invalid={view.i_msg}
              />
              {view.e_msg ? <span className="fe">{t(view.e_msg)}</span> : null}
            </label>
            <div>
              <label className="ck">
                <input type="checkbox" checked={view.ok} onChange={view.s_ok} />
                <span>
                  {t(
                    'NAIR.AI may use these details to reply. Please leave out customer, patient and financial information.',
                  )}
                </span>
              </label>
              {view.e_ok ? (
                <p className="fe" style={{ marginTop: '6px' }}>
                  {t(view.e_ok)}
                </p>
              ) : null}
            </div>
            {view.isOff ? (
              <div className="msg fade" role="alert" style={{ background: '#EFF5FF' }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#102B54"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l18 18M8.500 6.600A6 6 0 0 1 17.700 11 4 4 0 0 1 20.500 16M16 18H7a4 4 0 0 1-.8-7.900" />
                </svg>
                <span style={{ flex: '1' }}>
                  <b>{t('You are offline')}</b>
                  <br />
                  {t('Your message is kept here. Press send again when you are connected.')}
                </span>
              </div>
            ) : null}
            {view.isFail ? (
              <div className="msg fade" role="alert" style={{ background: '#FDE9EA' }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B10410"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4L2.500 20h19zM12 10v4.500M12 17.300v.1" />
                </svg>
                <span style={{ flex: '1' }}>
                  <b>{t('Your message was not sent')}</b>
                  <br />
                  {t(
                    'Something went wrong on our side. Nothing you typed was lost. Try again, or write to info@nair.ai.',
                  )}
                </span>
              </div>
            ) : null}
            {view.isSlow ? (
              <div className="msg fade" role="alert" style={{ background: '#EFF5FF' }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#102B54"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.500 2" />
                </svg>
                <span style={{ flex: '1' }}>
                  <b>{t('Still sending')}</b>
                  <br />
                  {t('Your connection is slow. Please keep this page open.')}
                </span>
              </div>
            ) : null}
            <button type="submit" className="btn red" disabled={view.busy}>
              {view.busy ? <span className="spin" /> : null}
              {t(view.lbl)}
            </button>
          </form>
        ) : null}
        {view.done ? (
          <div className="fade" role="status">
            <svg width="92" height="78" viewBox="0 0 66 56" aria-hidden="true">
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(-60)" fill="#102B54" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(-40)" fill="#102B54" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(-20)" fill="#102B54" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(0)" fill="#E30613" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(20)" fill="#102B54" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(40)" fill="#102B54" />
              <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(60)" fill="#102B54" />
            </svg>
            <h2 className="h2" style={{ fontSize: '40px', marginTop: '14px' }}>
              {t('Thank you')}
              {t(view.first)}
            </h2>
            <p className="lead" style={{ marginTop: '12px' }}>
              {t('We have received your enquiry. A member of our team will contact you shortly.')}
            </p>
            <div className="row" style={{ marginTop: '22px' }}>
              <a className="btn line" href={link('/journal')}>
                {t('Read the Journal')}
              </a>
              <button type="button" className="btn line" onClick={view.again}>
                {t('Send another')}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
