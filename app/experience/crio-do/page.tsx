import { Hero } from '@/components/Hero'
import { MetricCounter } from '@/components/MetricCounter'
import { EXPERIENCES } from '@/lib/constants'
import Link from 'next/link'

export default function CrioDoPage() {
  const experience = EXPERIENCES.find(e => e.id === 'crio-do')!

  return (
    <>
      <Hero
        title="Crio.Do"
        subtitle="Business Development Associate"
        description={`${experience.period} • ${experience.location}`}
        fullHeight={false}
      />

      <section className="py-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Overview */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">
              The Role
            </h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed mb-6">
              {experience.overview}
            </p>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">
              Crio.Do is India's leading learning-by-doing platform for tech talent, serving thousands of developers
              and working with tier-1 companies (Google, Amazon, Microsoft, Goldman Sachs) as hiring partners.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">
              Impact Metrics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {experience.metrics.map((metric, i) => (
                <div key={i}>
                  <div className="text-4xl md:text-5xl font-mono font-bold text-editorial-accent mb-2">
                    {metric.value}
                  </div>
                  <h3 className="text-lg font-semibold text-editorial-text mb-2">
                    {metric.label}
                  </h3>
                  {metric.desc && (
                    <p className="text-editorial-text-secondary text-sm">{metric.desc}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Key Achievements */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Key Achievements
            </h2>

            <div className="space-y-6">
              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Enterprise Sales Expansion
                </h3>
                <p className="text-editorial-text-secondary">
                  Identified and penetrated 20+ enterprise segments, building deep relationships with CTOs and talent acquisition leaders
                  at Tier-1 tech companies. Negotiated multi-year contracts worth ₹2.1M annually.
                </p>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Sales Process Optimization
                </h3>
                <p className="text-editorial-text-secondary">
                  Reduced sales cycle from 11.6 days to 9.2 days through systematic pipeline management and deal acceleration techniques.
                  Achieved 28.6% conversion rate, 12% above team average.
                </p>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Regional Performance Leadership
                </h3>
                <p className="text-editorial-text-secondary">
                  Generated ₹6.2M in revenue over 6 months, representing 20.3% of quarterly regional topline.
                  Conducted 124+ high-impact product demonstrations.
                </p>
              </div>

              <div className="card-editorial">
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-3">
                  Strategic Market Insights
                </h3>
                <p className="text-editorial-text-secondary">
                  Developed competitive intelligence reports, market sizing analyses, and customer segmentation frameworks
                  that informed product roadmap and go-to-market strategy.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Developed */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Skills & Competencies Developed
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

          {/* Lessons Learned */}
          <div className="mb-16">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Key Learnings
            </h2>

            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">1.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Enterprise sales is relationship-driven:</strong> Success comes from understanding stakeholder
                  priorities, building trust over multiple touchpoints, and positioning solutions around business outcomes.
                </p>
              </div>

              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">2.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Data-driven decision-making:</strong> Pipeline analysis, win-loss reviews, and competitive
                  win rates informed every strategy adjustment.
                </p>
              </div>

              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">3.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Execution at scale:</strong> Managing 124+ product demonstrations required systematic workflows,
                  deep product knowledge, and ruthless prioritization.
                </p>
              </div>

              <div className="flex gap-4">
                <span className="text-editorial-accent text-2xl font-bold flex-shrink-0">4.</span>
                <p className="text-editorial-text-secondary text-lg">
                  <strong className="text-editorial-text">Cross-functional collaboration:</strong> Success required alignment with product, customer success,
                  and executive leadership on strategy, positioning, and pricing.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/experience/knr-traders" className="btn btn-secondary">
              Next: KNR Traders →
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
