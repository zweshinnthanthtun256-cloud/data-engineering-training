import type { Project } from '@/types/content';

/**
 * 20 hands-on projects, ordered from beginner to professional.
 * Every project uses synthetic data only. Banking and financial projects
 * must never contain real customer or transaction data.
 */
export const projects: Project[] = [
  {
    id: 'proj-01',
    order: 1,
    title: 'Python CSV Data Processing',
    level: 'Beginner',
    duration: '4–6 hours',
    phaseIds: ['phase-01', 'phase-03'],
    objective:
      'Build a small, tested Python program that reads messy branch sales CSV files, cleans them, and produces a reliable daily summary.',
    businessProblem:
      'A retail company receives one CSV per branch every day. Column names differ, dates use different formats, some rows are duplicated, and head office needs one trusted daily sales summary instead of five spreadsheets.',
    technologies: ['Python 3.12', 'pandas', 'pytest', 'pathlib', 'csv'],
    architecture: {
      caption: 'CSV ingestion → validation → cleaning → daily summary',
      mermaid: `flowchart LR
  A[Branch CSV files] --> B[Load with pandas]
  B --> C[Schema and type checks]
  C --> D[Clean: dates, duplicates, nulls]
  D --> E[Daily summary DataFrame]
  E --> F[output/daily_sales.csv]
  E --> G[quality_report.json]
  C -->|invalid rows| H[rejected_rows.csv]`,
    },
    steps: [
      'Create a virtual environment, install pandas and pytest, and initialise a Git repository with a README.',
      'Generate three synthetic branch CSV files with different column orders and two date formats.',
      'Write a loader that normalises column names (lowercase, snake_case) and parses dates explicitly.',
      'Validate required columns, numeric amount fields and allowed currency values; write rejected rows to a separate file.',
      'Remove exact duplicates and de-duplicate business keys (branch_id + order_id), keeping the latest record.',
      'Aggregate revenue, order count and average order value per day and per branch.',
      'Write the summary to CSV and a JSON quality report containing row counts and rejection reasons.',
      'Add pytest tests for date parsing, duplicate handling, invalid amounts and an empty input file.',
      'Add a CLI entry point: python -m sales_report --input data/raw --output data/processed.',
    ],
    repoStructure: `python-csv-sales-report/
├── data/
│   ├── raw/
│   └── processed/
├── src/sales_report/
│   ├── __init__.py
│   ├── cli.py
│   ├── loader.py
│   ├── cleaning.py
│   ├── validation.py
│   └── report.py
├── tests/
│   ├── test_cleaning.py
│   ├── test_validation.py
│   └── test_report.py
├── requirements.txt
├── README.md
└── .gitignore`,
    expectedOutput: [
      'A repeatable command that turns raw CSVs into one daily_sales.csv.',
      'A rejected_rows.csv that explains every dropped row.',
      'A quality report with input, valid, rejected and output row counts.',
      'A green pytest run covering the main edge cases.',
    ],
    skills: ['Python project structure', 'pandas data cleaning', 'Defensive validation', 'Unit testing', 'CLI design'],
    resumeDescription:
      'Built a tested Python ETL utility that normalised multi-source CSV sales data, rejected invalid records with an audit trail, and generated daily branch revenue summaries with automated quality reporting.',
    resourceIds: ['python-tutorial', 'pandas-docs', 'pytest-docs', 'kaggle-pandas', 'automate-boring-stuff'],
  },
  {
    id: 'proj-02',
    order: 2,
    title: 'Python API Data Extraction',
    level: 'Beginner',
    duration: '5–8 hours',
    phaseIds: ['phase-03', 'phase-05'],
    objective:
      'Extract paginated data from a public REST API safely, handle rate limits and failures, and store raw plus normalised data for later analysis.',
    businessProblem:
      'A team needs daily exchange-rate and weather data from public APIs, but the endpoints paginate, occasionally return 429/500 errors, and the same records must not be duplicated on reruns.',
    technologies: ['Python', 'requests', 'tenacity', 'pydantic', 'JSON', 'Parquet'],
    architecture: {
      caption: 'Resilient API extraction with incremental state',
      mermaid: `flowchart LR
  A[Scheduler] --> B[Extractor CLI]
  B --> C{Rate limit / retry}
  C --> D[REST API pages]
  D --> E[Raw JSON archive]
  E --> F[Schema validation]
  F --> G[Normalised Parquet]
  G --> H[Watermark state]
  H --> B`,
    },
    steps: [
      'Choose a free public API and document its authentication, pagination and rate-limit rules.',
      'Create a requests.Session with a timeout, User-Agent and retry policy for 429 and 5xx responses.',
      'Implement page-by-page extraction with a maximum page guard to avoid infinite loops.',
      'Save each raw response unchanged under data/raw/source/ingest_date=YYYY-MM-DD/.',
      'Validate records with pydantic models and log rejected records with the reason.',
      'Normalise nested JSON into a flat table and write Parquet partitioned by date.',
      'Persist a watermark (last successful timestamp or cursor) and skip already-processed pages on rerun.',
      'Add tests using responses or requests-mock for pagination, retry and malformed payloads.',
      'Document how to run the extractor and how to recover from a partial failure.',
    ],
    repoStructure: `api-extractor/
├── src/extractor/
│   ├── client.py
│   ├── models.py
│   ├── pipeline.py
│   └── state.py
├── tests/
├── data/raw/
├── data/curated/
├── .env.example
├── requirements.txt
└── README.md`,
    expectedOutput: [
      'Raw JSON responses archived immutably for audit.',
      'A clean Parquet dataset with one row per API record.',
      'A watermark file proving incremental reruns do not duplicate data.',
      'Tests that simulate 429, 500 and malformed JSON responses.',
    ],
    skills: ['HTTP and REST', 'Retries and backoff', 'Pagination', 'Data validation', 'Incremental extraction'],
    resumeDescription:
      'Developed a resilient Python API ingestion service with retry/backoff, pagination, schema validation and watermark-based incremental loading, archiving raw payloads and producing analytics-ready Parquet datasets.',
    resourceIds: ['requests-docs', 'python-tutorial', 'pandas-docs', 'mdn-http', 'pytest-docs'],
  },
  {
    id: 'proj-03',
    order: 3,
    title: 'PostgreSQL Data Pipeline',
    level: 'Beginner',
    duration: '6–10 hours',
    phaseIds: ['phase-04', 'phase-05'],
    objective:
      'Move data from a raw staging table into a modelled analytics schema in PostgreSQL using SQL transformations, idempotent loads and data-quality checks.',
    businessProblem:
      'An application writes orders and customers into an OLTP PostgreSQL database. Analysts run heavy queries directly against production and slow it down. The company needs a separate analytics schema refreshed every night.',
    technologies: ['PostgreSQL 16', 'SQL', 'Python', 'psycopg', 'Docker Compose'],
    architecture: {
      caption: 'OLTP → staging → analytics marts in PostgreSQL',
      mermaid: `flowchart LR
  A[(OLTP PostgreSQL)] -->|extract| B[(staging schema)]
  B -->|clean and validate| C[(analytics schema)]
  C --> D[dim_customer]
  C --> E[dim_product]
  C --> F[fct_orders]
  D --> G[Daily revenue mart]
  E --> G
  F --> G`,
    },
    steps: [
      'Run PostgreSQL locally with Docker Compose and create oltp, staging and analytics schemas.',
      'Create synthetic customers, products and orders tables with realistic keys and timestamps.',
      'Write an incremental extract that copies only rows changed since the last watermark.',
      'Load into staging with a temp table plus INSERT ... ON CONFLICT to make reruns idempotent.',
      'Add data-quality checks: null business keys, orphan foreign keys, negative amounts and future dates.',
      'Transform staging data into dim_customer, dim_product and fct_orders using SQL.',
      'Build a daily revenue mart with date, country, category and order count measures.',
      'Schedule the pipeline with cron or a Makefile target and log each run to pipeline_runs.',
      'Write SQL tests that fail the run when duplicate order IDs or broken relationships appear.',
    ],
    repoStructure: `postgres-analytics-pipeline/
├── docker-compose.yml
├── sql/
│   ├── 01_schemas.sql
│   ├── 02_seed_synthetic.sql
│   ├── 10_staging_load.sql
│   ├── 20_dimensions.sql
│   ├── 30_fact_orders.sql
│   └── 90_quality_checks.sql
├── src/pipeline/
│   ├── extract.py
│   ├── load.py
│   └── run.py
├── tests/
└── README.md`,
    expectedOutput: [
      'A local PostgreSQL analytics database that can be rebuilt from scratch.',
      'Idempotent loads proven by running the pipeline twice with identical row counts.',
      'A star schema with two dimensions and one fact table.',
      'A quality-check report that blocks bad loads.',
    ],
    skills: ['Advanced SQL', 'Star schema basics', 'Idempotent loading', 'Transactions', 'Data quality checks'],
    resumeDescription:
      'Designed a PostgreSQL analytics pipeline that incrementally replicated OLTP data into a star schema, enforced idempotent upserts and automated data-quality gates, removing analytical load from the production database.',
    resourceIds: ['postgres-docs', 'sqlbolt', 'mode-sql', 'docker-docs', 'sqlalchemy-docs'],
  },
  {
    id: 'proj-04',
    order: 4,
    title: 'Automated Data Cleaning & Quality',
    level: 'Beginner',
    duration: '5–8 hours',
    phaseIds: ['phase-03', 'phase-05'],
    objective:
      'Create a reusable cleaning and validation layer that turns a deliberately messy dataset into a trusted dataset with measurable quality metrics.',
    businessProblem:
      'A marketing team exports leads from several systems. Emails are malformed, phone numbers have mixed formats, countries are inconsistent, and duplicate contacts inflate campaign costs.',
    technologies: ['Python', 'pandas', 'pandera', 'Great Expectations concepts', 'pytest'],
    architecture: {
      caption: 'Quality-gated cleaning pipeline',
      mermaid: `flowchart TB
  A[Raw leads] --> B[Profiling report]
  B --> C[Cleaning rules]
  C --> D[Schema validation]
  D -->|pass| E[Curated leads]
  D -->|fail| F[Quarantine table]
  E --> G[Quality metrics]
  F --> G
  G --> H[HTML/JSON report]`,
    },
    steps: [
      'Profile the raw dataset: row count, null rate, distinct values, min/max and duplicates per column.',
      'Define explicit rules for email, phone, country, date and consent fields.',
      'Implement cleaning functions with a clear contract and no hidden side effects.',
      'Use a schema library (pandera or Great Expectations) to enforce dtypes, ranges and allowed values.',
      'Route invalid rows to a quarantine dataset with a failure reason instead of silently dropping them.',
      'Fuzzy-match probable duplicates and produce a review file for ambiguous cases.',
      'Emit quality metrics: completeness, validity, uniqueness and consistency per column.',
      'Add tests for each rule and for a fully invalid file.',
      'Generate a readable quality report that a non-engineer can understand.',
    ],
    repoStructure: `lead-quality-pipeline/
├── data/
│   ├── raw/
│   ├── curated/
│   └── quarantine/
├── src/quality/
│   ├── profile.py
│   ├── rules.py
│   ├── clean.py
│   └── report.py
├── tests/
├── reports/
└── README.md`,
    expectedOutput: [
      'A curated dataset with a documented pass rate.',
      'A quarantine dataset with machine-readable failure reasons.',
      'A quality report showing completeness and validity trends.',
      'Tests proving each rule behaves as documented.',
    ],
    skills: ['Data profiling', 'Validation frameworks', 'Quarantine patterns', 'Duplicate detection', 'Quality reporting'],
    resumeDescription:
      'Implemented a quality-gated Python cleaning pipeline with schema validation, quarantine handling and automated completeness/validity reporting, reducing duplicate marketing contacts and making data issues observable.',
    resourceIds: ['pandas-docs', 'great-expectations-docs', 'pytest-docs', 'python-tutorial', 'de-wiki'],
  },
  {
    id: 'proj-05',
    order: 5,
    title: 'Linux Data Processing Automation',
    level: 'Beginner',
    duration: '4–6 hours',
    phaseIds: ['phase-02', 'phase-03'],
    objective:
      'Automate a recurring file-processing job on Linux with Bash, cron, locking, logging and safe cleanup.',
    businessProblem:
      'A small team manually downloads partner CSV files every morning, renames them, compresses old files and uploads the result. Someone forgets, and the report is late. The process must run unattended and be safe to rerun.',
    technologies: ['Linux', 'Bash', 'cron', 'systemd timers', 'gzip', 'rsync'],
    architecture: {
      caption: 'Scheduled Linux batch job with lock, logs and archive',
      mermaid: `flowchart LR
  A[cron or systemd timer] --> B{Lock acquired?}
  B -->|no| C[Exit 0 - previous run active]
  B -->|yes| D[Download / copy files]
  D --> E[Validate filename and size]
  E --> F[Process and compress]
  F --> G[Move to archive]
  G --> H[Write run log]
  H --> I[Release lock]`,
    },
    steps: [
      'Create a working directory layout: inbox, processing, archive, logs and tmp.',
      'Write a Bash script with strict mode (set -euo pipefail) and clear exit codes.',
      'Use flock to prevent overlapping runs and a trap to clean temporary files.',
      'Validate file names, non-zero size and expected header before processing.',
      'Compress processed files and move them to a date-partitioned archive folder.',
      'Write structured log lines with timestamp, file, row count and result.',
      'Schedule with cron and then replace it with a systemd timer for better logging.',
      'Add log rotation and a retention policy for archives.',
      'Document manual recovery steps and test a failure scenario (corrupt file).',
    ],
    repoStructure: `linux-batch-automation/
├── bin/process-files.sh
├── etc/process-files.service
├── etc/process-files.timer
├── etc/logrotate.d/process-files
├── tests/run-tests.sh
├── docs/runbook.md
└── README.md`,
    expectedOutput: [
      'An unattended daily job that never processes the same file twice.',
      'A lock file that prevents concurrent runs.',
      'Structured logs and rotated archives.',
      'A runbook describing failure recovery.',
    ],
    skills: ['Bash scripting', 'Process management', 'cron/systemd', 'File safety', 'Operational runbooks'],
    resumeDescription:
      'Automated a recurring Linux file-processing workflow with Bash strict mode, flock-based concurrency control, validation, structured logging and systemd timers, eliminating manual daily processing.',
    resourceIds: ['linux-journey', 'bash-manual', 'linux-command-line', 'missing-semester'],
  },
  {
    id: 'proj-06',
    order: 6,
    title: 'AWS S3 Data Lake',
    level: 'Intermediate',
    duration: '6–10 hours',
    phaseIds: ['phase-06'],
    objective:
      'Design and build a secure, cost-aware S3 data lake with raw, cleaned and curated zones, lifecycle rules and least-privilege access.',
    businessProblem:
      'A company stores exports in random S3 buckets with public access mistakes, no retention policy and no clear ownership. Data users cannot find trustworthy datasets, and storage cost grows every month.',
    technologies: ['Amazon S3', 'AWS IAM', 'S3 Lifecycle', 'AWS CLI', 'KMS', 'Athena'],
    architecture: {
      caption: 'Three-zone S3 data lake with governance',
      mermaid: `flowchart LR
  A[Sources] --> B[raw zone]
  B --> C[cleaned zone]
  C --> D[curated zone]
  B --> E[Lifecycle to Glacier]
  C --> E
  D --> F[Athena]
  G[IAM roles] --> B
  G --> C
  G --> D
  H[KMS key] --> B
  H --> C
  H --> D`,
    },
    steps: [
      'Create a globally unique bucket name with a documented naming convention.',
      'Block all public access and enable default encryption with a customer-managed KMS key.',
      'Create prefixes for raw/source=.../year=.../month=.../day=..., cleaned and curated.',
      'Define IAM roles for ingestion, transformation and analytics with prefix-level permissions.',
      'Enable versioning and add lifecycle rules for old versions and transition to cheaper storage.',
      'Upload synthetic source files and verify partitioning with the AWS CLI.',
      'Register the curated prefix in the Glue Data Catalog and query it with Athena.',
      'Add bucket-level cost tags and a simple storage inventory or S3 Storage Lens check.',
      'Write a short data-lake standard document covering ownership, naming and retention.',
    ],
    repoStructure: `aws-s3-data-lake/
├── infrastructure/
│   ├── bucket-policy.json
│   ├── iam-roles.json
│   └── lifecycle.json
├── scripts/
│   ├── create-lake.sh
│   └── upload-sample.sh
├── data/sample/
├── docs/
│   ├── naming-standard.md
│   └── access-model.md
└── README.md`,
    expectedOutput: [
      'A private, encrypted S3 bucket with raw/cleaned/curated zones.',
      'Least-privilege IAM policies for three different roles.',
      'Lifecycle rules that move old data to cheaper storage.',
      'Athena queries against the curated zone.',
    ],
    skills: ['S3 data-lake layout', 'IAM least privilege', 'KMS encryption', 'Lifecycle and cost control', 'Athena basics'],
    resumeDescription:
      'Designed a secure three-zone S3 data lake with KMS encryption, public-access blocking, prefix-scoped IAM roles, lifecycle cost controls and Athena-ready partitioning for analytics.',
    resourceIds: ['aws-s3', 's3-docs', 'aws-iam', 'aws-kms', 'athena-docs', 'aws-workshops'],
  },
  {
    id: 'proj-07',
    order: 7,
    title: 'S3 + Lambda Event-Driven Pipeline',
    level: 'Intermediate',
    duration: '8–12 hours',
    phaseIds: ['phase-06'],
    objective:
      'Process files automatically when they land in S3 using Lambda, with validation, retries, a dead-letter queue and idempotent output.',
    businessProblem:
      'Partner files arrive at unpredictable times. A manual operator uploads and converts them, which delays reporting. Failed files are silently lost and nobody knows which upload succeeded.',
    technologies: ['Amazon S3', 'AWS Lambda', 'Amazon SQS', 'Amazon CloudWatch', 'AWS IAM', 'Python boto3'],
    architecture: {
      caption: 'Event-driven file processing with DLQ and alarms',
      mermaid: `flowchart LR
  A[Partner upload] --> B[S3 raw bucket]
  B -->|ObjectCreated| C[Lambda processor]
  C --> D{Valid?}
  D -->|yes| E[S3 cleaned Parquet]
  D -->|no| F[SQS DLQ]
  C --> G[CloudWatch logs and metrics]
  F --> H[Alarm to email]
  E --> I[Glue Catalog]`,
    },
    steps: [
      'Create raw and cleaned buckets and enable versioning and encryption.',
      'Write a Python Lambda handler that reads the S3 event, validates the object key and file size.',
      'Parse CSV, enforce a schema, and write Parquet to a partitioned cleaned prefix using pandas or pyarrow.',
      'Make processing idempotent by checking an output manifest or using a deterministic output key.',
      'Configure an S3 event notification filtered to the inbox prefix.',
      'Add a failure destination or SQS dead-letter queue and a CloudWatch alarm on errors.',
      'Set Lambda memory, timeout and reserved concurrency appropriate for the file size.',
      'Add structured logs with request ID, source key, row count and duration.',
      'Test with a valid file, an empty file and a malformed CSV; verify the DLQ receives failures.',
    ],
    repoStructure: `s3-lambda-pipeline/
├── src/handler.py
├── src/transform.py
├── tests/test_handler.py
├── infrastructure/
│   ├── template.yaml
│   └── policies/
├── events/s3-event.json
├── requirements.txt
└── README.md`,
    expectedOutput: [
      'Automatic conversion of uploaded CSV files into partitioned Parquet.',
      'Failed files captured in a DLQ with an alarm.',
      'CloudWatch logs showing row counts and processing time.',
      'A repeatable deployment template (SAM or manual steps).',
    ],
    skills: ['Event-driven design', 'Lambda packaging', 'boto3', 'S3 notifications', 'DLQ and observability'],
    resumeDescription:
      'Built an event-driven S3-to-Lambda pipeline that validated partner uploads, converted CSV to partitioned Parquet, and used SQS dead-letter queues plus CloudWatch alarms for reliable failure handling.',
    resourceIds: ['aws-lambda', 'lambda-docs', 'aws-s3', 'aws-sqs', 'cloudwatch-docs', 'boto3-docs'],
  },
  {
    id: 'proj-08',
    order: 8,
    title: 'AWS Glue ETL Pipeline',
    level: 'Intermediate',
    duration: '10–14 hours',
    phaseIds: ['phase-06', 'phase-07'],
    objective:
      'Build a serverless AWS Glue job that catalogs raw data, applies transformations and writes partitioned Parquet with job bookmarks.',
    businessProblem:
      'A data team runs a Python script on an overloaded EC2 server. It processes only full reloads, takes hours, and fails without a clear reason. They need a managed Spark job that processes new files only.',
    technologies: ['AWS Glue', 'Glue Data Catalog', 'PySpark', 'Amazon S3', 'Athena', 'CloudWatch'],
    architecture: {
      caption: 'Glue crawler and job with bookmarks',
      mermaid: `flowchart LR
  A[S3 raw] --> B[Glue Crawler]
  B --> C[Glue Data Catalog]
  C --> D[Glue Spark job]
  A --> D
  D --> E[S3 curated Parquet]
  D --> F[Job bookmarks]
  E --> G[Athena]
  D --> H[CloudWatch logs]`,
    },
    steps: [
      'Upload synthetic raw data to S3 with a clear source prefix.',
      'Run a Glue crawler and inspect the generated table and inferred schema.',
      'Create a Glue job with a least-privilege IAM role and S3/Catalog permissions.',
      'Read the catalog table into a DynamicFrame, apply mapping and drop bad records.',
      'Deduplicate by business key and derive partition columns (year, month, day).',
      'Write partitioned Parquet to the curated prefix and update the catalog.',
      'Enable job bookmarks and prove a second run does not reprocess old files.',
      'Add job metrics, retries and a CloudWatch alarm for failures.',
      'Query the curated table in Athena and document the schema and partitioning.',
    ],
    repoStructure: `aws-glue-etl/
├── glue/jobs/raw_to_curated.py
├── glue/crawlers/crawler-config.json
├── infrastructure/iam-policy.json
├── sql/athena_checks.sql
├── data/sample/
├── docs/runbook.md
└── README.md`,
    expectedOutput: [
      'A cataloged raw table and a curated Parquet table.',
      'A Glue job that processes only new files on rerun.',
      'Athena query results against curated data.',
      'Failure alarms and a troubleshooting runbook.',
    ],
    skills: ['Glue and Data Catalog', 'PySpark transformations', 'Partitioned Parquet', 'Bookmarks', 'Serverless ETL operations'],
    resumeDescription:
      'Delivered a serverless AWS Glue ETL pipeline that cataloged S3 data, deduplicated and transformed records with PySpark, wrote partitioned Parquet and used job bookmarks to process only new files.',
    resourceIds: ['aws-glue', 'glue-docs', 'glue-pyspark-docs', 'pyspark-docs', 'aws-athena', 'aws-workshops'],
  },
  {
    id: 'proj-09',
    order: 9,
    title: 'S3 + Glue + Athena Analytics',
    level: 'Intermediate',
    duration: '8–12 hours',
    phaseIds: ['phase-06', 'phase-09'],
    objective:
      'Turn curated S3 data into a small analytics layer with optimized Athena tables, partition pruning, CTAS outputs and cost controls.',
    businessProblem:
      'Analysts query raw CSV files in S3 with Athena. Every query scans terabytes, costs too much and returns inconsistent numbers because there is no curated model.',
    technologies: ['Amazon Athena', 'AWS Glue Data Catalog', 'Amazon S3', 'SQL', 'Parquet', 'QuickSight'],
    architecture: {
      caption: 'Curated analytics layer queried by Athena',
      mermaid: `flowchart LR
  A[S3 curated Parquet] --> B[Glue Catalog]
  B --> C[Athena workgroup]
  C --> D[Business queries]
  C --> E[CTAS summary tables]
  E --> F[QuickSight dashboard]
  C --> G[Query metrics and cost]`,
    },
    steps: [
      'Create an Athena workgroup with a query result location and a per-query data limit.',
      'Define external tables over curated Parquet with correct column types and partitions.',
      'Add partition projection or MSCK REPAIR TABLE and confirm partition pruning with EXPLAIN.',
      'Write business queries: daily revenue, top categories, repeat customers and refund rate.',
      'Compare a raw CSV query with the curated Parquet query and record bytes scanned.',
      'Use CTAS to create a compact aggregate table for dashboards.',
      'Build a small QuickSight or Superset dashboard on the aggregate table.',
      'Document query cost, naming and ownership rules.',
      'Add a data-quality query that finds duplicate order IDs or negative amounts.',
    ],
    repoStructure: `athena-analytics-layer/
├── sql/
│   ├── 01_tables.sql
│   ├── 02_partitions.sql
│   ├── 10_business_queries.sql
│   ├── 20_ctas.sql
│   └── 90_quality_checks.sql
├── dashboards/
├── docs/cost-model.md
└── README.md`,
    expectedOutput: [
      'Athena tables with working partition pruning.',
      'A documented reduction in bytes scanned versus raw CSV.',
      'CTAS summary tables and a dashboard.',
      'A quality query set that catches common issues.',
    ],
    skills: ['Athena tuning', 'Partitioning', 'CTAS', 'Analytics SQL', 'BI delivery'],
    resumeDescription:
      'Built an Athena analytics layer over partitioned Parquet, implemented partition pruning and CTAS summary tables, and reduced query scan cost while delivering a business dashboard on curated data.',
    resourceIds: ['aws-athena', 'athena-docs', 'aws-glue-catalog', 'quicksight-docs', 'aws-big-data-blog'],
  },
  {
    id: 'proj-10',
    order: 10,
    title: 'PostgreSQL to AWS S3 Data Pipeline',
    level: 'Intermediate',
    duration: '10–14 hours',
    phaseIds: ['phase-05', 'phase-06'],
    objective:
      'Replicate selected PostgreSQL tables to S3 incrementally, with change detection, schema handling and a queryable Athena layer.',
    businessProblem:
      'The analytics team needs near-daily copies of production tables without querying production. Full exports are slow and overwrite history, so the company cannot audit changes.',
    technologies: ['PostgreSQL', 'Python', 'AWS DMS concepts', 'Amazon S3', 'Athena', 'AWS Secrets Manager'],
    architecture: {
      caption: 'Incremental PostgreSQL export to an S3 analytics zone',
      mermaid: `flowchart LR
  A[(PostgreSQL)] -->|CDC or watermark| B[Extractor]
  B --> C[S3 raw JSON/Parquet]
  C --> D[Glue transform]
  D --> E[S3 curated]
  E --> F[Athena]
  G[Secrets Manager] --> B
  H[CloudWatch] --> B`,
    },
    steps: [
      'Create synthetic orders, customers and payments tables with updated_at timestamps.',
      'Choose a replication approach: watermark-based extraction for the lab, DMS CDC for the stretch goal.',
      'Store database credentials in AWS Secrets Manager, never in code.',
      'Extract changed rows in batches and write raw Parquet partitioned by extraction date.',
      'Track a per-table watermark in a control table and handle late updates.',
      'Apply schema evolution rules for added columns and type changes.',
      'Transform raw records into a curated model and register it in Glue.',
      'Add row-count reconciliation between source and target.',
      'Query the curated data in Athena and document the freshness SLA.',
    ],
    repoStructure: `postgres-to-s3/
├── src/
│   ├── extract.py
│   ├── watermark.py
│   ├── schema.py
│   └── reconcile.py
├── sql/control_tables.sql
├── infrastructure/
│   ├── secrets-policy.json
│   └── dms-task.json
├── tests/
└── README.md`,
    expectedOutput: [
      'Incremental copies of three tables in S3.',
      'A control table showing the last successful watermark.',
      'Reconciliation output proving source and target row counts match.',
      'Athena queries over the replicated data.',
    ],
    skills: ['Incremental extraction', 'CDC concepts', 'Secrets management', 'Schema evolution', 'Reconciliation'],
    resumeDescription:
      'Implemented an incremental PostgreSQL-to-S3 replication pipeline with watermark tracking, Secrets Manager credentials, schema-evolution handling and source-to-target reconciliation, enabling production-free analytics.',
    resourceIds: ['postgres-docs', 'aws-dms', 'dms-docs', 'aws-secretsmanager', 'secretsmanager-docs', 'boto3-docs'],
  },
  {
    id: 'proj-11',
    order: 11,
    title: 'PySpark Big Data Processing',
    level: 'Advanced',
    duration: '12–18 hours',
    phaseIds: ['phase-07'],
    objective:
      'Process a multi-million-row synthetic event dataset with PySpark, tune partitioning and joins, and prove the impact with before/after metrics.',
    businessProblem:
      'A clickstream dataset has grown beyond what pandas can handle on one machine. Reports time out, memory errors are frequent, and the team needs a repeatable distributed job.',
    technologies: ['Apache Spark', 'PySpark', 'Parquet', 'Amazon S3 or MinIO', 'Spark UI'],
    architecture: {
      caption: 'Distributed event processing with tuned shuffle and joins',
      mermaid: `flowchart LR
  A[10M synthetic events] --> B[Spark read Parquet]
  B --> C[Clean and deduplicate]
  C --> D[Sessionize by user]
  D --> E[Join with product dimension]
  E --> F[Daily aggregates]
  F --> G[Parquet partitioned by date]
  H[Spark UI] --> I[Shuffle and skew analysis]`,
    },
    steps: [
      'Generate 10 million synthetic clickstream events with realistic skew and late arrivals.',
      'Read the data in Spark and inspect schema, row count and partition count.',
      'Clean invalid events and deduplicate by event_id using a window function.',
      'Build user sessions with a 30-minute inactivity window.',
      'Join events with a small product dimension using a broadcast join.',
      'Write daily aggregates to Parquet partitioned by event_date.',
      'Repartition by the join key and compare shuffle read/write in the Spark UI.',
      'Introduce a skewed key, observe the straggler task, then fix it with salting.',
      'Test caching versus recomputation and document the trade-off.',
      'Write a performance report with runtime, shuffle bytes and file counts.',
    ],
    repoStructure: `pyspark-clickstream/
├── jobs/
│   ├── generate_events.py
│   ├── sessionize.py
│   └── daily_aggregates.py
├── conf/spark-defaults.conf
├── tests/test_transformations.py
├── docs/performance-report.md
└── README.md`,
    expectedOutput: [
      'A reproducible Spark job over 10M events.',
      'Partitioned Parquet aggregates.',
      'A performance report comparing naive and tuned runs.',
      'A documented skew fix and join strategy.',
    ],
    skills: ['Spark DataFrames', 'Window functions', 'Broadcast joins', 'Partitioning and shuffle tuning', 'Skew handling'],
    resumeDescription:
      'Processed 10M+ synthetic clickstream events with PySpark, implemented sessionization and broadcast joins, and reduced shuffle and runtime through partition tuning, skew salting and caching analysis.',
    resourceIds: ['spark-docs', 'pyspark-docs', 'spark-tuning', 'spark-quickstart', 'databricks-trial'],
  },
  {
    id: 'proj-12',
    order: 12,
    title: 'Apache Airflow ETL Pipeline',
    level: 'Advanced',
    duration: '12–16 hours',
    phaseIds: ['phase-08'],
    objective:
      'Orchestrate a multi-step, idempotent ETL pipeline in Airflow with retries, backfills, sensors, data-quality gates and alerting.',
    businessProblem:
      'A chain of Python scripts runs from cron with no dependency management. When one step fails, downstream steps run on stale data, and reruns create duplicates.',
    technologies: ['Apache Airflow', 'Docker Compose', 'PostgreSQL', 'Python', 'Amazon S3 or MinIO'],
    architecture: {
      caption: 'Airflow DAG with quality gates and alerts',
      mermaid: `flowchart LR
  A[Schedule] --> B[wait_for_source]
  B --> C[extract]
  C --> D[validate_raw]
  D --> E[transform]
  E --> F[quality_gate]
  F --> G[load_curated]
  G --> H[publish_metrics]
  D -->|fail| I[alert and stop]
  F -->|fail| I`,
    },
    steps: [
      'Run Airflow locally with Docker Compose and a PostgreSQL metadata database.',
      'Create connections and variables for the source and object storage; never hard-code secrets.',
      'Write a DAG with clear tasks: wait, extract, validate, transform, quality gate, load and notify.',
      'Make each task idempotent and parameterised by the logical execution date.',
      'Add retries with exponential backoff and a failure callback that sends an alert.',
      'Use a sensor with reschedule mode to wait for source data without blocking a worker slot.',
      'Add a data-quality task that fails the DAG on null keys or duplicate rows.',
      'Backfill three historical dates and verify partitions are correct.',
      'Add SLAs and a simple runbook for common failures.',
      'Test DAG import with DagBag and lint the DAG in CI.',
    ],
    repoStructure: `airflow-etl/
├── dags/
│   ├── daily_sales_etl.py
│   └── common/callbacks.py
├── plugins/
├── docker-compose.yml
├── tests/test_dag_integrity.py
├── docs/runbook.md
└── README.md`,
    expectedOutput: [
      'A visible DAG graph with correct dependencies.',
      'Successful backfill of three dates without duplicates.',
      'Quality failures that stop downstream tasks.',
      'Retry and alert behaviour demonstrated in logs.',
    ],
    skills: ['Airflow DAG design', 'Idempotency', 'Backfills', 'Sensors', 'Alerting and runbooks'],
    resumeDescription:
      'Orchestrated an idempotent Airflow ETL pipeline with sensors, retries, quality gates and failure callbacks, enabling safe backfills and preventing downstream processing on stale or invalid data.',
    resourceIds: ['airflow-docs', 'airflow-tutorial', 'airflow-core-concepts', 'docker-compose-docs', 'pytest-docs'],
  },
  {
    id: 'proj-13',
    order: 13,
    title: 'AWS Redshift Data Warehouse',
    level: 'Advanced',
    duration: '12–16 hours',
    phaseIds: ['phase-09'],
    objective:
      'Model and load a star-schema data warehouse in Amazon Redshift with COPY, distribution/sort keys, Spectrum and workload management.',
    businessProblem:
      'The company needs sub-second BI queries over hundreds of millions of order rows, but the current PostgreSQL reporting database cannot scale and dashboards time out.',
    technologies: ['Amazon Redshift', 'Amazon S3', 'SQL', 'COPY/UNLOAD', 'Redshift Spectrum', 'dbt concepts'],
    architecture: {
      caption: 'Redshift star schema with S3 staging and Spectrum',
      mermaid: `flowchart LR
  A[S3 raw] -->|COPY| B[Redshift staging]
  B --> C[dim_customer]
  B --> D[dim_product]
  B --> E[dim_date]
  B --> F[fct_sales]
  C --> G[BI queries]
  D --> G
  E --> G
  F --> G
  H[S3 external] --> I[Redshift Spectrum]
  I --> G`,
    },
    steps: [
      'Create a Redshift Serverless workgroup or a small provisioned cluster and document the cost controls.',
      'Design a star schema with a clear grain for fct_sales and conformed dimensions.',
      'Create staging, warehouse and mart schemas with appropriate data types.',
      'Load synthetic data from S3 with COPY, using a manifest and IAM role.',
      'Choose distribution styles (KEY, ALL, EVEN) and sort keys based on query patterns.',
      'Run ANALYZE and VACUUM, then compare query plans before and after.',
      'Create a late-arriving dimension strategy and an SCD Type 2 snapshot.',
      'Query external S3 data with Redshift Spectrum for cold history.',
      'Configure workload management or concurrency scaling and test two user groups.',
      'Document cost, performance and operational trade-offs.',
    ],
    repoStructure: `redshift-warehouse/
├── sql/
│   ├── 01_schemas.sql
│   ├── 02_dimensions.sql
│   ├── 03_fact.sql
│   ├── 10_copy.sql
│   ├── 20_analytics.sql
│   └── 30_spectrum.sql
├── docs/
│   ├── model.md
│   └── performance.md
└── README.md`,
    expectedOutput: [
      'A documented star schema with grain and keys.',
      'COPY-loaded warehouse tables with distribution and sort keys.',
      'Query plans showing improved performance.',
      'A cost and workload-management note.',
    ],
    skills: ['Dimensional modeling', 'Redshift distribution/sort keys', 'COPY/UNLOAD', 'Spectrum', 'Warehouse tuning'],
    resumeDescription:
      'Designed and loaded a Redshift star-schema warehouse with COPY from S3, distribution and sort key tuning, SCD handling and Spectrum access to cold data, improving BI query performance and scalability.',
    resourceIds: ['aws-redshift', 'redshift-docs', 'aws-s3', 'dbt-docs', 'use-index-luke'],
  },
  {
    id: 'proj-14',
    order: 14,
    title: 'Real-Time Streaming with Kafka or Kinesis',
    level: 'Advanced',
    duration: '12–18 hours',
    phaseIds: ['phase-10'],
    objective:
      'Build a streaming pipeline that ingests synthetic transaction events, computes windowed metrics and handles late or duplicate events.',
    businessProblem:
      'Fraud monitoring needs transaction totals updated within seconds, not the next morning. The team also needs replayable events for debugging and reprocessing.',
    technologies: ['Apache Kafka or Amazon Kinesis', 'Python', 'Faust or Kafka Streams concepts', 'Docker', 'PostgreSQL/Redis'],
    architecture: {
      caption: 'Event producer → stream processor → windowed metrics',
      mermaid: `flowchart LR
  A[Transaction producer] --> B[Kafka topic or Kinesis stream]
  B --> C[Stream processor]
  C --> D[Windowed aggregates]
  D --> E[(Redis or PostgreSQL)]
  D --> F[Alert service]
  B --> G[Raw event archive in S3]
  C --> H[Dead-letter topic]`,
    },
    steps: [
      'Run Kafka locally with Docker Compose or create a small Kinesis stream.',
      'Design an event schema with event_id, event_time, amount, merchant and currency.',
      'Write a producer that sends synthetic events at a controlled rate and includes duplicates.',
      'Implement a consumer with manual offset commits and idempotent writes.',
      'Compute 1-minute and 5-minute tumbling windows per merchant.',
      'Handle late events with a watermark or allowed lateness policy.',
      'Add a dead-letter topic for malformed events and monitor lag.',
      'Persist aggregates to PostgreSQL or Redis and expose a small metrics endpoint.',
      'Simulate a consumer restart and prove no data loss and no double counting.',
      'Document delivery semantics and replay procedure.',
    ],
    repoStructure: `streaming-transactions/
├── producer/producer.py
├── consumer/consumer.py
├── docker-compose.yml
├── sql/schema.sql
├── tests/
├── docs/delivery-semantics.md
└── README.md`,
    expectedOutput: [
      'A running stream with windowed merchant metrics.',
      'Evidence of correct handling for duplicates and late events.',
      'A dead-letter path for bad records.',
      'A documented replay and restart procedure.',
    ],
    skills: ['Kafka/Kinesis concepts', 'Producers and consumers', 'Windowing', 'Delivery semantics', 'Lag monitoring'],
    resumeDescription:
      'Built a real-time transaction streaming pipeline with Kafka/Kinesis, windowed merchant aggregates, idempotent consumers and late-event handling, including dead-letter routing and replay procedures.',
    resourceIds: ['kafka-docs', 'kafka-quickstart', 'aws-kinesis', 'kinesis-docs', 'confluent-developer'],
  },
  {
    id: 'proj-15',
    order: 15,
    title: 'Terraform-Based AWS Data Infrastructure',
    level: 'Advanced',
    duration: '12–16 hours',
    phaseIds: ['phase-11'],
    objective:
      'Provision a reproducible AWS data platform with Terraform modules, remote state, least-privilege IAM and safe plan/apply workflows.',
    businessProblem:
      'The team creates S3, Glue and IAM resources manually in the console. Environments drift, nobody knows who changed what, and rebuilding a demo environment takes days.',
    technologies: ['Terraform', 'AWS', 'S3', 'Glue', 'IAM', 'GitHub Actions'],
    architecture: {
      caption: 'Terraform modules for a repeatable data platform',
      mermaid: `flowchart TB
  A[Root module] --> B[network module]
  A --> C[s3 module]
  A --> D[glue module]
  A --> E[iam module]
  A --> F[monitoring module]
  B --> G[AWS account]
  C --> G
  D --> G
  E --> G
  F --> G
  H[Remote state in S3] --> A
  I[GitHub Actions] -->|plan/apply| A`,
    },
    steps: [
      'Create a Terraform project with dev and prod variable files.',
      'Configure an S3 backend with state locking and encryption.',
      'Write reusable modules for S3 buckets, Glue jobs and IAM roles.',
      'Use variables, locals, validation and meaningful outputs.',
      'Add least-privilege IAM policies scoped to bucket prefixes and job actions.',
      'Run terraform fmt, validate and plan; review the plan before apply.',
      'Add a GitHub Actions workflow that runs plan on pull requests and apply on merge to main.',
      'Introduce drift detection with a scheduled plan.',
      'Document destroy procedures and cost warnings.',
      'Test a full create/destroy cycle in a sandbox account.',
    ],
    repoStructure: `terraform-data-platform/
├── modules/
│   ├── s3/
│   ├── glue/
│   ├── iam/
│   └── monitoring/
├── envs/
│   ├── dev/
│   └── prod/
├── .github/workflows/terraform.yml
├── backend.tf
├── README.md
└── docs/cost-warning.md`,
    expectedOutput: [
      'A one-command reproducible data platform.',
      'Remote state with locking and encryption.',
      'Plan output reviewed in CI before apply.',
      'A documented and tested destroy path.',
    ],
    skills: ['Terraform modules', 'Remote state', 'IAM as code', 'CI plan/apply', 'Drift detection'],
    resumeDescription:
      'Provisioned a reproducible AWS data platform with modular Terraform, remote state locking, least-privilege IAM and GitHub Actions plan/apply workflows, replacing manual console drift with reviewed infrastructure as code.',
    resourceIds: ['terraform-docs', 'terraform-tutorials', 'terraform-aws-provider', 'github-actions-docs', 'aws-iam'],
  },
  {
    id: 'proj-16',
    order: 16,
    title: 'End-to-End AWS Data Lakehouse',
    level: 'Professional',
    duration: '25–35 hours',
    phaseIds: ['phase-06', 'phase-07', 'phase-08', 'phase-12'],
    objective:
      'Build a complete bronze/silver/gold lakehouse on S3 with an open table format, orchestration, cataloging, quality checks and BI consumption.',
    businessProblem:
      'A mid-sized company has raw files, a transactional database and event logs, but no single trusted platform. Teams rebuild the same reports and disagree on numbers.',
    technologies: ['Amazon S3', 'Apache Iceberg', 'AWS Glue/Athena', 'PySpark', 'Airflow', 'dbt', 'Terraform'],
    architecture: {
      caption: 'Bronze/silver/gold lakehouse with governance and orchestration',
      mermaid: `flowchart LR
  A[PostgreSQL] --> B[Ingestion]
  C[REST APIs] --> B
  D[Event files] --> B
  B --> E[Bronze S3]
  E --> F[Silver Iceberg]
  F --> G[Gold marts]
  G --> H[Athena]
  G --> I[QuickSight]
  J[Airflow] --> B
  J --> F
  J --> G
  K[Glue Catalog and Lake Formation] --> F
  K --> G`,
    },
    steps: [
      'Write a one-page architecture decision record covering batch sources, storage zones and consumers.',
      'Provision S3, Glue, IAM and Lake Formation permissions with Terraform.',
      'Ingest three synthetic sources into bronze with immutable, date-partitioned files.',
      'Clean, deduplicate and conform data into silver Iceberg tables with schema evolution.',
      'Build gold dimensional marts for revenue, customers and product performance.',
      'Orchestrate ingestion, transformation and quality checks in Airflow with idempotent tasks.',
      'Add dbt models and tests for the gold layer, or equivalent SQL tests.',
      'Add data-quality gates for null keys, duplicates, freshness and row-count anomalies.',
      'Catalog tables, document ownership and apply column-level permissions.',
      'Build a dashboard and a data dictionary; record lineage from source to dashboard.',
      'Add cost controls, monitoring and a runbook for failed runs.',
      'Write a final architecture document with trade-offs and next steps.',
    ],
    repoStructure: `aws-lakehouse-capstone/
├── infrastructure/terraform/
├── ingestion/
├── spark/jobs/
├── dags/
├── dbt/
├── sql/
├── docs/
│   ├── architecture.md
│   ├── data-dictionary.md
│   └── runbook.md
├── tests/
└── README.md`,
    expectedOutput: [
      'A working bronze/silver/gold lakehouse.',
      'Iceberg tables with ACID updates and time travel demonstrated.',
      'Orchestrated daily runs with quality gates.',
      'A dashboard, data dictionary and lineage diagram.',
      'A cost and operations summary.',
    ],
    skills: ['Lakehouse architecture', 'Iceberg', 'Orchestration', 'Data modeling', 'Governance', 'Cost awareness'],
    resumeDescription:
      'Built an end-to-end AWS lakehouse with bronze/silver/gold zones, Iceberg ACID tables, Airflow orchestration, dbt-tested gold marts, Lake Formation governance and a BI dashboard, documented with lineage and runbooks.',
    resourceIds: ['iceberg-docs', 'lakehouse-paper', 'aws-lakeformation', 'airflow-docs', 'dbt-docs', 'aws-athena'],
  },
  {
    id: 'proj-17',
    order: 17,
    title: 'Banking Transaction Data Engineering Platform',
    level: 'Professional',
    duration: '30–40 hours',
    phaseIds: ['phase-05', 'phase-06', 'phase-09', 'phase-12'],
    objective:
      'Build a synthetic banking data platform that ingests transactions and customers, applies CDC, models accounts and transactions, and produces reconciliation and fraud-signal datasets.',
    businessProblem:
      'A bank needs a daily trusted view of accounts, transactions and balances across core systems. Late transactions, reversals and customer changes currently cause reporting mismatches and manual reconciliation.',
    technologies: ['Synthetic banking data', 'PostgreSQL', 'Debezium/DMS concepts', 'S3', 'Iceberg', 'PySpark', 'Airflow', 'dbt'],
    architecture: {
      caption: 'Synthetic banking platform with CDC, reconciliation and governance',
      mermaid: `flowchart LR
  A[Core banking synthetic DB] -->|CDC| B[Bronze events]
  B --> C[Silver accounts and transactions]
  C --> D[SCD2 customer dimension]
  C --> E[Fact transactions]
  E --> F[Reconciliation mart]
  E --> G[Fraud signal mart]
  F --> H[Regulatory-style report]
  G --> H
  I[PII masking] --> C
  J[Airflow] --> B
  J --> C`,
    },
    steps: [
      'Generate fully synthetic customers, accounts, transactions, reversals and late-arriving records.',
      'Document the source schema, business keys and expected transaction lifecycle.',
      'Ingest source tables and CDC events into a bronze zone with an immutable audit trail.',
      'Build silver tables that deduplicate events and reconstruct the latest account state.',
      'Implement an SCD Type 2 customer dimension and a transaction fact table at a defined grain.',
      'Add reconciliation rules: sum of debits/credits, balance continuity and reversal matching.',
      'Create a fraud-signal mart using velocity, amount deviation and unusual merchant rules.',
      'Mask PII (names, account numbers, national IDs) and restrict access by role.',
      'Orchestrate daily runs with Airflow and add quality gates for duplicates and broken references.',
      'Produce a regulatory-style summary and document assumptions and limitations.',
      'Write a security note proving no real customer data is used.',
    ],
    repoStructure: `banking-data-platform/
├── data-generator/
├── ingestion/
├── spark/jobs/
├── dags/
├── dbt/models/
├── governance/
│   ├── pii-policy.md
│   └── access-matrix.md
├── docs/
│   ├── reconciliation.md
│   └── limitations.md
└── README.md`,
    expectedOutput: [
      'A synthetic banking dataset with documented generation rules.',
      'Silver/gold models for accounts, customers and transactions.',
      'Reconciliation reports that explain every mismatch.',
      'A fraud-signal dataset and PII masking policy.',
      'An orchestrated, tested daily run.',
    ],
    skills: ['CDC ingestion', 'SCD2 modeling', 'Reconciliation', 'PII protection', 'Financial data quality', 'Orchestration'],
    resumeDescription:
      'Engineered a synthetic banking data platform with CDC ingestion, SCD2 customer history, reconciled transaction facts, fraud-signal marts and PII masking, orchestrated in Airflow with automated quality gates.',
    resourceIds: ['debezium-docs', 'aws-dms', 'iceberg-docs', 'airflow-docs', 'dbt-docs', 'great-expectations-docs'],
  },
  {
    id: 'proj-18',
    order: 18,
    title: 'Real-Time Financial Analytics Platform',
    level: 'Professional',
    duration: '25–35 hours',
    phaseIds: ['phase-10', 'phase-12'],
    objective:
      'Stream synthetic financial events through Kinesis or Kafka, compute real-time risk and volume metrics, and trigger alerts within seconds.',
    businessProblem:
      'A payments company needs live monitoring of transaction volume, decline rates and suspicious spikes. Batch reports arrive too late to protect customers or catch outages.',
    technologies: ['Amazon Kinesis or Kafka', 'Managed Service for Apache Flink concepts', 'Lambda', 'DynamoDB/Redshift', 'QuickSight', 'CloudWatch'],
    architecture: {
      caption: 'Real-time financial metrics and alerting',
      mermaid: `flowchart LR
  A[Payment events] --> B[Kinesis or Kafka]
  B --> C[Stream processing]
  C --> D[1-min metrics]
  C --> E[Anomaly rules]
  D --> F[(DynamoDB or Redshift)]
  E --> G[SNS alert]
  F --> H[QuickSight]
  B --> I[S3 raw archive]
  C --> J[CloudWatch metrics]`,
    },
    steps: [
      'Define a synthetic payment event schema with event time, amount, status and merchant.',
      'Create a Kinesis stream or Kafka topic with a partition key that avoids hot shards.',
      'Produce a realistic event rate and inject spikes, declines and late events.',
      'Implement a stream processor that computes 1-minute tumbling metrics per merchant.',
      'Add anomaly rules for volume spikes and decline-rate thresholds.',
      'Persist metrics for dashboards and send alerts through SNS or a webhook.',
      'Archive raw events to S3 for replay and audit.',
      'Add CloudWatch metrics, alarms and a lag dashboard.',
      'Test consumer restart, duplicate events and out-of-order timestamps.',
      'Document latency targets, delivery semantics and on-call actions.',
    ],
    repoStructure: `realtime-financial-analytics/
├── producer/
├── processor/
├── infrastructure/
├── dashboards/
├── docs/
│   ├── slo.md
│   └── oncall.md
└── README.md`,
    expectedOutput: [
      'Live 1-minute financial metrics.',
      'Alerting on configured anomaly thresholds.',
      'Raw event archive with replay instructions.',
      'A dashboard and documented latency SLO.',
    ],
    skills: ['Streaming architecture', 'Windowed aggregation', 'Alerting', 'SLO thinking', 'Replay and audit'],
    resumeDescription:
      'Built a real-time financial analytics pipeline on Kinesis/Kafka with windowed merchant metrics, anomaly alerting, S3 event archiving and CloudWatch observability, documented against explicit latency SLOs.',
    resourceIds: ['kinesis-docs', 'kafka-docs', 'aws-lambda', 'quicksight-docs', 'cloudwatch-docs', 'confluent-developer'],
  },
  {
    id: 'proj-19',
    order: 19,
    title: 'Production-Ready Automated Data Pipeline',
    level: 'Professional',
    duration: '25–35 hours',
    phaseIds: ['phase-11'],
    objective:
      'Take an existing pipeline and make it production-ready with CI/CD, automated tests, observability, alerting, runbooks and rollback.',
    businessProblem:
      'A pipeline works on a developer laptop but fails silently in production. There are no tests, no alerts, no deployment process and no documented recovery steps.',
    technologies: ['GitHub Actions', 'pytest', 'Docker', 'Terraform', 'CloudWatch', 'Airflow', 'Great Expectations'],
    architecture: {
      caption: 'CI/CD and observability around a production pipeline',
      mermaid: `flowchart LR
  A[Pull request] --> B[Lint and unit tests]
  B --> C[Integration tests]
  C --> D[Build image]
  D --> E[Security scan]
  E --> F[Deploy to staging]
  F --> G[Smoke and data tests]
  G --> H[Approve and deploy prod]
  H --> I[CloudWatch dashboards]
  I --> J[Alerts and runbook]`,
    },
    steps: [
      'Choose a pipeline from an earlier project and document its current failure modes.',
      'Add unit tests for transformations and integration tests against a local stack.',
      'Add data-quality tests for freshness, volume, nulls and uniqueness.',
      'Containerise the pipeline and pin dependency versions.',
      'Create a GitHub Actions workflow with lint, test, build and security scan stages.',
      'Add environment-specific configuration and secrets through GitHub environments or OIDC.',
      'Deploy to a staging environment and run smoke tests before production approval.',
      'Add structured logs, metrics, dashboards and actionable alerts.',
      'Write a runbook with detection, diagnosis, recovery and rollback steps.',
      'Run a failure drill and record the recovery time.',
    ],
    repoStructure: `production-pipeline/
├── src/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── data/
├── .github/workflows/ci-cd.yml
├── docker/Dockerfile
├── infra/
├── observability/
│   ├── dashboard.json
│   └── alarms.tf
├── docs/runbook.md
└── README.md`,
    expectedOutput: [
      'A green CI pipeline on every pull request.',
      'Staging deployment with smoke tests.',
      'Dashboards and alerts tied to pipeline health.',
      'A tested runbook with recovery time evidence.',
    ],
    skills: ['CI/CD', 'Testing pyramid', 'Containerisation', 'Observability', 'Incident runbooks'],
    resumeDescription:
      'Hardened a data pipeline for production with pytest and data-quality tests, Docker packaging, GitHub Actions CI/CD, staged deployment, CloudWatch dashboards and an exercised incident runbook.',
    resourceIds: ['github-actions-docs', 'pytest-docs', 'docker-docs', 'cloudwatch-docs', 'great-expectations-docs', 'terraform-docs'],
  },
  {
    id: 'proj-20',
    order: 20,
    title: 'Cloud Data Platform with Monitoring, Security & CI/CD',
    level: 'Professional',
    duration: '35–50 hours',
    phaseIds: ['phase-06', 'phase-11', 'phase-12'],
    objective:
      'Deliver a multi-environment AWS data platform with infrastructure as code, security controls, cost guardrails, monitoring, CI/CD and documented operations.',
    businessProblem:
      'A growing company needs a platform that multiple teams can use safely. Today, each team creates its own bucket and IAM role, costs are untagged, and security reviews are manual.',
    technologies: ['AWS', 'Terraform', 'GitHub Actions OIDC', 'Lake Formation', 'CloudWatch', 'AWS Budgets', 'OpenLineage concepts'],
    architecture: {
      caption: 'Multi-environment governed data platform',
      mermaid: `flowchart TB
  A[GitHub] -->|OIDC| B[CI/CD]
  B --> C[dev account]
  B --> D[prod account]
  C --> E[Data platform modules]
  D --> E
  E --> F[S3 and Glue]
  E --> G[Redshift or Athena]
  E --> H[Lake Formation]
  E --> I[CloudWatch and Budgets]
  J[Data teams] --> H
  I --> K[On-call alerts]`,
    },
    steps: [
      'Define platform requirements: environments, data domains, access roles and cost owners.',
      'Design account or environment separation and a tagging standard.',
      'Provision S3, Glue, Athena/Redshift, KMS and Lake Formation with Terraform modules.',
      'Implement least-privilege roles for ingestion, transformation, analytics and platform admin.',
      'Add GitHub Actions with OIDC to avoid long-lived AWS keys.',
      'Create CloudWatch dashboards, alarms and log retention policies.',
      'Add AWS Budgets and cost anomaly detection with owner tags.',
      'Implement data lineage or metadata documentation using OpenLineage/DataHub concepts.',
      'Write security and cost review checklists and run them once.',
      'Test a full deployment from an empty environment and document the platform onboarding process.',
      'Produce an architecture decision record and a final demo script.',
    ],
    repoStructure: `cloud-data-platform/
├── modules/
├── envs/dev/
├── envs/prod/
├── .github/workflows/
├── governance/
│   ├── access-matrix.md
│   ├── tagging-standard.md
│   └── cost-controls.md
├── observability/
├── docs/
│   ├── architecture.md
│   └── onboarding.md
└── README.md`,
    expectedOutput: [
      'A reproducible multi-environment platform.',
      'OIDC-based deployments with no static AWS keys.',
      'Dashboards, alarms and budget guardrails.',
      'Documented access, tagging and onboarding standards.',
      'A clean end-to-end deployment from scratch.',
    ],
    skills: ['Platform architecture', 'Security and governance', 'Cost management', 'CI/CD with OIDC', 'Operational documentation'],
    resumeDescription:
      'Delivered a governed multi-environment AWS data platform with Terraform modules, OIDC-based CI/CD, Lake Formation access control, CloudWatch observability and budget guardrails, plus onboarding and security standards.',
    resourceIds: ['aws-well-architected', 'aws-lakeformation', 'terraform-docs', 'github-actions-docs', 'cloudwatch-docs', 'openlineage-docs', 'aws-pricing-calculator'],
  },
];

export const projectMap: Record<string, Project> = Object.fromEntries(
  projects.map((project) => [project.id, project]),
);

export function getProject(id: string | undefined): Project | undefined {
  return id ? projectMap[id] : undefined;
}

export const projectsByLevel = {
  Beginner: projects.filter((project) => project.level === 'Beginner'),
  Intermediate: projects.filter((project) => project.level === 'Intermediate'),
  Advanced: projects.filter((project) => project.level === 'Advanced'),
  Professional: projects.filter((project) => project.level === 'Professional'),
};
