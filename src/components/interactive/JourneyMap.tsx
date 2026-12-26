import React, { useState } from 'react';
import { MapPin, Compass, ChevronLeft, ChevronRight, Briefcase, GraduationCap, Sparkles } from 'lucide-react';

export interface JourneyMapProps {
  className?: string;
}

interface JourneyOrg {
  name: string;
  role: string;
  period: string;
  kind: 'work' | 'education';
  highlights: string[];
}

interface JourneyStop {
  id: 'bologna' | 'milan' | 'basel';
  chapter: string;
  city: string;
  country: string;
  countryCode: string;
  years: string;
  coords: string;
  svgX: number;
  svgY: number;
  tagline: string;
  story: string;
  orgs: JourneyOrg[];
}

const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'bologna',
    chapter: 'Chapter 01',
    city: 'Bologna',
    country: 'Italy',
    countryCode: 'IT',
    years: '2021–2022',
    coords: '44.49°N, 11.34°E',
    svgX: 430,
    svgY: 325,
    tagline: 'Foundations in Computer Science & Backend Craft',
    story:
      'Graduated from the University of Bologna and kicked off my engineering career under the porticoes — from Italy’s supercomputing consortium to enterprise Java backends.',
    orgs: [
      {
        name: 'University of Bologna',
        role: 'B.Sc. in Computer Science',
        period: '2021',
        kind: 'education',
        highlights: ['Algorithms, distributed systems & software engineering foundations'],
      },
      {
        name: 'Cineca',
        role: 'Web Developer',
        period: '2021',
        kind: 'work',
        highlights: ['PHP & full-stack web integration', 'Collaborative code reviews'],
      },
      {
        name: 'Capgemini',
        role: 'Backend Developer',
        period: '2021–2022',
        kind: 'work',
        highlights: ['Java 8/11, Spring Boot, REST APIs & Swagger', 'React JS, MySQL, Maven/Gradle & Jenkins'],
      },
    ],
  },
  {
    id: 'milan',
    chapter: 'Chapter 02',
    city: 'Milan',
    country: 'Italy',
    countryCode: 'IT',
    years: '2022–2023',
    coords: '45.46°N, 9.19°E',
    svgX: 290,
    svgY: 235,
    tagline: 'Enterprise Scale, Observability & Delivery Pipelines',
    story:
      'Moved north to Milan to build high-throughput Spring Boot services, deepening my focus on observability, polyglot persistence, and CI/CD discipline.',
    orgs: [
      {
        name: 'Accenture',
        role: 'Backend Developer',
        period: '2022–2023',
        kind: 'work',
        highlights: [
          'Java 8, Spring Boot, Spring MVC & Hibernate',
          'MongoDB & SQL Server data architectures',
          'Dynatrace, ELK Stack, Jenkins, Azure DevOps & SonarQube',
        ],
      },
    ],
  },
  {
    id: 'basel',
    chapter: 'Chapter 03',
    city: 'Basel',
    country: 'Switzerland',
    countryCode: 'CH',
    years: '2023–Present',
    coords: '47.56°N, 7.59°E',
    svgX: 175,
    svgY: 96,
    tagline: 'Across the Alps — Cloud, Kubernetes & AI Infrastructure',
    story:
      'Relocated across the Swiss Alps to Basel. Today I engineer resilient cloud-native aviation platforms, hold 5/5 CNCF Kubestronaut certs, and build local-LLM & MCP tooling for Kubernetes.',
    orgs: [
      {
        name: 'Swiss AviationSoftware',
        role: 'Cloud Backend Engineer',
        period: '2023–Present',
        kind: 'work',
        highlights: [
          'Kubernetes / GKE, Helm, Docker, GCP & Linux',
          'ActiveMQ Artemis, Spring, Keycloak & GitLab CI',
          'Grafana observability + AI Infrastructure & local LLMs on Apple Silicon',
        ],
      },
    ],
  },
];

