'use client';

import { useRouter } from 'next/navigation';
import { Grid2X2, Music2, Shapes, Sparkles, Trophy, UsersRound } from 'lucide-react';
import { CATEGORIES } from '@/lib/utils';

export default function EventFilters({ activeCategory, counts, totalCount }) {
  const router = useRouter();
  const categoryIcons = {
    sport: Trophy,
    music: Music2,
    theater: Sparkles,
    kids: UsersRound,
    other: Shapes,
  };

  const handleFilter = (cat) => {
    if (cat === 'all' || cat === activeCategory) {
      router.push('/evenementen');
    } else {
      router.push(`/evenementen?cat=${cat}`);
    }
  };

  return (
    <nav className="events-filter-chips" aria-label="Filter evenementen op categorie">
      <a
        href="#"
        className={!activeCategory || activeCategory === 'all' ? 'active' : ''}
        onClick={(e) => { e.preventDefault(); handleFilter('all'); }}
      >
        <Grid2X2 size={16} /> <span>Alle</span>
      </a>
      {Object.entries(CATEGORIES).map(([key, cat]) => {
        const CategoryIcon = categoryIcons[key];
        return (
          <a
            href={`/evenementen?cat=${key}`}
            key={key}
            className={activeCategory === key ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); handleFilter(key); }}
          >
            <CategoryIcon size={16} /> <span>{cat.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
