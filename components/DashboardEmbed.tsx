'use client'

import { useState } from 'react'

interface DashboardEmbedProps {
  title: string
  url: string
  description?: string
  height?: number
}

export function DashboardEmbed({ title, url, description, height = 600 }: DashboardEmbedProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false)

  return (
    <div className="space-y-4">
      {description && (
        <p className="text-editorial-text-secondary text-sm md:text-base">{description}</p>
      )}

      <div className="relative bg-editorial-card rounded-editorial border border-editorial-border shadow-editorial overflow-hidden">
        {/* Loading State */}
        {!iframeLoaded && (
          <div className="absolute inset-0 bg-gradient-editorial animate-pulse flex items-center justify-center z-10">
            <p className="text-editorial-text-secondary">Loading dashboard...</p>
          </div>
        )}

        {/* Iframe */}
        <iframe
          src={url}
          title={title}
          className="w-full"
          style={{ height: `${height}px`, border: 'none' }}
          onLoad={() => setIframeLoaded(true)}
          allowFullScreen
        />
      </div>

      {/* CTA Button */}
      <div className="flex justify-center pt-4">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          View Full Dashboard →
        </a>
      </div>
    </div>
  )
}
