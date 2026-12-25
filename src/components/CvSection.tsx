import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, ExternalLink, FileText, Printer } from 'lucide-react';
import { CV_DATA } from '../data/portfolioData';
import { PageRoute } from '../utils/portfolio';
import { PageNav } from './PageNav';

type CvFilter = 'All' | 'Projects' | 'Education' | 'Skills' | 'Reference';

interface CvSectionProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenCvModal: () => void;
}

const CV_FILTERS: CvFilter[] = ['All', 'Projects', 'Education', 'Skills', 'Reference'];

export function CvSection({ activeRoute, onNavigate, onOpenCvModal }: CvSectionProps) {
  const [filter, setFilter] = useState<CvFilter>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CV_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const showLicense = filter === 'All';
  const showProjects = filter === 'All' || filter === 'Projects';
  const showEducation = filter === 'All' || filter === 'Education';
  const showSkills = filter === 'All' || filter === 'Skills';
  const showReference = filter === 'All' || filter === 'Reference';

  return (
    <section id="cv" className="min-h-[100svh] bg-[#F7F6F2] text-[#111110] pt-8 sm:pt-12 pb-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-10">
        <PageNav activeRoute={activeRoute} onNavigate={onNavigate} />

        {/* Monumental Swiss Architectural Dossier Masthead (zero cards) */}
        <header className="pb-10 sm:pb-12 border-b border-[#111110]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex flex-col items-start">
                <span
                  className="font-serif italic font-semibold leading-none tracking-[0.04em] bg-gradient-to-b from-[#E0B14A] via-[#B88322] to-[#8C6010] bg-clip-text text-transparent text-2xl sm:text-3xl mb-1"
                  style={{ filter: 'drop-shadow(0 1px 1px rgba(140, 96, 16, 0.14))' }}
                >
                  {CV_DATA.honorific}
                </span>
                <h1 className="font-display font-bold text-5xl sm:text-7xl tracking-[-0.04em] leading-[0.94] text-[#111110]">
                  {CV_DATA.fullName}
                </h1>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#52514C]">
                {CV_DATA.headline}
              </p>

              <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1 text-xs font-mono text-[#66645E]">
                <span>{CV_DATA.location}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`tel:${CV_DATA.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#111110] transition-colors"
                  >
                    {CV_DATA.phone}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`mailto:${CV_DATA.email}`}
                    className="hover:text-[#111110] transition-colors"
                  >
                    {CV_DATA.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Pure typographic license registration stamp (hairlines only, zero box) */}
            <div className="lg:col-span-4 lg:text-right border-t border-[#DCDAD2] pt-5 lg:pt-0 lg:border-t-0 lg:pl-8 lg:border-l">
              <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#8C6010]">
                {CV_DATA.certification.issuer}
              </p>
              <p className="mt-1 font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111110] tabular-nums">
                No. {CV_DATA.certification.registrationNo}
              </p>
              <p className="mt-1 text-xs font-mono text-[#66645E] tabular-nums">
                {CV_DATA.certification.category} · {CV_DATA.certification.date}
              </p>
            </div>
          </div>

          {/* Quiet bare action links */}
          <div className="no-print mt-7 sm:mt-8 pt-6 border-t border-[#DCDAD2] flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div
              role="tablist"
              aria-label="Filter CV sections"
              className="flex flex-wrap items-center gap-5 sm:gap-7"
            >
              {CV_FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(item)}
                    className={`pb-1 text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-[#111110] font-medium border-b border-[#111110]'
                        : 'text-[#66645E] hover:text-[#111110]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs sm:text-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-[#52514C] hover:text-[#111110] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E5AA8]" aria-hidden="true" />
                    <span className="text-[#1E5AA8]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-[#52514C] hover:text-[#111110] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-1.5 text-[#52514C] hover:text-[#111110] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>TXT</span>
              </button>

              <a
                href={CV_DATA.originalPdfUrl}
                download="Nishan_Shrestha_CV.pdf"
                className="inline-flex items-center gap-1.5 pb-0.5 border-b border-[#111110] hover:border-[#1E5AA8] hover:text-[#1E5AA8] text-[#111110] font-medium transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </header>

        {/* Editorial statement lead */}
        <div className="py-10 sm:py-14 border-b border-[#DCDAD2] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.08em] text-[#66645E]">
              Profile
            </h2>
          </div>
          <div className="lg:col-span-9">
            <p className="font-serif text-xl sm:text-2xl lg:text-[1.7rem] leading-[1.42] tracking-[-0.015em] text-[#111110] max-w-[46ch]">
              {CV_DATA.summary}
            </p>
          </div>
        </div>

        {/* Hairline-divided typographic CV dossier */}
        <div className="divide-y divide-[#DCDAD2]">
          {showLicense && (
            <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#B87A1E] mb-1">01</p>
                <h2 className="font-display font-semibold text-base text-[#111110]">
                  License &amp; Registration
                </h2>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-baseline">
                <div className="sm:col-span-8">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#111110]">
                    {CV_DATA.certification.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#1E5AA8]">
                    {CV_DATA.certification.issuer} · {CV_DATA.certification.category}
                  </p>
                </div>
                <div className="sm:col-span-4 sm:text-right">
                  <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#66645E]">
                    Registration No.
                  </p>
                  <p className="font-display font-bold text-2xl text-[#111110] tabular-nums">
                    {CV_DATA.certification.registrationNo}
                  </p>
                  <p className="font-mono text-xs text-[#66645E] tabular-nums mt-0.5">
                    Issued {CV_DATA.certification.date}
                  </p>
                </div>
              </div>
            </div>
          )}

          {showProjects && (
            <div className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#B87A1E] mb-1">02</p>
                <h2 className="font-display font-semibold text-base text-[#111110]">
                  Projects &amp; Research
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="no-print mt-3 inline-flex items-center gap-1 text-xs font-mono text-[#66645E] hover:text-[#1E5AA8] transition-colors cursor-pointer"
                >
                  <span>View plates</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-9 divide-y divide-[#E5E3DC]">
                {CV_DATA.projects.map((project) => (
                  <article key={project.id} className="py-8 first:pt-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] leading-[1.2] text-[#111110] max-w-[38ch]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-[#66645E] shrink-0">
                        {project.tagLabel}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm text-[#1E5AA8]">
                      {project.role} · {project.methodMetric}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm sm:text-[0.95rem] text-[#2C2B27] max-w-[66ch]">
                      {project.deliverables.map((item) => (
                        <li key={item} className="leading-relaxed">
                          — {item}
                        </li>
                      ))}
                    </ul>

                    {project.doiUrl && (
                      <div className="mt-4">
                        <a
                          href={project.doiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1E5AA8] hover:text-[#111110] border-b border-[#1E5AA8]/40 hover:border-[#111110] pb-0.5 transition-colors"
                        >
                          <span>{project.doiLabel}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {showEducation && (
            <div className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#B87A1E] mb-1">03</p>
                <h2 className="font-display font-semibold text-base text-[#111110]">
                  Education &amp; Training
                </h2>
                <p className="mt-1 text-xs font-mono text-[#66645E]">
                  2018 – 2025
                </p>
              </div>

              <div className="lg:col-span-9 divide-y divide-[#E5E3DC]">
                {CV_DATA.education.map((edu) => (
                  <article
                    key={edu.id}
                    className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start"
                  >
                    <div className="sm:col-span-9">
                      <p className="font-mono text-xs text-[#66645E] tabular-nums mb-2">
                        {edu.period} · {edu.location}
                      </p>
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#111110]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[#1E5AA8]">
                        {edu.institution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#52514C] max-w-[60ch]">
                        <span className="font-medium text-[#111110]">{edu.coursesLabel}:</span>{' '}
                        {edu.courses.join(' · ')}
                      </p>
                    </div>

                    {/* Monumental editorial grade figure */}
                    <div className="sm:col-span-3 sm:text-right pt-1">
                      <p className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#111110] tabular-nums leading-none">
                        {edu.gradeValue}
                      </p>
                      <p className="mt-1.5 text-xs font-mono text-[#66645E]">
                        {edu.gradeScale}
                      </p>
                      <p className="mt-0.5 text-[11px] font-mono text-[#8C6010]">
                        {edu.eqfLevel}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {showSkills && (
            <div className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#B87A1E] mb-1">04</p>
                <h2 className="font-display font-semibold text-base text-[#111110]">
                  Skills
                </h2>
                <p className="mt-1 text-xs font-mono text-[#66645E]">
                  Core Competencies
                </p>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                {CV_DATA.skills.map((skill) => (
                  <div key={skill.index} className="pb-6 border-b border-[#DCDAD2]">
                    <p className="font-mono text-xs text-[#B87A1E] mb-2 tabular-nums">
                      {skill.index}
                    </p>
                    <h3 className="font-display font-semibold text-lg text-[#111110]">
                      {skill.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#52514C] leading-relaxed">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showReference && (
            <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-[#B87A1E] mb-1">05</p>
                <h2 className="font-display font-semibold text-base text-[#111110]">
                  Recommendation
                </h2>
              </div>

              <div className="lg:col-span-9">
                {CV_DATA.recommendations.map((rec) => (
                  <blockquote key={rec.name} className="space-y-6">
                    <p className="font-serif italic text-xl sm:text-3xl leading-[1.38] tracking-[-0.015em] text-[#111110] max-w-[40ch]">
                      &ldquo;{rec.quote}&rdquo;
                    </p>
                    <footer className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pt-4 border-t border-[#E5E3DC]">
                      <div>
                        <p className="font-display font-semibold text-base text-[#111110]">
                          {rec.name}
                        </p>
                        <p className="text-xs font-mono text-[#66645E] mt-0.5">
                          {rec.role}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#52514C]">
                        <a
                          href={`mailto:${rec.email}`}
                          className="hover:text-[#1E5AA8] transition-colors"
                        >
                          {rec.email}
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href={`tel:${rec.phone.replace(/[^\d+]/g, '')}`}
                          className="hover:text-[#1E5AA8] transition-colors"
                        >
                          {rec.phone}
                        </a>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
