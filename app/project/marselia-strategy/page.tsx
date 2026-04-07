import { Hero } from '@/components/Hero'
import { DashboardEmbed } from '@/components/DashboardEmbed'
import { PROJECTS } from '@/lib/constants'
import Link from 'next/link'

export default function MarseliaStrategyPage() {
  const project = PROJECTS.find(p => p.id === 'marselia-strategy')!

  return (
    <>
      <Hero
        title={project.title}
        subtitle={project.subtitle}
        description={project.category}
        fullHeight={false}
      />

      <section className="py-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Project Overview */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Project Brief</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">{project.overview}</p>
          </div>

          {/* The Approach */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Strategic Approach</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">{project.approach}</p>
          </div>

          {/* Key Metrics */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">Key Metrics & Findings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {project.metrics.map((metric, i) => (
                <div key={i} className="card-editorial">
                  <div className="text-3xl md:text-4xl font-mono font-bold text-editorial-accent mb-2">
                    {metric.value}
                  </div>
                  <h3 className="text-sm font-semibold text-editorial-text">{metric.label}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Dashboard */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Interactive Analysis Dashboard
            </h2>
            {project.dashboardUrl && (
              <DashboardEmbed
                title={project.title}
                url={project.dashboardUrl}
                description="Explore the full M&A analysis, financial models, candidate screening, and valuation scenarios below."
                height={700}
              />
            )}
          </div>

          {/* The 4C Synergy Framework */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              4C Synergy Framework
            </h2>
            <p className="text-lg text-editorial-text-secondary mb-8">
              We developed a proprietary framework to systematically evaluate M&A synergies across four dimensions:
            </p>

            <div className="space-y-4">
              {[
                {
                  title: 'Costs',
                  desc: 'Cost reduction through elimination of duplicate functions, procurement optimization, and economies of scale.',
                },
                {
                  title: 'Commonalities',
                  desc: 'Shared infrastructure, distribution channels, supplier relationships, and operational processes.',
                },
                {
                  title: 'Capabilities',
                  desc: 'Technical expertise transfer, talent consolidation, R&D synergies, and operational excellence practices.',
                },
                {
                  title: 'Complementarities',
                  desc: 'Complementary products, market access, customer cross-selling opportunities, and geographic expansion.',
                },
              ].map((item, i) => (
                <div key={i} className="card-editorial">
                  <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">{item.title}</h3>
                  <p className="text-editorial-text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Results & Recommendations */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Key Findings</h2>
            <div className="space-y-4">
              <p className="text-editorial-text-secondary text-lg leading-relaxed">
                Our analysis identified 14 qualified acquisition candidates from an initial universe of 60+ chemical companies.
                Modeling three acquisition scenarios (Bear/Base/Bull), we estimated annual synergies ranging from €14.05M (Base case)
                with a 33.7-month payback period.
              </p>
              <p className="text-editorial-text-secondary text-lg leading-relaxed">
                Critical finding: €8.86M of margin leakage was diagnosed in the supply chain, providing significant cost reduction
                opportunities post-acquisition through consolidation and operational efficiency.
              </p>
            </div>
          </div>

          {/* Team & Credits */}
          <div className="mb-16">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-4">Team</h2>
            <p className="text-editorial-text-secondary">{project.team}</p>
          </div>

          {/* Skills */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Skills Demonstrated</h2>
            <div className="flex flex-wrap gap-3">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gradient-editorial border border-editorial-border rounded-editorial text-editorial-text font-semibold text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/project/comtesse-du-barry" className="btn btn-secondary">
              Next Project →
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
