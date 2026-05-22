import Link from 'next/link'

interface ListingCardProps {
  id: string
  name: string
  description: string
  location: string
  category: string
  price: string
  rating: number
  reviews: number
  emoji: string
  accentColor: string
}

export default function ListingCard({
  id,
  name,
  description,
  location,
  category,
  price,
  rating,
  reviews,
  emoji,
  accentColor,
}: ListingCardProps) {
  return (
    <div className="card group cursor-pointer">
      {/* Image placeholder area */}
      <div
        className={`h-44 flex items-center justify-center text-5xl relative overflow-hidden`}
        style={{ background: accentColor }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
        <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">{emoji}</span>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-2.5 py-1 text-xs font-semibold text-ink-700">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-ink-900 leading-tight group-hover:text-amber-600 transition-colors duration-200">
            {name}
          </h3>
          <span className="text-sm font-semibold text-ink-700 whitespace-nowrap">{price}</span>
        </div>

        <p className="text-sm text-ink-500 leading-relaxed mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-ink-400">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-ink-300">
              <path d="M6.5 1C4.567 1 3 2.567 3 4.5c0 2.875 3.5 7.5 3.5 7.5S10 7.375 10 4.5C10 2.567 8.433 1 6.5 1Z" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="6.5" cy="4.5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            {location}
          </div>
          <div className="flex items-center gap-1 text-xs text-ink-500">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="#fbbf24">
              <path d="M6 1l1.5 3 3.3.5-2.4 2.3.6 3.2L6 8.5 3 10l.6-3.2L1.2 4.5l3.3-.5L6 1z" />
            </svg>
            <span className="font-medium">{rating}</span>
            <span className="text-ink-300">({reviews})</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-ink-100">
          <Link
            href={`/booking?id=${id}&name=${encodeURIComponent(name)}`}
            className="btn-primary w-full justify-center text-xs py-2.5"
          >
            Book Now
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7.5 3l3 3.5-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
