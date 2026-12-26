import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Mail, Github, Linkedin, MapPin, Award, ArrowDownRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { CompanyLogo } from '@/components/CompanyLogos';

export interface HeroProps {
  theme: 'evening' | 'daylight';
}

const COMPANY_STRIP_IDS = ['swiss-as', 'accenture', 'capgemini', 'cineca'] as const;

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const primaryBtnText = theme === 'evening' ? '#17151A' : '#FFFDF9';

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border bg-card/90 shadow-sm">
              <span
                className="h-2 w-2 rounded-full bg-sage animate-gentle-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-fg tracking-tight">
                Basel, Switzerland · Cloud, K8s &amp; AI Infra
              </span>
            </div>

            {/* Fraunces Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold tracking-tight text-fg leading-[1.08]">
              Hi, I&rsquo;m Jason — I build{' '}
              <span className="italic text-accent font-normal">calm, resilient</span> cloud systems.
            </h1>

            {/* Concise Bio */}
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              Cloud Backend Engineer at{' '}
              <span className="text-fg font-medium">Swiss AviationSoftware</span> and{' '}
              <span className="text-fg font-medium">5/5 CNCF Kubestronaut</span>. By day I run
              production Kubernetes on GKE; by evening I build local-first AI infrastructure, MCP
              servers, and Go/Python tooling on Apple Silicon.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#terminal"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-transform duration-200 hover:-translate-y-0.5 shadow-sm"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: primaryBtnText,
                }}
              >
                <Terminal className="w-4 h-4" />
                <span>Explore Terminal</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-strong bg-card text-fg font-medium text-sm hover:border-accent hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jason on GitHub"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jason on LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-muted hover:text-accent hover:border-accent transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Company Logo Strip */}
            <div className="pt-4 border-t border-border/80 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Currently &amp; Previously at
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {COMPANY_STRIP_IDS.map((id) => (
                  <div
                    key={id}
                    className="opacity-90 hover:opacity-100 transition-opacity"
                  >
                    <CompanyLogo id={id} className="h-7 w-auto" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Framed Desk Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Subtle warm ambient lamp halo behind print */}
              <div
                className="absolute -inset-3 rounded-[28px] blur-2xl opacity-55 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, var(--accent-glow), transparent 72%)',
                }}
                aria-hidden="true"
              />

              {/* Illuminated Framed Print */}
              <figure className="relative rounded-2xl border border-border-strong bg-card p-2.5 sm:p-3 cozy-glow">
                <div className="relative overflow-hidden rounded-xl border border-border">
                  <img
                    src={`${import.meta.env.BASE_URL}hero-cozy-desk.jpg`}
                    alt="Warm candlelit Basel engineering desk overlooking twilight rooftops with a terminal and espresso cup"
                    className="w-full h-auto aspect-[4/3] object-cover block"
                    loading="eager"
                  />
                  {/* Gentle warm vignette for cohesive framing */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: 'inset 0 0 38px rgba(23, 21, 26, 0.28)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                <figcaption className="mt-2.5 px-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-muted">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>Basel, CH · Evening Desk</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded-full bg-accent-soft text-accent shrink-0">
                    <Award className="w-3 h-3" />
                    <span>5/5 Kubestronaut</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
