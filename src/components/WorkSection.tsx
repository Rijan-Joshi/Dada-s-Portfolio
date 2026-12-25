import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import {
  ENGINEERING_PROJECTS,
  EngineeringProject,
  ProjectCategory,
} from '../data/portfolioData';
import { filterProjects, PageRoute } from '../utils/portfolio';
import { BlueprintArtwork } from './BlueprintArtwork';
import { PageNav } from './PageNav';

interface WorkSectionProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'GIS & Research', 'Surveying & CAD'];

export function WorkSection({ activeRoute, onNavigate }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);

  const visibleProjects = filterProjects(ENGINEERING_PROJECTS, activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="min-h-[100svh] bg-[#F7F6F2] text-[#111110] pt-8 sm:pt-12 pb-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-10">
        <PageNav activeRoute={activeRoute} onNavigate={onNavigate} />

        {/* Editorial page masthead */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-[#111110]">
          <div>
            <p className="text-xs font-mono text-[#66645E] mb-3">
              Er. Nishan Shrestha · Civil Engineering Archive
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.0] text-[#111110]">
              Selected <span className="font-serif italic font-normal text-[#66645E]">work</span>
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`text-xs sm:text-sm pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5AA8] ${
                    isActive
                      ? 'text-[#111110] font-medium border-b border-[#111110]'
                      : 'text-[#66645E] hover:text-[#111110]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-divided monograph index (zero cards) */}
        <div className="divide-y divide-[#DCDAD2] border-b border-[#DCDAD2]">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="lg:col-span-6 aspect-[16/10] w-full overflow-hidden bg-[#132234] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5AA8]"
              >
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <BlueprintArtwork
                    variant={project.blueprintVariant}
                    title={project.title}
                  />
                </div>
              </button>

              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#66645E] tabular-nums mb-4">
                    <span className="text-[#B87A1E] font-medium">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.tagLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left cursor-pointer group/title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5AA8]"
                  >
                    <h2 className="font-display font-bold text-2xl sm:text-[2rem] tracking-[-0.025em] leading-[1.12] text-[#111110] group-hover/title:text-[#1E5AA8] transition-colors">
                      {project.title}
                    </h2>
                  </button>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52514C] max-w-[58ch]">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-[#2C2B27]">
                    {project.deliverables.slice(0, 2).map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E5E3DC] flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#66645E]">
                    <span>{project.methodMetric}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.dataStandard}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#111110] hover:text-[#1E5AA8] border-b border-[#111110] hover:border-[#1E5AA8] pb-0.5 transition-colors cursor-pointer"
                    >
                      <span>Inspect project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {project.doiUrl && (
                      <a
                        href={project.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#1E5AA8] hover:text-[#111110] border-b border-[#1E5AA8]/50 hover:border-[#111110] pb-0.5 transition-colors"
                      >
                        <span>Read paper (DOI)</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet continuation link to full CV */}
        <div className="pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm">
          <p className="text-[#66645E]">
            Nepal Engineering Council Registered · Category &ldquo;A&rdquo; · Reg. No. 93177
          </p>
          <button
            type="button"
            onClick={() => onNavigate('cv')}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto font-medium text-[#111110] hover:text-[#1E5AA8] border-b border-[#111110] hover:border-[#1E5AA8] pb-0.5 transition-colors cursor-pointer"
          >
            <span>Open full CV →</span>
          </button>
        </div>
      </div>

      {/* Unboxed full-canvas project monograph modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F6F2] text-[#111110]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="max-w-[980px] mx-auto px-5 sm:px-10 py-8 sm:py-12">
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#DCDAD2]">
              <p className="text-xs font-mono text-[#66645E] tabular-nums">
                {selectedProject.index} · {selectedProject.category} · {selectedProject.tagLabel}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={`Close ${selectedProject.title} details`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="project-modal-title"
              className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.06] text-[#111110]"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52514C] max-w-[66ch]">
              {selectedProject.summary}
            </p>

            {selectedProject.doiUrl && (
              <div className="mt-5">
                <a
                  href={selectedProject.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono text-[#1E5AA8] hover:text-[#111110] border-b border-[#1E5AA8]/50 hover:border-[#111110] pb-0.5 transition-colors"
                >
                  <span>{selectedProject.doiLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="mt-8 aspect-[16/10] w-full overflow-hidden">
              <BlueprintArtwork
                variant={selectedProject.blueprintVariant}
                title={selectedProject.title}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-[#DCDAD2] text-sm">
              <div>
                <div className="text-xs font-mono text-[#66645E]">Role</div>
                <div className="mt-1 font-medium text-[#111110]">{selectedProject.role}</div>
              </div>
              <div>
                <div className="text-xs font-mono text-[#66645E]">Methods</div>
                <div className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#111110]">
                  {selectedProject.methodMetric}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-[#66645E]">Sources / Software</div>
                <div className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#111110]">
                  {selectedProject.dataStandard}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-8">
              <div className="md:col-span-8">
                <h4 className="font-display font-semibold text-base text-[#111110] mb-4">
                  Key Contributions &amp; Methodology
                </h4>
                <ul className="space-y-3 text-sm sm:text-base text-[#2C2B27]">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item} className="leading-relaxed">
                      — {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <h4 className="font-display font-semibold text-base text-[#111110] mb-4">
                  Tools &amp; Focus
                </h4>
                <ul className="divide-y divide-[#E5E3DC] text-sm text-[#52514C]">
                  {selectedProject.tools.map((tool) => (
                    <li key={tool} className="py-2.5">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
