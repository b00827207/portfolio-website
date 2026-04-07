'use client'

import Link from 'next/link'
import { ReactNode } from 'react'

interface ProjectCardProps {
  title: string
  subtitle?: string
  description: string
  href: string
  metrics?: Array<{ value: string; label: string }>
  tags?: string[]
  featured?: boolean
  children?: ReactNode
}

export function ProjectCard({
  title,
  subtitle,
  description,
  href,
  metrics,
  tags,
  featured = false,
}: ProjectCardProps) {
  return (
    <Link href={href}>
      <div
        className={`card-editorial group cursor-pointer h-full flex flex-col transition-all duration-300 ${
          featured ? 'md:col-span-2 border-editorial-accent/30' : ''
        }`}
      >
        {/* Header */}
        <div className="mb-4 pb-4 border-b border-editorial-border">
          <h3 className="text-h4 font-serif font-bold text-editorial-text group-hover:text-editorial-accent transition-colors">
            {title}
          </h3>
          {subtitle && <p className="text-sm text-editorial-text-secondary mt-1">{subtitle}</p>}
        </div>

        {/* Description */}
        <p className="text-editorial-text-secondary text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Metrics (if provided) */}
        {metrics && metrics.length > 0 && (
          <div className="mb-6 pb-6 border-t border-editorial-border pt-4">
            <div className="grid grid-cols-2 gap-3">
              {metrics.slice(0, 4).map((metric, i) => (
                <div key={i}>
                  <div className="font-mono font-bold text-editorial-accent text-sm">
                    {metric.value}
                  </div>
                  <div className="text-xs text-editorial-text-secondary">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-gradient-editorial text-editorial-text-secondary rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="flex items-center gap-2 text-editorial-accent font-semibold text-sm group-hover:gap-4 transition-all">
          Explore Project <span>→</span>
        </div>
      </div>
    </Link>
  )
}
