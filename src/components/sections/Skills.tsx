import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Cpu, Server, Code2, Activity } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cloud-k8s': Cloud,
  'ai-infra': Cpu,
  'backend-messaging': Server,
  languages: Code2,
  'cicd-observability': Activity,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Tools on the workbench"
          subtitle="Production-tested cloud orchestration, local-first AI inference, resilient backend messaging, and pragmatic observability."
        />

        {/* Balanced 6-column Bento Grid: Top 2 span 3 cols each, bottom 3 span 2 cols each */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const isHighlighted = idx < 2;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`cozy-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 ${spanClass}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border ${
                        isHighlighted
                          ? 'bg-accent-soft border-accent/35 text-accent'
                          : 'bg-bg-subtle border-border text-accent'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-fg leading-snug">
                        {group.label}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-3 py-1 rounded-full bg-bg-subtle border border-border text-fg hover:border-accent/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
