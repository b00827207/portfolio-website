import { Hero } from '@/components/Hero'
import { PersonalManifesto } from '@/components/PersonalManifesto'
import { ProjectCard } from '@/components/ProjectCard'
import { MetricCounter } from '@/components/MetricCounter'
import { DashboardEmbed } from '@/components/DashboardEmbed'
import { DASHBOARDS, PROJECTS, EXPERIENCES, SKILLS, CONTACT, SOCIAL_IMPACT } from '@/lib/constants'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <Hero
        title="Musharraf Shaik"
        subtitle="Business Strategist & Analyst"
        description="ESSEC MiM Candidate. Disruptive growth through data-driven strategy, meticulous execution, and institutional leadership."
        cta={{
          text: 'Explore My Work',
          href: '#projects',
        }}
      />

      {/* ===== PERSONAL MANIFESTO ===== */}
      <PersonalManifesto imageUrl="/images/headshot.jpg" showImage={true} />

      {/* ===== FEATURED DASHBOARDS ===== */}
      <section className="py-section bg-gradient-editorial">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 pb-12 border-b border-editorial-border">
            <h2 className="text-h2 font-serif font-bold text-editorial-text mb-4">
              Featured Dashboards
            </h2>
            <p className="text-lg text-editorial-text-secondary max-w-2xl">
              Interactive strategic analyses and financial models. Click into each to explore the full dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {DASHBOARDS.map((dashboard, i) => (
              <div key={i} className="space-y-6">
                <div>
                  <h3 className="text-h3 font-serif font-bold text-editorial-text mb-2">
                    {dashboard.title}
                  </h3>
                  <p className="text-editorial-text-secondary mb-4">{dashboard.description}</p>

                  {/* Metrics */}
                  <div className="space-y-2 mb-6">
                    {dashboard.metrics.map((metric, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <span className="text-editorial-accent font-mono font-bold">•</span>
                        <span className="text-sm text-editorial-text">{metric}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={dashboard.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary inline-flex"
                  >
                    Explore Dashboard →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS GRID ===== */}
      <section id="projects" className="py-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 pb-12 border-b border-editorial-border">
            <h2 className="text-h2 font-serif font-bold text-editorial-text mb-4">
              Selected Projects
            </h2>
            <p className="text-lg text-editorial-text-secondary max-w-2xl">
              Case studies, research, and strategic analyses spanning M&A, product strategy, IoT, and social impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                subtitle={project.subtitle}
                description={project.overview}
                href={`/project/${project.id}`}
                metrics={project.metrics.slice(0, 2)}
                tags={project.skills.slice(0, 2)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE HIGHLIGHT ===== */}
      <section className="py-section bg-editorial-bg-dark text-editorial-bg">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-h2 font-serif font-bold mb-12">
            Professional Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {EXPERIENCES.map((exp) => (
              <Link
                key={exp.id}
                href={`/experience/${exp.id}`}
                className="group block"
              >
                <div className="border border-editorial-bg/20 rounded-editorial p-8 hover:bg-editorial-bg/5 transition-all duration-300 h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-h4 font-serif font-bold group-hover:text-editorial-accent transition-colors">
                        {exp.company}
                      </h3>
                      <p className="text-editorial-bg/70">{exp.role}</p>
                    </div>
                    <span className="text-sm text-editorial-bg/50">{exp.period}</span>
                  </div>

                  <p className="text-editorial-bg/80 text-sm mb-6 leading-relaxed line-clamp-3">
                    {exp.overview}
                  </p>

                  {/* Top metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-editorial-bg/20">
                    {exp.metrics.slice(0, 2).map((metric, i) => (
                      <div key={i}>
                        <div className="font-mono font-bold text-editorial-accent text-sm">
                          {metric.value}
                        </div>
                        <div className="text-xs text-editorial-bg/60">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-editorial-accent font-semibold group-hover:gap-4 transition-all">
                    View Full Story <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section className="py-section">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-h2 font-serif font-bold text-editorial-text mb-12">
            Skills & Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(SKILLS).map(([category, skills]) => (
              <div key={category}>
                <h3 className="text-h4 font-serif font-bold text-editorial-text mb-4 capitalize">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 text-sm bg-gradient-editorial text-editorial-text rounded-editorial border border-editorial-border hover:border-editorial-accent hover:text-editorial-accent transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMPACT SECTION ===== */}
      <section className="py-section bg-gradient-editorial border-t border-editorial-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 pb-12 border-b border-editorial-border">
            <h2 className="text-h2 font-serif font-bold text-editorial-text mb-4">
              Social Impact & Leadership
            </h2>
            <p className="text-lg text-editorial-text-secondary max-w-2xl">
              Beyond strategy: building communities, driving change, and creating opportunities for those who need them most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-editorial-accent mb-2">
                {SOCIAL_IMPACT.totalLivesTouched}
              </div>
              <p className="text-lg text-editorial-text font-semibold mb-1">Lives Touched</p>
              <p className="text-editorial-text-secondary">across 5 initiatives</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-editorial-accent mb-2">
                {SOCIAL_IMPACT.communities}
              </div>
              <p className="text-lg text-editorial-text font-semibold mb-1">Communities</p>
              <p className="text-editorial-text-secondary">served & partnered</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-editorial-accent mb-2">
                ₹4L+
              </div>
              <p className="text-lg text-editorial-text font-semibold mb-1">Funds Raised</p>
              <p className="text-editorial-text-secondary">for scholarships & programs</p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/extracurriculars" className="btn btn-primary">
              View Impact Stories
            </Link>
          </div>
        </div>
      </section>

      {/* ===== EDUCATION SNAPSHOT ===== */}
      <section className="py-section">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-h2 font-serif font-bold text-editorial-text mb-12">
            Education & Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-editorial">
              <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">
                ESSEC Business School
              </h3>
              <p className="text-editorial-text-secondary mb-4">Master in Management (MiM) • 2025-2027</p>
              <p className="text-sm text-editorial-text-secondary mb-4">
                Specializing in Marketing & Digital Strategy. Global top-10 MiM program.
              </p>
              <div className="text-sm font-semibold text-editorial-accent">Singapore</div>
            </div>

            <div className="card-editorial">
              <h3 className="text-h4 font-serif font-bold text-editorial-text mb-2">
                Panimalar Institute of Technology
              </h3>
              <p className="text-editorial-text-secondary mb-4">B.Tech ECE • CGPA: 8.6/10 • 2019-2023</p>
              <p className="text-sm text-editorial-text-secondary mb-4">
                Best BTech Project Award. Dean's List (All Semesters). University Rank 1.
              </p>
              <div className="text-sm font-semibold text-editorial-accent">Chennai, India</div>
            </div>
          </div>

          {/* GMAT */}
          <div className="mt-8 p-8 bg-gradient-editorial rounded-editorial border border-editorial-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-h3 font-serif font-bold text-editorial-text mb-2">GMAT</h3>
                <p className="text-lg text-editorial-text-secondary">Standardized Test</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-mono font-bold text-editorial-accent">735/800</div>
                <p className="text-editorial-text-secondary font-semibold">96th Percentile</p>
                <p className="text-sm text-editorial-text-secondary">Top 5% Global</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/education" className="btn btn-secondary">
              Full Education History
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section id="contact" className="py-section bg-editorial-bg-dark text-editorial-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-h2 font-serif font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-editorial-bg/80 mb-12 max-w-2xl mx-auto">
            Interested in collaboration, mentorship, or just want to discuss strategy? Reach out.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a
              href={`mailto:${CONTACT.email}`}
              className="btn btn-primary"
            >
              Send an Email
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Visit LinkedIn
            </a>
          </div>

          <div className="mt-12 pt-12 border-t border-editorial-bg/20 text-sm text-editorial-bg/50">
            <p>{CONTACT.email}</p>
            <p>{CONTACT.phone}</p>
          </div>
        </div>
      </section>
    </>
  )
}
