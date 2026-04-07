import { Hero } from '@/components/Hero'
import { DashboardEmbed } from '@/components/DashboardEmbed'
import { PROJECTS } from '@/lib/constants'
import Link from 'next/link'

export default function ComtesseDuBarryPage() {
  const project = PROJECTS.find(p => p.id === 'comtesse-du-barry')!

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
          {/* Overview */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Project Brief</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">{project.overview}</p>
          </div>

          {/* Strategic Approach */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Strategic Approach</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">{project.approach}</p>
          </div>

          {/* Metrics */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">Strategic Outcomes</h2>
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
              Interactive Strategy Dashboard
            </h2>
            {project.dashboardUrl && (
              <DashboardEmbed
                title={project.title}
                url={project.dashboardUrl}
                description="Explore SKU rationalization analysis, revenue projections, segment performance, and channel expansion strategy below."
                height={700}
              />
            )}
          </div>

          {/* The "Moment" Framework */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Moment-Driven Product Architecture
            </h2>
            <p className="text-lg text-editorial-text-secondary mb-8">
              Core innovation: We repositioned Comtesse du Barry's fragrance portfolio around lifestyle "moments"
              rather than traditional product lines. This enabled:
            </p>

            <div className="space-y-4">
              {[
                {
                  name: 'L\'Apéro Maison',
                  desc: 'Home entertaining & social gatherings. Premium positioning, aspirational lifestyle messaging.',
                },
                {
                  name: 'Le Moment Pour Moi',
                  desc: 'Personal wellness & self-care. Millennial/Gen-Z focused. DTC and digital-first channels.',
                },
                {
                  name: 'Le Cadeau Bien Pensé',
                  desc: 'Thoughtful gifting occasions. Curated collections, premium packaging, gifting occasions.',
                },
              ].map((moment, i) => (
                <div key={i} className="card-editorial">
                  <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">{moment.name}</h3>
                  <p className="text-editorial-text-secondary">{moment.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Segment Strategy */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">Target Segment Evolution</h2>
            <p className="text-lg text-editorial-text-secondary mb-8">
              We identified three core segments and tailored positioning for each:
            </p>

            <div className="space-y-4">
              {[
                {
                  segment: 'Prestige',
                  desc: 'HNI individuals, gift occasions. Maintained brand heritage, premium pricing.',
                },
                {
                  segment: 'Core',
                  desc: 'Millennial professionals, wellness seekers. Digital engagement, lifestyle messaging.',
                },
                {
                  segment: 'Value',
                  desc: 'Entry-level consumers, trial occasions. E-commerce focus, accessible price points.',
                },
              ].map((seg, i) => (
                <div key={i} className="card-editorial">
                  <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">{seg.segment}</h3>
                  <p className="text-editorial-text-secondary">{seg.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Findings */}
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Results</h2>
            <div className="space-y-4">
              <p className="text-editorial-text-secondary text-lg leading-relaxed">
                SKU rationalization (450 → 250) enabled focused marketing and improved inventory turnover.
                Revenue growth targets of €16.2M → €23M (+42%) were achievable through DTC channel expansion
                and millennial segment penetration.
              </p>
              <p className="text-editorial-text-secondary text-lg leading-relaxed">
                Most impactful metric: Millennial desirability increased from 18% → 43% through repositioning
                to wellness and self-care narratives—the fastest-growing luxury sub-segment.
              </p>
            </div>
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
            <Link href="/project/iot-fault-detection" className="btn btn-secondary">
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
