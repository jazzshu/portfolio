import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Cpu, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { UniboLogo } from '@/components/CompanyLogos';
import { JourneyMap } from '@/components/interactive/JourneyMap';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Narrative + Education Card */}
        <div>
          <SectionHeading
            eyebrow="About"
            title="From Bologna’s porticoes to Basel’s cloud platforms"
            subtitle="A steady path from Computer Science fundamentals and enterprise Java to Kubernetes security and local-first AI infrastructure."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Bio Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 cozy-card rounded-2xl p-6 sm:p-7 space-y-4"
            >
              {PROFILE.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-[15px] leading-relaxed text-ink-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Right Credential & Focus Cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 space-y-4"
            >
              {/* University of Bologna Card */}
              <div className="cozy-card rounded-2xl p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Education
                  </span>
                  <span className="font-mono text-xs text-muted">{PROFILE.education.year}</span>
                </div>

                <UniboLogo className="h-9 w-auto" />

                <div className="pt-1 border-t border-border/70 flex items-center justify-between text-xs">
                  <span className="font-medium text-fg">{PROFILE.education.degree}</span>
                  <span className="font-mono text-muted">{PROFILE.education.location}</span>
                </div>
              </div>

              {/* Current Focus Mini-Card */}
              <div className="cozy-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sage">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Current Focus</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-ink-secondary">
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>Cloud-native Kubernetes &amp; GKE platforms at Swiss AviationSoftware</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Compass className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>
                      Local-first AI infra, MCP servers &amp; Apple Silicon MLX / Ollama workflows
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Interactive Journey Map */}
        <div id="journey" className="scroll-mt-24">
          <SectionHeading
            eyebrow="The Journey"
            title="Bologna → Milan → Basel"
            subtitle="Explore each chapter across Italy and over the Swiss Alps — click any city pin to read the postcard."
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <JourneyMap />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
