import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TerminalSection } from '@/components/sections/TerminalSection';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Certifications } from '@/components/sections/Certifications';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

type ThemeMode = 'evening' | 'daylight';

const THEME_STORAGE_KEY = 'candlelit-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'evening';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'daylight' || stored === 'evening') return stored;
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'daylight' || attr === 'evening') return attr;
  } catch {
    // Fallback to evening default
  }
  return 'evening';
}

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'daylight' ? '#F7F3EE' : '#17151A');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'evening' ? 'daylight' : 'evening'));
  }, []);

  return (
    <div className="ambient-lamp ambient-grain min-h-screen bg-bg text-fg relative overflow-x-clip">
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main className="flex-1">
          <Hero theme={theme} />
          <TerminalSection theme={theme} onToggleTheme={toggleTheme} />
          <About />
          <Experience />
          <Certifications />
          <Projects />
          <Skills />
          <Contact theme={theme} />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
