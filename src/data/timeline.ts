import type { TimelineYear } from '@/types/content';

/**
 * A realistic three-year plan for an experienced full-stack developer
 * studying 10–15 hours per week while working full time.
 * It is a plan, not a promise.
 */
export const timeline: TimelineYear[] = [
  {
    year: 1,
    title: 'From Full-Stack to Cloud/Data Engineering',
    subtitle: 'Build the data engineering foundation and ship your first AWS pipelines.',
    focus: [
      'Advanced SQL and data modeling',
      'Python for data engineering',
      'Linux, Git and networking confidence',
      'AWS fundamentals: IAM, S3, Lambda, Glue, Athena',
      'Batch ETL and data quality',
      'Portfolio projects and a clean GitHub profile',
    ],
    phases: ['phase-01', 'phase-02', 'phase-03', 'phase-04', 'phase-05', 'phase-06'],
    quarters: [
      {
        label: 'Q1 · Foundations',
        items: [
          'Phases 1–3: data concepts, Linux/networking/Git, Python for data',
          'Rewrite one Laravel reporting script in Python with tests',
          'Build the CSV processing and API extraction projects',
          'Start a learning log: one short note per study session',
        ],
      },
      {
        label: 'Q2 · SQL and pipelines',
        items: [
          'Phases 4–5: advanced SQL, EXPLAIN, CTEs, window functions, modeling',
          'Build the PostgreSQL pipeline and automated cleaning projects',
          'Practice 30 SQL interview-style questions',
          'Learn Docker basics well enough to run PostgreSQL and Python reproducibly',
        ],
      },
      {
        label: 'Q3 · AWS core',
        items: [
          'Phase 6: IAM, S3, EC2/VPC, Lambda, Glue, Athena, Redshift basics',
          'Build the S3 data lake and S3 + Lambda pipeline',
          'Set AWS Budgets and clean up every lab',
          'Write one architecture diagram and one cost note per project',
        ],
      },
      {
        label: 'Q4 · First portfolio',
        items: [
          'Finish Glue ETL and Athena analytics projects',
          'Polish 3 projects with README, diagram, tests and screenshots',
          'Run mock interviews on SQL, Python and pipeline design',
          'Apply for junior/mid data engineering roles or internal transfers',
        ],
      },
    ],
    projects: ['proj-01', 'proj-02', 'proj-03', 'proj-04', 'proj-06', 'proj-07', 'proj-08', 'proj-09'],
    certification: 'Optional Cloud Practitioner early; aim to be ready for Data Engineer – Associate by the end of Year 2.',
    target:
      'Junior-to-mid data engineering responsibilities: build and maintain batch pipelines, write production SQL, and operate basic AWS data services under review.',
    caveat:
      'You are not restarting as a junior programmer. Your application experience is an advantage, but you still need evidence of data-specific skills.',
  },
  {
    year: 2,
    title: 'Professional Data Engineering',
    subtitle: 'Move from “pipelines that work” to pipelines that are reliable, scalable and owned.',
    focus: [
      'PySpark and distributed processing',
      'Airflow orchestration and backfills',
      'Redshift and dimensional warehousing',
      'Kinesis/Kafka streaming fundamentals',
      'Terraform, Docker and CI/CD',
      'Production reliability, monitoring and cost',
      'AWS Data Engineer – Associate',
    ],
    phases: ['phase-07', 'phase-08', 'phase-09', 'phase-10', 'phase-11'],
    quarters: [
      {
        label: 'Q1 · Spark and orchestration',
        items: [
          'Phase 7: Spark architecture, DataFrames, shuffle, partitioning and skew',
          'Build the PySpark big-data project with a performance report',
          'Phase 8: Airflow DAGs, sensors, retries and backfills',
          'Move one earlier pipeline into Airflow and make it idempotent',
        ],
      },
      {
        label: 'Q2 · Warehouse and streaming',
        items: [
          'Phase 9: Redshift, columnar storage, distribution/sort keys, dbt basics',
          'Build the Redshift warehouse project',
          'Phase 10: Kafka/Kinesis concepts and windowing',
          'Build the streaming project with a replay procedure',
        ],
      },
      {
        label: 'Q3 · Production engineering',
        items: [
          'Phase 11: Docker, Terraform, GitHub Actions, monitoring and security',
          'Containerise a pipeline and add CI tests',
          'Provision one environment with Terraform',
          'Add CloudWatch dashboards, alarms and a runbook',
        ],
      },
      {
        label: 'Q4 · Certification and depth',
        items: [
          'Take the AWS Data Engineer – Associate exam when practice scores are consistently strong',
          'Complete the production-ready pipeline project',
          'Write two deep-dive posts: one on Spark tuning, one on pipeline reliability',
          'Target roles with real pipeline ownership, not only dashboard maintenance',
        ],
      },
    ],
    projects: ['proj-11', 'proj-12', 'proj-13', 'proj-14', 'proj-15', 'proj-19'],
    certification: 'AWS Certified Data Engineer – Associate (DEA-C01) is the priority. SAA-C03 is optional afterwards.',
    target:
      'Data Engineer / Cloud Data Engineer: independently own batch and streaming pipelines, model warehouse data, and operate production workloads with monitoring and cost awareness.',
    caveat:
      'Job titles vary widely. Judge roles by the work — pipeline ownership, data modeling, production responsibility — not by the title alone.',
  },
  {
    year: 3,
    title: 'Advanced Cloud Data Engineering',
    subtitle: 'Think in platforms, governance and architecture — and prepare for international remote work.',
    focus: [
      'Lakehouse and open table formats',
      'Data platform architecture and multi-account design',
      'Governance, lineage and privacy',
      'DataOps and platform reliability',
      'AI data pipelines and RAG foundations',
      'Architecture communication and remote interview preparation',
    ],
    phases: ['phase-11', 'phase-12'],
    quarters: [
      {
        label: 'Q1 · Lakehouse and governance',
        items: [
          'Phase 12: lakehouse, Iceberg/Hudi/Delta, schema evolution and time travel',
          'Build the end-to-end lakehouse capstone',
          'Add Lake Formation permissions, lineage and a data dictionary',
          'Document trade-offs, not just steps',
        ],
      },
      {
        label: 'Q2 · Platform and DataOps',
        items: [
          'Multi-environment Terraform modules and OIDC-based CI/CD',
          'Observability: freshness, volume, schema and lineage monitoring',
          'Cost guardrails, tagging and budget alerts',
          'Run a failure drill and write an incident review',
        ],
      },
      {
        label: 'Q3 · AI data engineering',
        items: [
          'Embeddings, chunking, vector search and RAG data pipelines',
          'Build a small document ingestion and retrieval pipeline',
          'Evaluate retrieval quality and cost',
          'Decide whether AI engineering is a specialisation or a supporting skill for you',
        ],
      },
      {
        label: 'Q4 · Career leverage',
        items: [
          'Finish two professional capstones with measurable outcomes',
          'Prepare system-design and data-engineering interview stories',
          'Practice English architecture explanations and behavioural interviews',
          'Apply selectively to remote/international roles with strong role fit',
        ],
      },
    ],
    projects: ['proj-16', 'proj-17', 'proj-18', 'proj-20'],
    certification: 'No additional certification required. Depth, architecture writing and production stories matter more now.',
    target:
      'Mid-level to senior-track Cloud Data Engineering capabilities: design and operate platforms, lead a pipeline domain, and communicate architecture and trade-offs.',
    caveat:
      'This does not guarantee a senior title in three years. Progression depends on real production responsibility, project complexity, mentorship, interview performance and market conditions.',
  },
];

