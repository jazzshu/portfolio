import React, { useState } from 'react';
import { ShieldCheck, Award, Sparkles, CheckCircle2, Cloud } from 'lucide-react';

export interface KubestronautShowcaseProps {
  className?: string;
}

interface CertNode {
  code: 'CKA' | 'CKAD' | 'CKS' | 'KCNA' | 'KCSA';
  name: string;
  domain: string;
  summary: string;
  skills: string[];
  angleDeg: number;
}

const KUBESTRONAUT_CERTS: CertNode[] = [
  {
    code: 'CKA',
    name: 'Certified Kubernetes Administrator',
    domain: 'Cluster Operations',
    summary:
      'Production cluster architecture, etcd backup/restore, upgrades, CNI networking, storage classes, and live incident troubleshooting.',
    skills: ['Cluster Lifecycle', 'Networking & DNS', 'Troubleshooting', 'RBAC & etcd'],
    angleDeg: -90,
  },
  {
    code: 'CKAD',
    name: 'Certified Kubernetes Application Developer',
    domain: 'Cloud-Native Apps',
    summary:
      'Designing, building, and configuring resilient multi-container workloads, Helm charts, probes, jobs, and observability in Kubernetes.',
    skills: ['Pod Design', 'Helm & Config', 'Observability', 'Rollouts & Services'],
    angleDeg: -18,
  },
  {
    code: 'CKS',
    name: 'Certified Kubernetes Security Specialist',
    domain: 'Cluster & Runtime Security',
    summary:
      'Hardening production clusters, supply chain verification, network policies, admission controls, and runtime threat detection.',
    skills: ['Cluster Hardening', 'Supply Chain', 'NetworkPolicies', 'Runtime Security'],
    angleDeg: 54,
  },
  {
    code: 'KCSA',
    name: 'Kubernetes and Cloud Native Security Associate',
    domain: 'Security Foundations',
    summary:
      'Cloud-native security controls across the 4C’s model, compliance frameworks, threat modeling, and platform security posture.',
    skills: ['4C Security Model', 'Compliance', 'Threat Modeling', 'Control Plane'],
    angleDeg: 126,
  },
  {
    code: 'KCNA',
    name: 'Kubernetes and Cloud Native Associate',
    domain: 'Cloud-Native Ecosystem',
    summary:
      'End-to-end cloud-native architecture, container orchestration fundamentals, GitOps delivery, and CNCF observability standards.',
    skills: ['CNCF Ecosystem', 'Orchestration', 'GitOps', 'Cloud-Native Arch'],
    angleDeg: 198,
  },
];

const EARLIER_FOUNDATIONS = [
  {
    title: 'Google Cloud Digital Leader',
    issuer: 'Google Cloud',
    year: '2022',
    note: 'Foundational cloud concepts & GCP transformation',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2023',
    note: 'Foundational AWS architecture, security & billing',
  },
];

