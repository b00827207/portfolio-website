'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  cta?: {
    text: string
    href: string
  }
  fullHeight?: boolean
  children?: React.ReactNode
}

export function Hero({
  title,
  subtitle,
  description,
  cta,
  fullHeight = true,
  children,
}: HeroProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className={`${fullHeight ? 'min-h-screen' : 'py-24 md:py-32'} flex items-center justify-center`}>
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="space-y-6 md:space-y-8">
          {/* Title */}
          <h1
            className={`text-h1 font-serif font-bold text-editorial-text leading-tight transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              className={`text-2xl md:text-3xl text-editorial-text-secondary font-medium transition-all duration-1000 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              {subtitle}
            </p>
          )}

          {/* Description */}
          {description && (
            <p
              className={`text-lg md:text-xl text-editorial-text-secondary max-w-2xl leading-relaxed transition-all duration-1000 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              {description}
            </p>
          )}

          {/* CTA Button */}
          {cta && (
            <div
              className={`pt-4 transition-all duration-1000 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <Link href={cta.href} className="btn btn-primary">
                {cta.text}
              </Link>
            </div>
          )}

          {/* Children */}
          {children && (
            <div
              className={`transition-all duration-1000 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
