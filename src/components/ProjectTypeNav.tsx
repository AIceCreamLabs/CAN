'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

const categories = [
  { id: 'architecture', label: 'ARCHITECTURE', subs: ['culture', 'education', 'work', 'hospitality', 'residential', 'infrastructure', 'space', 'sports', 'health'] },
  { id: 'interiors', label: 'INTERIORS', subs: ['education'] },
  { id: 'landscape', label: 'LANDSCAPE', subs: ['civic-spaces', 'parks', 'gardens', 'balconies-terraces'] },
  { id: 'planning', label: 'PLANNING', subs: ['campus', 'city', 'region'] },
  { id: 'products', label: 'PRODUCTS', subs: ['lighting', 'furniture', 'consumer-products', 'mobility', 'installations'] },
];

export function ProjectTypeNav() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const activeCategory = segments[2] as string; // /projects/[category]

  return (
    <nav className="sticky top-[your-header-height] z-20 bg-white/80 backdrop-blur-md border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-4">
        <div className="flex gap-4 mb-6 flex-wrap">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/projects/${cat.id}`}
              className={`relative px-3 py-2 text-lg font-medium transition-all hover:scale-105 ${
                activeCategory === cat.id ? 'font-bold after:content-["■"] after:mr-1 after:text-black after:font-black' : ''
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
        {activeCategory && categories.find((c) => c.id === activeCategory)?.subs && (
          <div className="flex gap-4 flex-wrap pb-4 border-t border-black/5 pt-4">
            {categories.find((c) => c.id === activeCategory)?.subs?.map((sub) => (
              <Link
                key={sub}
                href={`/projects/${activeCategory}/${sub}`}
                className={`relative px-3 py-2 text-base font-medium transition-all hover:scale-105 ${
                  segments[3] === sub ? 'font-bold after:content-["■"] after:mr-1 after:text-black after:font-black' : ''
                }`}
              >
                {sub.replace('-', ' ').toUpperCase()}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
