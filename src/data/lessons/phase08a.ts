import type { LessonSeed } from '@/types/content';

export const phase08LessonsA: LessonSeed[] = [
  {
    title: 'Data Pipeline Orchestration အခြေခံ — DAG, Dependencies, Scheduling နှင့် Idempotency',
    titleEn: 'Data Pipeline Orchestration Fundamentals: DAGs, Dependencies, Scheduling & Idempotency',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '75 minutes',
    summary:
      'Orchestration ဘာကြောင့်လိုသလဲ၊ DAG/Workflow/Task Dependency၊ Schedule/Interval/Backfill/Catchup၊ Retry/Alert၊ Idempotency/Partitioned Rerun နဲ့ Cron နဲ့ Orchestrator ကွာခြားချက်ကို လေ့လာပါမယ်။',
    topics: ['Why orchestration is needed', 'Workflows, DAGs and tasks', 'Dependencies and execution order', 'Scheduling, logical dates and backfills', 'Idempotency and reruns', 'Retries, alerts and SLAs', 'Cron versus orchestrators', 'Orchestration patterns'],
    objectives: [
      'Script/Cron နဲ့ Orchestrator ရဲ့ ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'DAG/Task/Dependency ကို ဖတ်နိုင်ပြီး Simple DAG ဒီဇိုင်းဆွဲနိုင်မယ်။',
      'Schedule, Logical Date (Data Interval), Catchup/Backfill ကို နားလည်မယ်။',
      'Idempotent Task/Rerun/Partition Overwrite Pattern ကို ရေးနိုင်မယ်။',
      'Retry/Timeout/Alert/Ownership ကို Workflow မှာ ထည့်သွင်းနိုင်မယ်။',
    ],
    myanmar: [
      'Data Pipeline တစ်ခုမှာ Extract → Validate → Transform → Load → Quality Check → Report ဆိုတဲ့ အဆင့်များစွာရှိပြီး တစ်ခုချင်းစီက Tool မတူတာတွေ ရှိတယ် (S3, Glue, Athena, dbt, Lambda, dbt tests, Redshift COPY)။ Cron Job တစ်ခုတည်းနဲ့ Run ရင် — အရင်အဆင့် Fail ဖြစ်နေရင်းနှစ်ကို နောက်အဆင့်က ဆက်ဖတ်တာ၊ Retry/Alert မရှိတာ၊ ဘယ်အဆင့်မှာ ဘယ်အချိန် ဘာဖြစ်ခဲ့လဲ မသိတာ၊ Backfill လုပ်ရင် လက်နဲ့ ရှာရတာ စတဲ့ ပြဿနာတွေ ဖြစ်တယ်။ Orchestrator (Airflow, Step Functions, Glue Workflows, Dagster, Prefect) က Workflow ကို Code (DAG) အဖြစ် သတ်မှတ်ပြီး Dependency အလိုက် Run စေတယ် — Dependent Task ကို Upstream အောင်မြင်မှပဲ Run စေတယ်။',
      'DAG (Directed Acyclic Graph) ဆိုတာ Task တွေကို Arrow နဲ့ ချိတ်ထားပြီး လှည့်ပတ်မရတဲ့ (Cycle မရှိတဲ့) Workflow ပါ။ `extract → validate → transform → load → test → notify`။ Task တစ်ခုချင်းစီမှာ Owner, Retry, Timeout, Trigger Rule (all_success/all_done/one_failed), Dependency ရှိတယ်။ Scheduling — Airflow မှာ Logical Date/Data Interval ဆိုတာ “ဒီ Run က ဘယ် Data ကို ကိုယ်စားပြုလဲ” ဆိုတဲ့ အချိန်ပါ (ဥပမာ `2026-01-10` Data ကို Process ဖို့ `2026-01-11 00:00` မှာ Run)။ `catchup=True` ဆိုရင် မဖွင့်ရသေးတဲ့ Interval တွေကို အတိတ်ကို ပြန်ယူ Run တယ်။ Backfill က သတ်မှတ်ရက် Range ကို လက်နဲ့ ပြန် Run စေတာပါ။',
      'Idempotency — Task တစ်ခုကို နှစ်ခါ/ဆယ်ခါ Run စေလည်း Output က အတူတူပဲ ဖြစ်နေတာ။ ဥပမာ `INSERT INTO ...` ကို ထပ်လုပ်ရင် Row ပွားတယ် — ဒါက Idempotent မဟုတ်ဘူး။ ပိုကောင်းတဲ့နည်းက — Partition (`dt=2026-01-10`) အလိုက် Overwrite (`INSERT OVERWRITE`/Dynamic Partition Overwrite/S3 Prefix Delete+Write) လုပ်တာ၊ Merge/Upsert (Primary Key + Event Time) သုံးတာ၊ Run ID/Execution Date ကို Staging Table မှာ သုံးတာပါ။ ဒါကြောင့် Fail ဖြစ်တဲ့ Date ကို Backfill/Retry လုပ်ရင် Data မပွားဘဲ မှန် သွားစေတယ်။ Retry/Alert — Task တစ်ခု Fail ဖြစ်ရင် Retry အရေအတွက်/စောင့်ချိန် (Exponential Backoff)၊ Timeout၊ SLA Miss Alert၊ `on_failure_callback`/SNS Email/Slack Alert ထားပါ။ Ownership/Data Contract — Task/Owner/Alert Channel ကို Document လုပ်ပါ။',
    ],
    definition:
      'Pipeline orchestration defines and runs workflows as directed acyclic graphs (DAGs) of dependent tasks, ensuring a task executes only when its upstream dependencies succeed, with scheduling, logical data intervals, backfills, retries, timeouts, alerts and observable run history. Idempotency ensures rerunning a task for the same data interval produces the same output—achieved via partition-scoped overwrite, MERGE/upsert or run-scoped staging—so retries and backfills are safe. Orchestrators replace fragile cron chains with declarative dependency management, state tracking and failure handling.',
    why: [
      'Orchestrator/DAG ကို နားမလည်ရင် Pipeline Fail ဖြစ်တိုင်း လက်နဲ့ ပြန် Run နေရမှာဖြစ်ပြီး Production မှာ မရပ်တန့်နိုင်ဘူး။',
      'Idempotency မရှိရင် Retry/Backfill တစ်ခါလုပ်တိုင်း Duplicate/Revenue မှားတာတွေ ဖြစ်တယ် — ဒါက Data Engineer ရဲ့ အခြေခံအရည်အချင်းပါ။',
      'Interview မေးခွန်းတွေမှာ DAG/Backfill/Idempotency/Catchup ကို အမြဲမေးတယ်။',
    ],
    how: [
      'Workflow ကို Step/Task အဖြစ် ခွဲပြီး Dependency (Arrow) ကို Diagram ဆွဲပါ။',
      'Task တစ်ခုချင်းစီအတွက် Input/Output (S3 Prefix/Table/Partition) ကို ရေးပါ။',
      'Schedule/Data Interval (Daily/Hourly) နဲ့ Timezone (UTC/Asia/Yangon) ကို သတ်မှတ်ပါ။',
      'Idempotent Output Pattern (Partition Overwrite/MERGE/Staging) ကို ရွေးပါ။',
      'Retry (၃ ခါ, Backoff ၅ မိနစ်), Timeout, Alert Channel ကို သတ်မှတ်ပါ။',
      'Failure/Empty Data အတွက် Check (Row Count > 0, Freshness) ထည့်ပါ။',
      'Backfill/Catchup Policy ကို သတ်မှတ်ပြီး စမ်းပါ။',
      'Run History/Log ကို ကြည့်ပြီး ဘယ် Task မှာ ဘယ်အချိန် Fail ဖြစ်ခဲ့လဲ ရှာနိုင်အောင် လုပ်ပါ။',
    ],
    realWorld: [
      'Bank Daily ETL — 00:15 Asia/Yangon မှာ မနေ့က Data (Data Interval) ကို Extract → Glue Transform → DQ Check → Redshift Load → QuickSight Refresh။ DQ Fail ရင် Dashboard ကို Refresh မလုပ်ဘဲ SNS Alert ပို့တယ်။',
      'Sunday မှာ Source System ပျက်သွားလို့ ရက် ၃ ရက် Backfill လုပ်ရတဲ့အခါ Partition Overwrite ကြောင့် Data မပွားဘဲ မှန်သွားတယ်။',
    ],
    architecture: {
      caption: 'DAG — Extract → Validate → Transform → Load → Quality Gate → Publish/Alert',
      mermaid: `flowchart LR
  S([Schedule: daily 00:15 Asia/Yangon]) --> E[Extract: Source DB/API -> S3 Raw]
  E --> V{Validate: schema + row count}
  V -->|pass| T[Transform: Glue/PySpark -> Silver]
  V -->|fail| A[Alert: SNS/Email]
  T --> L[Load: MERGE/COPY -> Warehouse]
  L --> Q{Quality Gate: tests + freshness}
  Q -->|pass| P[Publish: Refresh BI / Mart]
  Q -->|fail| A
  P --> N[Notify: Success Summary]
  E -.->|retry 3x backoff| E
  A --> R[Runbook / Triage]`,
    },
    comparison: {
      title: 'Cron + Shell Script နှင့် Orchestrator (Airflow/Step Functions)',
      rows: [
        { aspect: 'Dependencies', fullstack: 'Time ကို မှီပြီး Run (Sleep/Wait)။', dataEngineering: 'DAG Dependency — Upstream Success မှ Downstream Run။' },
        { aspect: 'Failure Handling', fullstack: 'Script ကို လက်နဲ့ ပြန် Run။', dataEngineering: 'Auto Retry/Backoff/Timeout/Alert + Run History။' },
        { aspect: 'Backfill', fullstack: 'Shell Loop ရေး။', dataEngineering: 'Logical Date/Interval နဲ့ Backfill/Catchup/Rerun UI။' },
        { aspect: 'Visibility', fullstack: 'Log File/Server Cron Log။', dataEngineering: 'Task Instance State, Gantt/Graph UI, Metrics/Alerts။' },
        { aspect: 'Idempotency', fullstack: 'Append/Insert က Row ပွားနိုင်တယ်။', dataEngineering: 'Partition Overwrite/MERGE/Run ID ဖြင့် Safe Rerun။' },
      ],
    },
    prerequisites: ['Phase 05 ETL/Data Quality concepts', 'Phase 06 Lesson 5 (Lambda/SQS/EventBridge)', 'Phase 02 Linux/Cron'],
    mistakes: [
      'Cron နဲ့ `sleep` သုံးပြီး Dependency ကို ကိုယ်တိုင်စောင့်တာ — Upstream Fail ဖြစ်ရင် Downstream က ဆက်ဖတ်တယ်။',
      'Idempotent မဖြစ်တဲ့ Append/Insert ကို Retry ဖွင့်ထားတာ — Duplicate Data ဖြစ်တယ်။',
      'Timezone မသတ်မှတ်ဘဲ Schedule လုပ်တာ — Daily Report က တစ်ရက်ကျော်သွားနိုင်တယ်။',
      'Row Count 0/Empty File ကို စစ်မထိတာ — Dashboard ကို Zero/Stale Data ပေးမိတယ်။',
      'Alert Channel/Owner မသတ်မှတ်ထားတာ — Fail ဖြစ်လည်း ဘယ်သူမှ မသိဘူး။',
    ],
    exercises: [
      'Orders ETL အတွက် Task ၆ ခုပါတဲ့ DAG ကို Mermaid Diagram နဲ့ ရေးပါ။',
      'Daily/Data Interval/Retry/Timeout/Alert Channel ကို Table နဲ့ သတ်မှတ်ပါ။',
      'Same Task ကို ၂ ခါ Run လည်း Output မတူစေတဲ့ Non-Idempotent နဲ့ Idempotent Pattern ၂ ခုကို နှိုင်းယှဉ်ပါ။',
      'ရက် ၃ ရက် Backfill လုပ်ရမယ့် Plan (Input/Output/Prefix/Validation) ကို ရေးပါ။',
    ],
    quiz: [
      { question: 'DAG ရဲ့ “Acyclic” ဆိုတဲ့ အဓိပ္ပာယ်က?', options: ['Task တွေ လှည့်ပတ်ချိတ်ဆက်နိုင်တယ်', 'Task Dependency က လှည့်ပတ်မရတဲ့ ဦးတည်ချက် ရှိတယ်', 'Task အားလုံး တစ်ပြိုင်နက် Run တယ်', 'Task မရှိဘူး'], answer: 1, explanation: 'DAG က Directed (ဦးတည်ချက်ရှိ) Acyclic (Cycle/လှည့်ပတ်မှု မရှိ) Graph ဖြစ်တာမို့ Task Dependency က ရှေ့ကနေနောက်ကိုပဲ စီးဆင်းပါတယ်။' },
      { question: 'Retry ဖွင့်ထားတဲ့ Task အတွက် Output မပွားစေဖို့ ဘာလိုသလဲ?', options: ['Timeout တိုးထားရမယ်', 'Idempotent Output (Partition Overwrite/MERGE)', 'SLA ဖွင့်ထားရမယ်', 'Task Count တိုးရမယ်'], answer: 1, explanation: 'Task ကို ထပ်ခါ Run စေလည်း Output မတူင်/မပွားအောင် Partition-scoped Overwrite သို့မဟုတ် MERGE/Upsert သုံးရပါတယ်။' },
      { question: 'Cron Script ထက် Orchestrator ရဲ့ အဓိကအားသာချက်က?', options: ['Compute ပိုမြန်', 'Dependency/Retry/Observability/Backfill ကို Manage လုပ်ပေး', 'Storage ပိုသက်သာ', 'SQL ရေးမနေရ'], answer: 1, explanation: 'Orchestrator က DAG Dependency, Retry/Timeout, Run History/Visibility, Backfill တို့ကို စနစ်တကျ စီမံပေးပါတယ်။' },
    ],
    miniProject: {
      title: 'Daily Sales Pipeline Orchestration Blueprint',
      brief: 'Source DB → S3 Raw → Glue Silver → Quality Gate → Redshift Gold → QuickSight Refresh အတွက် DAG, Schedule, Retry, Idempotency, Alert, Backfill Plan တွေပါတဲ့ Orchestration Design Doc ရေးပါ။',
      deliverables: ['Mermaid DAG', 'Task/Dependency table', 'Schedule + Data Interval + Timezone', 'Idempotency & Backfill plan', 'Failure/Alert runbook'],
    },
    resourceIds: ['airflow-core-concepts', 'airflow-docs', 'stepfunctions-docs', 'de-zoomcamp', 'aws-well-architected'],
    completion: ['DAG/Dependency/Schedule/Backfill ကို ရှင်းပြနိုင်ရမယ်။', 'Idempotent Pipeline Pattern ရေးနိုင်ရမယ်။', 'Retry/Alert/Owner Design လုပ်နိုင်ရမယ်။'],
    tags: ['orchestration', 'dag', 'scheduling', 'idempotency', 'backfill'],
  },
  {
    title: 'Apache Airflow Architecture နှင့် Core Concepts — Scheduler, Executor, DAG, Operator, Hook, XCom',
    titleEn: 'Apache Airflow Architecture & Core Concepts: Scheduler, Executor, DAGs, Operators, Hooks & XComs',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '100 minutes',
    summary:
      'Airflow Component များ (Scheduler, Webserver, Metadata DB, DAG Processor, Executor, Triggerer, Workers) နဲ့ DAG/Operator/Task/Hook/Connection/Variable/XCom/TaskFlow API ကို လက်တွေ့ DAG ရေးပြီး လေ့လာပါမယ်။',
    topics: ['Airflow architecture and components', 'Metadata database and scheduler loop', 'Executors: Local, Celery, Kubernetes', 'DAGs, tasks and operators', 'Hooks and Connections', 'Variables and templating', 'XCom and TaskFlow API', 'Airflow installation with Docker Compose', 'Writing a first DAG'],
    objectives: [
      'Airflow Component တွေရဲ့ အလုပ်နဲ့ ဘယ်လို ချိတ်ဆက်လဲ ရှင်းပြနိုင်မယ်။',
      'DAG File, Operator/Task, Dependency ကို ရေးနိုင်မယ်။',
      'Hook/Connection/Variable ကို သုံးပြီး Secret/Config ကို Code မှာ မထည့်ဘဲ စီမံနိုင်မယ်။',
      'XCom/TaskFlow API နဲ့ Task ကြား Data ဖလှယ်နိုင်မယ် (ပမာဏ ကန့်သတ်ချက်ကို သိမယ်)။',
      'Docker Compose နဲ့ Local Airflow Run ပြီး DAG တစ်ခု Trigger လုပ်နိုင်မယ်။',
    ],
    myanmar: [
      'Airflow (Apache Airflow) က Workflow ကို Python Code (DAG) နဲ့ ရေးတဲ့ Orchestrator ပါ။ Component တွေက — (1) **Scheduler** က DAG File တွေကို ဖတ်၊ Schedule/Trigger ရှိမရှိ စစ်၊ Task Dependency ပြီးရင် Task Instance ကို Queue ထဲ ထည့်တယ်။ (2) **Webserver** က UI/API ပေးတယ် (Graph/Grid/Log/Trigger/Admin)။ (3) **Metadata Database** (PostgreSQL/MySQL) က DAG Run, Task Instance, State, Log, Connection, Variable, XCom စတာတွေကို သိမ်းတယ် — Airflow ရဲ့ Memory ပါ။ (4) **DAG Processor** (Standalone/Embedded) က DAG File ကို Parse လုပ်တယ်။ (5) **Executor** က Task ကို ဘယ်လို Run မလဲ ဆုံးဖြတ်တယ် — `LocalExecutor` (တစ်ခုတည်းသော Machine ပေါ် Parallel)၊ `CeleryExecutor` (Redis/RabbitMQ Broker + Worker များစွာ)၊ `KubernetesExecutor` (Task တစ်ခုချင်းစီကို Pod အဖြစ်)။ (6) **Triggerer** က Deferrable Operator (Async Sensor/Wait) ကို စောင့်တယ်။ (7) **Workers** က Task ကို Run တယ်။ Airflow 2.x မှာ Scheduler HA (Active/Standby) နဲ့ Celery/K8s Executor က Production Standard ဖြစ်ပြီး Development အတွက် `airflow standalone` သို့မဟုတ် Docker Compose ကိုသုံးတယ်။',
      'DAG File မှာ `DAG(...)` Object (dag_id, schedule, start_date, catchup, default_args, max_active_runs, tags) သတ်မှတ်ပြီး Operator (`BashOperator`, `PythonOperator`, `EmptyOperator`, `S3CreateObjectOperator` စတဲ့ Provider Operators) တွေကို Task အနေနဲ့ ဖန်တီးတယ်။ Dependency ကို `extract >> validate >> transform` (Bitshift) သို့မဟုတ် `task_b.depends_on(task_a)` နဲ့ ရေးတယ်။ Template — Jinja2 `{{ ds }}` (Logical Date `YYYY-MM-DD`), `{{ ds_nodash }}`, `{{ data_interval_start }}`, `{{ var.value.my_var }}`, `{{ conn.my_conn.host }}` ကို Operator Args ထဲမှာ သုံးနိုင်တယ်။ Connection/Hook — Connection က Host/Port/Login/Password/Extra ကို UI/Env var/Secrets Backend (AWS Secrets Manager/SSM) မှာ သိမ်းတယ်။ Hook (`S3Hook`, `PostgresHook`, `HttpHook`) က Connection ID ကို ယူပြီး Client/Engine ကို ဖန်တီးပေးတယ် — Code ထဲမှာ Password မထည့်ရဘူး။',
      'XCom (Cross-Communication) လို့ခေါ်တဲ့ Task ကြား Message Passing ကို `ti.xcom_push`/`ti.xcom_pull` နဲ့သုံးတယ် — Metadata DB မှာ သိမ်းတာမို့ **Data ကြီးတွေ (DataFrame/File ကြီး) မပို့ပါနဲ့** (Metadata DB ပြည့်နိုင်တယ်)၊ S3 Key/File Path/ID သေးသေးလေးတွေပဲ ပို့ပါ။ Modern နည်းလမ်းက TaskFlow API (`@task` decorator) — Function Return Value ကို XCom အနေနဲ့ အလိုအလျောက် ပို့ပြီး `task_b(task_a())` လို့ ရေးနိုင်တာမို့ DAG က ပိုဖတ်လွယ်တယ်။ Dynamic Task Mapping (`expand`/`partial`) နဲ့ Runtime List/Query Result အလိုက် Task များစွာ ဖန်တီးနိုင်တယ်။ Best Practice — Task ၁ ခုက အသေးစိတ်အလုပ်တစ်ခုပဲ လုပ်ပါ (Atomic/Idempotent)၊ BashOperator ထဲမှာ Logic ကြီးမရေးဘဲ Python Function/Script/SQL/dbt Command/DockerOperator/Glue Operator ကို ခေါ်ပါ။ DAG File ကို Version Control (Git) ထဲထားပြီး CI (ruff/pytest/dagbag import test) နဲ့ စစ်ပါ။',
    ],
    definition:
      'Apache Airflow is a platform for authoring, scheduling and monitoring workflows as Python DAGs. A scheduler parses DAG files, evaluates schedules and dependencies and queues ready task instances; a metadata database stores DAG runs, task states, logs, connections, variables and XComs; a webserver serves the UI/API; executors (Local, Celery, Kubernetes) run tasks on workers; and a triggerer handles deferrable async operators. Operators define tasks, Hooks build clients from stored Connections, Jinja templating renders logical dates and variables, and the TaskFlow API (@task) passes small values via implicit XComs. Data itself should stay in S3/Storage, with only references passed between tasks.',
    why: [
      'Airflow က Data Engineering ရဲ့ အသုံးအများဆုံး Orchestrator ဖြစ်ပြီး Interview/Project အတွက် DAG ရေးတတ်ဖို့ မဖြစ်မနေလိုတယ်။',
      'Architecture (Scheduler/Executor/DB/Workers) မသိရင် DAG နှေးတာ/Task မစတင်တာ/DB ပြည့်တာကို မရှင်းနိုင်ဘူး။',
      'XCom/Connection/Variable ကို မှန်ကန်စွာသုံးတာက Security/Performance နှစ်ခုလုံးအတွက် အရေးကြီးတယ်။',
    ],
    how: [
      'Docker Compose (တရားဝင် `airflow` quickstart) နဲ့ Local Airflow ကို Run ပါ။',
      '`dags/` Folder ထဲမှာ DAG File တစ်ခုရေးပါ (`DAG`, `schedule`, `start_date`, `catchup=False`)။',
      'Operator/Task တွေကို `>>` နဲ့ ချိတ်ပါ။',
      'Connection/Variable ကို Admin UI သို့မဟုတ် Env var/AWS Secrets Backend နဲ့ သတ်မှတ်ပါ။',
      'TaskFlow `@task` နဲ့ Return Value (S3 Key/Count) ကို ပို့ပါ။',
      'UI မှာ DAG Trigger လုပ်ပြီး Grid/Graph/Log/XCom ကို ကြည့်ပါ။',
      'DAG File ကို `python -c "import dag"`/`pytest` နဲ့ Parse Error မရှိအောင် စစ်ပါ။',
      'Idempotent Output (Partition Overwrite) ကို Task ထဲမှာ ထည့်ပါ။',
    ],
    realWorld: [
      'E-commerce: Daily Orders Pipeline DAG — `extract_orders` (PythonOperator/API) → `validate_counts` → `run_glue_job` (`GlueJobOperator`/Boto3 Sensor) → `run_dbt` (`BashOperator`/dbt) → `refresh_quicksight` → `notify_slack`။',
      'Bank: `S3KeySensor` + Dynamic Task Mapping နဲ့ နေ့စဉ်ရောက်လာတဲ့ Branch File ၁၀ ခုကို Parallel Glue Job Run စေတယ်။',
    ],
    architecture: {
      caption: 'Apache Airflow Architecture — Scheduler, Metadata DB, Executor/Workers, Webserver',
      mermaid: `flowchart TB
  DEV[Git repo: dags/*.py] -->|CI parse/test + deploy| DAGDIR[/dags folder/]
  DAGDIR --> DP[DAG Processor / Scheduler parse]
  DP -->|DAG Runs & Task Instances| META[(Metadata DB - Postgres)]
  SCH[Scheduler loop] -->|reads ready tasks| META
  SCH -->|queue task| EX[Executor: Celery / Kubernetes / Local]
  EX --> W1[Worker 1]
  EX --> W2[Worker 2]
  W1 -->|state + logs + XCom| META
  W2 --> META
  WS[Webserver UI/API] --> META
  USER[Data Engineer] --> WS
  TRG[Triggerer] -->|deferrable sensors| SCH
  W1 --> AWS[AWS: S3 / Glue / Redshift / Athena]
  W1 --> SEC[Secrets Backend: AWS Secrets Manager]
  EX -.->|Celery Broker Redis/RabbitMQ| REDIS[(Broker)]
  CONN[Connections/Variables] --- META`,
    },
    code: [
      {
        title: 'Airflow 2.x DAG — TaskFlow + Glue + dbt Pattern',
        language: 'python',
        code: `from __future__ import annotations
import datetime as dt
import boto3
from airflow.decorators import dag, task
from airflow.providers.amazon.aws.operators.glue import GlueJobOperator
from airflow.providers.amazon.aws.sensors.s3 import S3KeySensor
from airflow.providers.standard.operators.bash import BashOperator

@dag(
    dag_id="orders_daily_pipeline",
    schedule="15 0 * * *",  # daily at 00:15 (timezone configured on Airflow)
    start_date=dt.datetime(2026, 1, 1),
    catchup=False,
    max_active_runs=1,
    default_args={"owner": "data-eng", "retries": 2, "retry_delay": dt.timedelta(minutes=5)},
    tags=["orders", "daily", "production"],
)
def orders_daily_pipeline():
    wait_for_file = S3KeySensor(
        task_id="wait_for_raw_file",
        bucket_name="bank-lake-raw",
        bucket_key="orders/ingest_date={{ ds }}/_SUCCESS",
        poke_interval=60,
        timeout=60 * 30,
        mode="reschedule",
    )

    run_glue = GlueJobOperator(
        task_id="bronze_to_silver",
        job_name="orders-bronze-to-silver",
        script_args={
            "--RAW_PATH": "s3://bank-lake-raw/orders/ingest_date={{ ds }}/",
            "--SILVER_PATH": "s3://bank-lake-silver/orders/",
        },
        wait_for_completion=True,
        verbose=False,
    )

    @task
    def validate_row_count() -> str:
        # Do NOT pass DataFrames over XCom - pass small references only
        s3 = boto3.client("s3")
        resp = s3.head_object(Bucket="bank-lake-silver", Key=f"orders/dt={{{{ ds }}}}/_SUCCESS")
        return resp["Metadata"].get("row-count", "0")

    @task.branch
    def route_by_rows(row_count: str) -> str:
        return "run_dbt" if int(row_count or 0) > 0 else "notify_empty"

    run_dbt = BashOperator(
        task_id="run_dbt",
        bash_command="cd /opt/airflow/dbt && dbt build --select tag:orders --vars '{\"ds\": \"{{ ds }}\"}'",
    )

    @task
    def notify_empty():
        return {"status": "no rows - skipped dbt"}

    s3_ops = [wait_for_file, run_glue]
    s3_ops >> validate_row_count() >> route_by_rows(validate_row_count())

orders_daily_pipeline()`,
        note: 'Provider Package Version အလိုက် Import Path ကွာတယ် (`airflow.providers.standard` / `airflow.operators.bash`). `mode="reschedule"` က Sensor က Worker Slot ကို မစားဘဲ Unknown/Scheduled ပြန်ထားပါတယ်။',
      },
      {
        title: 'Docker Compose ဖြင့် Local Airflow Run ခြင်း (အကျဉ်း)',
        language: 'bash',
        code: `# Download the official quickstart compose file and prepare folders\ncurl -LfO https://airflow.apache.org/docs/apache-airflow/stable/docker-compose.yaml\nmkdir -p ./dags ./logs ./plugins ./config\necho -e "AIRFLOW_UID=$(id -u)" > .env\n\n# Initialize the metadata DB and create an admin user\ndocker compose up airflow-init\n\n# Start all services (scheduler, webserver, triggerer, workers, redis, postgres)\ndocker compose up -d\n\n# Open http://localhost:8080 (airflow / airflow in quickstart)\n# Trigger the DAG from CLI inside the scheduler container\ndocker compose exec airflow-scheduler airflow dags trigger orders_daily_pipeline\ndocker compose exec airflow-scheduler airflow dags list-runs --dag-id orders_daily_pipeline\n\n# Stop and remove containers + volumes when done\ndocker compose down --volumes --remove-orphans`,
        note: 'Production မှာ SQLite မသုံးပါနဲ့ — PostgreSQL/MySQL Metadata DB + Celery/Kubernetes Executor ကို သုံးပါ။',
      },
    ],
    comparison: {
      title: 'Airflow Executor များ',
      rows: [
        { aspect: 'LocalExecutor', fullstack: 'တစ်ခုတည်းသော Machine ပေါ် Parallel Tasks။', dataEngineering: 'Dev/Test အတွက် သင့်; HA မရှိ, Scale ကန့်သတ်။' },
        { aspect: 'CeleryExecutor', fullstack: 'Broker + Worker များစွာ။', dataEngineering: 'Production Standard; Worker ကို သီးသန့် Scale လုပ်နိုင်။' },
        { aspect: 'KubernetesExecutor', fullstack: 'Task တစ်ခုစီအတွက် Pod အသစ်။', dataEngineering: 'Isolation မြင့်, Dependency ကွဲပြား; Pod Startup Overhead ရှိ။' },
        { aspect: 'CeleryKubernetes', fullstack: 'နှစ်ခုပေါင်း Hybrid။', dataEngineering: 'Light/I/O Tasks ကို Celery, Heavy/Isolated Tasks ကို K8s Pod။' },
      ],
    },
    prerequisites: ['Phase 08 Lesson 1 (DAG/Scheduling/Idempotency)', 'Phase 03 Python/venv', 'Phase 11 Docker basics helpful'],
    mistakes: [
      'XCom နဲ့ DataFrame/File ကြီးတွေ ပို့တာ — Metadata DB ပြည့်ပြီး Airflow ရပ်နိုင်တယ်။',
      'DAG File ထဲမှာ API/DB ကို Top-level (Parse Time) ခေါ်တာ — Scheduler Parse Loop နှေးပြီး DAG Load မဖြစ်တော့ဘူး။',
      '`catchup=True` ကို မသိဘဲ Production မှာ ထားတာ — အတိတ်ရက် Range ကြီး အလိုအလျောက် Run ပြီး Backend/Source ကို ဖိအားပေးတယ်။',
      'Connection/Password ကို DAG Code ထဲ ရေးတာ — Git History မှာ Secret ပေါက်တယ်။',
      'DAG တစ်ခုထဲမှာ Atomic မဟုတ်တဲ့ Task ကြီးတွေ ထည့်တာ — Fail ဖြစ်ရင် အစကပြန် Run ရတာမို့ နှေးပြီး Debug ခက်တယ်။',
    ],
    exercises: [
      'Docker Compose နဲ့ Airflow ကို Run ပြီး UI ဝင်ပါ။',
      '`@dag`/`@task` နဲ့ Task ၄ ခုပါတဲ့ DAG ရေးပြီး Trigger လုပ်ပါ။',
      'Connection တစ်ခုကို UI မှာ သတ်မှတ်ပြီး Hook နဲ့ သုံးပါ။',
      'Branch Task တစ်ခုနဲ့ Row Count 0 ဖြစ်ရင် Notify Path ကို သွားအောင် စမ်းပါ။',
      '`docker compose down --volumes` လုပ်ပြီး Cleanup လုပ်ပါ။',
    ],
    quiz: [
      { question: 'Airflow ရဲ့ DAG Run/Task State/Connection/XCom တို့ကို ဘယ်မှာ သိမ်းသလဲ?', options: ['Scheduler RAM', 'Metadata Database', 'Webserver File System', 'Redis Broker'], answer: 1, explanation: 'Metadata DB (PostgreSQL/MySQL) က Airflow ရဲ့ State/Task/Connection/Variable/XCom အားလုံးကို သိမ်းတဲ့ Memory ပါ။' },
      { question: 'Task ကြား Data ကြီးတွေ ဖလှယ်ဖို့ အကောင်းဆုံးနည်းက?', options: ['XCom နဲ့ DataFrame ပို့', 'S3 Key/Path ကိုပဲ XCom နဲ့ပို့ပြီး S3 မှာ Data ထား', 'Variable ထဲ JSON အားလုံးထည့်', 'Log ထဲ ရေး'], answer: 1, explanation: 'XCom က Metadata DB မှာ သိမ်းတာမို့ ပမာဏ ကန့်သတ်ရပါတယ်။ Data ကို S3/Storage မှာထားပြီး Reference ကိုပဲ XCom နဲ့ ပို့သင့်တယ်။' },
      { question: '`catchup=True` ရဲ့ အလုပ်က?', options: ['Task ကို Retry လုပ်', 'Schedule မဖွင့်ရသေးတဲ့ အတိတ် Data Interval တွေကို အလိုအလျောက် Run', 'DAG ကို Delete လုပ်', 'Sensor ကို Defer လုပ်'], answer: 1, explanation: '`catchup=True` ဖြစ်ရင် Scheduler က `start_date` ကနေ လက်ရှိအထိ လွတ်နေတဲ့ Interval တွေကို အတိတ်ကို ပြန်ယူ Run ပါတယ်။' },
    ],
    miniProject: {
      title: 'Local Airflow Orders DAG',
      brief: 'Docker Compose Airflow မှာ Orders DAG တစ်ခုရေးပြီး S3/Glue (သို့ Mock Python Task) → Validate → dbt/SQL → Notify Flow ကို Run၊ Log/Grid/XCom ကို စစ်ပါ။',
      deliverables: ['DAG Python file', 'Docker Compose run steps/screenshot notes', 'Task Graph & Grid explanation', 'Failure/Retry test', 'README + cleanup steps'],
    },
    resourceIds: ['airflow-docs', 'airflow-tutorial', 'airflow-core-concepts', 'docker-compose-docs', 'de-zoomcamp', 'aws-workshops'],
    completion: ['Airflow Architecture ကို ရှင်းပြနိုင်ရမယ်။', 'DAG/Operator/TaskFlow ရေးပြီး Run နိုင်ရမယ်။', 'Connection/XCom/XCom ကန့်သတ်ချက်ကို နားလည်ရမယ်။'],
    tags: ['airflow', 'orchestration', 'dag', 'taskflow', 'docker-compose'],
  },
];
