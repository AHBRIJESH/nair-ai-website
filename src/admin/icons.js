/* Line icons and the logo. */

const ICONS = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  live: 'M12 12h.01M8.500 15.500a5 5 0 0 1 0-7M15.500 8.500a5 5 0 0 1 0 7M5.500 18.500a9 9 0 0 1 0-13M18.500 5.500a9 9 0 0 1 0 13',
  chart: 'M4 19h16M7 16v-5M12 16V6M17 16v-8',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2',
  people:
    'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500a6.500 6.500 0 0 1 3.500 5.500',
  doc: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  brief: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  page: 'M4 5h16v14H4zM4 9h16M9 9v10',
  pen: 'M4 20l1-4L16.500 4.500l3 3L8 19zM14 7l3 3',
  star: 'M12 4l2.300 5 5.200.600-3.900 3.600 1.100 5.300L12 15.800 7.300 18.500l1.100-5.300L4.500 9.600 9.700 9z',
  img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.01',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  chat: 'M4 5h16v11H11l-4 4v-4H4z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l1.500 2h-15zM10 21h4',
  plus: 'M12 5v14M5 12h14',
  x: 'M6 6l12 12M18 6L6 18',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  up: 'M12 19V6M6 11l6-6 6 6',
  ok: 'M4 12.500l5.500 5.500L20 7',
  play: 'M7 4l13 8-13 8z',
  pause: 'M7 5h3v14H7zM14 5h3v14h-3z',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  file: 'M12 4v11M7 11l5 5 5-5M4 20h16',
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  phone: 'M8 3h8v18H8zM11 18h2',
  desk: 'M3 5h18v11H3zM9 20h6M12 16v4',
  out: 'M14 4H5v16h9M10 12h10M17 8l4 4-4 4',
};

export const icon = (n, s = 20) =>
  `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ICONS.doc}"/></svg>`;
export const LOGO =
  '<svg width="150" height="31.8" viewBox="0 0 94.4 20" role="img" aria-label="NAIR.AI"><path fill="#0D2A6B" d="M0 20V0h4.2l7.6 12.5V0H16v20h-4.2L4.2 7.5V20zM39.4 0h4.2v20h-4.2z"></path><path fill="#0D2A6B" fill-rule="evenodd" d="M46 20V0h9.2a6.1 6.1 0 0 1 2.3 11.8L61.6 20h-4.7l-3.6-7.6h-3.1V20zM50.2 3.9v4.8h4.7a2.4 2.4 0 0 0 0-4.8z"></path><path fill="#E3101E" d="M18 20L25.5 0h4.2l7.5 20h-4.4L27.6 5.6 22.4 20zM63.4 15.8h4.2V20h-4.2zM69 20L76.5 0h4.2l7.5 20h-4.4L78.6 5.6 73.4 20zM90.2 0h4.2v20h-4.2z"></path></svg>';
