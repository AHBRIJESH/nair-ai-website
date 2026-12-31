'use client';

import { useEffect } from 'react';

/** Sends the visitor to the designed error page, which works even when the database does not answer. */
export default function PageError({ error, reset }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main
      className="pg"
      style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', textAlign: 'center' }}
    >
      <div className="w">
        <h1 className="h2">This page did not load</h1>
        <p className="lead" style={{ margin: '14px 0 24px' }}>
          Something went wrong on our side. Please try once more.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn red" onClick={reset}>
            Try again
          </button>
          <a className="btn line" href="/">
            Go to the home page
          </a>
        </div>
      </div>
    </main>
  );
}
