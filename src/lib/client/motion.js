/** True when the visitor asked the device for less movement. */
export const calm = () =>
  typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
