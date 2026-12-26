export type CompanyId = 'swiss-as' | 'accenture' | 'capgemini' | 'cineca' | 'unibo';

export interface Profile {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  location: string;
  origin: string;
  relocatedYear: number;
  statusText: string;
  bio: string[];
  email: string;
  github: string;
  linkedin: string;
  education: {
    institution: string;
    companyId: CompanyId;
    degree: string;
    year: string;
    location: string;
  };
}

export interface ExperienceItem {
  id: Exclude<CompanyId, 'unibo'>;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
}

export interface CertificationItem {
  id: string;
  code: string;
  name: string;
  issuer: string;
  status: 'active' | 'archived';
  suite: 'kubestronaut' | 'foundations';
  year?: string;
  focus: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  stars?: number;
  url: string;
  status: 'shipped' | 'in-progress';
  category: 'AI & Agents' | 'Kubernetes & DevOps' | 'Backend & Systems';
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export interface JourneyStop {
  id: string;
  city: string;
  country: string;
  years: string;
  milestone: string;
  companyId: CompanyId;
  note: string;
}

export const PROFILE: Profile = {
  name: 'Jason',
  handle: 'jazzshu',
  role: 'Cloud, Kubernetes & AI Infrastructure Engineer',
  tagline:
    'Building calm, resilient Kubernetes platforms by day and local-first AI infrastructure by night.',
  location: 'Basel, Switzerland',
  origin: 'Bologna & Milan, Italy',
  relocatedYear: 2023,
  statusText: 'Basel, CH · CNCF Kubestronaut (5/5)',
  bio: [
    'Computer Science graduate from the University of Bologna (2021). I began my engineering career in Italy—moving from Bologna to Milan—before relocating to Basel, Switzerland in 2023.',
    'At Swiss AviationSoftware, I engineer cloud-native backend systems and Kubernetes platforms on GKE with Java, Spring Boot, Helm, ActiveMQ Artemis, Grafana, and GitLab CI.',
    'Beyond core cloud infrastructure, I am expanding deeply into AI infrastructure and MLOps: building Python and Go tooling, MCP servers, local LLM workflows on Apple Silicon (LM Studio, Ollama, MLX), and a Kubernetes AI Incident Investigator.',
  ],
  email: 'jasonshuyinta@gmail.com',
  github: 'https://github.com/jazzshu',
  linkedin: 'https://www.linkedin.com/in/jasonshuyinta/',
  education: {
    institution: 'University of Bologna',
    companyId: 'unibo',
    degree: 'B.Sc. in Computer Science',
    year: '2021',
    location: 'Bologna, Italy',
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'swiss-as',
    company: 'Swiss AviationSoftware',
    role: 'Cloud Backend Engineer',
    period: '2023 — Present',
    location: 'Basel, Switzerland',
    current: true,
    summary:
      'Designing and operating cloud-native backend services and Kubernetes infrastructure for mission-critical aviation maintenance software.',
    highlights: [
      'Architect and maintain production workloads on Google Kubernetes Engine (GKE) using Helm charts and automated GitLab CI pipelines.',
      'Engineer event-driven messaging and identity integrations with ActiveMQ Artemis, Spring, and Keycloak.',
      'Build observability dashboards and alerting workflows in Grafana across containerized Linux environments.',
    ],
    tech: [
      'Kubernetes',
      'GKE',
      'Helm',
      'GitLab CI',
      'ActiveMQ Artemis',
      'Grafana',
      'Docker',
      'Linux',
      'Spring',
      'GCP',
      'Keycloak',
    ],
  },
  {
    id: 'accenture',
    company: 'Accenture',
    role: 'Backend Developer',
    period: '2022 — 2023',
    location: 'Milan, Italy',
    summary:
      'Built and maintained enterprise Java services with full-stack observability and automated delivery pipelines.',
    highlights: [
      'Developed high-throughput REST services using Java 8, Spring Boot, Spring MVC, and Hibernate.',
      'Managed hybrid persistence layers spanning MongoDB and Microsoft SQL Server.',
      'Monitored production reliability with Dynatrace and the ELK stack while streamlining CI/CD via Jenkins, Azure DevOps, Maven, and SonarQube.',
    ],
    tech: [
      'Java 8',
      'Spring Boot',
      'Spring MVC',
      'MongoDB',
      'SQL Server',
      'Dynatrace',
      'ELK Stack',
      'Jenkins',
      'Azure DevOps',
      'Maven',
      'Hibernate',
      'SonarQube',
    ],
  },
  {
    id: 'capgemini',
    company: 'Capgemini',
    role: 'Backend Developer',
    period: '2021 — 2022',
    location: 'Bologna, Italy',
    summary:
      'Delivered modern API backends and web integrations for enterprise clients across Java and React stacks.',
    highlights: [
      'Implemented modular REST APIs in Java 8/11 with Spring Boot, Spring MVC, and OpenAPI/Swagger documentation.',
      'Collaborated on frontend features in React JS backed by MySQL databases.',
      'Automated builds and releases with Maven, Gradle, and Jenkins.',
    ],
    tech: [
      'Java 8/11',
      'Spring Boot',
      'Spring MVC',
      'REST APIs',
      'Swagger',
      'Maven',
      'Gradle',
      'React JS',
      'MySQL',
      'Jenkins',
    ],
  },
  {
    id: 'cineca',
    company: 'Cineca',
    role: 'Web Developer',
    period: '2021',
    location: 'Bologna, Italy',
    summary:
      'Contributed full-stack web integrations at Italy’s premier supercomputing and research consortium.',
    highlights: [
      'Built and integrated PHP web modules for internal and academic web platforms.',
      'Participated in peer code reviews and collaborative engineering workflows.',
    ],
    tech: ['PHP', 'Full-Stack Web', 'Code Reviews'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  // Active CNCF Kubestronaut 5/5 Suite
  {
    id: 'cka',
    code: 'CKA',
    name: 'Certified Kubernetes Administrator',
    issuer: 'CNCF · Linux Foundation',
    status: 'active',
    suite: 'kubestronaut',
    focus: 'Cluster architecture, scheduling, networking, storage, and troubleshooting.',
  },
  {
    id: 'ckad',
    code: 'CKAD',
    name: 'Certified Kubernetes Application Developer',
    issuer: 'CNCF · Linux Foundation',
    status: 'active',
    suite: 'kubestronaut',
    focus: 'Cloud-native application design, deployment patterns, observability, and configuration.',
  },
  {
    id: 'cks',
    code: 'CKS',
    name: 'Certified Kubernetes Security Specialist',
    issuer: 'CNCF · Linux Foundation',
    status: 'active',
    suite: 'kubestronaut',
    focus: 'Cluster hardening, supply-chain security, runtime protection, and least privilege.',
  },
  {
    id: 'kcna',
    code: 'KCNA',
    name: 'Kubernetes and Cloud Native Associate',
    issuer: 'CNCF · Linux Foundation',
    status: 'active',
    suite: 'kubestronaut',
    focus: 'Cloud-native fundamentals, container orchestration, GitOps, and observability.',
  },
  {
    id: 'kcsa',
    code: 'KCSA',
    name: 'Kubernetes and Cloud Native Security Associate',
    issuer: 'CNCF · Linux Foundation',
    status: 'active',
    suite: 'kubestronaut',
    focus: 'Cloud-native threat modeling, compliance, and Kubernetes security primitives.',
  },
  // Earlier / Archived Cloud Foundations
  {
    id: 'aws-ccp',
    code: 'AWS CCP',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'archived',
    suite: 'foundations',
    year: '2023',
    focus: 'Core AWS cloud architecture, security, pricing, and operational fundamentals.',
  },
  {
    id: 'gcp-cdl',
    code: 'GCP CDL',
    name: 'Google Cloud Digital Leader',
    issuer: 'Google Cloud',
    status: 'archived',
    suite: 'foundations',
    year: '2022',
    focus: 'Cloud transformation, infrastructure modernization, and data foundations on GCP.',
  },
];

export const KUBESTRONAUT_CERTS = CERTIFICATIONS.filter(
  (cert) => cert.suite === 'kubestronaut',
);

export const ARCHIVED_CERTS = CERTIFICATIONS.filter(
  (cert) => cert.suite === 'foundations',
);

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kubectllama',
    name: 'kubectllama',
    tagline: 'Natural language to kubectl, powered by local LLMs.',
    description:
      'A lightweight Go CLI that translates plain-English cluster questions into safe, inspectable kubectl commands using local language models—no cloud API key required.',
    tech: ['Go', 'Local LLMs', 'Kubernetes', 'CLI'],
    stars: 6,
    url: 'https://github.com/jazzshu/kubectllama',
    status: 'shipped',
    category: 'AI & Agents',
    featured: true,
  },
  {
    id: 'k8s-ai-investigator',
    name: 'Kubernetes AI Incident Investigator',
    tagline: 'Local-first AI agent for diagnosing Kubernetes pod failures & anomalies.',
    description:
      'An AI-assisted operations agent that inspects pod crash loops, container logs, events, and cluster anomalies over MCP using local LLMs running on Apple Silicon (MLX / Ollama / LM Studio).',
    tech: ['Python', 'Go', 'MCP', 'Local LLMs', 'Apple Silicon', 'Kubernetes'],
    url: 'https://github.com/jazzshu',
    status: 'in-progress',
    category: 'AI & Agents',
    featured: true,
  },
  {
    id: 'reverse-proxy',
    name: 'reverse-proxy',
    tagline: 'Lightweight custom reverse proxy for routing & traffic inspection.',
    description:
      'A minimal, hackable Node.js reverse proxy server built from scratch to explore HTTP forwarding, dynamic upstream routing, and request/response inspection.',
    tech: ['Node.js', 'JavaScript', 'HTTP', 'Networking'],
    stars: 2,
    url: 'https://github.com/jazzshu/reverse-proxy',
    status: 'shipped',
    category: 'Backend & Systems',
  },
  {
    id: 'postgres-backup-b2',
    name: 'postgres-backup-b2',
    tagline: 'Automated encrypted PostgreSQL snapshots to Backblaze B2.',
    description:
      'A reliable shell-based DevOps pipeline that dumps, encrypts, and ships scheduled PostgreSQL backups straight to Backblaze B2 object storage.',
    tech: ['Shell', 'PostgreSQL', 'Backblaze B2', 'DevOps'],
    url: 'https://github.com/jazzshu/postgres-backup-b2',
    status: 'shipped',
    category: 'Kubernetes & DevOps',
  },
  {
    id: 'microservices',
    name: 'microservices & SpringKafka',
    tagline: 'Event-driven Spring Boot microservices with Kafka & RabbitMQ.',
    description:
      'A distributed microservices reference architecture featuring service discovery, centralized Spring Cloud Config, and asynchronous event streaming across Kafka and RabbitMQ.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'RabbitMQ', 'Spring Cloud'],
    stars: 3,
    url: 'https://github.com/jazzshu/microservices',
    status: 'shipped',
    category: 'Backend & Systems',
  },
  {
    id: 'finance-app',
    name: 'FinanceApp',
    tagline: 'Personal budgeting backed by a Neo4j graph database & JWT auth.',
    description:
      'A personal finance and budgeting backend modeling accounts, categories, and transactions as connected graph relationships in Neo4j, secured with stateless JWT authentication.',
    tech: ['Java', 'Spring Boot', 'Neo4j', 'JWT'],
    stars: 3,
    url: 'https://github.com/jazzshu/FinanceApp',
    status: 'shipped',
    category: 'Backend & Systems',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cloud-k8s',
    label: 'Cloud & Kubernetes',
    description: 'Production orchestration, security hardening, and cloud platforms.',
    skills: ['Kubernetes', 'GKE', 'GCP', 'Helm', 'Docker', 'Linux', 'Keycloak'],
  },
  {
    id: 'ai-infra',
    label: 'AI Infrastructure & Agents',
    description: 'Local-first LLM inference, agent protocols, and K8s AI tooling.',
    skills: ['AI Agents', 'MCP', 'Ollama', 'LM Studio', 'Apple Silicon MLX', 'Local LLMs', 'MLOps'],
  },
  {
    id: 'backend-messaging',
    label: 'Backend & Messaging',
    description: 'Resilient distributed APIs, event brokers, and polyglot storage.',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'ActiveMQ Artemis',
      'Kafka',
      'RabbitMQ',
      'PostgreSQL',
      'MongoDB',
      'Neo4j',
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    description: 'Pragmatic tooling from enterprise JVM services to fast CLIs.',
    skills: ['Java', 'Python', 'Go', 'TypeScript', 'JavaScript', 'Shell / Bash', 'SQL'],
  },
  {
    id: 'cicd-observability',
    label: 'CI/CD & Observability',
    description: 'Automated delivery pipelines, telemetry, and production visibility.',
    skills: ['GitLab CI', 'Grafana', 'ELK Stack', 'Dynatrace', 'Jenkins', 'Azure DevOps', 'SonarQube'],
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'bologna',
    city: 'Bologna',
    country: 'Italy',
    years: '2018 — 2022',
    milestone: 'University of Bologna → Cineca → Capgemini',
    companyId: 'unibo',
    note: 'Graduated in Computer Science (2021) and started building production web & Java systems.',
  },
  {
    id: 'milan',
    city: 'Milan',
    country: 'Italy',
    years: '2022 — 2023',
    milestone: 'Accenture',
    companyId: 'accenture',
    note: 'Scaled enterprise Spring Boot backends with Dynatrace, ELK observability, and CI/CD.',
  },
  {
    id: 'basel',
    city: 'Basel',
    country: 'Switzerland',
    years: '2023 — Present',
    milestone: 'Swiss AviationSoftware',
    companyId: 'swiss-as',
    note: 'Relocated to Switzerland, earned all 5/5 CNCF Kubestronaut certs, and began building AI infra.',
  },
];