export const JourneyMap: React.FC<JourneyMapProps> = ({ className = '' }) => {
  const [activeId, setActiveId] = useState<JourneyStop['id']>('basel');

  const activeIndex = JOURNEY_STOPS.findIndex((s) => s.id === activeId);
  const activeStop = JOURNEY_STOPS[activeIndex] ?? JOURNEY_STOPS[2];

  const goPrev = () => {
    const nextIdx = (activeIndex - 1 + JOURNEY_STOPS.length) % JOURNEY_STOPS.length;
    setActiveId(JOURNEY_STOPS[nextIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % JOURNEY_STOPS.length;
    setActiveId(JOURNEY_STOPS[nextIdx].id);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Stop selector pills */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Career journey cities">
        {JOURNEY_STOPS.map((stop, idx) => {
          const isActive = stop.id === activeId;
          return (
            <button
              key={stop.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(stop.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm border transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: isActive
                  ? 'var(--accent-soft, rgba(232, 168, 108, 0.16))'
                  : 'var(--card, #211D25)',
                borderColor: isActive ? 'var(--accent, #E8A86C)' : 'var(--border, #322B38)',
                color: isActive ? 'var(--fg, #F3EAE0)' : 'var(--muted, #B8A99A)',
              }}
            >
              <span
                className="font-mono text-[11px] font-semibold"
                style={{ color: isActive ? 'var(--accent, #E8A86C)' : 'var(--muted, #B8A99A)' }}
              >
                0{idx + 1}
              </span>
              <span className="font-medium">{stop.city}</span>
              <span className="font-mono text-[11px] opacity-75">({stop.years})</span>
            </button>
          );
        })}
      </div>

      {/* Main grid: Map + Postcard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Stylized SVG Map */}
        <div
          className="lg:col-span-7 rounded-2xl border p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--card, #211D25)',
            borderColor: 'var(--border, #322B38)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--muted, #B8A99A)' }}>
              <Compass className="w-4 h-4" style={{ color: 'var(--accent, #E8A86C)' }} />
              <span>Bologna → Milan → Across the Alps → Basel</span>
            </div>
            <span className="font-mono text-[11px] hidden sm:inline" style={{ color: 'var(--muted, #B8A99A)' }}>
              ~540 km north
            </span>
          </div>

          <svg
            viewBox="0 0 580 400"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive map tracing Jason's journey from Bologna to Milan to Basel across the Alps"
          >
            <defs>
              <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent, #E8A86C)" stopOpacity="0.55" />
                <stop offset="60%" stopColor="var(--accent, #E8A86C)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--accent, #E8A86C)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="routeGrad" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="var(--terracotta, #D47A52)" />
                <stop offset="50%" stopColor="var(--accent, #E8A86C)" />
                <stop offset="100%" stopColor="var(--sage, #8AB896)" />
              </linearGradient>
              <style>{`
                @keyframes journeyDash {
                  to { stroke-dashoffset: -48; }
                }
                .journey-route-anim {
                  animation: journeyDash 2.8s linear infinite;
                }
              `}</style>
            </defs>

            {/* Subtle cartographic grid */}
            {[80, 160, 240, 320].map((y) => (
              <line
                key={`h-${y}`}
                x1="20"
                y1={y}
                x2="560"
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeDasharray="3 6"
              />
            ))}
            {[110, 220, 330, 440].map((x) => (
              <line
                key={`v-${x}`}
                x1={x}
                y1="20"
                x2={x}
                y2="380"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeDasharray="3 6"
              />
            ))}

            {/* Soft topographic / regional contours */}
            <path
              d="M 40 165 Q 160 120 290 160 T 540 130"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.09"
              strokeWidth="1.5"
            />
            <path
              d="M 55 215 Q 200 185 330 220 T 535 205"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="1.2"
            />

            {/* Region labels */}
            <text
              x="76"
              y="60"
              fill="currentColor"
              fillOpacity="0.28"
              fontSize="11"
              letterSpacing="4"
              fontFamily="JetBrains Mono, monospace"
            >
              SWITZERLAND
            </text>
            <text
              x="430"
              y="265"
              fill="currentColor"
              fillOpacity="0.28"
              fontSize="11"
              letterSpacing="4"
              fontFamily="JetBrains Mono, monospace"
            >
              ITALY
            </text>

            {/* Stylized Swiss Alps silhouette between Milan & Basel */}
            <g opacity="0.45" stroke="currentColor" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 105 182 L 145 142 L 175 170 L 218 128 L 258 168 L 298 136 L 340 174 L 380 148 L 418 178" />
              {/* Subtle snow cap highlights */}
              <path d="M 207 139 L 218 128 L 229 140" stroke="var(--accent, #E8A86C)" strokeOpacity="0.65" />
              <path d="M 288 145 L 298 136 L 308 146" stroke="var(--accent, #E8A86C)" strokeOpacity="0.55" />
              <path d="M 136 151 L 145 142 L 154 151" stroke="var(--accent, #E8A86C)" strokeOpacity="0.5" />
            </g>
            <text
              x="315"
              y="124"
              fill="currentColor"
              fillOpacity="0.38"
              fontSize="10"
              fontStyle="italic"
              fontFamily="Fraunces, serif"
            >
              The Alps
            </text>

            {/* Subtle Rhine curve near Basel */}
            <path
              d="M 85 92 Q 135 82 175 96 T 255 78"
              fill="none"
              stroke="var(--sage, #8AB896)"
              strokeOpacity="0.32"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Route glow underlay */}
            <path
              d="M 430 325 C 380 288, 340 262, 290 235 C 242 208, 212 148, 175 96"
              fill="none"
              stroke="var(--accent, #E8A86C)"
              strokeOpacity="0.18"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Animated warm dashed route path */}
            <path
              d="M 430 325 C 380 288, 340 262, 290 235 C 242 208, 212 148, 175 96"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="2.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
              className="journey-route-anim"
            />

            {/* Interactive City Pins */}
            {JOURNEY_STOPS.map((stop) => {
              const isActive = stop.id === activeId;
              const labelOffsetX = stop.id === 'basel' ? 20 : stop.id === 'milan' ? -88 : 18;
              const labelOffsetY = stop.id === 'basel' ? -6 : stop.id === 'milan' ? 4 : 6;

              return (
                <g
                  key={stop.id}
                  transform={`translate(${stop.svgX}, ${stop.svgY})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${stop.city}, ${stop.country} (${stop.years})`}
                  aria-pressed={isActive}
                  onClick={() => setActiveId(stop.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(stop.id);
                    }
                  }}
                  className="cursor-pointer outline-none group"
                >
                  {/* Warm candlelit halo */}
                  <circle
                    r={isActive ? 34 : 20}
                    fill="url(#candleGlow)"
                    className="transition-all duration-300"
                  />
                  {isActive && (
                    <circle
                      r="16"
                      fill="none"
                      stroke="var(--accent, #E8A86C)"
                      strokeWidth="1.2"
                      strokeOpacity="0.65"
                      className="animate-ping"
                      style={{ animationDuration: '2.6s' }}
                    />
                  )}

                  {/* Pin outer ring */}
                  <circle
                    r={isActive ? 9 : 6.5}
                    fill={isActive ? 'var(--accent, #E8A86C)' : 'var(--bg, #17151A)'}
                    stroke="var(--accent, #E8A86C)"
                    strokeWidth={isActive ? 2.5 : 2}
                    className="transition-all duration-200"
                  />

                  {/* Pin inner flame core */}
                  <circle
                    r={isActive ? 3.2 : 2.2}
                    fill={isActive ? 'var(--bg, #17151A)' : 'var(--accent, #E8A86C)'}
                  />

                  {/* City & year label */}
                  <g transform={`translate(${labelOffsetX}, ${labelOffsetY})`}>
                    <text
                      x="0"
                      y="0"
                      fill="currentColor"
                      fontSize={isActive ? '14' : '12.5'}
                      fontWeight={isActive ? '700' : '500'}
                      fontFamily="Fraunces, Georgia, serif"
                    >
                      {stop.city}
                    </text>
                    <text
                      x="0"
                      y="15"
                      fill="currentColor"
                      fillOpacity="0.6"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {stop.years}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          <p className="text-[11px] font-mono m-0 mt-1" style={{ color: 'var(--muted, #B8A99A)' }}>
            Click any glowing pin on the map to read the postcard from that chapter.
          </p>
        </div>

        {/* Cozy Postcard Detail Card */}
        <div
          className="lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between relative"
          style={{
            backgroundColor: 'var(--card, #211D25)',
            borderColor: 'var(--border, #322B38)',
            boxShadow: 'inset 0 0 0 1px rgba(232, 168, 108, 0.08)',
          }}
        >
          <div className="space-y-4">
            {/* Postcard header + stamp */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider mb-1"
                  style={{ color: 'var(--accent, #E8A86C)' }}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {activeStop.chapter} • {activeStop.years}
                  </span>
                </div>
                <h3
                  className="text-2xl font-serif font-semibold tracking-tight m-0"
                  style={{ color: 'var(--fg, #F3EAE0)' }}
                >
                  {activeStop.city}, {activeStop.country}
                </h3>
                <p className="text-xs font-medium mt-0.5 m-0" style={{ color: 'var(--muted, #B8A99A)' }}>
                  {activeStop.tagline}
                </p>
              </div>

              {/* Postmark stamp */}
              <div
                className="shrink-0 rounded-lg border border-dashed px-2.5 py-1.5 text-right font-mono text-[10px] leading-tight"
                style={{
                  borderColor: 'var(--accent, #E8A86C)',
                  color: 'var(--accent, #E8A86C)',
                  backgroundColor: 'var(--accent-soft, rgba(232, 168, 108, 0.1))',
                }}
              >
                <div className="font-bold">{activeStop.countryCode} POST</div>
                <div className="opacity-80">{activeStop.coords}</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed m-0" style={{ color: 'var(--fg, #F3EAE0)', opacity: 0.92 }}>
              {activeStop.story}
            </p>

            {/* Organizations list */}
            <div className="space-y-3 pt-1">
              {activeStop.orgs.map((org) => (
                <div
                  key={`${org.name}-${org.period}`}
                  className="rounded-xl border p-3.5 space-y-1.5"
                  style={{
                    backgroundColor: 'var(--bg, #17151A)',
                    borderColor: 'var(--border, #322B38)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {org.kind === 'education' ? (
                        <GraduationCap className="w-4 h-4 shrink-0" style={{ color: 'var(--accent, #E8A86C)' }} />
                      ) : (
                        <Briefcase className="w-4 h-4 shrink-0" style={{ color: 'var(--accent, #E8A86C)' }} />
                      )}
                      <div>
                        <div className="text-sm font-semibold" style={{ color: 'var(--fg, #F3EAE0)' }}>
                          {org.name}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--muted, #B8A99A)' }}>
                          {org.role}
                        </div>
                      </div>
                    </div>
                    <span
                      className="font-mono text-[10px] px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-soft, rgba(232, 168, 108, 0.14))',
                        color: 'var(--accent, #E8A86C)',
                      }}
                    >
                      {org.period}
                    </span>
                  </div>

                  <ul className="m-0 pl-5 space-y-0.5 text-xs" style={{ color: 'var(--muted, #B8A99A)' }}>
                    {org.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Postcard footer navigation */}
          <div
            className="flex items-center justify-between pt-4 mt-4 border-t"
            style={{ borderColor: 'var(--border, #322B38)' }}
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--muted, #B8A99A)' }}>
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent, #E8A86C)' }} />
              Stop {activeIndex + 1} of {JOURNEY_STOPS.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous journey stop"
                className="p-1.5 rounded-lg border transition-colors hover:opacity-85 cursor-pointer"
                style={{
                  borderColor: 'var(--border, #322B38)',
                  color: 'var(--fg, #F3EAE0)',
                  backgroundColor: 'var(--bg, #17151A)',
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next journey stop"
                className="p-1.5 rounded-lg border transition-colors hover:opacity-85 cursor-pointer"
                style={{
                  borderColor: 'var(--border, #322B38)',
                  color: 'var(--fg, #F3EAE0)',
                  backgroundColor: 'var(--bg, #17151A)',
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyMap;
