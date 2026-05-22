import Link from 'next/link'

interface CategoryCardProps {
  emoji: string
  title: string
  count: number
  description: string
  gradient: string
  href: string
}

export default function CategoryCard({ emoji, title, count, description, gradient, href }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block card p-6 cursor-pointer relative overflow-hidden"
    >
      {/* Gradient blob */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-8 translate-x-8 opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500"
        style={{ background: gradient }}
      />

      <div className="relative z-10">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
          {emoji}
        </div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-xl font-semibold text-ink-900 group-hover:text-amber-600 transition-colors duration-200">
            {title}
          </h3>
          <span className="text-xs font-medium text-ink-400 bg-ink-100 px-2.5 py-1 rounded-full whitespace-nowrap mt-0.5">
            {count} listed
          </span>
        </div>
        <p className="text-sm text-ink-500 leading-relaxed mb-4">{description}</p>
        <div className="flex items-center gap-1.5 text-sm font-medium text-ink-700 group-hover:text-amber-600 transition-colors duration-200">
          Explore
          <svg
            width="14" height="14" viewBox="0 0 14 14" fill="none"
            className="group-hover:translate-x-1 transition-transform duration-200"
          >
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
