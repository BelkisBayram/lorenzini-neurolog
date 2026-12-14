// Simple line icons (stroke = currentColor) so they follow the theme.
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const IconUser = () => <svg {...base}><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" /></svg>
export const IconCalendar = () => <svg {...base}><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
export const IconSession = () => <svg {...base}><rect x="3.5" y="4" width="17" height="13" rx="2.5" /><path d="M6.5 11h2l1.5-3 2 6 1.5-3h4" /><path d="M9 20h6" /></svg>
export const IconWave = () => <svg {...base}><path d="M2.5 12h3l2-5 3 10 3-12 3 9 2-2h3" /></svg>
export const IconDevice = () => <svg {...base}><path d="M5 13a7 7 0 0 1 14 0" /><circle cx="5" cy="15" r="2" /><circle cx="19" cy="15" r="2" /><path d="M12 6v-2" /></svg>
export const IconLock = () => <svg {...base}><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
export const IconSun = () => <svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
export const IconMoon = () => <svg {...base}><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" /></svg>
export const IconPause = () => <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M10 9v6M14 9v6" /></svg>
