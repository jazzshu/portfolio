import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Linkedin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { KubestronautShowcase } from '@/components/interactive/KubestronautShowcase';
import { SectionHeading } from './SectionHeading';

export const Certifications: React.FC = () => {
  return (
    <section id="certs" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Certifications"
            title="CNCF Kubestronaut (5/5)"
            subtitle="Holding all five active Cloud Native Computing Foundation Kubernetes certifications simultaneously — plus earlier GCP and AWS cloud foundations."
            className="mb-0"
          />

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full border border-border-strong bg-card text-xs sm:text-sm font-medium text-fg hover:border-accent hover:text-accent transition-colors shrink-0"
          >
            <Linkedin className="w-4 h-4 text-accent" />
            <span>View credentials on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <KubestronautShowcase />
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
