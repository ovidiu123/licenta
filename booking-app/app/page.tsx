import Link from 'next/link'
import CategoryCard from '@/components/CategoryCard'

const categories = [
  {
    emoji: '🎸',
    title: 'Music Bands',
    count: 142,
    description: 'Live bands and solo musicians for weddings, corporate events, and private parties.',
    gradient: 'radial-gradient(circle, #fbbf24, #f59e0b)',
    href: '/listings?category=music',
  },
  {
    emoji: '🏛️',
    title: 'Event Venues',
    count: 87,
    description: 'Unique spaces from intimate galleries to grand halls — every occasion covered.',
    gradient: 'radial-gradient(circle, #a78bfa, #7c3aed)',
    href: '/listings?category=venues',
  },
  {
    emoji: '🎙️',
    title: 'Studios',
    count: 56,
    description: 'Recording studios, photography suites, and rehearsal spaces by the hour.',
    gradient: 'radial-gradient(circle, #34d399, #059669)',
    href: '/listings?category=studios',
  },
]

const stats = [
  { value: '2,400+', label: 'Artists listed' },
  { value: '18K', label: 'Bookings made' },
  { value: '94%', label: 'Satisfaction rate' },
  { value: '120+', label: 'Cities covered' },
]

const testimonials = [
  {
    quote: "Found the perfect jazz trio for our anniversary dinner in under 20 minutes.",
    name: "Mia Thorne",
    role: "Event Planner",
    avatar: "MT",
    color: "#fbbf24",
  },
  {
    quote: "Booked a rooftop venue and a photographer on the same afternoon. Seamless.",
    name: "Lucas Ferreira",
    role: "Startup Founder",
    avatar: "LF",
    color: "#a78bfa",
  },
  {
    quote: "Our band gets 4–5 new bookings a month just through ArtBook. Worth every penny.",
    name: "Priya Nair",
    role: "Musician",
    avatar: "PN",
    color: "#34d399",
  },
]

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 noise-bg">
        {/* Background */}
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(145deg, #f5f4f2 0%, #ead9cc 60%, #f5f4f2 100%)' }}
        />
        {/* Decorative blobs */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-clay-300/20 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className="section-tag animate-fade-up opacity-anim">
              ✦ Now in 120+ cities
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-7xl font-bold text-ink-900 leading-[1.05] mb-6 text-balance animate-fade-up opacity-anim animate-delay-100">
              Book Local Artists
              <span className="relative inline-block mx-3">
                <span className="relative z-10">&amp;</span>
              </span>
              <br />
              <span className="text-amber-600">Event Spaces</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-ink-500 leading-relaxed mb-10 max-w-xl text-balance animate-fade-up opacity-anim animate-delay-200">
              Discover talented musicians, unique venues, and creative studios — then book them instantly, all in one place.
            </p>

            {/* CTA group */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up opacity-anim animate-delay-300">
              <Link href="/listings" className="btn-accent text-base px-8 py-4">
                Explore Services
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/listing" className="btn-secondary text-base px-8 py-4">
                List Your Service
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-10 animate-fade-up opacity-anim animate-delay-400">
              {['No booking fees', 'Instant confirmation', 'Cancel anytime'].map((b) => (
                <div key={b} className="flex items-center gap-1.5 text-sm text-ink-500">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" stroke="#34d399" strokeWidth="1.5" />
                    <path d="M4.5 7l2 2 3-3" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating card decoration */}
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 animate-fade-in opacity-anim animate-delay-500">
          <div className="card p-5 w-64 rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-2xl flex items-center justify-center text-xl">🎸</div>
              <div>
                <div className="text-sm font-semibold text-ink-800">The Resonants</div>
                <div className="text-xs text-ink-400">Jazz Quartet</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-ink-400 mb-3">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <circle cx="5.5" cy="4" r="2.5" stroke="#9a9080" strokeWidth="1.1" />
                <path d="M1.5 10c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#9a9080" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
              Chișinău, MD
            </div>
            <div className="bg-amber-50 rounded-xl p-2.5 text-center">
              <span className="text-xs font-semibold text-amber-700">From €280 / event</span>
            </div>
          </div>
          <div className="card p-4 w-52 -rotate-2 hover:rotate-0 transition-transform duration-500 mt-3 ml-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-100 rounded-xl flex items-center justify-center text-sm">🏛️</div>
              <div>
                <div className="text-xs font-semibold text-ink-800">Garden Pavilion</div>
                <div className="text-xs text-ink-400">Up to 200 guests</div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-0.5 text-xs">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="#fbbf24">
                  <path d="M5 1l1.2 2.5 2.7.4-2 1.9.5 2.7L5 7.2 2.6 8.5 3.1 5.8 1.1 3.9l2.7-.4L5 1z" />
                </svg>
                <span className="font-medium text-ink-700">4.9</span>
              </span>
              <span className="text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">Available today</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-ink-100 bg-white py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-ink-100">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center px-6">
                <div className="font-display text-3xl font-bold text-ink-900 mb-1">{value}</div>
                <div className="text-sm text-ink-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <div className="section-tag">Browse by Category</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 mb-4 text-balance">
            Everything you need,<br />in one platform
          </h2>
          <p className="text-ink-500 text-lg max-w-xl mx-auto text-balance">
            From intimate gatherings to large-scale productions, we have the talent and spaces to make it happen.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} {...cat} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full mb-4">
              How it works
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Three steps to your event</h2>
            <p className="text-ink-400 text-lg max-w-xl mx-auto">No phone calls. No paperwork. Just instant bookings.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Search & Filter', desc: 'Browse hundreds of verified artists and spaces near you. Filter by date, budget, and style.' },
              { step: '02', title: 'Book Instantly', desc: 'Select your slot, fill in the details, and confirm in under 2 minutes. No waiting for approval.' },
              { step: '03', title: 'Enjoy your event', desc: 'Show up on the day. Our team handles everything — reminders, logistics, and support.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative p-6 rounded-3xl border border-white/10 hover:border-amber-400/30 hover:bg-white/5 transition-all duration-300 group">
                <div className="font-display text-5xl font-bold text-white/10 group-hover:text-amber-400/20 transition-colors duration-300 mb-4">
                  {step}
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">{title}</h3>
                <p className="text-ink-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <div className="section-tag">What people say</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 text-balance">
            Loved by planners &amp; artists
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map(({ quote, name, role, avatar, color }) => (
            <div key={name} className="card p-6 flex flex-col gap-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#fbbf24">
                    <path d="M7 1l1.8 3.6 4 .6-2.9 2.8.7 3.9L7 10l-3.6 1.9.7-3.9L1.2 5.2l4-.6L7 1z" />
                  </svg>
                ))}
              </div>
              <p className="text-ink-600 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-ink-100">
                <div
                  className="w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: color }}
                >
                  {avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-800">{name}</div>
                  <div className="text-xs text-ink-400">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="rounded-4xl p-10 md:p-16 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a1510 0%, #2e2820 100%)' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
              Ready to make your event unforgettable?
            </h2>
            <p className="text-ink-300 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of event planners who trust ArtBook to find the perfect talent and spaces.
            </p>
            <Link href="/listings" className="btn-accent text-base px-8 py-4 inline-flex">
              Start Exploring
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
