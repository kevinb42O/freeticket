// Category configuration
export const CATEGORIES = {
  sport: { label: 'Sport', icon: '🏟', color: '#3B82F6' },
  music: { label: 'Muziek', icon: '🎵', color: '#A855F7' },
  theater: { label: 'Theater', icon: '🎭', color: '#EC4899' },
  kids: { label: 'Kids', icon: '👨‍👩‍👧‍👦', color: '#22D3EE' },
  other: { label: 'Andere', icon: '🎪', color: '#9CA3AF' },
};

export function getOostendeDate() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(new Date());
}

export function isDemoListing(id) {
  return id.startsWith('demo-');
}

// Format date to Dutch locale
export function formatDate(dateStr) {
  const days = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  const daysShort = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  const months = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const monthsShort = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

  const date = new Date(dateStr + 'T00:00:00');
  const dayName = daysShort[date.getDay()];
  const day = date.getDate();
  const month = monthsShort[date.getMonth()];
  const year = date.getFullYear();

  return `${dayName} ${day} ${month} ${year}`;
}

export function formatDateLong(dateStr) {
  const days = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  const months = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const date = new Date(dateStr + 'T00:00:00');
  return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// Generate a slug from event title
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Default Eedverklaring text
export const DEFAULT_EEDVERKLARING = 'Ik verklaar dat ik dit ticket nodig heb en geen kansen ontneem van anderen.';
