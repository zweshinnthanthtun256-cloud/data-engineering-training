import type { LessonSeed } from '@/types/content';

export const phase08LessonsB: LessonSeed[] = [
  {
    title: 'Airflow ကို လက်တွေ့သုံးခြင်း — Sensors, Dynamic Task Mapping, Retries, SLAs, Alerts နှင့် Best Practices',
    titleEn: 'Airflow in Practice: Sensors, Dynamic Task Mapping, Retries, SLAs, Alerts & Best Practices',
    level: 'Intermediate',
    priority: 'Important',
    duration: '95 minutes',
    summary:
      'Sensor (Poke/Reschedule/Deferrable)၊ Branching၊ TaskGroup၊ Dynamic Task Mapping၊ Pools/Queues/Priority၊ Retry/Timeout/SLA/Callback/Alert၊ Connections/Variables/Secrets Backend နဲ့ DAG Testing/CI ကို လေ့လာပါမယ်။',
    topics: ['Sensors and deferrable operators', 'Branching and trigger rules', 'Task groups and dynamic task mapping', 'Pools, queues and concurrency', 'Retries, timeouts and SLAs', 'Callbacks and alerting', 'Connections, variables and secrets backends', 'DAG testing and CI checks', 'DAG best practices'],
    objectives: [
      'Poke နဲ့ Reschedule/Deferrable Sensor ကွာခြားချက်ကို ရွေးချယ်နိုင်မယ်။',
      'Branch/Trigger Rule/TaskGroup/Dynamic Task Mapping ကို ရေးနိုင်မယ်။',
      'Retry/Timeout/SLA/Callback/SNS-Slack Alert ကို သတ်မှတ်နိုင်မယ်။',
      'Connection/Variable/Secrets Backend ကို လုံခြုံစွာ သုံးနိုင်မယ်။',
      'DAG ကို CI (pytest/dagbag/ruff) နဲ့ စစ်ပြီး Deploy လုပ်နိုင်မယ်။',
    ],
    myanmar: [
      'Sensors က Condition တစ်ခု ပြည့်မှ Task ကို ဆက်သွားစေတယ် (`S3KeySensor`, `ExternalTaskSensor`, `SqlSensor`, `PythonSensor`)။ Default `mode="poke"` က Worker Slot ကို ကိုင်ထားပြီး အချိန်တိုင်း စစ်တယ် — Sensor များစွာရှိရင် Slot ကုန်နိုင်တယ်။ `mode="reschedule"` က စစ်ပြီး မပြည့်သေးရင် Task ကို Scheduled ပြန်ထားလိုက်ပြီး Slot ကို ပြန်ပေးတယ် (Airflow 2.x အကြံပြုချက်)။ `deferrable=True` Sensor က Triggerer ကို ပေးအပ်ပြီး Worker/Slot မလိုဘဲ စောင့်နိုင်တယ် — အကောင်းဆုံး Efficient နည်းပါ။ `ExternalTaskSensor` က အခြား DAG ရဲ့ Task ပြီးဆုံးမှ ဆက်သွားစေတယ် (DAG Dependency)။ Branching — `@task.branch`/`BranchPythonOperator` က Condition အရ နောက်ထပ် Task ကို ရွေးတယ်။ အဲ့ဒီအခါ Airflow က မရွေးထားတဲ့ Branch ကို `skipped` လုပ်တယ် — Join Task မှာ `trigger_rule="none_failed_min_one_success"` (သို့ `none_failed`/`all_done`) သုံးမှ Join က Run မယ်။ Trigger Rule များက — `all_success` (default), `all_failed`, `all_done`, `one_success`, `one_failed`, `none_failed`, `none_failed_min_one_success`, `none_skipped`။',
      'TaskGroup က UI မှာ Task တွေကို Folder/Group အဖြစ် စီစဉ်ပေးတယ် (DAG Structure က ရှင်းလင်းသွားတယ်)။ Dynamic Task Mapping — `task.expand(item=[...])` သို့ `partial(...).expand(...)` က Runtime List/Query Result အလိုက် Task Instance များစွာကို Parallel ဖန်တီးတယ် (ဥပမာ S3 File List ၁၀၀ ကို File တစ်ခုချင်း Process)။ `max_active_tis_per_dag` နဲ့ ကန့်သတ်နိုင်တယ်။ Pools — Resource အကန့်အသတ်ရှိတဲ့ Backend (DB Connection ၅ ခု, API Rate Limit) ကို Pool Slot နဲ့ ကန့်သတ်တယ်။ Queues/Priority — Celery Worker Queue (`default`, `heavy`, `light`) နဲ့ Task ကို သင့် Worker ဆီ ပို့နိုင်တယ်။ Concurrency — `max_active_runs_per_dag`, `max_active_tasks_per_dag`, `max_active_runs`, `task_concurrency`/`max_active_tis_per_dagrun` တို့ကို သတ်မှတ်ပါ။',
      'Retry/Timeout/SLA — Default Args/DAG Level or Task Level မှာ `retries`, `retry_delay`/`retry_exponential_backoff`, `max_retry_delay`, `execution_timeout`, `sla`, `on_failure_callback`, `on_retry_callback`, `on_success_callback`, `on_sla_miss_callback` သတ်မှတ်နိုင်တယ်။ Alert — Callback Function ထဲမှာ SNS/Email/Slack Webhook/PagerDuty ပို့ပါ (Context ကနေ dag_id, task_id, run_id, log_url ရတယ်)။ Airflow 2.6+ မှာ `DagBundle`/`Notifier` Class (SlackNotifier/SnsNotifier) နဲ့ `on_failure_callback` ကို ပိုရှင်းသွားတယ်။ Retry လုပ်တဲ့ Task က Idempotent ဖြစ်ရမယ် — မဟုတ်ရင် Data ပွားတယ်။ SLA Miss က Task Fail မဟုတ်ဘဲ သတ်မှတ်ချိန်ထက် ကျော်လွန်တာကို သတိပေးတာ (Airflow 3/2.x မှာ SLA ကို Deadline Alert အစားထိုး/ပြောင်းလဲနိုင်တာမို့ Version စစ်ပါ)။ Connections/Variables/Secrets — Connection (`conn_id`) ကို UI/Env (`AIRFLOW_CONN_*`)/Secrets Backend (AWS Secrets Manager `airflow/connections/<conn_id>`/SSM Parameter Store) မှာ ထားနိုင်တယ်။ Variables (`var.value`) က Config သေးသေးအတွက် — Secret မထည့်ပါနဲ့။ Admin Config မှာ `secrets.backend`/`secrets.backend_kwargs` သတ်မှတ်ပါ။',
    ],
    definition:
      'Airflow production DAGs combine efficient waiting (reschedule or deferrable sensors to avoid occupied worker slots), branching with correct trigger rules, TaskGroups and dynamic task mapping for scalable fan-out, pools/queues for resource limits, and layered failure handling (retries with backoff, execution timeouts, SLAs/deadline alerts, callback notifiers to SNS/Slack). Connections, variables and secrets backends keep credentials out of code. DAGs are validated in CI with import/dagbag tests, unit-tested task callables and linted before deployment.',
    why: [
      'Sensor ကို `mode="poke"` နဲ့ အများကြီးထားရင် Scheduler/Worker Slot ကုန်ပြီး DAG တွေ ရပ်တန့်နိုင်တယ် — Production မှာ အလွန်အဖြစ်များတဲ့ ပြဿနာပါ။',
      'Alert Callback/Retry/Timeout မရှိရင် Fail ဖြစ်တာကို ရက်သတ္တပတ်ကြာမှ သိနိုင်တယ်။',
      'CI မစစ်ဘဲ DAG Deploy လုပ်ရင် Parse Error တစ်ခုက Scheduler တစ်ခုလုံးကို ထိခိုက်နိုင်တယ်။',
    ],
    how: [
      'Default Args မှာ Retries/Retry Delay/Execution Timeout/On Failure Callback သတ်မှတ်ပါ။',
      'Sensor တွေကို `mode="reschedule"`/`deferrable=True` သုံးပါ။',
      'Branch ရဲ့ Join Task မှာ Trigger Rule ကို မှန်အောင် သတ်မှတ်ပါ။',
      'နေ့စဉ် File List ကို Dynamic Task Mapping နဲ့ Fan-out လုပ်ပြီး `max_active_tis_per_dag` ကန့်သတ်ပါ။',
      'DB/API ကို Pool နဲ့ ကန့်သတ်ပါ။',
      'Connection/Secret ကို Secrets Backend သို့ Env var ကနေ ပေးပါ။',
      'DAG import test (`DagBag`) နဲ့ Task Callable Unit Test ကို pytest ရေးပါ။',
      'GitHub Actions မှာ `ruff`/`pytest`/`airflow dags list-import-errors` Run ပြီး Deploy လုပ်ပါ။',
    ],
    realWorld: [
      'Daily Ingestion DAG မှာ `S3KeySensor(deferrable=True)` နဲ့ File စောင့်၊ File ၁၂ ခုကို `expand` နဲ့ Parallel Glue Job Run၊ Pool `glue_pool` (Slot ၄) နဲ့ ကန့်သတ်ပြီး Fail ရင် SNS Alert ပို့တယ်။',
      'Month-end Close DAG — Upstream `finance_close` DAG ပြီးမှ `ExternalTaskSensor` နဲ့ စ၊ SLA ကျော်ရင် Management Channel ကို Alert တယ်။',
    ],
    code: [
      {
        title: 'Dynamic Task Mapping + Deferrable Sensor + Callback Alert DAG',
        language: 'python',
        code: `from __future__ import annotations
import datetime as dt
import json
import urllib.request
from airflow.decorators import dag, task, task_group
from airflow.models import Variable
from airflow.providers.amazon.aws.operators.glue import GlueJobOperator
from airflow.providers.amazon.aws.sensors.s3 import S3KeySensor
from airflow.exceptions import AirflowSkipException

def notify_failure(context):
    msg = {
        "text": f"FAILED {context['dag'].dag_id}.{context['task_instance'].task_id} "
                f"run={context['run_id']} log={context['task_instance'].log_url}"
    }
    webhook = Variable.get("alerts_slack_webhook", default_var="")
    if webhook:
        req = urllib.request.Request(
            webhook,
            data=json.dumps(msg).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        urllib.request.urlopen(req, timeout=10).close()

@dag(
    dag_id="orders_daily_fanout",
    schedule="30 0 * * *",
    start_date=dt.datetime(2026, 1, 1),
    catchup=False,
    max_active_runs=1,
    default_args={
        "owner": "data-eng",
        "retries": 2,
        "retry_delay": dt.timedelta(minutes=3),
        "retry_exponential_backoff": True,
        "max_retry_delay": dt.timedelta(minutes=30),
        "execution_timeout": dt.timedelta(minutes=45),
        "on_failure_callback": notify_failure,
    },
    tags=["orders", "fanout"],
)
def orders_daily_fanout():
    wait_marker = S3KeySensor(
        task_id="wait_for_manifest",
        bucket_name="bank-lake-raw",
        bucket_key="orders/ingest_date={{ ds }}/manifest.json",
        mode="reschedule",
        poke_interval=120,
        timeout=60 * 60 * 2,
    )

    @task
    def read_manifest() -> list[dict]:
        if Variable.get("orders_ingest_paused", default_var="false") == "true":
            raise AirflowSkipException("Ingestion paused by on-call")
        # In real DAGs: read manifest.json from S3 with S3Hook and return small descriptors
        return [
            {"file": "orders_branch_01.csv", "target": "silver/orders/part=01/"},
            {"file": "orders_branch_02.csv", "target": "silver/orders/part=02/"},
        ]

    @task_group(group_id="process_files")
    def process_files(item: dict):
        return GlueJobOperator(
            task_id="run_glue_file",
            job_name="orders-file-etl",
            script_args={
                "--INPUT_FILE": f"s3://bank-lake-raw/orders/ingest_date={{{{ ds }}}}/{item['file']}",
                "--TARGET_PREFIX": f"s3://bank-lake-silver/{item['target']}",
            },
            wait_for_completion=True,
        )

    files = read_manifest()
    process_files.expand(item=files)

    wait_marker >> read_manifest()

orders_daily_fanout()`,
        note: 'Dynamic Task Mapping က Mapped Task Instance တစ်ခုချင်းစီအတွက် Glue Job တစ်ခုစီ Run တာမို့ `--max-active-tis-per-dag`/Pool နဲ့ Concurrency ကို ကန့်သတ်ပါ။',
      },
      {
        title: 'DAG CI Check — Import Test နှင့် Task Callable Unit Test',
        language: 'python',
        code: `# tests/test_dags.py
import pathlib
import pytest
from airflow.models import DagBag

DAGS_DIR = pathlib.Path(__file__).parents[1] / "dags"

@pytest.fixture(scope="session")
def dagbag():
    return DagBag(dag_folder=str(DAGS_DIR), include_examples=False)

def test_no_import_errors(dagbag):
    assert not dagbag.import_errors, f"DAG import errors: {dagbag.import_errors}"

def test_expected_dags_exist(dagbag):
    assert "orders_daily_fanout" in dagbag.dags

def test_dag_has_owner_and_retries(dagbag):
    dag = dagbag.get_dag("orders_daily_fanout")
    assert dag is not None
    assert dag.default_args.get("owner") == "data-eng"
    assert dag.default_args.get("retries", 0) >= 1
    for task in dag.tasks:
        if not task.task_id.startswith("wait_for_"):
            assert task.retries >= 1

def test_catchup_disabled_in_production(dagbag):
    dag = dagbag.get_dag("orders_daily_fanout")
    assert dag.catchup is False

# Example unit test of pure helper logic extracted from the DAG
def test_route_by_rows():
    from dags.orders_daily_fanout import choose_next_task
    assert choose_next_task(0) == "notify_empty"
    assert choose_next_task(120) == "run_dbt"`,
        note: 'CI Workflow: `python -m pytest tests/` + `ruff check dags/` + `airflow dags list-import-errors` ကို Deploy အရင် Run ပါ။',
      },
    ],
    comparison: {
      title: 'Sensor Mode များ',
      rows: [
        { aspect: 'mode="poke"', fullstack: 'Worker Slot ကိုင်ပြီး အချိန်တိုင်းစစ်။', dataEngineering: 'ရိုးရှင်း, Delay နည်း; Sensor များရင် Slot ကုန်တယ်။' },
        { aspect: 'mode="reschedule"', fullstack: 'စစ်ပြီး Scheduled ပြန်ထား, Slot ပြန်။', dataEngineering: 'Production Sensor အတွက် Default အကြံပြု; Poke Interval အနည်းငယ် ကြာနိုင်တယ်။' },
        { aspect: 'deferrable=True', fullstack: 'Triggerer ကို ပေးအပ်ပြီး Async စောင့်။', dataEngineering: 'Efficient ဆုံး — Worker Slot လုံးဝမစား; Provider Support လိုတယ်။' },
      ],
    },
    prerequisites: ['Phase 08 Lesson 2 (Airflow Architecture)', 'Phase 03 Python pytest', 'Phase 06 Lesson 5 (SNS/EventBridge)'],
    mistakes: [
      'Sensor များစွာကို `poke` နဲ့ထားတာ — Worker Slot/DB ကုန်ပြီး တခြား DAG တွေ ရပ်တယ်။',
      'Branch ပြီး Join ကို `all_success` ထားတာ — Branch မရွေးတဲ့အခါ Skip ဖြစ်ပြီး Join က မရောက်ဘဲ DAG ပိတ်နေတယ်။',
      'Callback/Alert မထားတာ — Fail ဖြစ်တာကို Email/Slack မသိဘဲ Log ထဲမှာပဲ ရှိတယ်။',
      'Connection Password ကို Variable/Airflow UI Plaintext မှာ ထားတာ — Secret Backend သို့ Env var သုံးပါ။',
      'DAG File ကို Test မလုပ်ဘဲ Direct Deploy တာ — Import Error ကြောင့် DAG မပေါ်/စနစ်တစ်ခုလုံး ထိခိုက်တယ်။',
    ],
    exercises: [
      '`mode="reschedule"`/`deferrable=True` S3 Sensor တစ်ခုရေးပါ။',
      'Dynamic Task Mapping နဲ့ List ၅ ခုကို Parallel Run ပြီး UI မှာ Mapped Instances ကို ကြည့်ပါ။',
      'Branch + Join (trigger rule) ကို စမ်းပါ။',
      'on_failure_callback နဲ့ Slack/SNS Alert ပို့ပါ။',
      'DagBag pytest ရေးပြီး Import Error တစ်ခုကို ရှာပါ။',
    ],
    quiz: [
      { question: 'Worker Slot မစားဘဲ ရှည်လျားတဲ့ File/API စောင့်ဖို့ အကောင်းဆုံးက?', options: ['mode="poke"', 'deferrable Sensor/Triggerer', 'Sleep ထည့်', 'Retries တိုး'], answer: 1, explanation: 'Deferrable Sensor (သို့ reschedule mode) က Worker Slot မကိုင်ထားဘဲ စောင့်နိုင်တာမို့ Sensor များစွာရှိရင် သင့်တော်တယ်။' },
      { question: 'Dynamic Task Mapping ကို ဘယ်အချိန်သုံးသလဲ?', options: ['Static Task ၂ ခုကို ချိတ်ဖို့', 'Runtime List/Query အလိုက် Task Instance များစွာ ဖန်တီးဖို့', 'Connection သတ်မှတ်ဖို့', 'XCom ကို ဖျက်ဖို့'], answer: 1, explanation: '`expand()` က Runtime မှာ ရတဲ့ List/Result အလိုက် Mapped Task Instances များစွာကို Parallel ဖန်တီးဖို့ သုံးပါတယ်။' },
      { question: 'Branch Task ပြီးနောက် Join Task ကို ဘယ် Trigger Rule နဲ့ ထားသင့်လဲ?', options: ['all_success', 'none_failed_min_one_success (သို့ all_done)', 'all_failed', 'one_failed'], answer: 1, explanation: 'Branch က မရွေးထားတဲ့ Path ကို Skip လုပ်လို့ `all_success` နဲ့ဆိုရင် Join မရောက်ဘူး။ `none_failed_min_one_success`/`all_done` နဲ့ ဆက်သွားနိုင်တယ်။' },
    ],
    miniProject: {
      title: 'Production-Grade Orders DAG',
      brief: 'Deferrable Sensor → Dynamic Mapping (Files ၅ ခု) → Pool ကန့်သတ် → Callback Alert → DagBag Tests ပါတဲ့ DAG တစ်ခုကို Local Airflow မှာ Run၊ Fail Case ကို စမ်းပါ။',
      deliverables: ['DAG with dynamic mapping & callbacks', 'Pool/Connection setup notes', 'test_dags.py pytest result', 'Failure alert evidence', 'Cleanup steps'],
    },
    resourceIds: ['airflow-docs', 'airflow-tutorial', 'airflow-core-concepts', 'docker-compose-docs', 'pytest-docs', 'aws-sns'],
    completion: ['Sensor Mode/Retry/Timeout/SLA/Callback ကို သုံးနိုင်ရမယ်။', 'Dynamic Mapping/TaskGroup/Pool ကို ရေးနိုင်ရမယ်။', 'DAG CI Test ရေးနိုင်ရမယ်။'],
    tags: ['airflow', 'sensors', 'dynamic-task-mapping', 'alerts', 'pytest'],
  },
  {
    title: 'AWS Orchestration — Step Functions, MWAA, EventBridge နှင့် Airflow vs Step Functions ရွေးချယ်ခြင်း',
    titleEn: 'Orchestration on AWS: Step Functions, MWAA, EventBridge & Choosing Airflow vs Step Functions',
    level: 'Intermediate',
    priority: 'Important',
    duration: '90 minutes',
    summary:
      'AWS Step Functions (Standard/Express, State Types, Map, Retry/Catch, Callback, Execution Types, Pricing)၊ MWAA (Managed Airflow)၊ EventBridge Scheduler/Glue Workflows နဲ့ Airflow vs Step Functions ရွေးချယ်ပုံ၊ DAG Deployment/CI-CD ကို လေ့လာပါမယ်။',
    topics: ['AWS Step Functions state types', 'Map, Distributed Map and callback patterns', 'Standard vs Express workflows and pricing', 'Amazon MWAA architecture', 'EventBridge Scheduler and Glue Workflows', 'Airflow vs Step Functions decision matrix', 'DAG deployment and CI/CD', 'Hybrid orchestration patterns'],
    objectives: [
      'Step Functions State Machine (Task/Choice/Map/Parallel/Wait/Pass) ကို ရေးနိုင်မယ်။',
      'Retry/Catch/Callback/Distributed Map ကို သုံးနိုင်မယ်။',
      'Standard/Express Workflow ကို Cost/Duration အလိုက် ရွေးနိုင်မယ်။',
      'MWAA Architecture/Capacity/Security ကို နားလည်မယ်။',
      'Airflow vs Step Functions vs EventBridge/Glue Workflows ကို Decision Matrix နဲ့ ရွေးနိုင်မယ်။',
    ],
    myanmar: [
      'AWS Step Functions က Serverless Orchestrator ဖြစ်ပြီး State Machine (Amazon States Language JSON/YAML) နဲ့ အလုပ်တွေကို စီစဉ်တယ်။ အဓိက State တွေက — `Task` (Lambda/Glue/ECS/SNS/SQS/Step Functions/DynamoDB/SageMaker/Bedrock/Activity/HTTP Endpoint စတာကို .sync/.waitForTaskToken Pattern နဲ့ ခေါ်)၊ `Choice` (Condition Branch)၊ `Map` (Array Item တွေကို Parallel)၊ `Distributed Map` (S3 List/Data ကြီးမားတာကို Child Workflow သန်းချီအတွက် Concurrency Limit/Redrive)၊ `Parallel` (Branch တွေကို တစ်ပြိုင်နက်)၊ `Wait`၊ `Pass`၊ `Succeed`/`Fail`။ Error Handling က `Retry` (ErrorEquals, IntervalSeconds, MaxAttempts, BackoffRate, JitterStrategy) နဲ့ `Catch` (ResultPath, Next) ပါဝင်ပြီး `Retry` Scope: `States.TaskFailed`, `States.Timeout`, `States.ALL`, Service Error စသဖြင့်။ Standard Workflow က Long-running (တစ်နှစ်အထိ), Execution History ကောင်း, Exactly-once Execution Start, State Transition သန်းငါးထောင်အထိ (နောက်ဆုံးစစ်ပါ) — Transition ၁,၀၀၀ လျှင် $0.025 (၄,၀၀၀ Transition/လ အခမဲ့)။ Express Workflow က High-volume Short Event (၅ မိနစ်အထိ) — Request ၁ သန်းလျှင် $1.00 + Duration GB-second; At-least-once/At-most-once; CloudWatch Logs သို့ပဲ Log ပို့ (Execution History မရ)။',
      'Amazon MWAA (Managed Workflows for Apache Airflow) က Airflow ကို AWS က Manage လုပ်ပေးတဲ့ Service ပါ။ Environment (Small/Medium/Large — Scheduler/Webserver Capacity Class), S3 Bucket (DAG/Requirements/Plugins)၊ VPC/Private Subnet + Security Group၊ IAM Execution Role၊ KMS Encryption၊ Airflow Version/Environment Class/Worker Min-Max Capacity (Auto Scaling)၊ `requirements.txt` Python Dependency ကို S3 မှာ ထည့်၊ CloudWatch Logs ကို ပို့တယ်။ Web Server Access ကို Private VPC/CloudFront/API နဲ့ ခွင့်ပြုပြီး Apache Airflow UI Login ကို IAM/Cognito Integration နဲ့ ကာကွယ်နိုင်တယ်။ MWAA က Scheduler/Worker/Airflow Version Patch ကို AWS က စီမံပြီး ကျွန်တော်တို့က DAG/Requirements/IAM/VPC/Capacity Class ကို စီမံရတယ်။ Cost က Environment နာရီအလိုက် (ဥပမာ Small ~$0.49/နာရီ, Medium ~$0.99/နာရီ ခန့် — ဒေသ/စျေးနှုန်း စစ်ပါ) + Worker Capacity အပို + S3/Metadata DB (များသောအားဖြင့် ပါဝင်)။ Lab/အသေးစားအတွက် နာရီအလိုက် ကုန်နိုင်တာမို့ မလိုအပ်ရင် ဖျက်ပါ။',
      'Other AWS Orchestration — EventBridge Scheduler (Cron/Rate နဲ့ Lambda/Step Functions/ECS/Glue ကို Timezone သတ်မှတ်ပြီး Trigger, One-time/Flexible Window)၊ EventBridge Rule (Event Pattern → Target)၊ Glue Workflows/Triggers (`Schedule`, `On-Demand`, `EventBridge Event`, `Conditional` — Glue Job/Crawler အတွက် ပေါ့ပါး)။ Airflow vs Step Functions ရွေးချယ်ပုံ — Airflow (MWAA) က Python Ecosystem (Providers/Operators များစွာ), Complex Multi-step Batch DAG, dbt/PySpark/Python/SQL Mix, Data Team က နားလည်ပြီး DAG ကို Code နဲ့ Version Control လုပ်လိုတဲ့အခါ။ Step Functions က Serverless AWS-native Workflow (Lambda/Glue/ECS/Bedrock), Event-driven Long-running Callback/Approval, Distributed Map, AWS Console Visual/Audit လိုတဲ့အခါ — သုံးဖို့ Server/Dependency မလိုဘူး။ နှစ်ခုလုံးကို ပေါင်းသုံးနိုင်တယ် — Airflow က Batch DAG/Complex Dependency ကို စီမံပြီး Step Functions က AWS-native Event Workflow/GenAI Pipeline ကို Run တာမျိုး။ DAG Deployment/CI-CD — DAG Repo (GitHub) → PR မှာ DagBag/pytest/ruff/validate → S3 `dags/` ကို Sync (GitHub Actions OIDC Role) → MWAA Versioned S3 Bucket Update + UI/CLI Verify; Secrets/Connections ကို Secrets Manager/Airflow Secrets Backend; DAG Change ကို Blue/Green/Rollback စဉ်းစားပါ။',
    ],
    definition:
      'AWS orchestration options fit different shapes of work: Step Functions is a serverless state-machine orchestrator with Task, Choice, Map (including Distributed Map), Parallel, Wait states, Retry/Catch and callback patterns; Standard workflows handle long-running, auditable executions billed per state transition while Express workflows handle high-volume short events billed per request and GB-second. Amazon MWAA is managed Apache Airflow (S3 DAG bucket, VPC, IAM role, environment/worker capacity, CloudWatch logs). EventBridge Scheduler and Glue Workflows handle lighter time/event triggers. Choose Airflow/MWAA for complex multi-step batch DAGs and a rich Python ecosystem; choose Step Functions for AWS-native serverless, event-driven and callback workflows; often they are combined.',
    why: [
      'AWS-native မှာ Step Functions က မသိမဖြစ် သိထားရမယ့် Orchestrator ဖြစ်ပြီး Glue/EMR/Lambda/Bedrock စတာတွေကို တွဲချိတ်ဖို့ သုံးတယ်။',
      'MWAA က Airflow ကို Managed Run လုပ်ချင်တဲ့အခါ Cost/Network/Capacity ကို နားမလည်ရင် ငွေကုန်နိုင်တယ်။',
      'Airflow vs Step Functions ရွေးချယ်မှုက Architecture/Interview မေးခွန်း အဖြစ်များတယ်။',
    ],
    how: [
      'Workflow Shape (Batch DAG vs Event/Callback/Long-running) ကို ဆန်းစစ်ပါ။',
      'Step Functions လိုရင် ASL State Machine ကို ရေးပြီး Retry/Catch/Timeout ထည့်ပါ။',
      'Execution Role/IAM Permission/Logging (CloudWatch Logs + X-Ray) ကို သတ်မှတ်ပါ။',
      'Distributed Map လိုရင် S3 List Result + Child Workflow + Concurrency Limit သတ်မှတ်ပါ။',
      'MWAA လိုရင် Environment (VPC/Subnet/Security Group/IAM Role/S3 Bucket/Requirements) ဖန်တီးပါ။',
      'DAG/Requirements ကို S3 ကို Deploy ပြီး Airflow UI/CLI မှာ Verify လုပ်ပါ။',
      'EventBridge Scheduler ကို Timezone/Cron သတ်မှတ်ပြီး Step Functions/MWAA Trigger ကို ချိတ်ပါ။',
      'Alarm/Audit ကို CloudWatch/CloudTrail/SNS နဲ့ ထားပါ။',
      'ပြီးရင် State Machine/MWAA Environment/Log Group ကို Cost Cleanup လုပ်ပါ။',
    ],
    realWorld: [
      'Bank GenAI/Approval Workflow — API Gateway → Step Functions → Lambda (validate) → Bedrock Knowledge Base → Human Approval (Callback `.waitForTaskToken`) → DynamoDB Update → SNS။',
      'Data Platform Daily Batch — MWAA Environment (Medium) မှာ DAG ၄၀ (Glue/dbt/Athena/Redshift) Run; DAG Repo GitHub Actions → S3 `dags/` Sync → MWAA။ Step Functions က Cross-team Event Workflow ကို စီမံတယ်။',
    ],
    architecture: {
      caption: 'Hybrid Orchestration — EventBridge → Step Functions/Glue + MWAA Airflow Batch',
      mermaid: `flowchart TB
  subgraph SF["AWS Step Functions (Serverless Event/Workflow)"]
    EB[EventBridge Rule/Scheduler] --> SM[State Machine: orders-event-flow]
    SM --> L1[Lambda: validate]
    SM --> G1[Glue Job .sync]
    SM --> MAP[Distributed Map: S3 objects]
    MAP --> L2[Lambda: process object]
    SM -->|Catch| SNS1[SNS: Failure Alert]
  end
  subgraph MWAA["Amazon MWAA (Managed Airflow)"]
    S3DAG[(S3 dags/ requirements/)] --> SCH[MWAA Scheduler/Workers in VPC]
    SCH --> DBT[dbt / Python ETL Tasks]
    SCH --> RF[(Redshift / QuickSight Refresh)]
    SCH --> CW[CloudWatch Logs/Metrics]
  end
  S3[(S3 Lake)] <--> SF
  S3 <--> MWAA
  SM -->|start DAG run via API| SCH
  SNS1 --> OPS[On-call]
  GH[GitHub Actions CI: DagBag/pytest] -->|sync| S3DAG`,
    },
    code: [
      {
        title: 'Step Functions Distributed Map — S3 Objects → Lambda (ASL)',
        language: 'json',
        code: `{
  "Comment": "Process every object listed by S3 Inventory/list with bounded concurrency",
  "StartAt": "ListObjects",
  "States": {
    "ListObjects": {
      "Type": "Task",
      "Resource": "arn:aws:states:::aws-sdk:s3:listObjectsV2",
      "Parameters": {
        "Bucket": "bank-lake-raw",
        "Prefix.$": "States.Format('orders/ingest_date={}/', $.date)"
      },
      "ResultPath": "$.list",
      "Retry": [{ "ErrorEquals": ["States.ALL"], "IntervalSeconds": 2, "MaxAttempts": 3, "BackoffRate": 2.0 }],
      "Next": "ProcessObjects"
    },
    "ProcessObjects": {
      "Type": "Map",
      "ItemsPath": "$.list.Contents",
      "MaxConcurrency": 20,
      "ItemProcessor": {
        "ProcessorConfig": { "Mode": "DISTRIBUTED", "ExecutionType": "EXPRESS" },
        "StartAt": "ProcessOne",
        "States": {
          "ProcessOne": {
            "Type": "Task",
            "Resource": "arn:aws:lambda:ap-southeast-1:111122223333:function:process-order-file",
            "Parameters": { "bucket": "bank-lake-raw", "key.$": "$.Key", "size.$": "$.Size" },
            "Retry": [{ "ErrorEquals": ["Lambda.ServiceException", "Lambda.TooManyRequestsException", "States.TaskFailed"], "IntervalSeconds": 3, "MaxAttempts": 3, "BackoffRate": 2.0 }],
            "End": true
          }
        }
      },
      "ResultPath": "$.results",
      "Catch": [{ "ErrorEquals": ["States.ALL"], "ResultPath": "$.error", "Next": "NotifyFailure" }],
      "Next": "NotifySuccess"
    },
    "NotifySuccess": {
      "Type": "Task",
      "Resource": "arn:aws:states:::sns:publish",
      "Parameters": {
        "TopicArn": "arn:aws:sns:ap-southeast-1:111122223333:data-alerts",
        "Message.$": "States.Format('Processed {} objects for {}', States.ArrayLength($.results), $.date)"
      },
      "End": true
    },
    "NotifyFailure": {
      "Type": "Task",
      "Resource": "arn:aws:states:::sns:publish",
      "Parameters": {
        "TopicArn": "arn:aws:sns:ap-southeast-1:111122223333:data-alerts",
        "Subject": "Order file processing FAILED",
        "Message.$": "States.JsonToString($.error)"
      },
      "End": true
    }
  }
}`,
        note: 'Distributed Map က Child Execution ကို Express Workflow နဲ့ Run တာမို့ High-volume S3 Objects ကို မြန်ဆန်စွာ Process နိုင်တယ်။ IAM Execution Role မှာ `s3:ListBucket`, `lambda:InvokeFunction`, `sns:Publish`, `states:StartExecution` လိုပါတယ်။',
      },
    ],
    comparison: {
      title: 'Airflow (MWAA) နှင့် AWS Step Functions',
      rows: [
        { aspect: 'Model', fullstack: 'Python DAG (Code-first)။', dataEngineering: 'ASL JSON State Machine; Visual Execution History။' },
        { aspect: 'Hosting', fullstack: 'Self-host/MWAA Environment (VPC, Cost နာရီ)။', dataEngineering: 'Fully Serverless; သုံးသလောက် ပေး။' },
        { aspect: 'Ecosystem', fullstack: 'Providers/Operators/Connections/Hooks များစွာ (3000+)။', dataEngineering: 'AWS Services Native ၊ 220+ Integrations (Step Functions AWS SDK)။' },
        { aspect: 'Long-running/Callback', fullstack: 'Sensor/Task State; Restart လုပ်ရတတ်။', dataEngineering: 'Standard Workflow: ၁ နှစ်အထိ, `.waitForTaskToken` Callback Native။' },
        { aspect: 'High-volume Fan-out', fullstack: 'Dynamic Mapping + Pools (Worker Capacity လိုတယ်)။', dataEngineering: 'Distributed Map (Child Executions, Serverless Scale)။' },
        { aspect: 'Best For', fullstack: 'Complex Batch DAG, dbt/Python/SQL Mix, Data Team Ecosystem။', dataEngineering: 'Event-driven AWS Workflows, GenAI/Approval/Callback, Serverless Data Ops။' },
      ],
    },
    prerequisites: ['Phase 08 Lesson 1–3 (Orchestration/Airflow)', 'Phase 06 Lesson 5, 9, 11 (Lambda/SQS/Glue/Step Functions)', 'Phase 11 CI/CD helpful'],
    mistakes: [
      'Standard Workflow ကို Per-event သန်းချီ Short Request အတွက် သုံးတာ — State Transition Cost ကြီးတယ်; Express သုံးပါ။',
      'MWAA ကို မလိုအပ်ဘဲ အမြဲဖွင့်ထားတာ — Environment က နာရီအလိုက် ကုန်ပြီး Environment Class ကြီးရင် ပိုကုန်တယ်။',
      'Step Functions Execution Role မှာ `AdministratorAccess` ပေးတာ — Least Privilege မဖြစ်ဘူး။',
      'Distributed Map Concurrency ကို ကန့်သတ်မထားဘဲ Lambda/Glue/Downstream ကို ဖိအားပေးမိနိုင်တယ် — Throttle ဖြစ်တယ်; MaxConcurrency/Failure Threshold သတ်မှတ်ပါ။',
      'DAG Deployment ကို CI Test မပါဘဲ S3 Sync လုပ်တာ — Broken DAG က MWAA ကို ထိခိုက်တယ်။',
    ],
    exercises: [
      'List → Distributed Map → Lambda → SNS Pattern ကို ASL နဲ့ ရေးပါ။',
      'State Machine တစ်ခုဖန်တီးပြီး Execution History/CloudWatch Logs ကို ကြည့်ပါ။',
      'Step Functions Map → Glue Job → SNS Failure Catch ကို စမ်းပါ။',
      'MWAA Environment Blueprint (VPC/IAM/S3/Capacity Class/Cost Estimate) ကို ရေးပါ။',
      'Airflow vs Step Functions Decision Matrix ကို Use Case ၃ ခုအတွက် ဖြည့်ပါ။',
    ],
    quiz: [
      { question: 'S3 Object သန်းချီကို Parallel Process လုပ်ဖို့ Step Functions ရဲ့ ဘယ် Feature သုံးသလဲ?', options: ['Choice State', 'Distributed Map', 'Wait State', 'Pass State'], answer: 1, explanation: 'Distributed Map က Data ကြီးမားတာကို Child Workflow (Express/Standard) များစွာအဖြစ် Concurrency Limit/Redrive နဲ့ Process စေနိုင်ပါတယ်။' },
      { question: 'High-volume, ၅ မိနစ်အောက် Event Workflow အတွက် ဘယ်ဟာ သင့်တော်သလဲ?', options: ['Standard Workflow', 'Express Workflow', 'MWAA Environment', 'Glue Crawler'], answer: 1, explanation: 'Express Workflow က Request/GB-second အလိုက် ကျပြီး High-volume Short Event အတွက် ဈေးသက်သာမြန်ဆန်ပါတယ်။' },
      { question: 'Python Operator/Provider/Connection Ecosystem ကို အပြည့်အဝသုံးပြီး Complex Batch DAG Run ချင်ရင် AWS မှာ ဘယ်ဟာ သင့်တော်လဲ?', options: ['EventBridge Scheduler', 'Amazon MWAA', 'Glue Crawler', 'SQS FIFO'], answer: 1, explanation: 'Amazon MWAA က Managed Apache Airflow ဖြစ်ပြီး Python Provider/Connection/DAG Ecosystem ကို အပြည့်အဝသုံးနိုင်ပါတယ်။' },
    ],
    miniProject: {
      title: 'Hybrid Orchestration Design — MWAA + Step Functions',
      brief: 'Bank Data Platform အတွက် Daily Batch (MWAA) နဲ့ Event-driven File Processing (Step Functions Distributed Map) ကို ခွဲပြီး Architecture, Cost Estimate, IAM, CI/CD Plan ရေးပါ။',
      deliverables: ['Architecture Mermaid', 'ASL JSON for event flow', 'MWAA/MWAA cost estimate', 'IAM roles least privilege', 'CI/CD (GitHub Actions → S3 dags) workflow YAML'],
    },
    resourceIds: ['stepfunctions-docs', 'aws-stepfunctions', 'airflow-docs', 'aws-well-architected', 'aws-cli-docs', 'github-actions-docs'],
    completion: ['Step Functions ASL/Retry/Catch/Map ရေးနိုင်ရမယ်။', 'MWAA Architecture/Cost/Security ကို ရှင်းပြနိုင်ရမယ်။', 'Airflow vs Step Functions ရွေးချယ်နိုင်ရမယ်။'],
    tags: ['aws', 'step-functions', 'mwaa', 'airflow', 'orchestration', 'eventbridge'],
  },
];
