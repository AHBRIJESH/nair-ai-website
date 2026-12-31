'use client';

import { useSite } from './SiteProvider';

/** Team profiles switched on under Site features in the admin panel. */
export default function TeamMembers() {
  const people = useSite().data.people || [];
  if (!people.length) return null;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
        gap: '34px',
        marginTop: '54px',
      }}
    >
      {people.map((person) => (
        <div key={person.id}>
          {person.img ? (
            <img
              src={person.img}
              alt={person.n}
              style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '22px' }}
            />
          ) : null}
          <h3 className="h3" style={{ marginTop: '14px' }}>
            {person.n}
          </h3>
          <p style={{ fontWeight: 600, color: '#C40511' }}>{person.r}</p>
          <p style={{ color: '#3B4A66', marginTop: '6px' }}>{person.d}</p>
        </div>
      ))}
    </div>
  );
}
