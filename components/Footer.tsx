'use client'

import Link from 'next/link'
import { CONTACT } from '@/lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-editorial-bg-dark text-editorial-bg border-t border-editorial-border">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 pb-12 border-b border-editorial-border/20">
          {/* About */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Musharraf Shaik</h3>
            <p className="text-editorial-bg/70 text-sm leading-relaxed">
              Business strategist & analyst. ESSEC MiM candidate positioning disruptive growth through data-driven strategy & meticulous execution.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-editorial-bg/70 hover:text-editorial-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/education" className="text-editorial-bg/70 hover:text-editorial-accent transition-colors">
                  Education
                </Link>
              </li>
              <li>
                <Link href="/extracurriculars" className="text-editorial-bg/70 hover:text-editorial-accent transition-colors">
                  Impact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-editorial-bg/70 hover:text-editorial-accent transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-editorial-bg/70 hover:text-editorial-accent transition-colors"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-editorial-bg/70 hover:text-editorial-accent transition-colors"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-editorial-bg/50 gap-4">
          <p>© {currentYear} Musharraf Shaik. All rights reserved.</p>
          <p>Crafted with intention. Designed for impact.</p>
        </div>
      </div>
    </footer>
  )
}
