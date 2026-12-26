import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE, type ExperienceItem } from '@/data/portfolio';
import { CompanyLogo } from '@/components/CompanyLogos';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<ExperienceItem['id']>(EXPERIENCE[0].id);

  const active = EXPERIENCE.find((item) => item.id === activeId) ?? EXPERIENCE[0];

  return (
    <section id="experience" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I’ve engineered systems"
          subtitle="Four chapters spanning aviation cloud infrastructure, enterprise consulting, and supercomputing web platforms."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Company Tabs */}
          <div
            role="tablist"
            aria-label="Work experience companies"
            className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {EXPERIENCE.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`shrink-0 lg:shrink text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-card border-accent shadow-sm'
                      : 'bg-card/60 border-border hover:border-border-strong hover:bg-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <CompanyLogo id={item.id} className="h-7 w-auto" />
                    {item.current && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-sage-soft text-sage">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-fg truncate">{item.role}</span>
                    <span className="font-mono text-[11px] text-muted shrink-0">{item.period}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Showcase Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                role="tabpanel"
                aria-label={`${active.company} — ${active.role}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="cozy-card rounded-2xl p-6 sm:p-8 space-y-6"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-border/80">
                  <div className="space-y-2">
                    <CompanyLogo id={active.id} className="h-8 w-auto" />
                    <div>
                      <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-fg tracking-tight">
                        {active.role}
                      </h3>
                      <p className="text-sm text-muted mt-0.5">{active.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 font-mono text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-subtle border border-border text-fg">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {active.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-subtle border border-border">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {active.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                  {active.summary}
                </p>

                {/* Bullet Achievements */}
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {active.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-fg/90 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-2 space-y-2.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {active.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-bg-subtle border border-border text-fg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
