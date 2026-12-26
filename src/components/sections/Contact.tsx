import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Github, Linkedin, Send, MapPin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { SectionHeading } from './SectionHeading';

export interface ContactProps {
  theme: 'evening' | 'daylight';
}

export const Contact: React.FC<ContactProps> = ({ theme }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const primaryBtnText = theme === 'evening' ? '#17151A' : '#FFFDF9';

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderName.trim() ? `Hello from ${senderName.trim()}` : 'Hello Jason — from your portfolio',
    );
    const body = encodeURIComponent(
      message.trim() || 'Hi Jason, I came across your portfolio and would love to connect!',
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Pull up a chair — let’s talk"
          subtitle="Always happy to chat about Kubernetes platforms, local-first AI infrastructure, MCP tooling, or engineering opportunities in Switzerland and Europe."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Direct Channels Card */}
          <div className="lg:col-span-5 cozy-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-sage px-3 py-1 rounded-full bg-sage-soft">
                <MapPin className="w-3.5 h-3.5" />
                <span>Basel, Switzerland · CET / CEST</span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-semibold text-fg">
                  Direct line
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Copy my email directly or reach out on LinkedIn and GitHub. I usually reply
                  within a day.
                </p>
              </div>

              {/* Email Copy Box */}
              <div className="rounded-xl border border-border bg-bg-subtle p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-xs sm:text-sm text-fg hover:text-accent transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-medium text-fg hover:border-accent hover:text-accent transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-sage" />
                      <span className="text-sage">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border/75">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-bg-subtle text-sm font-medium text-fg hover:border-accent hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-bg-subtle text-sm font-medium text-fg hover:border-accent hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Quick Note Composer */}
          <form
            onSubmit={handleComposeMailto}
            className="lg:col-span-7 cozy-card rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-fg">
                  Send a quick note
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  Opens your default email client pre-filled — no tracking or forms stored.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-mono text-xs text-muted">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="w-full rounded-xl border border-border bg-bg-subtle px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-mono text-xs text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hey Jason, loved the Candlelit Terminal — let's chat about Kubernetes & local AI infra..."
                  className="w-full rounded-xl border border-border bg-bg-subtle px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="font-mono text-[11px] text-muted">
                To: {PROFILE.email}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: primaryBtnText,
                }}
              >
                <Send className="w-4 h-4" />
                <span>Open in Email</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