export const studyAssumptions = [
  '10–15 focused study hours per week, alongside a full-time job.',
  'Roughly 45 weeks of study per year, allowing for holidays, illness and busy work periods.',
  'At least 60% of study time is hands-on, not video watching.',
  'Each phase ends with a small deliverable, not just a completed lesson list.',
  'AWS labs are destroyed after use and tracked against a small monthly budget.',
  'Progress is measured by what you can build and explain, not by hours logged.',
];

export const weeklyRhythm = [
  {
    day: '2 weekdays',
    activity: '60–90 minutes of focused lessons plus one small exercise.',
  },
  {
    day: '1 weekday',
    activity: 'Project work only: write code, debug, document.',
  },
  {
    day: 'Weekend block',
    activity: '3–4 hours of deep project work and one architecture write-up.',
  },
  {
    day: 'Weekly review',
    activity: '30 minutes: update notes, check progress, plan the next week.',
  },
];

export const careerReadinessSignals = [
  'You can explain why a pipeline is idempotent and demonstrate a safe rerun.',
  'You can read EXPLAIN and explain a query-plan change.',
  'You can choose between S3, Redshift and Athena for a workload and defend the trade-off.',
  'You have handled a failed production-style run with logs, retries and a runbook.',
  'You can estimate the monthly cost of a small AWS data architecture.',
  'You can describe data quality checks you would add before trusting a dataset.',
  'You can explain a Spark shuffle problem and how you fixed it.',
  'You can secure data with IAM, encryption and least privilege.',
  'You can communicate an architecture to both engineers and non-technical stakeholders.',
];
