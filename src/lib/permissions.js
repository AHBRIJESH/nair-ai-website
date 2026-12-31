/** Areas of the admin panel: [id, name, icon, group] */
export const AREAS = [
  ['home', 'Dashboard', 'home', ''],
  ['approve', 'Approvals', 'ok', ''],
  ['sessions', 'Live and sessions', 'live', 'Audience'],
  ['traffic', 'Visitors and traffic', 'chart', 'Audience'],
  ['urls', 'Time on pages', 'clock', 'Audience'],
  ['forms', 'Forms', 'file', 'Audience'],
  ['crm', 'Follow-ups', 'people', 'Sales'],
  ['proposals', 'Proposals', 'doc', 'Sales'],
  ['tools', 'Assessments and savings', 'ok', 'Sales'],
  ['bookings', 'Bookings', 'cal', 'Sales'],
  ['clients', 'Clients', 'brief', 'Business'],
  ['projects', 'Projects', 'list', 'Business'],
  ['invoices', 'Invoices and revenue', 'bill', 'Business'],
  ['pages', 'Website pages', 'page', 'Content'],
  ['journal', 'Journal', 'pen', 'Content'],
  ['events', 'Events', 'star', 'Content'],
  ['media', 'Media library', 'img', 'Content'],
  ['news', 'Newsletter', 'mail', 'Content'],
  ['nair', 'Nair assistant', 'chat', 'Content'],
  ['site', 'Site features', 'plus', 'Content'],
  ['seo', 'Search (SEO)', 'search', 'Content'],
  ['users', 'Users and roles', 'lock', 'System'],
  ['audit', 'Activity log', 'clock', 'System'],
  ['consent', 'Consent records', 'eye', 'System'],
  ['health', 'Site health', 'live', 'System'],
  ['settings', 'Settings', 'gear', 'System'],
];
export const AREA_NAMES = Object.fromEntries(AREAS.map((m) => [m[0], m[1]]));
export const LEVELS = ['No access', 'View', 'Edit', 'Approve and publish'];
/** Builds a permission list from a rule: (area, group) => level */
export const permissionsFrom = (rule) =>
  Object.fromEntries(AREAS.map(([id, , , group]) => [id, rule(id, group)]));
export const defaultRoles = () => [
  {
    id: 'owner',
    n: 'Owner',
    d: 'Full control. This role cannot be limited.',
    p: permissionsFrom(() => 3),
    lock: 1,
  },
  {
    id: 'admin',
    n: 'Administrator',
    d: 'Everything except changing the owner.',
    p: permissionsFrom(() => 3),
  },
  {
    id: 'editor',
    n: 'Content editor',
    d: 'Writes pages, articles and events. Cannot publish.',
    p: permissionsFrom((m, g) => (m === 'home' ? 1 : g === 'Content' ? 2 : 0)),
  },
  {
    id: 'sales',
    n: 'Sales',
    d: 'Works with leads, bookings and proposals.',
    p: permissionsFrom((m, g) =>
      m === 'home' || m === 'sessions' ? 1 : g === 'Sales' ? 2 : m === 'clients' ? 1 : 0,
    ),
  },
  {
    id: 'analyst',
    n: 'Analyst',
    d: 'Reads traffic and reports only.',
    p: permissionsFrom((m, g) => (m === 'home' || g === 'Audience' || m === 'seo' ? 1 : 0)),
  },
];

/** The level a person has in an area: 0 none, 1 view, 2 edit, 3 approve and publish. */
export function levelOf(user, role, area) {
  if (!user || user.st !== 'Active') return 0;
  if (user.role === 'owner') return 3;
  if (user.p && user.p[area] != null) return user.p[area];
  return (role && role.p[area]) || 0;
}
