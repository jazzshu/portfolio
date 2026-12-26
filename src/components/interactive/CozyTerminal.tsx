import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Terminal, Copy, Check, Sparkles, Flame, CornerDownLeft } from 'lucide-react';

export interface CozyTerminalProps {
  onToggleTheme?: () => void;
  theme?: 'evening' | 'daylight';
  className?: string;
}

type OutputLine =
  | { id: string; kind: 'command'; text: string }
  | { id: string; kind: 'text'; text: string; tone?: 'normal' | 'muted' | 'accent' | 'sage' | 'error' }
  | { id: string; kind: 'list'; items: { label: string; detail: string; tag?: string }[] }
  | {
      id: string;
      kind: 'kubectllama';
      query: string;
      suggestedCmd: string;
      explanation: string;
      tip?: string;
    };

const QUICK_CHIPS = [
  'whoami',
  'kubectllama "pods crashing in prod"',
  'certs',
  'experience',
  'projects',
  'stack',
  'coffee',
  'help',
  'clear',
];

const KNOWN_COMMANDS = [
  'whoami',
  'kubectllama',
  'certs',
  'experience',
  'projects',
  'stack',
  'coffee',
  'lamp',
  'theme',
  'help',
  'clear',
];

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function resolveKubectllama(rawQuery: string): {
  suggestedCmd: string;
  explanation: string;
  tip?: string;
} {
  const q = rawQuery.toLowerCase();

  if (/(crash|restart|fail|error|backoff|unhealthy|broken|dead)/.test(q)) {
    const ns = q.includes('prod') ? '-n prod' : '-A';
    return {
      suggestedCmd: `kubectl get pods ${ns} --field-selector=status.phase!=Running -o wide`,
      explanation:
        'Lists pods that are not in a healthy Running phase (such as CrashLoopBackOff or Error) with node placement so you can pinpoint the culprit fast.',
      tip: `Follow up with: kubectl logs <pod-name> ${ns === '-A' ? '-n <ns>' : ns} --previous --tail=80`,
    };
  }

  if (/(oom|memory|mem|cpu|resource|heavy|top|usage|spike)/.test(q)) {
    return {
      suggestedCmd: 'kubectl top pods -A --sort-by=memory | head -n 20',
      explanation:
        'Ranks the top 20 memory-hungry pods across all namespaces using metrics-server, great for catching OOMKilled candidates before they page you.',
      tip: 'Swap --sort-by=memory with --sort-by=cpu to hunt down noisy CPU neighbors.',
    };
  }

  if (/(log|tail|stream|stdout|stderr|trace)/.test(q)) {
    return {
      suggestedCmd: 'kubectl logs -f -l app=<service> --all-containers --tail=100 --prefix',
      explanation:
        'Streams the last 100 lines across all containers matching your app label, prefixing each line with pod/container names for readable multi-replica debugging.',
    };
  }

  if (/(node|drain|cordon|disk|pressure|taint)/.test(q)) {
    return {
      suggestedCmd: "kubectl get nodes -o wide && kubectl get events -A --field-selector involvedObject.kind=Node --sort-by='.lastTimestamp'",
      explanation:
        'Checks node readiness, kubelet versions, and recent node-level events (MemoryPressure, DiskPressure, NotReady) in one pass.',
    };
  }

  if (/(secret|tls|cert|expir|ssl|key)/.test(q)) {
    return {
      suggestedCmd: 'kubectl get secrets -A --field-selector type=kubernetes.io/tls -o custom-columns=NS:.metadata.namespace,NAME:.metadata.name,AGE:.metadata.creationTimestamp',
      explanation:
        'Surfaces all TLS secrets across the cluster with their namespace and creation timestamp so you can audit certificate rotations cleanly.',
    };
  }

  if (/(ingress|network|service|svc|dns|port|route|traffic|policy)/.test(q)) {
    return {
      suggestedCmd: 'kubectl get ingress,svc,networkpolicy -A -o wide',
      explanation:
        'Gives a full map of ingress hosts, service endpoints, and active NetworkPolicies across namespaces.',
    };
  }

  if (/(helm|release|chart|upgrade|rollback)/.test(q)) {
    return {
      suggestedCmd: 'helm list -A --all --time-format "2006-01-02 15:04"',
      explanation:
        'Shows every Helm release across all namespaces including pending or failed upgrades so you know what needs a rollback.',
    };
  }

  if (/(event|warn|why|stuck|pending|schedule)/.test(q)) {
    return {
      suggestedCmd: "kubectl get events -A --field-selector type=Warning --sort-by='.lastTimestamp' | tail -n 25",
      explanation:
        'Pulls the 25 most recent Warning events cluster-wide — usually the fastest way to see why a pod is stuck Pending or failing probes.',
    };
  }

  if (/(deploy|rollout|version|image|update)/.test(q)) {
    return {
      suggestedCmd: 'kubectl rollout status deployment/<name> -n <namespace> && kubectl get rs -n <namespace> --sort-by=.metadata.creationTimestamp',
      explanation:
        'Watches a live rollout and lists ReplicaSets in chronological order so you can verify the new image or undo cleanly.',
    };
  }

  return {
    suggestedCmd: `kubectl get all -A -o wide | grep -i "${rawQuery.replace(/"/g, '').slice(0, 28) || 'app'}"`,
    explanation:
      'Translated locally via kubectllama (Go + Ollama/MLX on Apple Silicon — zero cluster context leaves your machine). Try asking about crashing pods, memory, logs, events, or TLS certs!',
  };
}