export const KubestronautShowcase: React.FC<KubestronautShowcaseProps> = ({ className = '' }) => {
  const [selectedCode, setSelectedCode] = useState<CertNode['code']>('CKS');

  const selected =
    KUBESTRONAUT_CERTS.find((c) => c.code === selectedCode) ?? KUBESTRONAUT_CERTS[0];

  const cx = 190;
  const cy = 185;
  const radius = 122;

  const positions = KUBESTRONAUT_CERTS.map((cert) => {
    const rad = (cert.angleDeg * Math.PI) / 180;
    return {
      ...cert,
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  });

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Main Kubestronaut Constellation + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Orbital Constellation */}
        <div
          className="lg:col-span-6 rounded-2xl border p-4 sm:p-5 flex flex-col items-center justify-center relative overflow-hidden"
          style={{
            backgroundColor: 'var(--card, #211D25)',
            borderColor: 'var(--border, #322B38)',
          }}
        >
          <div className="w-full flex items-center justify-between mb-1">
            <span
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold"
              style={{ color: 'var(--accent, #E8A86C)' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              CNCF Kubestronaut • 5/5
            </span>
            <span className="font-mono text-[11px]" style={{ color: 'var(--sage, #8AB896)' }}>
              All Active
            </span>
          </div>

          <svg
            viewBox="0 0 380 370"
            className="w-full max-w-[360px] h-auto select-none"
            role="img"
            aria-label="Interactive constellation of Jason's 5 CNCF Kubernetes certifications: CKA, CKAD, CKS, KCSA, KCNA"
          >
            <defs>
              <radialGradient id="kubeCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent, #E8A86C)" stopOpacity="0.32" />
                <stop offset="70%" stopColor="var(--accent, #E8A86C)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--accent, #E8A86C)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient glow behind center */}
            <circle cx={cx} cy={cy} r="145" fill="url(#kubeCoreGlow)" />

            {/* Outer & inner orbital rings */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeDasharray="4 6"
            />
            <circle
              cx={cx}
              cy={cy}
              r={radius * 0.56}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
            />

            {/* Pentagon constellation edges */}
            <polygon
              points={positions.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="var(--accent, #E8A86C)"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />

            {/* Spokes from center to each cert */}
            {positions.map((p) => {
              const isSelected = p.code === selectedCode;
              return (
                <line
                  key={`spoke-${p.code}`}
                  x1={cx}
                  y1={cy}
                  x2={p.x}
                  y2={p.y}
                  stroke={isSelected ? 'var(--accent, #E8A86C)' : 'currentColor'}
                  strokeOpacity={isSelected ? 0.85 : 0.14}
                  strokeWidth={isSelected ? 2 : 1}
                  strokeDasharray={isSelected ? undefined : '3 4'}
                />
              );
            })}

            {/* Central Kubestronaut emblem */}
            <g transform={`translate(${cx}, ${cy})`}>
              <circle
                r="42"
                fill="var(--bg, #17151A)"
                stroke="var(--accent, #E8A86C)"
                strokeWidth="1.8"
              />
              <circle
                r="36"
                fill="none"
                stroke="var(--accent, #E8A86C)"
                strokeOpacity="0.32"
                strokeDasharray="3 3"
              />
              <text
                x="0"
                y="-4"
                textAnchor="middle"
                fill="var(--accent, #E8A86C)"
                fontSize="16"
                fontWeight="700"
                fontFamily="Fraunces, Georgia, serif"
              >
                5 / 5
              </text>
              <text
                x="0"
                y="13"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.72"
                fontSize="8.5"
                letterSpacing="1.2"
                fontFamily="JetBrains Mono, monospace"
              >
                KUBESTRONAUT
              </text>
            </g>

            {/* 5 Interactive Cert Nodes */}
            {positions.map((p) => {
              const isSelected = p.code === selectedCode;
              return (
                <g
                  key={p.code}
                  transform={`translate(${p.x}, ${p.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${p.code}: ${p.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCode(p.code)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCode(p.code);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {isSelected && (
                    <circle
                      r="34"
                      fill="var(--accent, #E8A86C)"
                      fillOpacity="0.16"
                    />
                  )}
                  {/* Hexagonal badge */}
                  <polygon
                    points="0,-27 23.4,-13.5 23.4,13.5 0,27 -23.4,13.5 -23.4,-13.5"
                    fill={isSelected ? 'var(--accent, #E8A86C)' : 'var(--bg, #17151A)'}
                    stroke={isSelected ? 'var(--fg, #F3EAE0)' : 'var(--accent, #E8A86C)'}
                    strokeOpacity={isSelected ? 0.9 : 0.6}
                    strokeWidth={isSelected ? 2 : 1.5}
                    className="transition-all duration-200"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill={isSelected ? 'var(--bg, #17151A)' : 'currentColor'}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {p.code}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compact pill selector for quick mobile/keyboard switching */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
            {KUBESTRONAUT_CERTS.map((cert) => {
              const isSelected = cert.code === selectedCode;
              return (
                <button
                  key={cert.code}
                  type="button"
                  onClick={() => setSelectedCode(cert.code)}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-full border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--accent-soft, rgba(232, 168, 108, 0.18))'
                      : 'var(--bg, #17151A)',
                    borderColor: isSelected ? 'var(--accent, #E8A86C)' : 'var(--border, #322B38)',
                    color: isSelected ? 'var(--accent, #E8A86C)' : 'var(--muted, #B8A99A)',
                  }}
                >
                  {cert.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Certification Detail Panel */}
        <div
          className="lg:col-span-6 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between space-y-5"
          style={{
            backgroundColor: 'var(--card, #211D25)',
            borderColor: 'var(--border, #322B38)',
          }}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="font-mono text-sm font-bold px-3 py-1 rounded-lg"
                  style={{
                    backgroundColor: 'var(--accent-soft, rgba(232, 168, 108, 0.16))',
                    color: 'var(--accent, #E8A86C)',
                  }}
                >
                  {selected.code}
                </span>
                <span className="font-mono text-xs" style={{ color: 'var(--muted, #B8A99A)' }}>
                  {selected.domain}
                </span>
              </div>

              <span
                className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--sage-soft, rgba(138, 184, 150, 0.14))',
                  color: 'var(--sage, #8AB896)',
                }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active • CNCF
              </span>
            </div>

            <div>
              <h3
                className="text-xl sm:text-2xl font-serif font-semibold tracking-tight m-0"
                style={{ color: 'var(--fg, #F3EAE0)' }}
              >
                {selected.name}
              </h3>
              <p className="text-sm leading-relaxed mt-2 m-0" style={{ color: 'var(--muted, #B8A99A)' }}>
                {selected.summary}
              </p>
            </div>

            <div className="space-y-2">
              <div
                className="font-mono text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--muted, #B8A99A)' }}
              >
                Verified Competencies
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg, #17151A)',
                      borderColor: 'var(--border, #322B38)',
                      color: 'var(--fg, #F3EAE0)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Kubestronaut status callout */}
          <div
            className="rounded-xl border p-3.5 flex items-start gap-3"
            style={{
              backgroundColor: 'var(--bg, #17151A)',
              borderColor: 'var(--border, #322B38)',
            }}
          >
            <Award className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent, #E8A86C)' }} />
            <div className="text-xs leading-relaxed" style={{ color: 'var(--muted, #B8A99A)' }}>
              <strong style={{ color: 'var(--fg, #F3EAE0)' }}>CNCF Kubestronaut</strong> — awarded by the
              Cloud Native Computing Foundation for earning and maintaining all 5 official Kubernetes
              certifications simultaneously.
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Earlier Cloud Foundations strip */}
      <div
        className="rounded-2xl border px-4 sm:px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
        style={{
          backgroundColor: 'var(--card, #211D25)',
          borderColor: 'var(--border, #322B38)',
          opacity: 0.92,
        }}
      >
        <div className="flex items-center gap-2 shrink-0">
          <Cloud className="w-4 h-4" style={{ color: 'var(--muted, #B8A99A)' }} />
          <div>
            <div className="text-xs font-semibold" style={{ color: 'var(--fg, #F3EAE0)' }}>
              Earlier Cloud Foundations
            </div>
            <div className="text-[11px]" style={{ color: 'var(--muted, #B8A99A)' }}>
              Foundational certs earned earlier in my cloud journey
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {EARLIER_FOUNDATIONS.map((cert) => (
            <div
              key={cert.title}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs"
              style={{
                backgroundColor: 'var(--bg, #17151A)',
                borderColor: 'var(--border, #322B38)',
              }}
              title={cert.note}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--muted, #B8A99A)' }} />
              <span style={{ color: 'var(--fg, #F3EAE0)' }}>{cert.title}</span>
              <span className="font-mono text-[10px]" style={{ color: 'var(--muted, #B8A99A)' }}>
                {cert.year} • Earlier
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KubestronautShowcase;
