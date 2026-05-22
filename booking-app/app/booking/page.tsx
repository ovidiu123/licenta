'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function BookingForm() {
  const searchParams = useSearchParams()
  const name = searchParams.get('name') || 'The Resonants'

  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    eventType: '',
    date: '',
    time: '',
    duration: '2',
    guests: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-20 px-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="17" stroke="#34d399" strokeWidth="2" />
            <path d="M10 18l6 6 10-10" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-3xl font-bold text-ink-900 mb-3">Booking Confirmed!</h2>
        <p className="text-ink-500 mb-2">
          Your booking request for <strong className="text-ink-800">{name}</strong> has been sent.
        </p>
        <p className="text-ink-400 text-sm mb-8">You&apos;ll receive a confirmation email within 15 minutes. The artist will review and confirm your booking shortly.</p>
        <div className="bg-ink-50 rounded-3xl p-5 text-left mb-8 space-y-3">
          {form.date && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-400">Date</span>
              <span className="font-medium text-ink-700">{new Date(form.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          )}
          {form.time && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-400">Time</span>
              <span className="font-medium text-ink-700">{form.time}</span>
            </div>
          )}
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink-400">Duration</span>
            <span className="font-medium text-ink-700">{form.duration} hours</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/listings" className="btn-primary">
            Browse more services
          </Link>
          <button onClick={() => setSubmitted(false)} className="btn-secondary">
            Make another booking
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      {/* Header */}
      <div className="mb-10">
        <Link href="/listings" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-6">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M10 7H4M6 4L3 7l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to listings
        </Link>
        <div className="section-tag">Booking form</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-ink-900 mb-3">
          Book {name}
        </h1>
        <p className="text-ink-500 text-lg">Fill in your event details below. You won&apos;t be charged until the artist confirms.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event details */}
          <div className="bg-white rounded-3xl shadow-card p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-5 flex items-center gap-2">
              <span className="w-7 h-7 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center text-sm font-bold">1</span>
              Event details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Event type</label>
                <select name="eventType" value={form.eventType} onChange={handleChange} className="input-field">
                  <option value="">Select event type</option>
                  <option>Wedding ceremony</option>
                  <option>Wedding reception</option>
                  <option>Corporate event</option>
                  <option>Private party</option>
                  <option>Gala dinner</option>
                  <option>Birthday celebration</option>
                  <option>Cultural event</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Event date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Start time</label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Duration</label>
                <select name="duration" value={form.duration} onChange={handleChange} className="input-field">
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4 hours</option>
                  <option value="5">5 hours</option>
                  <option value="6">6 hours</option>
                  <option value="8">Full day (8 hours)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Expected guests</label>
                <input
                  type="number"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="e.g. 80"
                  min="1"
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Contact details */}
          <div className="bg-white rounded-3xl shadow-card p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-5 flex items-center gap-2">
              <span className="w-7 h-7 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center text-sm font-bold">2</span>
              Your details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Full name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Phone number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+373 ..."
                  className="input-field"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-ink-700 mb-1.5">
                  Additional notes <span className="text-ink-300 font-normal">(optional)</span>
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Describe your event, special requests, or questions for the artist..."
                  rows={4}
                  className="input-field resize-none"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="btn-accent w-full justify-center text-base py-4"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Confirm Booking Request
          </button>
          <p className="text-center text-xs text-ink-400">
            No payment required now. You&apos;ll be contacted to confirm details before any charge.
          </p>
        </div>

        {/* Sidebar summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl shadow-card p-6 sticky top-24">
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-ink-100">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl">🎸</div>
              <div>
                <div className="font-display text-base font-semibold text-ink-900">{name}</div>
                <div className="text-xs text-ink-400 flex items-center gap-1 mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="4" r="2" stroke="#9a9080" strokeWidth="1" />
                    <path d="M1.5 9c0-1.9 1.6-3.5 3.5-3.5S8.5 7.1 8.5 9" stroke="#9a9080" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                  Chișinău, MD
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Base rate</span>
                <span className="text-ink-700 font-medium">€280</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Duration ({form.duration}h)</span>
                <span className="text-ink-700 font-medium">×{form.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-500">Service fee</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-ink-100 pt-3 flex items-center justify-between">
                <span className="font-semibold text-ink-800">Estimated total</span>
                <span className="font-bold text-ink-900 text-base">€{280 * parseInt(form.duration || '1')}</span>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {['Instant booking confirmation', 'Free cancellation (48h before)', 'Artist-verified profile', 'Secure payment'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-ink-500">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <circle cx="6.5" cy="6.5" r="5.5" fill="#f0fdf4" stroke="#34d399" strokeWidth="1" />
                    <path d="M4 6.5l2 2 3-3" stroke="#34d399" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </div>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-ink-100 flex items-center gap-2">
              <div className="flex">
                {['MT', 'LF', 'PN'].map((a, i) => (
                  <div
                    key={a}
                    className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold text-white"
                    style={{ marginLeft: i > 0 ? '-8px' : '0', background: ['#fbbf24', '#a78bfa', '#34d399'][i] }}
                  >
                    {a}
                  </div>
                ))}
              </div>
              <p className="text-xs text-ink-400">
                <span className="font-medium text-ink-700">48 people</span> booked this month
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="pt-40 text-center text-ink-400">Loading...</div>}>
      <BookingForm />
    </Suspense>
  )
}
