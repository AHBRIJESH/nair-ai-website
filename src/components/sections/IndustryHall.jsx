'use client';

import React from 'react';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class IndustryHall extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 0 };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...Object.fromEntries(
        [...Array(10)].flatMap((_, k) => [
          ['c' + k, state.k === k ? 'on' : ''],
          [
            'g' + k,
            () => {
              if (this.state.k !== k) {
                this.at = Date.now();
                update({ k });
              }
            },
          ],
          [
            't' + k,
            (e) => {
              if (e.metaKey || e.ctrlKey) return;
              const tch = matchMedia('(hover: none)').matches;
              if (tch && (state.k !== k || Date.now() - (this.at || 0) < 450)) {
                e.preventDefault();
                update({ k });
              }
            },
          ],
        ]),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="hlw">
        <div className="hlr">
          <a
            className={`hls ${view.c0}`}
            href={link('/industries/healthcare')}
            onClick={view.t0}
            onMouseEnter={view.g0}
            onFocus={view.g0}
            aria-label="Healthcare. Administrative workload, prior authorization delays and incomplete documentation."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-healthcare.webp)', backgroundPosition: '50% 40%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Healthcare')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Healthcare')}</b>
              <span>
                {t('Administrative workload, prior authorization delays and incomplete documentation.')}
              </span>
              <em>
                {t('See Healthcare')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c1}`}
            href={link('/industries/finance')}
            onClick={view.t1}
            onMouseEnter={view.g1}
            onFocus={view.g1}
            aria-label="Finance. Time-consuming financial document reviews, invoice discrepancies and manual reconciliation."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-finance.webp)', backgroundPosition: '22% 50%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Finance')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Finance')}</b>
              <span>
                {t(
                  'Time-consuming financial document reviews, invoice discrepancies and manual reconciliation.',
                )}
              </span>
              <em>
                {t('See Finance')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c2}`}
            href={link('/industries/insurance')}
            onClick={view.t2}
            onMouseEnter={view.g2}
            onFocus={view.g2}
            aria-label="Insurance. Manual claims processing, incomplete submissions and lengthy document reviews."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-insurance.webp)', backgroundPosition: '36% 45%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Insurance')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Insurance')}</b>
              <span>
                {t('Manual claims processing, incomplete submissions and lengthy document reviews.')}
              </span>
              <em>
                {t('See Insurance')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c3}`}
            href={link('/industries/construction')}
            onClick={view.t3}
            onMouseEnter={view.g3}
            onFocus={view.g3}
            aria-label="Construction. Time-consuming estimation, quotation preparation, project documentation and site monitoring."
          >
            <span
              className="hli"
              style={{
                backgroundImage: 'url(/assets/hall-construction.webp)',
                backgroundPosition: '62% 60%',
              }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Construction')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Construction')}</b>
              <span>
                {t(
                  'Time-consuming estimation, quotation preparation, project documentation and site monitoring.',
                )}
              </span>
              <em>
                {t('See Construction')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c4}`}
            href={link('/industries/retail')}
            onClick={view.t4}
            onMouseEnter={view.g4}
            onFocus={view.g4}
            aria-label="Retail. Inventory imbalances, unpredictable demand and delayed customer responses."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-retail.webp)', backgroundPosition: '78% 50%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Retail')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Retail')}</b>
              <span>{t('Inventory imbalances, unpredictable demand and delayed customer responses.')}</span>
              <em>
                {t('See Retail')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c5}`}
            href={link('/industries/real-estate')}
            onClick={view.t5}
            onMouseEnter={view.g5}
            onFocus={view.g5}
            aria-label="Real Estate. Delayed lead responses, repetitive property enquiries and extensive paperwork."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-real-estate.webp)', backgroundPosition: '46% 50%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Real Estate')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Real Estate')}</b>
              <span>
                {t('Delayed lead responses, repetitive property enquiries and extensive paperwork.')}
              </span>
              <em>
                {t('See Real Estate')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c6}`}
            href={link('/industries/manufacturing')}
            onClick={view.t6}
            onMouseEnter={view.g6}
            onFocus={view.g6}
            aria-label="Manufacturing. Equipment downtime, inconsistent quality inspections and production inefficiencies."
          >
            <span
              className="hli"
              style={{
                backgroundImage: 'url(/assets/hall-manufacturing.webp)',
                backgroundPosition: '56% 50%',
              }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Manufacturing')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Manufacturing')}</b>
              <span>
                {t('Equipment downtime, inconsistent quality inspections and production inefficiencies.')}
              </span>
              <em>
                {t('See Manufacturing')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c7}`}
            href={link('/industries/logistics')}
            onClick={view.t7}
            onMouseEnter={view.g7}
            onFocus={view.g7}
            aria-label="Logistics. Manual shipment tracking, inefficient scheduling and delivery delays."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-logistics.webp)', backgroundPosition: '40% 40%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Logistics')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Logistics')}</b>
              <span>{t('Manual shipment tracking, inefficient scheduling and delivery delays.')}</span>
              <em>
                {t('See Logistics')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c8}`}
            href={link('/industries/oil-gas')}
            onClick={view.t8}
            onMouseEnter={view.g8}
            onFocus={view.g8}
            aria-label={
              'Oil & Gas. Equipment reliability, workplace safety and complex operational reporting.'
            }
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-oil-gas.webp)', backgroundPosition: '52% 50%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Oil & Gas')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Oil & Gas')}</b>
              <span>{t('Equipment reliability, workplace safety and complex operational reporting.')}</span>
              <em>
                {t('See Oil & Gas')}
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
              </em>
            </span>
          </a>
          <a
            className={`hls ${view.c9}`}
            href={link('/industries/education')}
            onClick={view.t9}
            onMouseEnter={view.g9}
            onFocus={view.g9}
            aria-label="Education. Repetitive administrative tasks, inconsistent training and limited personalized learning."
          >
            <span
              className="hli"
              style={{ backgroundImage: 'url(/assets/hall-education.webp)', backgroundPosition: '66% 45%' }}
            />
            <span className="hlv" />
            <span className="hln" aria-hidden="true">
              {t('Education')}
            </span>
            <span className="hlo" aria-hidden="true">
              <b>{t('Education')}</b>
              <span>
                {t(
                  'Repetitive administrative tasks, inconsistent training and limited personalized learning.',
                )}
              </span>
              <em>
                {t('See Education')}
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
              </em>
            </span>
          </a>
        </div>
      </div>
    );
  }
}
