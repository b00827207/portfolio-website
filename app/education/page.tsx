import { Hero } from '@/components/Hero'
import { EDUCATION, GMAT, CERTIFICATIONS } from '@/lib/constants'
import Link from 'next/link'

export default function EducationPage() {
  return (
    <>
      <Hero
        title="Education & Credentials"
        subtitle="Building Tomorrow's Leaders"
        description="Academic excellence, strategic thinking, and continuous learning."
        fullHeight={false}
      />

      <section className="py-section">
        <div className="max-w-4xl mx-auto px-6">
          {/* Timeline */}
          <div className="mb-16">
            <h2 className="text-h2 font-serif font-bold text-editorial-text mb-12">
              Academic Journey
            </h2>

            <div className="space-y-8">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="relative pl-8 md:pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-8 top-0 w-2 h-2 bg-editorial-accent rounded-full mt-2" />

                  {/* Timeline line (except last) */}
                  {i < EDUCATION.length - 1 && (
                    <div className="absolute left-1 md:left-9 top-4 bottom-0 w-0.5 bg-editorial-border" />
                  )}

                  {/* Content */}
                  <div className="card-editorial">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-editorial-border">
                      <div>
                        <h3 className="text-h4 font-serif font-bold text-editorial-text">
                          {edu.school}
                        </h3>
                        <p className="text-lg text-editorial-text-secondary font-semibold">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-sm text-editorial-accent font-mono font-bold">
                        {edu.period}
                      </span>
                    </div>

                    <div className="space-y-3 text-editorial-text-secondary">
                      <div>
                        <p className="text-sm">
                          <strong>Location:</strong> {edu.location}
                        </p>
                      </div>

                      {edu.gpa && (
                        <div>
                          <p className="text-sm">
                            <strong>GPA:</strong> <span className="text-editorial-accent font-mono font-bold">{edu.gpa}</span>
                          </p>
                        </div>
                      )}

                      {edu.specialization && (
                        <div>
                          <p className="text-sm">
                            <strong>Specialization:</strong> {edu.specialization}
                          </p>
                        </div>
                      )}

                      {edu.highlights && (
                        <div>
                          <p className="text-sm font-semibold text-editorial-text mb-2">Highlights:</p>
                          <ul className="space-y-1">
                            {edu.highlights.map((highlight, j) => (
                              <li key={j} className="text-sm flex gap-2">
                                <span className="text-editorial-accent">✓</span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* GMAT Highlight */}
          <div className="mb-16 py-12 px-8 bg-gradient-editorial rounded-editorial border-2 border-editorial-accent/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-h3 font-serif font-bold text-editorial-text mb-4">
                  GMAT Score
                </h3>
                <p className="text-editorial-text-secondary mb-6">
                  Standardized entrance exam for business graduate programs worldwide.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-editorial-accent font-bold">→</span>
                    <span>Demonstrates advanced analytical and quantitative skills</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-editorial-accent font-bold">→</span>
                    <span>Key criterion for MiM admissions</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-editorial-accent font-bold">→</span>
                    <span>Top percentile achievement</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col justify-center items-center md:items-start">
                <div className="text-6xl md:text-7xl font-mono font-bold text-editorial-accent mb-2">
                  {GMAT.score}
                </div>
                <div className="text-2xl font-bold text-editorial-text mb-1">
                  {GMAT.percentile} Percentile
                </div>
                <div className="text-lg font-semibold text-editorial-text-secondary">
                  {GMAT.highlight}
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-h2 font-serif font-bold text-editorial-text mb-8">
              Certifications & Professional Development
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="p-4 border border-editorial-border rounded-editorial hover:bg-gradient-editorial transition-colors">
                  <div className="flex items-start gap-3">
                    <span className="text-editorial-accent text-xl font-bold">✓</span>
                    <p className="text-editorial-text font-semibold">{cert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-16 pt-12 border-t border-editorial-border">
            <Link href="/" className="btn btn-secondary">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
