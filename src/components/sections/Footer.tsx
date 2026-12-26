import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-border/80 py-8 mt-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted text-center sm:text-left">
          &copy; 2026 Jason &middot; Built with warmth in Basel
        </p>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-border bg-card text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-border bg-card text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Jason"
            className="p-2 rounded-full border border-border bg-card text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card font-mono text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
