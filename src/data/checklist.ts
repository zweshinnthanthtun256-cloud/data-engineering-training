import type { ChecklistItem } from '@/types/content';

/** Career-readiness checklist used on the Progress page. */
export const checklist: ChecklistItem[] = [
  // Foundation
  {
    id: 'chk-sql-window',
    category: 'Foundation',
    label: 'Write window functions and CTEs without looking up syntax',
    description: 'You can rank, aggregate and deduplicate with OVER(), and structure multi-step SQL with WITH clauses.',
  },
  {
    id: 'chk-explain',
    category: 'Foundation',
    label: 'Read EXPLAIN ANALYZE and act on the plan',
    description: 'Spot sequential scans, bad row estimates, expensive joins and unnecessary sorting, then propose a fix.',
  },
  {
    id: 'chk-python',
    category: 'Foundation',
    label: 'Write tested Python for data processing',
    description: 'Use type hints, virtual environments, pytest, logging and small functions with clear inputs and outputs.',
  },
  {
    id: 'chk-linux',
    category: 'Foundation',
    label: 'Debug a Linux server or container comfortably',
    description: 'Inspect processes, permissions, ports, disk usage, environment variables and logs without guessing.',
  },
  {
    id: 'chk-modeling',
    category: 'Foundation',
    label: 'Design a star schema with a clear grain',
    description: 'Choose facts and dimensions, handle SCD Type 2 and explain why a denormalized model fits analytics.',
  },
  {
    id: 'chk-aws-iam',
    category: 'Foundation',
    label: 'Apply least-privilege IAM and protect secrets',
    description: 'Use roles instead of access keys, scope policies to resources, encrypt data and never commit credentials.',
  },

  // Portfolio
  {
    id: 'chk-portfolio-batch',
    category: 'Portfolio',
    label: 'Publish at least three batch pipeline projects',
    description: 'Each has a README, architecture diagram, tests, sample synthetic data and a clear problem statement.',
  },
  {
    id: 'chk-portfolio-aws',
    category: 'Portfolio',
    label: 'Show AWS data services in real projects',
    description: 'S3, Glue, Athena, Lambda and Redshift appear in working projects, not just certificates or course lists.',
  },
  {
    id: 'chk-portfolio-stream',
    category: 'Portfolio',
    label: 'Build one streaming project with replay',
    description: 'A producer, a consumer, windowed metrics, dead-letter handling and documented delivery semantics.',
  },
  {
    id: 'chk-portfolio-capstone',
    category: 'Portfolio',
    label: 'Complete one end-to-end lakehouse or platform capstone',
    description: 'Ingestion through serving, orchestrated, tested, governed and documented with trade-offs.',
  },
  {
    id: 'chk-portfolio-github',
    category: 'Portfolio',
    label: 'Present a clean GitHub profile and resume',
    description: 'Pinned repositories, consistent READMEs, resume bullets with measurable outcomes and no tutorial clones.',
  },

  // Production
  {
    id: 'chk-prod-idempotent',
    category: 'Production',
    label: 'Make a pipeline safe to rerun',
    description: 'You can explain upserts, partition overwrite, checkpoints and backfill without creating duplicates.',
  },
  {
    id: 'chk-prod-orchestration',
    category: 'Production',
    label: 'Orchestrate with Airflow or Step Functions',
    description: 'Dependencies, retries, sensors, failure alerts and logical dates are used intentionally.',
  },
  {
    id: 'chk-prod-quality',
    category: 'Production',
    label: 'Add automated data-quality gates',
    description: 'Null, uniqueness, referential integrity, freshness and volume checks block bad data downstream.',
  },
  {
    id: 'chk-prod-observability',
    category: 'Production',
    label: 'Monitor pipelines with logs, metrics and alerts',
    description: 'CloudWatch dashboards and alarms, structured logs and a documented response to each alert.',
  },
  {
    id: 'chk-prod-iac',
    category: 'Production',
    label: 'Provision infrastructure with Terraform and CI/CD',
    description: 'Remote state, modules, reviewed plans, an automated test workflow and no console-only environments.',
  },
  {
    id: 'chk-prod-cost',
    category: 'Production',
    label: 'Explain and control the cost of your architecture',
    description: 'You can estimate monthly cost, identify the biggest drivers and use lifecycle, partitioning or budgets to control it.',
  },
  {
    id: 'chk-prod-incident',
    category: 'Production',
    label: 'Run a failure drill and document the recovery',
    description: 'A runbook covers detection, diagnosis, recovery and rollback, and you have exercised it.',
  },

  // Career
  {
    id: 'chk-career-cert',
    category: 'Career',
    label: 'Earn the AWS Data Engineer – Associate (or equivalent evidence)',
    description: 'Certification supports your portfolio; it does not replace projects or production stories.',
  },
  {
    id: 'chk-career-interview',
    category: 'Career',
    label: 'Practice SQL, Python and data-system design interviews',
    description: 'You can solve problems aloud, explain trade-offs and tell STAR stories about failures and improvements.',
  },
  {
    id: 'chk-career-english',
    category: 'Career',
    label: 'Explain an architecture in English',
    description: 'You can present a project in 5 minutes to a technical and non-technical audience, in both Myanmar and English.',
  },
  {
    id: 'chk-career-network',
    category: 'Career',
    label: 'Engage with the data community and apply deliberately',
    description: 'Share learnings, ask good questions, follow up on applications and target roles with real pipeline ownership.',
  },
];

export const checklistByCategory = {
  Foundation: checklist.filter((item) => item.category === 'Foundation'),
  Portfolio: checklist.filter((item) => item.category === 'Portfolio'),
  Production: checklist.filter((item) => item.category === 'Production'),
  Career: checklist.filter((item) => item.category === 'Career'),
};
