import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LampDesk, Sun, Menu, X } from 'lucide-react';
import { AmbientAudio } from '@/components/interactive/AmbientAudio';

export interface NavbarProps {
  theme: 'evening' | 'daylight';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certs', href: '#certs' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isEvening = theme === 'evening';

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--bg) 86%, transparent)'
          : 'color-mix(in srgb, var(--bg) 68%, transparent)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-sm sm:text-[15px] font-semibold tracking-tight text-fg hover:text-accent transition-colors shrink-0"
          aria-label="Jason — back to top"
        >
          <span className="text-accent">&lt;</span>
          <span className="font-serif italic text-base sm:text-lg tracking-normal">jazzshu</span>
          <span className="text-accent">/&gt;</span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-sm font-medium text-muted hover:text-fg hover:bg-surface/80 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <AmbientAudio />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isEvening ? 'Switch to Daylight Study theme' : 'Switch to Evening Lamp theme'
            }
            title={isEvening ? 'Switch to Daylight Study' : 'Switch to Evening Lamp'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-medium text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            {isEvening ? (
              <>
                <Sun className="w-3.5 h-3.5 text-accent" />
                <span className="hidden sm:inline">Daylight</span>
              </>
            ) : (
              <>
                <LampDesk className="w-3.5 h-3.5 text-accent" />
                <span className="hidden sm:inline">Evening</span>
              </>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-border"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--surface) 96%, transparent)',
            }}
          >
            <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-fg hover:bg-bg-subtle hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
