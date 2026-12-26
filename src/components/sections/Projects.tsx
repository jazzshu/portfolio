import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, ExternalLink, Github, Sparkles, Clock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { SectionHeading } from './SectionHeading';

type FilterTab = 'All' | 'Kubernetes & AI' | 'Backend & Infra';

const FILTER_TABS: FilterTab[] = ['All', 'Kubernetes & AI', 'Backend & Infra'];

function matchesFilter(project: ProjectItem, tab: FilterTab): boolean {
  if (tab === 'All') return true;
  if (tab === 'Kubernetes & AI') {
    return project.category === 'AI & Agents';
  }
  return project.category === 'Backend & Systems' || project.category === 'Kubernetes & DevOps';
}

export const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filtered = PROJECTS.filter((project) => matchesFilter(project, activeTab));

  return (
    <section id="projects" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Projects"
            title="Selected open-source & AI tooling"
            subtitle="From local-LLM Kubernetes CLIs and MCP incident agents to distributed Spring Boot and DevOps utilities."
            className="mb-0"
          />

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex shrink-0 flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-full border border-border bg-card self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-accent-soft text-accent border border-accent/40'
                      : 'text-muted hover:text-fg border border-transparent'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="cozy-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 hover:-translate-y-1"
              >
                <div className="space-y-3.5">
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-bg-subtle border border-border text-muted">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.status === 'in-progress' && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-terracotta-soft text-terracotta">
                          <Clock className="w-3 h-3" />
                          Building
                        </span>
                      )}
                      {project.featured && project.status === 'shipped' && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-accent-soft text-accent">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                      {typeof project.stars === 'number' && (
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded-full bg-bg-subtle border border-border text-fg"
                          aria-label={`${project.stars} GitHub stars`}
                        >
                          <Star className="w-3 h-3 text-accent fill-accent" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-fg tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-accent mt-1">{project.tagline}</p>
                    <p className="text-sm text-muted leading-relaxed mt-2.5">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer: Tech Tags + GitHub Link */}
                <div className="space-y-4 pt-3 border-t border-border/75">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-bg-subtle border border-border text-fg/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-medium text-fg hover:text-accent transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                      <span>View on GitHub</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
