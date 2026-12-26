import React from 'react';
import { motion } from 'framer-motion';
import { CozyTerminal } from '@/components/interactive/CozyTerminal';
import { SectionHeading } from './SectionHeading';

export interface TerminalSectionProps {
  theme: 'evening' | 'daylight';
  onToggleTheme: () => void;
}

export const TerminalSection: React.FC<TerminalSectionProps> = ({ theme, onToggleTheme }) => {
  return (
    <section id="terminal" className="relative py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Playground"
          title="Pull up the Candlelit Terminal"
          subtitle='Try typing kubectllama "pods crashing in prod" to preview my local-LLM Kubernetes CLI, inspect certs and projects, or type lamp to toggle Evening Lamp & Daylight Study live.'
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <CozyTerminal theme={theme} onToggleTheme={onToggleTheme} />
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalSection;
