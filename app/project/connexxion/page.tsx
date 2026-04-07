import { Hero } from '@/components/Hero'
import { PROJECTS } from '@/lib/constants'
import Link from 'next/link'

export default function ConnexXionPage() {
  const project = PROJECTS.find(p => p.id === 'connexxion')!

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
          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Project Overview</h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">{project.overview}</p>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">Impact Metrics</h2>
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

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Strategic Approach</h2>
            <div className="space-y-4">
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Curriculum Design</h3>
                <p className="text-sm text-editorial-text-secondary">Structured STEM curriculum aligned with school syllabi, designed to make advanced concepts accessible during lockdowns.</p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Content Creation & Video Production</h3>
                <p className="text-sm text-editorial-text-secondary">Produced 346 high-quality recorded lectures using DaVinci Resolve, optimized for asynchronous learning and mobile accessibility.</p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Community Engagement</h3>
                <p className="text-sm text-editorial-text-secondary">Built active learning community with peer interactions, discussion forums, and live Q&A sessions to boost engagement.</p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">NGO Partnerships</h3>
                <p className="text-sm text-editorial-text-secondary">Established partnerships with 3 NGOs to provide free access to underprivileged students and ensure equitable learning opportunities.</p>
              </div>
            </div>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Key Results</h2>
            <ul className="space-y-3 text-editorial-text-secondary">
              <li className="flex gap-3"><span className="text-editorial-accent font-bold">✓</span><span>Achieved 70-75% engagement rate, 2.5-5x higher than industry MOOC averages</span></li>
              <li className="flex gap-3"><span className="text-editorial-accent font-bold">✓</span><span>Scaled to 300+ students from zero in 18 months during pandemic constraints</span></li>
              <li className="flex gap-3"><span className="text-editorial-accent font-bold">✓</span><span>Produced and maintained 346 hours of educational video content</span></li>
              <li className="flex gap-3"><span className="text-editorial-accent font-bold">✓</span><span>Democratized STEM education access across 3 partner NGO networks</span></li>
            </ul>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {project.skills.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gradient-editorial border border-editorial-border rounded-editorial text-editorial-text font-semibold text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/extracurriculars" className="btn btn-secondary">Next: Social Impact →</Link>
            <Link href="/" className="btn btn-secondary">← Back to Home</Link>
          </div>
        </div>
      </section>
    </>
  )
}
