import { Hero } from '@/components/Hero'
import { EXPERIENCES } from '@/lib/constants'
import Link from 'next/link'

export default function KNRTradersPage() {
  const experience = EXPERIENCES.find(e => e.id === 'knr-traders')!

  return (
    <>
      <Hero
        title="KNR Traders"
        subtitle="Events & Client Relations Associate"
        description={`${experience.period} • ${experience.location}`}
        fullHeight={false}
      />

      <section className="py-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Overview */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">The Organization</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed mb-6">
              {experience.overview}
            </p>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">
              KNR Traders curates India's most exclusive luxury fashion events, bringing together 500+ high-net-worth
              individuals, celebrities, and influencers across 12+ cities annually. The company operates at the intersection of
              luxury retail, events, and brand experiences.
            </p>
          </div>

          {/* Metrics */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">Key Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {experience.metrics.map((metric, i) => (
                <div key={i}>
                  <div className="text-4xl md:text-5xl font-mono font-bold text-editorial-accent mb-2">
                    {metric.value}
                  </div>
                  <h3 className="text-lg font-semibold text-editorial-text mb-2">{metric.label}</h3>
                  {metric.desc && <p className="text-editorial-text-secondary text-sm">{metric.desc}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">Strategic Initiatives</h2>

            <div className="space-y-6">
              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Operations Transformation (70+ Events)
                </h3>
                <p className="text-editorial-text-secondary mb-3">
                  Orchestrated 70+ luxury fashion events flawlessly, coordinating 50+ vendors, 200+ staff members, and 5,000+ attendees.
                </p>
                <ul className="space-y-2 text-sm text-editorial-text-secondary">
                  <li>✓ Achieved 92% operational success rate (zero event cancellations/delays)</li>
                  <li>✓ Managed event budgets ranging from ₹50L to ₹2Cr</li>
                  <li>✓ Systematized event workflows reducing planning time by 40%</li>
                </ul>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Vendor & Relationship Management
                </h3>
                <p className="text-editorial-text-secondary mb-3">
                  Negotiated partnerships with 50+ vendors (hotels, catering, AV, security, logistics), reducing costs by 25%.
                </p>
                <ul className="space-y-2 text-sm text-editorial-text-secondary">
                  <li>✓ Established long-term contracts with premium hotels and venues</li>
                  <li>✓ Created vendor scorecard system for quality and cost tracking</li>
                  <li>✓ Negotiated 15-20% discounts on repeat engagements</li>
                </ul>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Process Automation & Efficiency
                </h3>
                <p className="text-editorial-text-secondary mb-3">
                  Implemented digital workflows for event planning, vendor management, and client communication.
                </p>
                <ul className="space-y-2 text-sm text-editorial-text-secondary">
                  <li>✓ 50% reduction in administrative overhead</li>
                  <li>✓ Automated event checklist and task assignment systems</li>
                  <li>✓ Centralized vendor database and performance tracking</li>
                </ul>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Business Scaling Support
                </h3>
                <p className="text-editorial-text-secondary mb-3">
                  Supported 11x business growth in 18 months and 2x revenue increase through operational excellence.
                </p>
                <ul className="space-y-2 text-sm text-editorial-text-secondary">
                  <li>✓ Scaled from 3 to 12 cities for events</li>
                  <li>✓ Grew attendee base from 500 to 5,000+ per quarter</li>
                  <li>✓ Enabled new revenue streams (sponsorships, exclusive experiences)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Competencies Developed
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {experience.skills.map((skill) => (
                <div
                  key={skill}
                  className="p-4 border border-editorial-border rounded-editorial bg-gradient-editorial hover:border-editorial-accent transition-colors"
                >
                  <p className="font-semibold text-editorial-text text-sm">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Lessons */}
          <div className="mb-16">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">Key Insights</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">1.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Excellence at scale:</strong> Managing 70+ events required
                  systematic processes, redundancy planning, and relentless attention to detail.
                </p>
              </div>

              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">2.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Relationship is currency:</strong> Deep vendor relationships
                  unlocked cost savings, preferential treatment, and scalability.
                </p>
              </div>

              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">3.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Operational leverage:</strong> 50% efficiency gains came from
                  workflow optimization, not from working harder.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/extracurriculars" className="btn btn-secondary">
              Next: Social Impact →
            </Link>
            <Link href="/" className="btn btn-secondary">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
