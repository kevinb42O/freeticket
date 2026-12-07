const EVENT_IMAGE_RULES = [
  { terms: ['club brugge'], image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['anderlecht'], image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['basketbal', 'coretec oostende', 'kortrijk spurs'], image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['jazz'], image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['comedy'], image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['de vuurtorenwachter'], image: 'https://images.unsplash.com/photo-1745739561702-c1877b069b7e?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['kapitein kansen', 'kindertheater'], image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['beach volleyball', 'beachvolleybal'], image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['philharmonisch', 'klassiek concert'], image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1800&q=88' },
  { terms: ['stormvogels', 'theater aan zee'], image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1800&q=88' },
];

const CATEGORY_FALLBACKS = {
  sport: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1800&q=88',
  music: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1800&q=88',
  theater: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1800&q=88',
  kids: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1800&q=88',
  other: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=88',
};

export function getEventImage(event) {
  if (event?.imageUrl) return event.imageUrl;
  if (event?.image) return event.image;
  if (event?.id?.startsWith('demo-programma-')) return `/images/events/${event.id}.webp`;
  const title = event?.eventTitle?.toLowerCase() || '';
  const rule = EVENT_IMAGE_RULES.find(({ terms }) => terms.some((term) => title.includes(term)));
  return rule?.image || CATEGORY_FALLBACKS[event?.category] || CATEGORY_FALLBACKS.other;
}
