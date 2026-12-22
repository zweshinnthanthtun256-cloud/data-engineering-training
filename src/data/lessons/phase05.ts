import type { LessonSeed } from '@/types/content';

export const phase05Lessons: LessonSeed[] = [
  {
    title: 'Data Ingestion, Transformation နှင့် Data Cleaning',
    titleEn: 'Data Ingestion, Transformation & Data Cleaning',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '85 minutes',
    summary:
      'Data ကို ရင်းမြစ်ကနေ ဘယ်လိုယူမလဲ (Ingestion)၊ ဘယ်လိုပြောင်းမလဲ (Transformation)၊ ဘယ်လိုသန့်ရှင်းမလဲ (Cleaning) ကို Python/SQL နမူနာများနဲ့ လေ့လာပါမယ်။',
    topics: ['Data Ingestion', 'Data Transformation', 'Data Cleaning', 'Batch ingestion patterns', 'Cleaning patterns'],
    objectives: [
      'Batch Ingestion ရဲ့ Pattern တွေ (Full, Incremental, Snapshot, API pull) ကို ခွဲခြားနိုင်မယ်။',
      'Cleaning လုပ်ငန်းစဉ် (dedupe, type cast, null, normalize, outlier) ကို စနစ်တကျ လုပ်နိုင်မယ်။',
      'Transformation တွေကို Python/pandas နဲ့ SQL နှစ်မျိုးလုံးနဲ့ ရေးနိုင်မယ်။',
      'Ingestion မှာ Idempotency နဲ့ Raw Data ကို မပျက်အောင် သိမ်းနည်းကို နားလည်မယ်။',
    ],
    myanmar: [
      'Ingestion ဆိုတာ Data ကို Source ကနေ Platform ထဲ ယူလာတာပါ။ Source တွေက — Database, REST API, CSV/Excel File, Application Log, SaaS (Stripe, Shopify), Event Stream, IoT။ Ingestion Pattern တွေက — Full Extract (တစ်ခုလုံး ပြန်ယူ)၊ Incremental Extract (အသစ်/ပြောင်းတာ ပဲ ယူ — `updated_at > last_watermark`)၊ CDC (Database Log ကနေ Change ဖမ်း)၊ Snapshot (နေ့စဉ် အခြေအနေတစ်ခုလုံး)။ Ingestion မှာ Raw Data ကို မူလအတိုင်း (Bronze/Raw) သိမ်းထားရပါတယ် — နောက်ပိုင်း Transform မှားရင် ပြန်လုပ်လို့ရဖို့ပါ။',
      'Transformation ဆိုတာ Data ကို လိုအပ်တဲ့ ပုံစံပြောင်းတာပါ — Type ပြောင်း၊ Date/Timezone ပြောင်း၊ Currency Normalize၊ Unit ပြောင်း၊ Join၊ Aggregate၊ Derived Column (e.g. total = qty * price) ထည့်၊ Business Logic ပေါင်းထည့်။ ဥပမာ `amount` ကို string ကနေ numeric ပြောင်း၊ `ordered_at` ကို UTC ဖြစ်အောင် ပြောင်း၊ `status` ကို Standardize လုပ်တာတွေပါ။ Transformation Logic ကို Version Control ထဲ ထည့်ပြီး Test ရေးရပါတယ်။',
      'Data Cleaning က "မှားနေတာ၊ မပြည့်စုံတာ၊ ထပ်နေတာ" ကို ပြင်တာပါ။ လုပ်ငန်းစဉ်က — (1) Profiling (Row count, null %, distinct, min/max)၊ (2) Duplicate ရှာပြီး Business Key နဲ့ ဖျက်၊ (3) Missing Value ကို သတ်မှတ်ထားတဲ့ နည်းလမ်းနဲ့ ကိုင်တွယ် (drop / default / impute)၊ (4) Type & Format ပြောင်း (trim, lowercase, date parse)၊ (5) Outlier/Range စစ် (negative amount, future date)၊ (6) Referential Check (Customer ရှိလား)။ Cleaning လုပ်တိုင်း ဘယ် Row ဘာကြောင့် ပြောင်း/ဖျက်ခဲ့လဲ မှတ်တမ်းတင်ပါ။',
    ],
    definition:
      'Data ingestion is the process of moving data from sources (databases, APIs, files, logs, event streams) into a storage or processing layer. Batch ingestion extracts data in scheduled chunks using full, incremental (watermark-based) or snapshot patterns; CDC captures changes from database logs. Transformation converts data into the required schema, types and business meaning. Data cleaning detects and corrects duplicates, missing values, type/format inconsistencies, invalid values and outliers while preserving an audit trail.',
    why: [
      'Raw Data ကို မသိမ်းထားရင် Transformation မှားတဲ့အခါ ပြန်မလုပ်နိုင်ပါဘူး။',
      'Cleaning မလုပ်ရင် Dashboard ကိန်းဂဏန်းတွေ မှားပြီး ဆုံးဖြတ်ချက် မှားနိုင်ပါတယ်။',
      'Ingestion Design (Incremental vs Full) က Cost နဲ့ Latency ကို တိုက်ရိုက် သက်ရောက်ပါတယ်။',
    ],
    how: [
      'Source, Schema, Volume, Freshness ကို မှတ်တမ်းတင်ပါ။',
      'Raw Layer ကို Source အတိုင်း သိမ်းပါ (date partition နဲ့)။',
      'Profiling လုပ်ပြီး Data Profile Report ထုတ်ပါ။',
      'Cleaning Rule တွေကို Function တစ်ခုချင်း ရေးပြီး Test ရေးပါ။',
      'Transformed Data ကို Clean Layer ထဲ ရေးပြီး Row Count/Reject Count ကို Log မှတ်ပါ။',
    ],
    realWorld: [
      'E-commerce က Shopify API ကနေ နေ့စဉ် Order ဆွဲပြီး `updated_at` Watermark နဲ့ Incremental Ingestion လုပ်တယ်။',
      'Bank Statement CSV ကို Clean လုပ်ရင် Date Format မတူတာ၊ Duplicate Transaction ID၊ Negative Amount တွေကို ရှာပြီး Flag လုပ်တယ်။',
    ],
    architecture: {
      caption: 'Ingestion → Raw → Clean Layer',
      mermaid: `flowchart LR
  S1[(PostgreSQL)] -->|incremental pull| I[Ingestion Job]
  S2[REST API] --> I
  S3[CSV Files] --> I
  I --> R[(Raw / Bronze: date-partitioned)]
  R --> P[Profile & Clean]
  P --> C[(Clean / Silver)]
  P --> Q[(Quarantine: bad rows)]`,
    },
    code: [
      {
        title: 'Profiling + Cleaning Pipeline (pandas)',
        language: 'python',
        code: `import logging
import pandas as pd

log = logging.getLogger("clean.orders")

def clean_orders(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    raw_count = len(df)

    # 1) Normalize column names and strings
    df = df.rename(columns=lambda c: c.strip().lower())
    df["status"] = df["status"].str.strip().str.lower()

    # 2) Type conversion; invalid values become NaN / are quarantined
    df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
    df["ordered_at"] = pd.to_datetime(df["ordered_at"], errors="coerce", utc=True)

    # 3) Validity rules
    invalid = (
        df["order_id"].isna()
        | df["order_id"].duplicated(keep="last")
        | df["amount"].isna()
        | (df["amount"] < 0)
        | df["ordered_at"].isna()
        | ~df["status"].isin({"pending", "paid", "cancelled", "refunded"})
    )
    quarantined = df[invalid].copy()
    clean = df[~invalid].copy()

    # 4) Fill safe defaults + dedupe by business key
    clean["currency"] = clean["currency"].fillna("MMK").str.upper()
    clean = clean.drop_duplicates(subset=["order_id"], keep="last")

    log.info("clean_orders raw=%d clean=%d quarantined=%d", raw_count, len(clean), len(quarantined))
    return clean.reset_index(drop=True), quarantined.reset_index(drop=True)

if __name__ == "__main__":
    raw = pd.read_csv("data/raw/orders_2026_01.csv", dtype=str)
    clean, bad = clean_orders(raw)
    clean.to_parquet("data/silver/orders_2026_01.parquet", index=False)
    bad.to_csv("data/quarantine/orders_2026_01_bad.csv", index=False)`,
        note: 'Bad Row ကို ဖျက်ပစ်မယ့်အစား Quarantine ထဲ ခွဲထားတာက ပြဿနာကို နောက်မှ စစ်ဆေးနိုင်စေတယ်။',
      },
    ],
    comparison: {
      title: 'Laravel Request Validation နှင့် Data Cleaning',
      rows: [
        { aspect: 'Validate', fullstack: '`$request->validate([...])` — Request တစ်ခု။', dataEngineering: 'Row/Types/Rules — Batch တစ်ခုလုံး၊ Bad Row ကို Quarantine။' },
        { aspect: 'Transform', fullstack: 'Mutator / Form Request။', dataEngineering: 'Clean Function + SQL/dbt Model။' },
      ],
    },
    prerequisites: ['Phase 03 Lesson 3–4 (CSV/JSON, pandas)', 'Phase 04 SQL basics'],
    mistakes: [
      'Raw Data ကို မသိမ်းဘဲ တိုက်ရိုက် Clean/Transform လုပ်ပြီး Source ကို ပြန်ယူလို့မရတာ။',
      'Null ကို အကြောင်းမစဉ်းစားဘဲ `fillna(0)` လုပ်တာ — Average/COUNT မှား သွားတယ်။',
      'Date/Timezone မသတ်မှတ်ဘဲ String အတိုင်း နှိုင်းယှဉ်တာ။',
      'Bad Row ကို Log မမှတ်ဘဲ ဖျက်ပစ်တာ။',
    ],
    exercises: [
      'CSV File တစ်ခုကို Profiling Report (null %, distinct, min/max) ထုတ်ပါ။',
      'Duplicate Order ID ကို Business Rule (latest wins) နဲ့ ဖျက်ပါ။',
      'Invalid Row ကို Quarantine File ထဲ ခွဲပြီး Count ကို Log မှတ်ပါ။',
    ],
    quiz: [
      {
        question: 'Incremental Extraction မှာ ဘာကို အသုံးများလဲ?',
        options: ['Random Sample', 'Watermark (`updated_at > last_run`)', 'Table Drop', 'Manual Copy'],
        answer: 1,
        explanation: 'နောက်ဆုံး Run ရဲ့ Timestamp/ID ကို မှတ်ထားပြီး အဲဒီနောက်ပိုင်း ပြောင်းလဲမှုတွေကိုပဲ ဆွဲယူတာပါ။',
      },
      {
        question: 'Raw/Bronze Layer မှာ Data ကို ဘယ်လိုသိမ်းသင့်လဲ?',
        options: ['Clean လုပ်ပြီးမှ သိမ်းတယ်', 'Source အတိုင်း မပြင်ဘဲ သိမ်းတယ်', 'Aggregate လုပ်ပြီးမှ သိမ်းတယ်', 'မသိမ်းဘဲ ပစ်တယ်'],
        answer: 1,
        explanation: 'Raw Layer က နောက်ပိုင်း Reprocess လုပ်နိုင်ဖို့ Source အတိုင်း မူရင်းအတိုင်း သိမ်းထားရပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Orders Cleaning Lab',
      brief: 'Messy Orders CSV တစ်ခုကို Profile လုပ်ပြီး Clean/Quarantine ခွဲကာ Parquet ထုတ်ပါ။',
      deliverables: ['Profiling report', 'Cleaning script with tests', 'Clean Parquet + Quarantine CSV', 'Rule documentation'],
    },
    resourceIds: ['pandas-docs', 'automate-boring-stuff', 'de-zoomcamp', 'great-expectations-docs'],
    completion: ['Ingestion Pattern တွေကို ခွဲခြားနိုင်ရမယ်။', 'Cleaning Rule တွေကို ရေးပြီး Test လုပ်နိုင်ရမယ်။', 'Raw Data ကို မပျက်အောင် သိမ်းနိုင်ရမယ်။'],
    tags: ['ingestion', 'cleaning', 'transformation', 'pandas'],
  },
  {
    title: 'Data Validation, Data Quality နှင့် Data Integration',
    titleEn: 'Data Validation, Data Quality & Data Integration',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '80 minutes',
    summary:
      'Data Quality Dimension တွေ၊ Validation Rule တွေ၊ Data Integration Pattern တွေနဲ့ Quality Monitoring ကို လက်တွေ့သင်ပါမယ်။',
    topics: ['Data Validation', 'Data Quality', 'Data Integration', 'Data quality dimensions', 'Quality checks and contracts'],
    objectives: [
      'Data Quality Dimension (Accuracy, Completeness, Consistency, Timeliness, Uniqueness, Validity) ကို ရှင်းပြနိုင်မယ်။',
      'Validation Check တွေကို Python/SQL နဲ့ ရေးနိုင်မယ်။',
      'Data Integration Pattern (ETL, ELT, Federation, Virtualization) ကို နားလည်မယ်။',
      'Data Quality Failure ကို Pipeline Alert ပေးနိုင်မယ်။',
    ],
    myanmar: [
      'Data Quality ဆိုတာ Data က "အသုံးပြုလို့ရတဲ့အထိ မှန်ကန်ခြင်း" ပါ။ Dimension တွေက — Accuracy (အမှန်တကယ်နဲ့ ကိုက်ညီမှု)၊ Completeness (လိုအပ်တာ ပြည့်စုံမှု)၊ Consistency (Source တွေအချင်းချင်း မကွဲလွဲမှု)၊ Timeliness (အချိန်မှန် ရောက်မှု)၊ Uniqueness (ထပ်နေမှု မရှိခြင်း)၊ Validity (Format/Rule ကိုက်ညီမှု)။ ဥပမာ "Customer Email က `@` မပါခြင်း" က Validity ပြဿနာ၊ "Order Total က Items စုစုပေါင်းနဲ့ မတူခြင်း" က Consistency ပြဿနာပါ။',
      'Validation က Pipeline ထဲမှာ မဖြစ်မနေ ထည့်ရမယ့် အဆင့်ပါ။ Check တွေက — Schema Check (Column အမည်/Type ရှိလား)၊ Row Count Check (ယနေ့ Row က မနေ့ထက် 50% မနည်းရ)၊ Null Check (Primary Key/Foreign Key Null မရှိရ)၊ Uniqueness Check၊ Range Check (amount >= 0)၊ Referential Integrity Check (order.customer_id က customer table မှာ ရှိရ)၊ Freshness Check (latest event က မိနစ် ၃၀ အတွင်း)။ Check Fail ဖြစ်ရင် Pipeline ကို ရပ်ပြီး Alert ပို့ပါ (Bad Data ကို Downstream ဆီ မပို့ရ)။',
      'Data Integration ဆိုတာ Source တွေအများကြီးကနေ Data ကို ပေါင်းစည်းတာပါ။ Pattern တွေက — ETL/ELT (ရိုးရာအသုံးများဆုံး)၊ Change Data Capture (DB Change ကို ဖမ်း)၊ Data Federation/Virtualization (Data ကို မရွှေ့ဘဲ Query လုပ်တာ)၊ Event-driven Integration (Event Bus/Stream)။ Integration မှာ Entity Resolution (တူညီတဲ့ Customer ကို Source နှစ်ခုမှာ ID မတူတာ) က ခက်ခဲတဲ့ အစိတ်အပိုင်းပါ။',
    ],
    definition:
      'Data quality is the degree to which data is accurate, complete, consistent, timely, unique and valid for its intended use. Data validation applies schema, range, uniqueness, referential and freshness checks at pipeline boundaries, routing bad records to quarantine or failing the run. Data quality dimensions provide measurable targets. Data integration combines data across sources via ETL/ELT, CDC, virtualization/federation or event-driven patterns. Data contracts formalise producer-consumer expectations for schema and freshness.',
    why: [
      'မှားနေတဲ့ Data က Dashboard နဲ့ ML Model ကို မှားစေပြီး "Garbage In, Garbage Out" ဖြစ်စေတယ်။',
      'Quality Check မပါတဲ့ Pipeline က ပြဿနာကို ရက်သတ္တပတ်ကြာမှ သိတတ်တယ်။',
      'Integration Pattern ကို ရွေးမှန်းမှ Cost/Latency ကို ထိန်းနိုင်တယ်။',
    ],
    how: [
      'မေးခွန်းတစ်ခုချင်းစီအတွက် Quality Rule (SQL/Python) ရေးပါ။',
      'Pipeline ထဲမှာ Checkpoint နေရာတွေ သတ်မှတ်ပါ (after extract, after transform, after load)။',
      'Threshold သတ်မှတ်ပါ (e.g. null_rate < 1%)။',
      'Fail ရင် Alert (CloudWatch/Slack/Email) နဲ့ Quarantine လုပ်ပါ။',
      'Quality Result ကို Metric/Table အဖြစ် မှတ်တမ်းတင်ပါ။',
    ],
    realWorld: [
      'Bank က Daily Reconciliation — Core Banking နဲ့ Warehouse ရဲ့ Transaction Count/Amount မတူရင် Pipeline ရပ်ပြီး Alert ပို့တယ်။',
      'E-commerce က "Net Revenue < Gross Revenue" မဖြစ်ရ စတဲ့ Business Rule Check ကို Warehouse ထဲ Run တယ်။',
    ],
    code: [
      {
        title: 'SQL Quality Checks နှင့် Python Validation',
        language: 'sql',
        code: `-- Run after loading stg_orders; every query should return 0 (or pass threshold)
-- 1) Completeness: required columns are not null
SELECT count(*) AS null_required_rows
FROM stg_orders
WHERE order_id IS NULL OR customer_id IS NULL OR amount IS NULL;

-- 2) Uniqueness: no duplicate business keys
SELECT count(*) AS duplicate_order_ids
FROM (
  SELECT order_id FROM stg_orders GROUP BY order_id HAVING count(*) > 1
) d;

-- 3) Validity: ranges and allowed values
SELECT count(*) AS invalid_rows
FROM stg_orders
WHERE amount < 0
   OR status NOT IN ('pending','paid','cancelled','refunded');

-- 4) Referential integrity: orphan customers
SELECT count(*) AS orphan_orders
FROM stg_orders o
WHERE NOT EXISTS (SELECT 1 FROM dim_customers c WHERE c.customer_id = o.customer_id);

-- 5) Freshness: latest event not older than 30 minutes
SELECT count(*) AS stale_rows
FROM stg_orders
WHERE ordered_at < now() - interval '30 minutes';

-- 6) Volume anomaly: compare with 7-day average
WITH daily AS (
  SELECT ordered_at::date AS d, count(*) AS n
  FROM stg_orders
  WHERE ordered_at >= now() - interval '8 days'
  GROUP BY 1
)
SELECT today.n < 0.5 * avg(prev.n) AS volume_drop
FROM daily today
CROSS JOIN LATERAL (
  SELECT avg(n) AS n FROM daily WHERE d < today.d
) prev
WHERE today.d = current_date;`,
        note: 'Check တိုင်းက 0 row ပြန်ရင် Pass ဖြစ်တာမျိုး Query ရေးရင် Automation လုပ်ရလွယ်တယ်။',
      },
    ],
    comparison: {
      title: 'Application Validation နှင့် Pipeline Validation',
      rows: [
        { aspect: 'အချိန်', fullstack: 'User submit တဲ့အချိန် (Real-time)။', dataEngineering: 'Pipeline run တိုင်း (Batch/Stream)။' },
        { aspect: 'Fail ဖြစ်ရင်', fullstack: '422 Response ပြန်။', dataEngineering: 'Quarantine/Alert/Pipeline ရပ်။' },
        { aspect: 'Scope', fullstack: 'Input Field တစ်ခု။', dataEngineering: 'Schema, Row Count, Referential, Freshness, Business Rules။' },
      ],
    },
    prerequisites: ['Phase 05 Lesson 1', 'SQL Aggregate/Join', 'Python pandas basics'],
    mistakes: [
      'Check ကို Log ပဲထုတ်ပြီး Fail ဖြစ်ရင် ဘာမှမလုပ်တာ။',
      'Threshold မသတ်မှတ်ဘဲ "Error ရှိလား" ပဲ စစ်တာ — Data မှာ Error အနည်းငယ် ရှိတာက ပုံမှန်ဖြစ်နိုင်တယ်။',
      'Quality Metric ကို မသိမ်းထားတဲ့အတွက် Trend မကြည့်နိုင်တာ။',
    ],
    exercises: [
      'Orders Table အတွက် Quality Check ၆ ခု SQL နဲ့ ရေးပါ။',
      'Null Rate ၁% ကျော်ရင် Fail ဖြစ်တဲ့ Python Check တစ်ခု ရေးပါ။',
      'Data Quality Report (Pass/Fail + Counts) ကို Table တစ်ခုထဲ သိမ်းပါ။',
    ],
    quiz: [
      {
        question: 'Order Total က Item စုစုပေါင်းနဲ့ မတူတာက Data Quality Dimension ဘယ်ဟာလဲ?',
        options: ['Timeliness', 'Consistency / Accuracy', 'Uniqueness', 'Completeness'],
        answer: 1,
        explanation: 'တန်ဖိုးနှစ်ခု အချင်းချင်း မကိုက်ညီတာဟာ Consistency (နဲ့ Accuracy) ပြဿနာဖြစ်ပါတယ်။',
      },
      {
        question: 'Referential Integrity Check က ဘာကို စစ်ပါသလဲ?',
        options: ['Column Type', 'Foreign Key တန်ဖိုးက Parent Table မှာ ရှိလား', 'Row Count', 'File Size'],
        answer: 1,
        explanation: 'Orders ထဲက customer_id တိုင်း dim_customers မှာ ရှိကြောင်း စစ်တာပါ။',
      },
    ],
    miniProject: {
      title: 'Data Quality Gate',
      brief: 'Staging Table အတွက် Quality Check ၈ ခုနဲ့ Pass/Fail Report ထုတ်တဲ့ Script တစ်ခု ရေးပါ။',
      deliverables: ['quality_checks.sql / .py', 'dq_results table', 'Alert log output', 'Threshold documentation'],
    },
    resourceIds: ['great-expectations-docs', 'postgres-docs', 'de-zoomcamp', 'de-wiki'],
    completion: ['Quality Dimension တွေကို ရှင်းပြနိုင်ရမယ်။', 'Validation Check ရေးနိုင်ရမယ်။', 'Fail ဖြစ်ရင် Alert ပေးနိုင်ရမယ်။'],
    tags: ['data-quality', 'validation', 'integration'],
  },
  {
    title: 'ETL vs ELT, Full/Incremental Loading နှင့် CDC',
    titleEn: 'ETL vs ELT Pipelines: Full, Incremental Loading & Change Data Capture',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '85 minutes',
    summary:
      'ETL/ELT ကို လက်တွေ့အသုံးချပုံ၊ Full/Incremental Load၊ Watermark နဲ့ CDC (Change Data Capture) ကို Python/SQL နမူနာနဲ့ လေ့လာပါမယ်။',
    topics: ['ETL Pipelines', 'ELT Pipelines', 'Batch Data Processing', 'Full Loading', 'Incremental Loading', 'Change Data Capture (CDC)'],
    objectives: [
      'ETL နဲ့ ELT ကို Architecture အလိုက် ရွေးချယ်နိုင်မယ်။',
      'Incremental Load ကို Watermark နဲ့ ရေးနိုင်မယ်။',
      'Upsert/Merge Pattern ကို SQL နဲ့ ရေးနိုင်မယ်။',
      'CDC ရဲ့ Log-based နည်းလမ်းနဲ့ Query-based နည်းလမ်း ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
    ],
    myanmar: [
      'ETL (Extract-Transform-Load) က Data ကို Target ထဲ မထည့်ခင် Transform လုပ်တာပါ။ သင့်တော်တဲ့အခြေအနေက — Target က Compute မရှိတာ (Legacy Warehouse)၊ Sensitive Data ကို Target မထည့်ခင် Mask/PII ဖျောက်ရမယ့်အခါ၊ Target Storage က ဈေးကြီးတဲ့အခါ။ ELT (Extract-Load-Transform) က Raw Data ကို အရင် Load လုပ်ပြီး Target ရဲ့ Compute (SQL/Spark) နဲ့ Transform လုပ်တာပါ။ Cloud Warehouse (Redshift/Snowflake/BigQuery) နဲ့ Lakehouse တွေမှာ ဒါက ပိုသာတယ် — Raw ကို သိမ်းထားနိုင်ပြီး Transform ကို ပြန်လုပ်နိုင်တယ်။',
      'Full Load က Table တစ်ခုလုံးကို ပြန်ယူတာပါ။ Data နည်းတဲ့ Dimension Table တွေအတွက် ရိုးရှင်းပြီး ကောင်းတယ်။ Incremental Load က ပြောင်းလဲမှုတွေကိုပဲ ယူတာပါ။ နည်းလမ်းတွေက — Watermark (`updated_at > last_success_ts`)၊ Auto-increment ID (`id > last_id`)၊ CDC Log ဖမ်းတာ။ Watermark မှာ သတိထားရမှာက — Same Timestamp ရှိတဲ့ Row တွေ မကျန်ခဲ့အောင် `>=` နဲ့ ယူပြီး Upsert လုပ်တာ (Idempotent)၊ Timezone UTC သုံးတာ၊ Late-arriving Data အတွက် Lookback Window ထားတာပါ။',
      'CDC (Change Data Capture) က Database ရဲ့ Insert/Update/Delete တွေကို ဖမ်းတာပါ။ Query-based CDC က `updated_at` ကို စစ်တာဖြစ်ပြီး Delete ကို မဖမ်းနိုင်ဘူး၊ Hard Delete ဆိုရင် လွတ်သွားနိုင်တယ်။ Log-based CDC (PostgreSQL Logical Replication/WAL, MySQL Binlog, Debezium, AWS DMS) က Database Transaction Log ကို ဖတ်ပြီး Delete အပါအဝင် Change အားလုံးကို ဖမ်းနိုင်တယ်။ Source DB ပေါ် Query Load မသက်ရောက်သလောက်ပါပဲ။ Data Engineering မှာ Real-time/Incremental Replication အတွက် အသုံးများတယ်။',
    ],
    definition:
      'ETL extracts data, transforms it in a separate processing layer and loads the result into the target. ELT loads raw data into the target first and transforms it there using warehouse/lake compute. Full loads replace the whole dataset; incremental loads move only new or changed data based on watermarks, IDs or change logs; upserts make loads idempotent. Change Data Capture records inserts, updates and deletes from database transaction logs (log-based CDC) or change timestamps (query-based CDC).',
    why: [
      'ELT + Upsert က ပြန်လည် Run နိုင်တဲ့ (Idempotent) Pipeline ဖြစ်စေပြီး Failure ကနေ လွယ်လွယ် ပြန်နိုင်စေတယ်။',
      'Full Load ကို နေ့တိုင်း လုပ်ရင် Cost နဲ့ Load Time ကြီးလာတယ်။',
      'CDC က Near-real-time Replication နဲ့ Delete ဖမ်းခြင်းအတွက် လိုအပ်တယ်။',
    ],
    how: [
      'Source မှာ Watermark Column (`updated_at`) ရှိလား စစ်ပါ။ မရှိရင် CDC/DMS စဉ်းစားပါ။',
      'Watermark Table (`etl_run_log`) မှာ နောက်ဆုံး အောင်မြင်တဲ့ Timestamp ကို သိမ်းပါ။',
      'Extract → Load Raw → Merge/Upsert လုပ်ပါ။',
      'Transaction ထဲမှာ Data Load + Watermark Update ကို အတူတူ Commit လုပ်ပါ။',
      'Late data အတွက် Lookback Window နဲ့ Row Count Check ထည့်ပါ။',
    ],
    realWorld: [
      'Orders ၅၀ သန်း ရှိတဲ့ Table ကို ညတိုင်း Full Load မလုပ်ဘဲ `updated_at` Incremental + Upsert နဲ့ မိနစ်ပိုင်းအတွင်း Sync လုပ်တယ်။',
      'AWS DMS က MySQL Binlog ကနေ CDC ဖမ်းပြီး S3/Redshift ထဲ Near-real-time ကူးတယ်။',
    ],
    code: [
      {
        title: 'Watermark-based Incremental Load + PostgreSQL Upsert',
        language: 'python',
        code: `import os
from datetime import datetime, timedelta, timezone
import psycopg2
from psycopg2.extras import execute_values

def get_watermark(cur, pipeline: str) -> datetime:
    cur.execute(
        "SELECT last_success_at FROM etl_run_log WHERE pipeline = %s",
        (pipeline,),
    )
    row = cur.fetchone()
    # First run: start from a safe lookback; later: small overlap for late data
    return row[0] if row and row[0] else datetime(2020, 1, 1, tzinfo=timezone.utc)

def run(pipeline: str = "orders_incremental") -> None:
    conn = psycopg2.connect(os.environ["DATABASE_URL"])
    try:
        with conn, conn.cursor() as cur:
            wm = get_watermark(cur, pipeline)
            lower = wm - timedelta(minutes=15)          # late-arriving lookback
            upper = datetime.now(timezone.utc)

            cur.execute(
                """
                SELECT order_id, customer_id, status, amount, ordered_at, updated_at
                FROM raw.orders
                WHERE updated_at > %s AND updated_at <= %s
                """,
                (lower, upper),
            )
            rows = cur.fetchall()

            execute_values(
                cur,
                """
                INSERT INTO silver.orders (order_id, customer_id, status, amount, ordered_at, updated_at)
                VALUES %s
                ON CONFLICT (order_id) DO UPDATE SET
                  customer_id = EXCLUDED.customer_id,
                  status      = EXCLUDED.status,
                  amount      = EXCLUDED.amount,
                  ordered_at  = EXCLUDED.ordered_at,
                  updated_at  = EXCLUDED.updated_at
                WHERE EXCLUDED.updated_at > silver.orders.updated_at
                """,
                rows,
                page_size=2000,
            )

            # Same transaction: data and watermark commit together
            cur.execute(
                """
                INSERT INTO etl_run_log (pipeline, last_success_at, rows_loaded)
                VALUES (%s, %s, %s)
                ON CONFLICT (pipeline) DO UPDATE SET
                  last_success_at = EXCLUDED.last_success_at,
                  rows_loaded = EXCLUDED.rows_loaded
                """,
                (pipeline, upper, len(rows)),
            )
    finally:
        conn.close()`,
        note: 'Data နဲ့ Watermark ကို Transaction တစ်ခုတည်းမှာ Commit လုပ်မှ Failure ဖြစ်ရင် နှစ်ခုလုံး Rollback ဖြစ်ပြီး Data မကျန်ခဲ့ပါဘူး။',
      },
    ],
    comparison: {
      title: 'Laravel Sync Job နှင့် Incremental Data Pipeline',
      rows: [
        { aspect: 'Idempotency', fullstack: '`updateOrCreate()`။', dataEngineering: '`ON CONFLICT ... DO UPDATE` / MERGE။' },
        { aspect: 'State', fullstack: 'Cache/DB Flag။', dataEngineering: 'Watermark Table + Transactional Update။' },
        { aspect: 'Delete', fullstack: '`delete()` + SoftDeletes။', dataEngineering: 'Hard Delete ကို Log-based CDC/Soft Delete Flag နဲ့ ဖမ်း။' },
      ],
    },
    prerequisites: ['Phase 05 Lesson 1–2', 'Phase 04 Transactions', 'PostgreSQL local'],
    mistakes: [
      'Watermark ကို Data Load နဲ့ သီးသန့် Commit လုပ်တာ — Load ပြီး Watermark မတင်ခင် Fail ဖြစ်ရင် Data ပျောက်နိုင်တယ်။',
      'Watermark `>` ကိုပဲ သုံးပြီး Same Timestamp Row တွေ လွတ်သွားတာ။',
      '`updated_at` ကို Timezone မပါဘဲ သိမ်းတာ။',
      'Hard Delete ကို Query-based CDC နဲ့ ဖမ်းမယ်လို့ ထင်တာ။',
    ],
    exercises: [
      'Watermark Table ဖန်တီးပြီး Incremental Load Script တစ်ခု ရေးပါ။',
      'Script ကို နှစ်ခါ Run ပြီး Row Count မတိုးကြောင်း စစ်ပါ (Idempotent)။',
      'Lookback Window မပါရင် Late-arriving Row ဘယ်လို လွတ်သွားလဲ သရုပ်ပြပါ။',
    ],
    quiz: [
      {
        question: 'ELT ရဲ့ Transform က ဘယ်မှာလုပ်သလဲ?',
        options: ['Source DB မှာ', 'Target Warehouse/Lake ရဲ့ Compute နဲ့', 'CSV File ထဲမှာ', 'Network ပေါ်မှာ'],
        answer: 1,
        explanation: 'ELT က Raw ကို Target ထဲ အရင် Load လုပ်ပြီး Target ရဲ့ Compute နဲ့ Transform လုပ်ပါတယ်။',
      },
      {
        question: 'Log-based CDC က Query-based CDC ထက် ဘာပိုကောင်းလဲ?',
        options: ['ပိုဈေးကြီးတယ်', 'Delete နဲ့ Update အားလုံးကို Source Query Load မမျှဘဲ ဖမ်းနိုင်တယ်', 'Setup မလိုဘူး', 'Real-time မလိုဘူး'],
        answer: 1,
        explanation: 'Log-based CDC က Transaction Log ကို ဖတ်တာဖြစ်လို့ Delete အပါအဝင် Change အားလုံးကို ဖမ်းနိုင်ပြီး Source ပေါ် Query Load နည်းပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Idempotent Incremental Orders Loader',
      brief: 'Watermark + Lookback + Upsert ပါတဲ့ Incremental Loader ရေးပြီး ထပ်ခါတလဲလဲ Run ပြီး Idempotent ဖြစ်ကြောင်း သက်သေပြပါ။',
      deliverables: ['DDL for etl_run_log', 'Loader script', 'Two consecutive run outputs', 'Late-data test case'],
    },
    resourceIds: ['postgres-docs', 'aws-big-data-blog', 'dms-docs', 'de-zoomcamp'],
    completion: ['Incremental Load ကို Watermark နဲ့ ရေးနိုင်ရမယ်။', 'Upsert ကို SQL နဲ့ ရေးပြီး သုံးနိုင်ရမယ်။', 'CDC နည်းလမ်းနှစ်မျိုး ကွာခြားချက် ရှင်းပြနိုင်ရမယ်။'],
    tags: ['etl', 'elt', 'incremental', 'cdc', 'upsert'],
  },
  {
    title: 'Data Modeling — Star Schema, Snowflake Schema, Fact/Dimension Tables နှင့် SCD',
    titleEn: 'Dimensional Data Modeling: Star & Snowflake Schemas, Fact/Dimension Tables & SCD',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '95 minutes',
    summary:
      'Analytics အတွက် Data Model ဖြစ်တဲ့ Star Schema၊ Snowflake Schema၊ Fact/Dimension Table နဲ့ Slowly Changing Dimensions (SCD Type 1/2) ကို လက်တွေ့သင်ပါမယ်။',
    topics: ['Data Modeling', 'Star Schema', 'Snowflake Schema', 'Fact Tables', 'Dimension Tables', 'Slowly Changing Dimensions (SCD)'],
    objectives: [
      'Fact Table နဲ့ Dimension Table ကို ခွဲခြားပြီး Grain သတ်မှတ်နိုင်မယ်။',
      'Star Schema နဲ့ Snowflake Schema ဆွဲနိုင်မယ်။',
      'SCD Type 1 နဲ့ Type 2 ကို SQL/pandas နဲ့ အကောင်အထည်ဖော်နိုင်မယ်။',
      'Surrogate Key, Natural Key, Degenerate Dimension ကို ရှင်းပြနိုင်မယ်။',
    ],
    myanmar: [
      'Dimensional Modeling က Analytics မေးခွန်းတွေကို မြန်မြန်ဖြေနိုင်ဖို့ Data ကို Fact နဲ့ Dimension ခွဲတာပါ။ Fact Table က တိုင်းတာနိုင်တဲ့ Business Event (Order တစ်ခု၊ Payment တစ်ခု) ကို Row တစ်ခုချင်း မှတ်ပြီး Foreign Key တွေ၊ Measures (amount, quantity) နဲ့ Date/Time Key ပါတယ်။ Dimension Table က Event ကို ဖော်ပြသူတွေ — Customer, Product, Store, Date — ဖြစ်ပြီး Descriptive Attribute (name, category, city) တွေ ပါတယ်။ "Grain" ဆိုတာ Fact Row တစ်ခုက ဘာကို ကိုယ်စားပြုလဲ — "Order Line Item တစ်ခု" လို့ တိကျစွာ သတ်မှတ်ရပါတယ်။',
      'Star Schema က Fact Table ကို Dimension Table တွေက တိုက်ရိုက် ဝန်းရံထားတဲ့ ပုံစံပါ — Join နည်းပြီး Query မြန်တယ်။ Snowflake Schema က Dimension Table တွေကို Normalize လုပ်ပြီး Sub-dimension ခွဲထားတယ် (ဥပမာ Product → Category → Department)။ Storage သက်သာပြီး Redundancy နည်းပေမယ့် Join များလို့ Query နှေးနိုင်တယ်။ BI Tool တွေအတွက် Star Schema က ပိုအသုံးများပါတယ်။',
      'Slowly Changing Dimension ဆိုတာ Dimension Attribute ပြောင်းလဲတာကို ဘယ်လိုမှတ်မလဲ။ Type 1 — အဟောင်းကို အသစ်နဲ့ Overwrite (History မရ)။ Type 2 — Row အသစ်ထည့်ပြီး `valid_from`, `valid_to`, `is_current` နဲ့ History ထိန်း (အသုံးအများဆုံး၊ Customer City ပြောင်းတာကို ဘယ်အချိန်က ဘယ်မြို့လဲ သိရ)။ Type 3 — Previous Value Column ထည့် (နှစ်ခုထက်ပိုသော History မရ)။ Type 2 မှာ Surrogate Key (Warehouse က ထုတ်ပေးတဲ့ ID) ကို Fact Table က ကိုင်ထားဖို့ လိုပါတယ်။',
    ],
    definition:
      'Dimensional modeling organizes analytical data into fact tables (business events with measures and foreign keys at a declared grain) and dimension tables (descriptive context). A star schema keeps dimensions denormalized and directly joined to facts; a snowflake schema normalizes dimensions into sub-dimensions. Slowly Changing Dimensions handle attribute changes: Type 1 overwrites, Type 2 adds a new row with validity dates and a current flag preserving history, Type 3 stores a limited previous value. Surrogate keys provide stable warehouse keys independent of source systems.',
    why: [
      'BI/Dashboard Query တွေကို မြန်ဆန်စေပြီး Business User တွေ နားလည်လွယ်တဲ့ Table တွေ ဖြစ်စေတယ်။',
      'SCD Type 2 မရှိရင် "အရင်တုန်းက ဘယ် Region မှာ ရှိခဲ့လဲ" ဆိုတဲ့ မေးခွန်းကို ဖြေလို့မရပါဘူး။',
      'Grain မသတ်မှတ်ဘဲ Model ဆွဲရင် Double Counting ဖြစ်တတ်တယ်။',
    ],
    how: [
      'Business Process ကို ရွေးပါ (Order, Shipment, Payment)။',
      'Grain ကို တစ်ကြောင်းနဲ့ ရေးပါ။',
      'Dimension တွေကို ခွဲပါ (Who, What, When, Where, How)။',
      'Measures နဲ့ Additive/Non-additive ကို သတ်မှတ်ပါ။',
      'SCD Type ကို Attribute တစ်ခုချင်းစီ ရွေးပါ။',
      'Surrogate Key နဲ့ ETL Merge Logic ရေးပါ။',
    ],
    realWorld: [
      'E-commerce Sales Mart: `fact_order_items` (grain: order line) + `dim_customer` (SCD2 for city/segment) + `dim_product` + `dim_date`။',
      'Bank: `fact_transactions` + `dim_account` (SCD2 for branch/status) + `dim_date` + `dim_channel`။',
    ],
    architecture: {
      caption: 'Star Schema — Fact ကို Dimension များ ဝန်းရံထားပုံ',
      mermaid: `erDiagram
  dim_date ||--o{ fact_order_items : "date_key"
  dim_customer ||--o{ fact_order_items : "customer_key"
  dim_product ||--o{ fact_order_items : "product_key"
  dim_store ||--o{ fact_order_items : "store_key"
  fact_order_items {
    bigint order_item_key PK
    bigint date_key FK
    bigint customer_key FK
    bigint product_key FK
    bigint store_key FK
    int quantity
    numeric net_amount
  }
  dim_customer {
    bigint customer_key PK
    bigint customer_id "natural key"
    text full_name
    text city
    text segment
    date valid_from
    date valid_to
    boolean is_current
  }`,
    },
    code: [
      {
        title: 'SCD Type 2 Merge (PostgreSQL)',
        language: 'sql',
        code: `-- Dimension with history
CREATE TABLE dim_customer (
  customer_key bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id  bigint NOT NULL,            -- natural/business key
  full_name    text   NOT NULL,
  city         text,
  segment      text,
  valid_from   timestamptz NOT NULL DEFAULT now(),
  valid_to     timestamptz,
  is_current   boolean NOT NULL DEFAULT true,
  UNIQUE (customer_id, valid_from)
);

-- One current row per customer
CREATE UNIQUE INDEX uq_dim_customer_current
  ON dim_customer (customer_id) WHERE is_current;

-- Incoming changed rows are staged in stg_customers(customer_id, full_name, city, segment)

-- 1) Close the current version when tracked attributes changed
UPDATE dim_customer d
SET valid_to = now(), is_current = false
FROM stg_customers s
WHERE d.customer_id = s.customer_id
  AND d.is_current
  AND (d.full_name, d.city, d.segment)
      IS DISTINCT FROM (s.full_name, s.city, s.segment);

-- 2) Insert a new version for new or changed customers
INSERT INTO dim_customer (customer_id, full_name, city, segment, valid_from)
SELECT s.customer_id, s.full_name, s.city, s.segment, now()
FROM stg_customers s
LEFT JOIN dim_customer d
  ON d.customer_id = s.customer_id AND d.is_current
WHERE d.customer_key IS NULL
   OR (d.full_name, d.city, d.segment)
      IS DISTINCT FROM (s.full_name, s.city, s.segment);

-- Fact rows must use the surrogate key of the version valid at event time
SELECT d.customer_key, f.order_id, f.amount
FROM stg_orders f
JOIN dim_customer d
  ON d.customer_id = f.customer_id
 AND f.ordered_at >= d.valid_from
 AND (f.ordered_at < d.valid_to OR d.valid_to IS NULL);`,
        note: 'Type 1 ဖြစ်ရင် `UPDATE dim_customer SET city = s.city ...` ပဲ လုပ်ပါတယ်။ Type 2 က History ကို ထိန်းပေးတယ်။',
      },
    ],
    comparison: {
      title: 'Application ERD နှင့် Dimensional Model',
      rows: [
        { aspect: 'ရည်ရွယ်ချက်', fullstack: 'OLTP၊ Normalize (3NF)၊ Update မြန်ဖို့။', dataEngineering: 'OLAP၊ Denormalize (Star)၊ Read/Aggregate မြန်ဖို့။' },
        { aspect: 'Key', fullstack: 'Auto-increment/Business Key။', dataEngineering: 'Surrogate Key + Natural Key Mapping။' },
        { aspect: 'History', fullstack: 'Current State ပဲ (သို့) Audit Log။', dataEngineering: 'SCD Type 2 နဲ့ Attribute History။' },
      ],
    },
    prerequisites: ['Phase 04 SQL (JOIN, Window, Transactions)', 'Phase 05 Lesson 2–3'],
    mistakes: [
      'Grain မသတ်မှတ်ဘဲ Fact Table ဆောက်တာ — Row တစ်ခုက ဘာလဲ မသိနိုင်တာ။',
      'Fact Table မှာ Descriptive Text တွေ ထည့်တာ — Dimension ကို သုံးသင့်တယ်။',
      'SCD Type 2 မှာ Surrogate Key မသုံးဘဲ Natural Key ပဲ သုံးတာ — History Join မရတာ။',
      'Non-additive Measure (e.g. balance, ratio) ကို SUM လုပ်တာ။',
    ],
    exercises: [
      'E-commerce Order အတွက် Star Schema ကို Mermaid ER Diagram နဲ့ ဆွဲပါ။',
      'Grain ကို တစ်ကြောင်းနဲ့ ရေးပြီး Fact/Measure တွေ သတ်မှတ်ပါ။',
      'Customer City ပြောင်းတဲ့ Scenario အတွက် SCD Type 2 ကို SQL နဲ့ စမ်းပါ။',
    ],
    quiz: [
      {
        question: 'Fact Row တစ်ခုကို ကိုယ်စားပြုတဲ့ အဆင့်ကို ဘယ်လိုခေါ်သလဲ?',
        options: ['Surrogate Key', 'Grain', 'Cardinality', 'Bus Matrix'],
        answer: 1,
        explanation: 'Grain က Fact Table ရဲ့ Row တစ်ခုက ဘာကို ကိုယ်စားပြုလဲ သတ်မှတ်တာပါ။',
      },
      {
        question: 'Customer City ပြောင်းလဲမှုကို သမိုင်းကြောင်းအပြည့်အဝ ထိန်းချင်ရင် ဘယ် SCD Type လဲ?',
        options: ['Type 1', 'Type 2', 'Type 3', 'Type 0'],
        answer: 1,
        explanation: 'Type 2 က Row အသစ်ထည့်ပြီး valid_from/valid_to/is_current နဲ့ သမိုင်းကြောင်း ထိန်းထားပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Star Schema + SCD2 Customer Mart',
      brief: 'Orders/Customers Data ကနေ Star Schema တစ်ခု တည်ဆောက်ပြီး Customer City ပြောင်းလဲမှုကို SCD Type 2 နဲ့ ထိန်းပါ။',
      deliverables: ['ER diagram (Mermaid)', 'DDL for facts/dims', 'SCD2 SQL + 2 runs demo', 'Sample analytical query on the mart'],
    },
    resourceIds: ['de-zoomcamp', 'postgres-docs', 'mermaid-docs', 'aws-big-data-blog'],
    completion: ['Fact/Dimension/Grain ကို ရှင်းပြနိုင်ရမယ်။', 'Star/Snowflake Schema ဆွဲနိုင်ရမယ်။', 'SCD Type 2 ကို SQL နဲ့ ရေးနိုင်ရမယ်။'],
    tags: ['data-modeling', 'star-schema', 'scd', 'warehouse'],
  },
  {
    title: 'Data Lake, Warehouse Architecture နှင့် Medallion Architecture (လက်တွေ့ Lab)',
    titleEn: 'Data Lake & Warehouse Architecture, Medallion Architecture — Hands-on Lab',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '95 minutes',
    summary:
      'Lakehouse ရဲ့ အခြေခံ Architecture တွေနဲ့ Bronze → Silver → Gold အဆင့်လိုက် Pipeline တစ်ခုကို Python/SQL/Parquet နဲ့ လက်တွေ့တည်ဆောက်ပါမယ်။',
    topics: ['Data Lake Architecture', 'Data Warehouse Architecture', 'Medallion Architecture (Bronze, Silver, Gold)', 'Parquet and partitioning'],
    objectives: [
      'Data Lake, Warehouse နဲ့ Lakehouse ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'Medallion Architecture ရဲ့ အဆင့်တစ်ဆင့်ချင်းစီမှာ ဘာလုပ်လဲ သိမယ်။',
      'Parquet + Date Partitioning ရဲ့ အကျိုးကျေးဇူးကို နားလည်မယ်။',
      'Bronze → Silver → Gold Pipeline တစ်ခုကို လက်တွေ့တည်ဆောက်နိုင်မယ်။',
    ],
    myanmar: [
      'Data Warehouse က Schema-on-Write — Data ကို မထည့်ခင် Schema သတ်မှတ်ပြီး Clean/Transform လုပ်ထားတဲ့ Data ကို Query မြန်တဲ့ Columnar Storage နဲ့ သိမ်းတယ်။ Data Lake က Schema-on-Read — Raw Data ကို File အဖြစ် (JSON, CSV, Parquet, Image) Object Storage (S3) မှာ သိမ်းပြီး ဖတ်တဲ့အခါ Schema သတ်မှတ်တယ်။ Lakehouse က Data Lake ရဲ့ ဈေးသက်သာ/ပြောင်းလွယ်တဲ့ Storage နဲ့ Warehouse ရဲ့ ACID Transaction/Performance ကို ပေါင်းစပ်ထားတာပါ (Iceberg/Hudi/Delta Table)။',
      'Medallion Architecture က Data Lake/Lakehouse ကို အလွှာ ၃ ခု ခွဲတယ်။ Bronze (Raw) — Source အတိုင်း မပြင်ဘဲ Append-only သိမ်း (Audit/Reprocess အတွက်)။ Silver (Cleaned/Validated) — သန့်ရှင်းပြီး Standardize လုပ်ထားတဲ့ Data (Dedup, Cast, Conformed)။ Gold (Curated/Business-ready) — Business မေးခွန်းတွေအတွက် Aggregate/Join လုပ်ထားတဲ့ Table (Mart, KPI) — BI/Dashboard/ML တို့ တိုက်ရိုက် သုံးတယ်။ အလွှာတစ်ခုချင်းစီမှာ Data Quality တိုးလာပြီး Raw ကို ပြန်လုပ်နိုင်တဲ့အတွက် Debug လွယ်တယ်။',
      'Parquet က Columnar File Format ဖြစ်ပြီး Column အနည်းငယ်ပဲ ဖတ်ချင်တဲ့ Analytics Query အတွက် CSV ထက် အများကြီး မြန်ပြီး သေးငယ်တယ်။ Partitioning (`year=2026/month=01/day=10/`) က Query ကို လိုတဲ့ Folder ကိုပဲ ဖတ်စေတယ် (Partition Pruning)။ ဒါပေမယ့် Partition အရေအတွက် အလွန်များရင် (Small Files Problem) နှေးတတ်တဲ့အတွက် Partition Column ကို သတိထားရွေးပါ။',
    ],
    definition:
      'A data warehouse stores transformed, schema-on-write analytical data optimized for fast SQL. A data lake stores raw structured, semi-structured and unstructured data as files in object storage with schema-on-read. A lakehouse combines low-cost object storage with ACID table formats and warehouse-style management. Medallion architecture organizes a lake into Bronze (raw, append-only), Silver (cleaned, conformed, deduplicated) and Gold (business-level aggregates and marts) layers. Columnar formats like Parquet and partition pruning reduce scanned data and cost.',
    why: [
      'လုပ်ငန်းတွေမှာ "Data က ဘယ်မှာ ရှိလဲ" ဆိုတာကို ရှင်းရှင်းလင်းလင်း ခွဲထားမှ Pipeline ကို ထိန်းသိမ်းနိုင်တယ်။',
      'Medallion Layer က Data ကို ဘယ်အဆင့်မှာ ဘယ်လိုပြင်မလဲ ဆုံးဖြတ်ရလွယ်စေတယ်။',
      'Parquet/Partitioning က S3/Athena/Spark ကုန်ကျစရိတ်ကို တိုက်ရိုက် သက်သာစေတယ်။',
    ],
    how: [
      'Bronze: Source ကနေ Raw File ကို `ingest_date` Partition နဲ့ သိမ်းပါ။',
      'Silver: Standardize, Clean, Dedup, Type Cast လုပ်ပြီး Business Key နဲ့ သိမ်းပါ။',
      'Gold: Fact/Dim Mart တွေကို Aggregate/Join လုပ်ပြီး BI အတွက် အဆင်သင့်ဖြစ်စေပါ။',
      'အလွှာတစ်ခုချင်းစီမှာ Data Quality Check ထည့်ပါ။',
      'Partition, Row Count, File Size ကို Monitoring လုပ်ပါ။',
    ],
    realWorld: [
      'Retail: POS CSV → S3 Bronze → Glue pandas/PySpark Silver → Redshift Gold → QuickSight Dashboard။',
      'Fintech: App Events JSON → S3 Bronze → Spark Silver (dedup, PII mask) → Iceberg Gold → Athena/ML Feature Store။',
    ],
    architecture: {
      caption: 'Medallion Architecture (Bronze → Silver → Gold)',
      mermaid: `flowchart LR
  S[Sources: DB, API, Files] --> B[(Bronze / Raw)]
  B -->|clean, dedupe, type cast| SI[(Silver / Conformed)]
  SI -->|join, aggregate, business rules| G[(Gold / Marts)]
  G --> BI[BI Dashboards]
  G --> ML[ML Features]
  G --> API[Data API]
  B -.->|reprocess| SI
  DQ[Data Quality Checks] -.-> SI
  DQ -.-> G`,
    },
    code: [
      {
        title: 'Bronze → Silver → Gold Mini Pipeline (pandas + Parquet)',
        language: 'python',
        code: `from pathlib import Path
import pandas as pd

BRONZE = Path("lake/bronze/orders")
SILVER = Path("lake/silver/orders")
GOLD = Path("lake/gold/sales_by_day_city")

def to_bronze(raw_csv: Path, ingest_date: str) -> Path:
    df = pd.read_csv(raw_csv, dtype=str)
    df["ingest_date"] = ingest_date
    out = BRONZE / f"ingest_date={ingest_date}" / "orders.parquet"
    out.parent.mkdir(parents=True, exist_ok=True)
    df.to_parquet(out, index=False)            # raw strings preserved
    return out

def to_silver(bronze_path: Path) -> pd.DataFrame:
    df = pd.read_parquet(bronze_path)
    silver = (
        df.assign(
            amount=pd.to_numeric(df["amount"], errors="coerce"),
            ordered_at=pd.to_datetime(df["ordered_at"], errors="coerce", utc=True),
            status=df["status"].str.strip().str.lower(),
        )
        .dropna(subset=["order_id", "amount", "ordered_at"])
        .query("amount >= 0")
        .drop_duplicates(subset=["order_id"], keep="last")
    )
    SILVER.mkdir(parents=True, exist_ok=True)
    silver.to_parquet(SILVER / "orders.parquet", index=False)
    return silver

def to_gold(silver: pd.DataFrame) -> pd.DataFrame:
    gold = (
        silver.query("status == 'paid'")
        .assign(order_date=lambda d: d["ordered_at"].dt.date)
        .groupby(["order_date", "city"], as_index=False)
        .agg(orders=("order_id", "nunique"), revenue=("amount", "sum"))
        .sort_values(["order_date", "city"])
    )
    GOLD.mkdir(parents=True, exist_ok=True)
    gold.to_parquet(GOLD / "sales_by_day_city.parquet", index=False)
    return gold

if __name__ == "__main__":
    b = to_bronze(Path("data/raw/orders_2026-01-10.csv"), "2026-01-10")
    s = to_silver(b)
    g = to_gold(s)
    print(f"bronze rows={len(pd.read_parquet(b))} silver rows={len(s)} gold rows={len(g)}")
    print(g.head())`,
        note: 'Layer တစ်ခုချင်းစီကို သီးသန့် Function ထားတာက Debug လုပ်ရလွယ်ပြီး Bronze ကနေ ပြန် Run နိုင်စေတယ်။',
      },
    ],
    comparison: {
      title: 'Laravel Storage နှင့် Data Lake Layers',
      rows: [
        { aspect: 'Raw Data', fullstack: 'Upload လုပ်ထားတဲ့ File ကို `storage/app/` မှာ သိမ်း။', dataEngineering: 'Bronze Layer မှာ Source အတိုင်း Partition နဲ့ သိမ်း။' },
        { aspect: 'Processed', fullstack: 'Queue Job နဲ့ ပြောင်းပြီး DB ထဲ ထည့်။', dataEngineering: 'Silver (clean) → Gold (business mart) အဆင့်ဆင့်။' },
      ],
    },
    prerequisites: ['Phase 05 Lesson 1–4', 'pandas', 'PostgreSQL/SQL basics'],
    mistakes: [
      'Bronze ကို Clean လုပ်ပြီးမှ သိမ်းတာ — Raw ပြန်မရတော့ဘူး။',
      'Partition အလွန်သေးငယ်တဲ့ (ဥပမာ User ID တစ်ယောက်ချင်း) ခွဲပြီး File သန်းချီ ဖန်တီးတာ။',
      'Gold Layer မှာ Business Logic မရှိဘဲ Raw Data ကို တိုက်ရိုက် Dashboard ချိတ်တာ။',
      'CSV ကို ဆက်သုံးနေတာ — Parquet ကို သုံးသင့်တယ်။',
    ],
    exercises: [
      'Bronze → Silver → Gold Pipeline ကို ကိုယ်တိုင် Run ပြီး Row Count တစ်ဆင့်ချင်း မှတ်တမ်းတင်ပါ။',
      'Parquet နဲ့ CSV ရဲ့ File Size နဲ့ Read Time ကို နှိုင်းယှဉ်ပါ။',
      'Partition Folder တစ်ခုကို ရွှေ့ပြီး Athena/Spark လို Query မှာ Partition Pruning ဘယ်လိုအလုပ်လုပ်လဲ ရှင်းပါ။',
    ],
    quiz: [
      {
        question: 'Medallion Architecture မှာ Data Quality အနည်းဆုံးနဲ့ Source အတိုင်း သိမ်းထားတဲ့အလွှာက ဘယ်ဟာလဲ?',
        options: ['Gold', 'Silver', 'Bronze', 'Presentation'],
        answer: 2,
        explanation: 'Bronze က Raw Layer ဖြစ်ပြီး Source အတိုင်း မပြင်ဘဲ သိမ်းထားပါတယ်။',
      },
      {
        question: 'Parquet က CSV ထက် Analytics အတွက် ပိုကောင်းရတဲ့ အဓိကအကြောင်းက?',
        options: ['လူဖတ်ရလွယ်လို့', 'Columnar ဖြစ်ပြီး Compression ကောင်းလို့ လိုတဲ့ Column ကိုပဲ ဖတ်နိုင်တာမို့', 'Row တစ်ခုချင်း Update မြန်လို့', 'Schema မလိုလို့'],
        answer: 1,
        explanation: 'Columnar storage က Query လိုတဲ့ Column တွေကိုပဲ ဖတ်ပြီး Compression နဲ့ကောင်းစေတာမို့ Scan မြန်ပြီး ကုန်ကျစရိတ် သက်သာပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Local Lakehouse — Bronze/Silver/Gold',
      brief: 'Raw Orders CSV ကနေ Bronze/Silver/Gold ကို Parquet နဲ့ တည်ဆောက်ပြီး Gold ကို PostgreSQL ထဲ Load ပါ။',
      deliverables: ['Lake folder structure', 'Pipeline scripts', 'Row count per layer', '3 analytical queries on Gold', 'README with architecture diagram'],
    },
    resourceIds: ['de-zoomcamp', 'pandas-docs', 'aws-big-data-blog', 'iceberg-docs', 'mermaid-docs'],
    completion: ['Lake/Warehouse/Lakehouse ကွာခြားချက် ရှင်းပြနိုင်ရမယ်။', 'Medallion Layer ၃ ခု တည်ဆောက်နိုင်ရမယ်။', 'Parquet/Partitioning ရဲ့ အကျိုးကျေးဇူး ရှင်းပြနိုင်ရမယ်။'],
    tags: ['data-lake', 'warehouse', 'medallion', 'parquet', 'lab'],
  },
];
