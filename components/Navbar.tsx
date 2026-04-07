'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { NAV_LINKS } from '@/lib/constants'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-editorial-bg/80 backdrop-blur-md border-b border-editorial-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl font-serif font-bold text-editorial-text">
          MS
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) =>
            link.submenu ? (
              <div key={link.label} className="group relative">
                <button className="text-editorial-text font-medium hover:text-editorial-accent transition-colors">
                  {link.label}
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-editorial-bg border border-editorial-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {link.submenu.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-editorial-text hover:text-editorial-accent hover:bg-gradient-editorial first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-editorial-text font-medium hover:text-editorial-accent link-underline transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-editorial-text"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-editorial-bg border-t border-editorial-border">
          <div className="flex flex-col gap-4 p-6">
            {NAV_LINKS.map((link) =>
              link.submenu ? (
                <div key={link.label} className="space-y-2">
                  <p className="font-medium text-editorial-text">{link.label}</p>
                  <div className="pl-4 space-y-2">
                    {link.submenu.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block text-sm text-editorial-text-secondary hover:text-editorial-accent"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-editorial-text hover:text-editorial-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}

      {/* Scroll Progress Bar */}
      {isScrolled && (
        <div className="absolute bottom-0 left-0 h-0.5 bg-editorial-accent" style={{
          width: `${(typeof window !== 'undefined' && Math.min((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100)) || 0}%`,
          transition: 'width 0.3s ease',
        }} />
      )}
    </nav>
  )
}
