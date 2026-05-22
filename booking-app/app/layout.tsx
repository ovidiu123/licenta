import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ArtBook — Book Local Artists & Event Spaces',
  description: 'Discover and book musicians, event venues, and creative studios near you.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-ink-50 font-body text-ink-800 antialiased">
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-ink-100 mt-24 py-12 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-display text-xl text-ink-800">ArtBook</span>
            <p className="text-sm text-ink-400">© 2026 ArtBook. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-ink-400">
              <a href="#" className="hover:text-ink-700 transition-colors">Privacy</a>
              <a href="#" className="hover:text-ink-700 transition-colors">Terms</a>
              <a href="#" className="hover:text-ink-700 transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
