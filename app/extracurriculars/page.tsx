import { Hero } from '@/components/Hero'
import { MetricCounter } from '@/components/MetricCounter'
import { EXTRACURRICULARS, SOCIAL_IMPACT } from '@/lib/constants'
import Link from 'next/link'

export default function ExtracurricularsPage() {
  return (
    <>
      <Hero
        title="Social Impact & Extracurriculars"
        subtitle="Community Leadership & Social Initiatives"
        description="Driving change through education, culture, and community building"
        fullHeight={false}
      />

      <section className="py-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Social Impact Overview */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">
              Collective Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card-editorial">
                <div className="text-4xl md:text-5xl font-mono font-bold text-editorial-accent mb-2">
                  {SOCIAL_IMPACT.totalLivesTouched}
                </div>
                <h3 className="text-lg font-semibold text-editorial-text">Lives Touched</h3>
                <p className="text-sm text-editorial-text-secondary mt-2">Across all initiatives and communities</p>
              </div>
              <div className="card-editorial">
                <div className="text-4xl md:text-5xl font-mono font-bold text-editorial-accent mb-2">
                  {SOCIAL_IMPACT.communities}
                </div>
                <h3 className="text-lg font-semibold text-editorial-text">Communities</h3>
                <p className="text-sm text-editorial-text-secondary mt-2">Reached through initiatives</p>
              </div>
              <div className="card-editorial">
                <div className="text-4xl md:text-5xl font-mono font-bold text-editorial-accent mb-2">
                  {SOCIAL_IMPACT.initiatives}
                </div>
                <h3 className="text-lg font-semibold text-editorial-text">Active Initiatives</h3>
                <p className="text-sm text-editorial-text-secondary mt-2">Ongoing and past impact programs</p>
              </div>
            </div>
          </div>

          {/* Initiatives */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Leadership Initiatives
            </h2>

            <div className="space-y-8">
              {EXTRACURRICULARS.map((initiative) => (
                <div key={initiative.id} className="card-editorial">
                  <div className="mb-4">
                    <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">
                      {initiative.title}
                    </h3>
                    <p className="text-sm text-editorial-text-secondary mb-3">
                      <span className="font-semibold">{initiative.role}</span> • {initiative.period}
                    </p>
                    <p className="text-editorial-text-secondary leading-relaxed">
                      {initiative.description}
                    </p>
                  </div>

                  {initiative.metrics && initiative.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-editorial-border/50">
                      {initiative.metrics.map((metric, idx) => (
                        <div key={idx}>
                          <div className="font-mono font-bold text-editorial-accent text-lg md:text-xl">
                            {metric.value}
                          </div>
                          <p className="text-xs font-semibold text-editorial-text mt-1">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">
              Philosophy
            </h2>
            <div className="space-y-4">
              <p className="text-lg text-editorial-text-secondary leading-relaxed">
                Social impact isn't a checkbox—it's a responsibility. Whether founding grassroots initiatives like EDGI or leading cultural organizations at ESSEC, I believe in creating sustainable systems that empower communities long-term.
              </p>
              <p className="text-lg text-editorial-text-secondary leading-relaxed">
                Education is the bedrock of equitable opportunity. Through Connexxion and my pro-bono teaching, I've directly reached 500+ students. Through EDGI, I helped 150+ girls access STEM scholarships. These aren't isolated projects—they're part of a deliberate mission to make quality learning accessible.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/" className="btn btn-secondary">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