const INITIAL_LINES: OutputLine[] = [
  {
    id: 'welcome-1',
    kind: 'text',
    text: 'Welcome to the Candlelit Terminal — Jason (@jazzshu) • Basel, Switzerland',
    tone: 'accent',
  },
  {
    id: 'welcome-2',
    kind: 'text',
    text: 'Type a command below or click a quick chip. Try: kubectllama "pods crashing in prod" or lamp',
    tone: 'muted',
  },
];

export const CozyTerminal: React.FC<CozyTerminalProps> = ({
  onToggleTheme,
  theme = 'evening',
  className = '',
}) => {
  const [lines, setLines] = useState<OutputLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const handleCopy = useCallback((id: string, cmd: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  }, []);

  const executeCommand = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      setHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
      setHistoryIdx(-1);

      const cmdLine: OutputLine = { id: uid(), kind: 'command', text: trimmed };
      const lower = trimmed.toLowerCase();

      if (lower === 'clear' || lower === 'cls') {
        setLines([]);
        return;
      }

      const next: OutputLine[] = [cmdLine];

      if (lower === 'whoami') {
        next.push(
          {
            id: uid(),
            kind: 'text',
            text: 'Jason (@jazzshu) — Cloud, Kubernetes & AI Infrastructure Engineer',
            tone: 'accent',
          },
          {
            id: uid(),
            kind: 'text',
            text: 'Based in Basel, Switzerland (formerly Bologna & Milan, Italy). CS graduate from University of Bologna (2021).',
            tone: 'normal',
          },
          {
            id: uid(),
            kind: 'text',
            text: 'Building resilient cloud-native platforms at Swiss AviationSoftware while crafting local LLM & MCP tooling for Kubernetes on Apple Silicon.',
            tone: 'muted',
          }
        );
      } else if (lower === 'kubectllama' || lower.startsWith('kubectllama ')) {
        const argRaw = trimmed.slice('kubectllama'.length).trim();
        const unquoted = argRaw.replace(/^["']|["']$/g, '').trim();
        const query = unquoted || 'pods crashing in prod';
        const res = resolveKubectllama(query);
        next.push({
          id: uid(),
          kind: 'kubectllama',
          query,
          suggestedCmd: res.suggestedCmd,
          explanation: res.explanation,
          tip: res.tip,
        });
      } else if (lower === 'certs' || lower === 'certifications') {
        next.push(
          {
            id: uid(),
            kind: 'text',
            text: 'CNCF Kubestronaut (5/5 Kubernetes Certifications — Active):',
            tone: 'sage',
          },
          {
            id: uid(),
            kind: 'list',
            items: [
              { label: 'CKA', detail: 'Certified Kubernetes Administrator', tag: 'Active' },
              { label: 'CKAD', detail: 'Certified Kubernetes Application Developer', tag: 'Active' },
              { label: 'CKS', detail: 'Certified Kubernetes Security Specialist', tag: 'Active' },
              { label: 'KCNA', detail: 'Kubernetes and Cloud Native Associate', tag: 'Active' },
              { label: 'KCSA', detail: 'Kubernetes and Cloud Native Security Associate', tag: 'Active' },
            ],
          },
          {
            id: uid(),
            kind: 'text',
            text: 'Earlier Cloud Foundations: Google Cloud Digital Leader (2022) • AWS Cloud Practitioner (2023)',
            tone: 'muted',
          }
        );
      } else if (lower === 'experience' || lower === 'exp' || lower === 'career') {
        next.push({
          id: uid(),
          kind: 'list',
          items: [
            {
              label: 'Swiss AviationSoftware',
              detail: 'Cloud Backend Engineer • Basel, CH • Kubernetes/GKE, Helm, GitLab CI, Artemis, Grafana, Spring, GCP',
              tag: '2023–Now',
            },
            {
              label: 'Accenture',
              detail: 'Backend Developer • Milan, IT • Java 8, Spring Boot, MongoDB, SQL Server, Dynatrace, ELK',
              tag: '2022–2023',
            },
            {
              label: 'Capgemini',
              detail: 'Backend Developer • Bologna, IT • Java 8/11, Spring Boot, REST, Swagger, React, MySQL',
              tag: '2021–2022',
            },
            {
              label: 'Cineca',
              detail: 'Web Developer • Bologna, IT • PHP, full-stack web integration, code reviews',
              tag: '2021',
            },
          ],
        });
      } else if (lower === 'projects' || lower === 'ls projects') {
        next.push({
          id: uid(),
          kind: 'list',
          items: [
            {
              label: 'kubectllama',
              detail: 'Go CLI translating natural language to kubectl via local LLMs (6★)',
              tag: 'Go',
            },
            {
              label: 'K8s AI Incident Investigator',
              detail: 'Local-LLM + MCP agent investigating pod failures, logs & cluster anomalies',
              tag: 'AI / MCP',
            },
            {
              label: 'reverse-proxy',
              detail: 'Lightweight custom Node.js reverse proxy for routing & traffic inspection (2★)',
              tag: 'Node.js',
            },
            {
              label: 'postgres-backup-b2',
              detail: 'Automated encrypted PostgreSQL snapshots to Backblaze B2',
              tag: 'DevOps',
            },
            {
              label: 'microservices & SpringKafka',
              detail: 'Distributed Spring Boot microservices with Kafka, RabbitMQ & Config (3★)',
              tag: 'Java',
            },
            {
              label: 'FinanceApp',
              detail: 'Personal budgeting platform backed by Neo4j graph DB & JWT auth (3★)',
              tag: 'Neo4j',
            },
          ],
        });
      } else if (lower === 'stack' || lower === 'skills') {
        next.push({
          id: uid(),
          kind: 'list',
          items: [
            { label: 'Cloud & K8s', detail: 'Kubernetes, GKE, Helm, Docker, GCP, Linux, Keycloak' },
            { label: 'AI Infra', detail: 'Local LLMs (Ollama / LM Studio / MLX), MCP, AI Agents, Python, Go' },
            { label: 'Backend', detail: 'Java, Spring Boot, ActiveMQ Artemis, Kafka, RabbitMQ, PostgreSQL, Neo4j' },
            { label: 'CI/CD & Obs', detail: 'GitLab CI, Grafana, Dynatrace, ELK Stack, Jenkins, Azure DevOps' },
          ],
        });
      } else if (lower === 'coffee' || lower === 'espresso') {
        next.push(
          {
            id: uid(),
            kind: 'text',
            text: '    ( (  \n     ) ) \n  ........\n  |      |]\n  \\      /\n   `----`',
            tone: 'accent',
          },
          {
            id: uid(),
            kind: 'text',
            text: 'Freshly pulled double espresso — Italian roots, Basel evening focus. Ready to debug clusters.',
            tone: 'muted',
          }
        );
      } else if (lower === 'lamp' || lower === 'theme') {
        if (onToggleTheme) {
          onToggleTheme();
          next.push({
            id: uid(),
            kind: 'text',
            text:
              theme === 'evening'
                ? 'Opening the study curtains -> Switched to Cozy Daylight Study mode.'
                : 'Lighting the desk lamp -> Switched to Evening Lamp mode.',
            tone: 'sage',
          });
        } else {
          next.push({
            id: uid(),
            kind: 'text',
            text: 'Desk lamp switch is wired to the top bar — toggle it anytime to shift between Evening Lamp and Daylight Study.',
            tone: 'muted',
          });
        }
      } else if (lower === 'pwd') {
        next.push({ id: uid(), kind: 'text', text: '/home/jason/basel/portfolio', tone: 'normal' });
      } else if (lower === 'ls') {
        next.push({
          id: uid(),
          kind: 'text',
          text: 'README.md   certs/   experience/   projects/   kubectllama*   espresso.sh',
          tone: 'normal',
        });
      } else if (lower === 'help' || lower === '?') {
        next.push({
          id: uid(),
          kind: 'list',
          items: [
            { label: 'whoami', detail: 'Short bio & current focus in Basel' },
            { label: 'kubectllama "<query>"', detail: 'Translate natural language into a kubectl command' },
            { label: 'certs', detail: '5/5 CNCF Kubestronaut suite & earlier foundations' },
            { label: 'experience', detail: 'Career timeline across Bologna, Milan & Basel' },
            { label: 'projects', detail: 'Featured open-source & AI infrastructure projects' },
            { label: 'stack', detail: 'Core Cloud, K8s, AI & Backend technologies' },
            { label: 'lamp / theme', detail: 'Toggle Evening Lamp & Cozy Daylight Study modes' },
            { label: 'coffee | clear', detail: 'Brew a virtual espresso or clear the screen' },
          ],
        });
      } else {
        next.push({
          id: uid(),
          kind: 'text',
          text: `zsh: command not found: ${trimmed.split(' ')[0]}. Type 'help' or try kubectllama "${trimmed}"`,
          tone: 'error',
        });
      }

      setLines((prev) => [...prev, ...next]);
    },
    [onToggleTheme, theme]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        setInput(match === 'kubectllama' ? 'kubectllama "' : match);
      }
    }
  };

  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: 'var(--card, #211D25)',
        borderColor: 'var(--border, #322B38)',
        boxShadow:
          '0 18px 45px -18px rgba(0, 0, 0, 0.45), inset 0 1px 0 0 rgba(232, 168, 108, 0.14)',
      }}
    >
      {/* Brass-rimmed macOS/Linux title bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b select-none"
        style={{
          borderColor: 'var(--border, #322B38)',
          background:
            'linear-gradient(180deg, rgba(232, 168, 108, 0.08) 0%, rgba(232, 168, 108, 0.02) 100%)',
        }}
      >
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--terracotta, #D47A52)' }} aria-hidden="true" />
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--accent, #E8A86C)' }} aria-hidden="true" />
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--sage, #8AB896)' }} aria-hidden="true" />
        </div>

        <div
          className="flex items-center gap-1.5 font-mono text-xs tracking-tight"
          style={{ color: 'var(--muted, #B8A99A)' }}
        >
          <Terminal className="w-3.5 h-3.5" style={{ color: 'var(--accent, #E8A86C)' }} />
          <span>jason@basel — zsh</span>
        </div>

        <div
          className="hidden sm:flex items-center gap-1.5 font-mono text-[11px]"
          style={{ color: 'var(--sage, #8AB896)' }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--sage, #8AB896)' }}
          />
          <span>gke:ready</span>
        </div>
      </div>

      {/* Terminal viewport */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        role="region"
        aria-label="Interactive Candlelit Terminal"
        className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed h-[320px] sm:h-[360px] overflow-y-auto cursor-text space-y-2.5"
        style={{
          backgroundColor: 'var(--bg, #17151A)',
          color: 'var(--fg, #F3EAE0)',
        }}
      >
        {lines.map((line) => {
          if (line.kind === 'command') {
            return (
              <div key={line.id} className="flex items-baseline gap-2 pt-1">
                <span className="shrink-0 font-semibold" style={{ color: 'var(--accent, #E8A86C)' }}>
                  jason@basel ~ %
                </span>
                <span className="break-all" style={{ color: 'var(--fg, #F3EAE0)' }}>
                  {line.text}
                </span>
              </div>
            );
          }

          if (line.kind === 'text') {
            const colorMap: Record<NonNullable<typeof line.tone>, string> = {
              normal: 'var(--fg, #F3EAE0)',
              muted: 'var(--muted, #B8A99A)',
              accent: 'var(--accent, #E8A86C)',
              sage: 'var(--sage, #8AB896)',
              error: 'var(--terracotta, #D47A52)',
            };
            return (
              <pre
                key={line.id}
                className="whitespace-pre-wrap font-mono m-0"
                style={{ color: colorMap[line.tone ?? 'normal'] }}
              >
                {line.text}
              </pre>
            );
          }

          if (line.kind === 'list') {
            return (
              <div key={line.id} className="space-y-1.5 pl-1">
                {line.items.map((item) => (
                  <div key={item.label} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <div className="flex items-center gap-2 shrink-0 sm:min-w-[175px]">
                      <span className="font-semibold" style={{ color: 'var(--accent, #E8A86C)' }}>
                        {item.label}
                      </span>
                      {item.tag && (
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--accent-soft, rgba(232, 168, 108, 0.14))',
                            color: 'var(--accent, #E8A86C)',
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span style={{ color: 'var(--muted, #B8A99A)' }}>{item.detail}</span>
                  </div>
                ))}
              </div>
            );
          }

          // kubectllama structured card
          return (
            <div
              key={line.id}
              className="rounded-xl border p-3 sm:p-3.5 space-y-2 my-1"
              style={{
                backgroundColor: 'var(--card, #211D25)',
                borderColor: 'var(--border, #322B38)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent, #E8A86C)' }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  kubectllama • &ldquo;{line.query}&rdquo;
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px]"
                  style={{
                    backgroundColor: 'var(--sage-soft, rgba(138, 184, 150, 0.14))',
                    color: 'var(--sage, #8AB896)',
                  }}
                >
                  local LLM • apple silicon
                </span>
              </div>

              <div
                className="flex items-start justify-between gap-2 rounded-lg px-3 py-2 border"
                style={{
                  backgroundColor: 'var(--bg, #17151A)',
                  borderColor: 'var(--border, #322B38)',
                }}
              >
                <code className="text-xs break-all" style={{ color: 'var(--sage, #8AB896)' }}>
                  $ {line.suggestedCmd}
                </code>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(line.id, line.suggestedCmd);
                  }}
                  aria-label="Copy suggested kubectl command"
                  className="shrink-0 p-1 rounded hover:opacity-85 transition-opacity"
                  style={{ color: 'var(--muted, #B8A99A)' }}
                >
                  {copiedId === line.id ? (
                    <Check className="w-3.5 h-3.5" style={{ color: 'var(--sage, #8AB896)' }} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <p className="text-xs leading-relaxed m-0" style={{ color: 'var(--fg, #F3EAE0)' }}>
                {line.explanation}
              </p>
              {line.tip && (
                <p className="text-[11px] m-0" style={{ color: 'var(--muted, #B8A99A)' }}>
                  Tip: {line.tip}
                </p>
              )}
            </div>
          );
        })}

        {/* Live prompt input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <label htmlFor="cozy-terminal-input" className="shrink-0 font-semibold" style={{ color: 'var(--accent, #E8A86C)' }}>
            jason@basel ~ %
          </label>
          <input
            id="cozy-terminal-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='try help or kubectllama "memory spikes"'
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent outline-none font-mono text-xs sm:text-[13px] placeholder:opacity-45"
            style={{ color: 'var(--fg, #F3EAE0)' }}
          />
          <button
            type="submit"
            aria-label="Run command"
            className="p-1 rounded transition-opacity hover:opacity-85"
            style={{ color: 'var(--accent, #E8A86C)' }}
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Quick-command chips */}
      <div
        className="px-4 py-3 border-t flex flex-wrap items-center gap-1.5"
        style={{
          borderColor: 'var(--border, #322B38)',
          backgroundColor: 'var(--card, #211D25)',
        }}
      >
        <span
          className="inline-flex items-center gap-1 text-[11px] font-mono mr-1"
          style={{ color: 'var(--muted, #B8A99A)' }}
        >
          <Flame className="w-3 h-3" style={{ color: 'var(--accent, #E8A86C)' }} />
          quick:
        </span>
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              executeCommand(chip);
              inputRef.current?.focus();
            }}
            className="font-mono text-[11px] px-2.5 py-1 rounded-full border transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent-soft, rgba(232, 168, 108, 0.12))',
              borderColor: 'var(--border, #322B38)',
              color: 'var(--fg, #F3EAE0)',
            }}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CozyTerminal;
