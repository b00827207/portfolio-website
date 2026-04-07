import { Hero } from '@/components/Hero'
import { PROJECTS } from '@/lib/constants'
import Link from 'next/link'

export default function IoTProjectPage() {
  const projects = PROJECTS
  const project = projects.find((p) => p.id === 'iot-fault-detection')

  if (!project) {
    return <div>Project not found</div>
  }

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
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">
              Project Overview
            </h2>
            <p className="text-lg text-editorial-text-secondary leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-12">
              Results
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {project.metrics.map((metric, i) => (
                <div key={i} className="card-editorial">
                  <div className="text-3xl md:text-4xl font-mono font-bold text-editorial-accent mb-2">
                    {metric.value}
                  </div>
                  <h3 className="text-sm font-semibold text-editorial-text">
                    {metric.label}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-8">
              Technical Architecture
            </h2>
            <div className="space-y-4">
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Hardware Layer</h3>
                <p className="text-sm text-editorial-text-secondary">
                  Arduino sensors + Raspberry Pi edge computing for real-time data collection
                  and preliminary analysis.
                </p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Cloud Infrastructure</h3>
                <p className="text-sm text-editorial-text-secondary">
                  AWS IoT Core for secure device communication, Lambda for serverless processing,
                  RDS for data persistence.
                </p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">ML & Analytics</h3>
                <p className="text-sm text-editorial-text-secondary">
                  Python-based predictive models for fault detection (95% accuracy). Real-time
                  alerting via SMS/Email.
                </p>
              </div>
              <div className="card-editorial">
                <h3 className="font-bold text-editorial-text mb-2">Scalability</h3>
                <p className="text-sm text-editorial-text-secondary">
                  Designed for deployment across 100+ sites with {`<`}200ms latency and 99.9%
                  uptime.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Impact</h2>
            <ul className="space-y-3 text-editorial-text-secondary">
              <li className="flex gap-3">
                <span className="text-editorial-accent font-bold">✓</span>
                <span>Prevented equipment failures worth ₹15L+ in potential downtime</span>
              </li>
              <li className="flex gap-3">
                <span className="text-editorial-accent font-bold">✓</span>
                <span>Enabled predictive maintenance reducing repair costs by 40%</span>
              </li>
              <li className="flex gap-3">
                <span className="text-editorial-accent font-bold">✓</span>
                <span>Generated ₹3.2L in revenue through licensing & deployment</span>
              </li>
            </ul>
          </div>

          <div className="mb-16 pb-16 border-b border-editorial-border">
            <h2 className="text-h3 font-serif font-bold text-editorial-text mb-6">Skills</h2>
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

          <div className="flex gap-4 pt-12 border-t border-editorial-border">
            <Link href="/project/connexxion" className="btn btn-secondary">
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
