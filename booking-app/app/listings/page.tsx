import ListingCard from '@/components/ListingCard'

const listings = [
  {
    id: 'resonants',
    name: 'The Resonants',
    description: 'Jazz quartet specializing in sophisticated background music for weddings, corporate dinners, and private events.',
    location: 'Chișinău, MD',
    category: 'Music Band',
    price: 'From €280',
    rating: 4.9,
    reviews: 48,
    emoji: '🎸',
    accentColor: 'linear-gradient(135deg, #fef3c7, #fde68a)',
  },
  {
    id: 'garden-pavilion',
    name: 'Garden Pavilion',
    description: 'Stunning outdoor venue with a glass-roofed terrace, lush garden, and a private bar. Up to 200 guests.',
    location: 'Strășeni, MD',
    category: 'Event Venue',
    price: 'From €850',
    rating: 5.0,
    reviews: 31,
    emoji: '🏛️',
    accentColor: 'linear-gradient(135deg, #ede9fe, #c4b5fd)',
  },
  {
    id: 'luna-studio',
    name: 'Luna Recording Studio',
    description: 'Fully-equipped recording suite with Neve console, isolation booth, and in-house mixing engineer. Hourly or daily rates.',
    location: 'Chișinău, MD',
    category: 'Studio',
    price: 'From €60/hr',
    rating: 4.8,
    reviews: 92,
    emoji: '🎙️',
    accentColor: 'linear-gradient(135deg, #d1fae5, #6ee7b7)',
  },
  {
    id: 'ariana-brass',
    name: 'Ariana Brass Ensemble',
    description: 'Five-piece brass ensemble with classical and contemporary repertoire. Ceremonies, galas, and cultural events.',
    location: 'Bălți, MD',
    category: 'Music Band',
    price: 'From €350',
    rating: 4.7,
    reviews: 26,
    emoji: '🎺',
    accentColor: 'linear-gradient(135deg, #fee2e2, #fca5a5)',
  },
  {
    id: 'loft-108',
    name: 'Loft 108',
    description: 'Industrial-chic loft space with exposed brick, adjustable lighting, and a rooftop terrace. Ideal for launches and photo shoots.',
    location: 'Chișinău, MD',
    category: 'Event Venue',
    price: 'From €420',
    rating: 4.9,
    reviews: 57,
    emoji: '🏗️',
    accentColor: 'linear-gradient(135deg, #e0f2fe, #7dd3fc)',
  },
  {
    id: 'pixel-photo',
    name: 'Pixel Photo Studio',
    description: 'White-cyclorama photography studio with 3 interchangeable sets, pro lighting, and backdrop library. Includes dressing room.',
    location: 'Chișinău, MD',
    category: 'Studio',
    price: 'From €45/hr',
    rating: 4.6,
    reviews: 73,
    emoji: '📷',
    accentColor: 'linear-gradient(135deg, #fdf4ff, #e879f9)',
  },
  {
    id: 'oak-duo',
    name: 'Oak & Ember Duo',
    description: 'Acoustic folk duo bringing warm, intimate sounds to dinner parties, private events, and winery evenings.',
    location: 'Cricova, MD',
    category: 'Music Band',
    price: 'From €180',
    rating: 4.8,
    reviews: 19,
    emoji: '🎻',
    accentColor: 'linear-gradient(135deg, #fff7ed, #fed7aa)',
  },
  {
    id: 'citadel-hall',
    name: 'The Citadel Hall',
    description: 'Grand ballroom with 600-guest capacity, chandeliers, a professional catering kitchen, and full AV setup included.',
    location: 'Orheiul Vechi, MD',
    category: 'Event Venue',
    price: 'From €2,200',
    rating: 4.9,
    reviews: 88,
    emoji: '🏰',
    accentColor: 'linear-gradient(135deg, #f1f5f9, #cbd5e1)',
  },
  {
    id: 'waveform',
    name: 'Waveform Rehearsal Space',
    description: 'Soundproofed rehearsal rooms with backline gear, PA systems, and free parking. Ideal for bands and solo artists.',
    location: 'Chișinău, MD',
    category: 'Studio',
    price: 'From €20/hr',
    rating: 4.5,
    reviews: 134,
    emoji: '🎚️',
    accentColor: 'linear-gradient(135deg, #ecfdf5, #6ee7b7)',
  },
]

const categories = ['All', 'Music Band', 'Event Venue', 'Studio']

export default function ListingsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      {/* Header */}
      <div className="mb-10">
        <div className="section-tag">285 listings available</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink-900 mb-3 text-balance">
              Browse all services
            </h1>
            <p className="text-ink-500 text-lg max-w-lg text-balance">
              Verified artists and spaces, ready to book today.
            </p>
          </div>
          {/* Search bar */}
          <div className="relative flex-shrink-0 w-full md:w-72">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300"
              width="16" height="16" viewBox="0 0 16 16" fill="none"
            >
              <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search artists, venues..."
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat, i) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-2xl text-sm font-medium border transition-all duration-200 ${
              i === 0
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-white text-ink-600 border-ink-200 hover:border-ink-400 hover:text-ink-900'
            }`}
          >
            {cat}
          </button>
        ))}
        <div className="ml-auto hidden md:flex items-center gap-2">
          <span className="text-sm text-ink-400">Sort by:</span>
          <select className="input-field w-auto py-2 text-sm">
            <option>Most popular</option>
            <option>Price: Low to high</option>
            <option>Highest rated</option>
            <option>Newest</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {listings.map((listing) => (
          <ListingCard key={listing.id} {...listing} />
        ))}
      </div>

      {/* Load more */}
      <div className="mt-12 text-center">
        <button className="btn-secondary px-8 py-3">
          Load more listings
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 3v8M3 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
