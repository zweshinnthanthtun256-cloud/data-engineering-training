import type { LessonSeed } from '@/types/content';

export const phase09LessonsB: LessonSeed[] = [
  {
    title: 'dbt လက်တွေ့ — Tests, Incremental Models, Snapshots, Macros, Exposures နှင့် CI/CD',
    titleEn: 'dbt in Practice: Tests, Incremental Models, Snapshots, Macros, Exposures & CI/CD',
    level: 'Intermediate',
    priority: 'Important',
    duration: '100 minutes',
    summary:
      'dbt Test (Generic/Singular/Custom)၊ Incremental Strategy (append/merge/delete+insert) နဲ့ Late Data၊ Snapshot (SCD2)၊ Macro/Jinja၊ Package၊ Exposure၊ Model Contracts၊ Sources Freshness နဲ့ Slim CI/CD ကို လေ့လာပါမယ်။',
    topics: ['dbt tests: generic, singular and custom', 'Source freshness and severity levels', 'Incremental models and strategies', 'Late-arriving data and lookback windows', 'Snapshots for SCD Type 2', 'Macros, Jinja and packages', 'Exposures and model contracts', 'Slim CI with state:modified', 'dbt run artifacts and orchestration'],
    objectives: [
      'Generic/Singular Test ရေးပြီး Severity/Warn/Error သတ်မှတ်နိုင်မယ်။',
      'Incremental Model ကို Strategy/Lookback/Unique Key နဲ့ ဒီဇိုင်းဆွဲနိုင်မယ်။',
      'Snapshot နဲ့ SCD Type 2 History ကို ဖန်တီးနိုင်မယ်။',
      'Macro/Package/Exposure ကို Reuse လုပ်နိုင်မယ်။',
      'Slim CI (`state:modified+`) ကို GitHub Actions မှာ Run နိုင်မယ်။',
    ],
    myanmar: [
      '**dbt Test** က Data Quality ကို Model နဲ့အတူ Version Control ထဲမှာ ထားနိုင်တဲ့ နည်းလမ်းပါ။ Generic Test (Package ပါဝင်/`tests/` ထဲမှာ သတ်မှတ်) — `unique`, `not_null`, `accepted_values`, `relationships`, `accepted_range` စတာတွေကို `schema.yml` မှာ Column/Model အလိုက် ရေးတယ်။ Singular Test — `tests/` Folder ထဲမှာ `SELECT` တစ်ခုရေးပြီး **Row ပြန်ရင် Fail** ဖြစ်တဲ့ Test (ဥပမာ `amount < 0` Row ရှိမရှိ)။ Custom Generic Test — `{% test %}` Macro နဲ့ ရေးပြီး Parameter ယူနိုင်တယ် (ဥပမာ `positive_amount(model, column_name)`). Severity — `warn`/`error` (Default error); `store_failures: true` ကို သုံးရင် Fail Row တွေကို Warehouse Schema ထဲ သိမ်းပြီး စစ်နိုင်တယ်။ `dbt test --select stg_orders`/`dbt build --select stg_orders`။ Source Freshness — `sources.yml` မှာ `loaded_at_field`/`freshness` (`warn_after`, `error_after`) သတ်မှတ်ပြီး `dbt source freshness` က Extract Pipeline ရပ်သွားတာကို စောင့်ကြည့်ပေးတယ်။',
      '**Incremental Models** — Fact/Event Table ကြီးတွေကို နေ့စဉ် Full Rebuild မလုပ်ဘဲ အသစ်ရောက်လာတဲ့ Row/ပြောင်းလဲမှုကိုပဲ Process စေတယ်။ `{{ config(materialized=\'incremental\', unique_key=\'order_id\', incremental_strategy=\'merge\') }}` ပြီး Body ထဲမှာ `{% if is_incremental() %} WHERE updated_at > (SELECT COALESCE(MAX(updated_at), \'1900-01-01\') FROM {{ this }}) {% endif %}` ထည့်တယ်။ Strategy — `append` (အသစ်ပဲထည့်, Event Log), `merge` (unique_key အလိုက် Upsert — Snowflake/BigQuery/Redshift/Databricks), `delete+insert` (Partition/Key အတွင်း အဟောင်းဖျက် အသစ်ထည့်), `microbatch` (dbt 1.9+, Time Range အလိုက် Batch — Late Data ကို ကိုင်တွယ်လွယ်)။ **Lookback Window** က နောက်ဆုံး `MAX(updated_at)` ထက် ၂ ရက်/၁ နာရီ နောက်ဆုတ်ပြီး Late-arriving Data ကို ပြန် Process တယ် (`WHERE updated_at >= (SELECT MAX(updated_at) - INTERVAL \'2 days\' FROM {{ this }})`)။ `unique_key` မရှိရင် Duplicate ဖြစ်နိုင်တာမို့ Grain/Key ကို သေချာစစ်ပါ။',
      '**Snapshots** — Source Table ရဲ့ ပြောင်းလဲမှုကို SCD Type 2 အဖြစ် သမိုင်းသိမ်းတယ်။ `snapshots/dim_customers.sql` မှာ `{% snapshot dim_customers_snapshot %} {{ config(target_schema=\'snapshots\', unique_key=\'customer_id\', strategy=\'timestamp\', updated_at=\'updated_at\', hard_deletes=\'new_record\') }} SELECT ... {% endsnapshot %}`။ `strategy=\'check\'` က `check_cols` ကို စစ်ပြီး (updated_at မရှိရင်)၊ `strategy=\'timestamp\'` က `updated_at` နဲ့ စစ်တယ်။ dbt က `dbt_valid_from`, `dbt_valid_to`, `dbt_scd_id` Column တွေကို ထည့်ပေးတယ်။ Snapshot ကို Schedule (daily/hourly) မှန်မှန်သာ Run ရမယ် — မလုပ်ရင် ပြောင်းလဲမှု အလယ်အလတ်တွေ ပျောက်နိုင်တယ်။',
      '**Macros/Jinja/Packages/Exposures/Contracts** — Macro က Reusable SQL/Jinja Function (ဥပမာ `cents_to_dollars(column_name, scale=2)`); `{{ ref() }}`/`{{ source() }}`/`{{ this }}`/`{{ var() }}`/`{{ env_var() }}` တို့က Jinja Context ပါ။ Packages (`packages.yml` — `dbt-labs/dbt_utils`, `calogica/dbt_expectations`, `dbt-labs/codegen`) က Test/Macro/Model ကို ပြန်သုံးစေတယ်။ `exposures.yml` က Dashboard/ML Model/Application က ဘယ် Model ကို ဖတ်လဲ မှတ်တမ်းတင်ပြီး `dbt docs` Lineage မှာ ပြပေးတယ် (Column-level Lineage က dbt Cloud/Platform Feature)။ Model Contract (`access: public`, `contract: {enforced: true}`, Column `data_type`/`constraints`) က Downstream Team ကို Column Name/Type မပြောင်းအောင် ကာကွယ်တယ်။ Groups/Access (dbt 1.5+) က Model ကို Team အလိုက် ခွဲတယ်။ **Orchestration/CI** — `dbt build` ကို Airflow/Dagster/Step Functions/Cron က ခေါ်တယ်; `dbt build --select +fct_orders+ --exclude tag:deprecated`; CI မှာ `dbt build --select state:modified+ --defer --state prod-artifacts` (Slim CI) သုံးပြီး ပြောင်းထားတဲ့ Model နဲ့ သူ့ Downstream ကိုပဲ Test/Run စေတယ်။',
    ],
    definition:
      'Production dbt projects treat data models as tested software: generic and singular tests (with warn/error severities and stored failures) enforce data quality; source freshness detects stalled ingestion; incremental models process only new or changed data using append, merge or delete+insert strategies, unique keys and bounded lookback windows for late-arriving events; snapshots capture SCD Type 2 history with dbt_valid_from/dbt_valid_to; macros, packages and Jinja keep SQL DRY; exposures document downstream dashboards and ML consumers; contracts protect column names and types; and CI runs slim state-based builds (state:modified+ with deferral) before production deployment.',
    why: [
      '`dbt run` ပဲ Run ပြီး Test/Snapshot/CI မလုပ်ရင် မှားတဲ့ Revenue/Null Key/Duplicate Row တွေ Dashboard ဆီ တိုက်ရိုက်ရောက်တယ်။',
      'Incremental Strategy/Lookback ကို နားမလည်ရင် Late Data ပျောက်တာ (သို့) Row ပွားတာကို ရက်ပိုင်းကြာမှ သိတယ်။',
      'Slim CI/State သုံးတာက dbt Project ကြီးလာတဲ့အခါ CI Time/Cost ကို ဆယ်ဆလျှော့ချပေးတယ်။',
    ],
    how: [
      'Model တစ်ခုချင်းစီအတွက် `schema.yml` မှာ `unique`/`not_null`/`relationships`/`accepted_values` ရေးပါ။',
      'Negative Amount/Orphan Key လို Business Rule ကို Singular Test ရေးပါ။',
      'Fact Model ကို `materialized=\'incremental\'`, `unique_key`, `incremental_strategy` သတ်မှတ်ပါ။',
      'Late Data အတွက် Lookback Window ထည့်ပြီး `--full-refresh` ကို သိထားပါ။',
      'Customer/Branch History ကို Snapshot ဖန်တီးပြီး `dbt snapshot` Run ပါ။',
      'Macro ကို `macros/` မှာ ရေးပြီး Unit/Compile စစ်ပါ။',
      'Dashboard ကို `exposures.yml` မှာ မှတ်တမ်းတင်ပါ။',
      'GitHub Actions မှာ `dbt build --select state:modified+ --defer --state <prod>` ကို PR မှာ Run ပါ။',
      'Artifacts (`target/manifest.json`, `run_results.json`) ကို CI အတွက် သိမ်းပြီး `dbt docs generate` ကို Deploy ပါ။',
    ],
    realWorld: [
      'Bank: `fct_loan_payments` (Incremental merge, lookback ၃ ရက်) — Core Banking က ပြောင်းလဲမှု ၂ ရက်နောက်ကျရောက်တာကို Lookback က ဖမ်းမိတယ်။ `dim_customer_snapshot` က Segment ပြောင်းလဲမှုကို နေ့စဉ် မှတ်တမ်းတင်တယ်။',
      'CI: PR တစ်ခုက `stg_orders` ကို ပြင်ရင် Slim CI က `+stg_orders+` Model ၁၂ ခုကိုပဲ Test/Run လုပ်ပြီး ၄ မိနစ်အတွင်း Merge ရနိုင်တယ်။',
    ],
    code: [
      {
        title: 'schema.yml — Generic Tests, Severity နှင့် Source Freshness',
        language: 'yaml',
        code: `version: 2

sources:
  - name: raw
    schema: raw
    loaded_at_field: _loaded_at
    freshness:
      warn_after: {count: 6, period: hour}
      error_after: {count: 12, period: hour}
    tables:
      - name: orders
      - name: customers

models:
  - name: stg_orders
    description: "Cleaned order header rows, one row per order_id."
    columns:
      - name: order_id
        tests:
          - unique
          - not_null
      - name: status
        tests:
          - accepted_values:
              values: ['paid', 'pending', 'cancelled', 'refunded']
              severity: warn
      - name: order_amount
        tests:
          - not_null
          - dbt_utils.accepted_range:
              min_value: 0
              inclusive: true
  - name: fct_orders
    tests:
      - dbt_utils.expression_is_true:
          expression: "order_amount >= 0"
    columns:
      - name: order_id
        tests:
          - unique
          - not_null
      - name: customer_id
        tests:
          - not_null
          - relationships:
              to: ref('dim_customers')
              field: customer_id
              severity: error`,
        note: '`dbt_utils` Package ကို `packages.yml` မှာ ထည့်ပြီး `dbt deps` Run ပါ။ Warning Test က Data Team ကို အသိပေးပေမယ့် Build ကို မရပ်ပါ။',
      },
      {
        title: 'Incremental Model — Merge + Lookback Window',
        language: 'sql',
        code: `{{ config(
    materialized='incremental',
    unique_key='order_id',
    incremental_strategy='merge',
    on_schema_change='append_new_columns',
    tags=['orders', 'fact']
) }}

with source as (
    select * from {{ source('raw', 'orders') }}
),

cleaned as (
    select
        order_id,
        customer_id,
        lower(trim(status)) as status,
        amount::numeric(14, 2) as order_amount,
        ordered_at::timestamp as ordered_at,
        updated_at::timestamp as updated_at
    from source
    where order_id is not null
)

select * from cleaned

{% if is_incremental() %}
where updated_at >= (
    select coalesce(max(updated_at), '1900-01-01'::timestamp) - interval '3 days'
    from {{ this }}
)
{% endif %}`,
        note: 'Lookback ၃ ရက်က Late-arriving Update ကို ဖမ်းပြီး `unique_key` Merge က Row မပွားစေပါ။ ပထမအကြိမ်/Backfill လိုရင် `dbt build --full-refresh --select fct_orders` သုံးပါ။',
      },
    ],
    comparison: {
      title: 'Incremental Strategy များ',
      rows: [
        { aspect: 'append', fullstack: 'အသစ်ရောက်တဲ့ Row ကိုပဲ ထည့်။', dataEngineering: 'Event/Log/Append-only; Update ရှိရင် Duplicate ဖြစ်နိုင်တယ်။' },
        { aspect: 'merge', fullstack: '`unique_key` အလိုက် Upsert (Update/Insert)။', dataEngineering: 'Order/Customer State; Warehouse ရဲ့ MERGE Support လိုတယ်။' },
        { aspect: 'delete+insert', fullstack: 'Key/Partition အတွင်း အဟောင်းဖျက် အသစ်ထည့်။', dataEngineering: 'Partition-based Fact; BigQuery/Redshift/Snowflake Support။' },
        { aspect: 'microbatch', fullstack: 'Time Range Batch တွေအဖြစ် ခွဲ Run (dbt 1.9+)。', dataEngineering: 'Late Data ကို သဘာဝအတိုင်း ပြန် Process; Lookback ကို ရှင်းလင်းစွာ သတ်မှတ်။' },
      ],
    },
    prerequisites: ['Phase 09 Lesson 3 (dbt Fundamentals)', 'Phase 04 Window Functions/SQL', 'Phase 08 Orchestration basics', 'GitHub Actions basics helpful'],
    mistakes: [
      'Incremental Filter ကို `updated_at` အစား `created_at` နဲ့ လုပ်တာ — ပြောင်းလဲသွားတဲ့ Row ဟောင်းက မပြင်ရဘူး။',
      '`unique_key` မသတ်မှတ်ဘဲ Merge/Retry လုပ်တာ — Row ပွားတယ်။',
      'Late Data မစဉ်းစားဘဲ Lookback မထားတာ — နောက်ကျရောက်တဲ့ Transaction ပျောက်ပြီး Report မကိုက်တယ်။',
      'Snapshot ကို လစဉ်ပဲ Run တာ — လအတွင်း ပြောင်းလဲမှုတွေ ပျောက်တယ်။',
      'Test ကို `warn` ပဲထားပြီး Critical Revenue/NULL Test ကို Error မလုပ်တာ — Fail ဖြစ်လည်း Pipeline ဆက်သွားတယ်။',
      'CI မှာ Full `dbt build` ကို PR တိုင်း Run တာ — Time/Credit ကုန်တယ်; Slim CI သုံးပါ။',
    ],
    exercises: [
      '`stg_orders`/`fct_orders` အတွက် Generic Test ၆ ခုနဲ့ Singular Test ၁ ခု ရေးပါ။',
      'Incremental Model ကို Lookback ၂ ရက်နဲ့ ရေးပြီး `--full-refresh` စမ်းပါ။',
      'Customer Snapshot တစ်ခုဖန်တီးပြီး ၂ ခါ Run ရင် Row ဘယ်လိုတိုးသလဲ စစ်ပါ။',
      'Macro တစ်ခုရေးပြီး Model ၂ ခုမှာ ပြန်သုံးပါ။',
      'GitHub Actions Slim CI YAML ကို ရေးပါ (state artifact + defer)။',
    ],
    quiz: [
      { question: 'Singular Test တစ်ခုက ဘယ်အချိန် Fail ဖြစ်သလဲ?', options: ['SELECT က Row ၀ ပြန်ရင်', 'SELECT က Row အနည်းဆုံး ၁ ခု ပြန်ရင်', 'Model မရှိရင်', 'Compile Error ရှိရင်'], answer: 1, explanation: 'Singular Test က SQL Query တစ်ခုဖြစ်ပြီး Bad Row ပြန်လာရင် (Row ≥ 1) Fail ဖြစ်ပါတယ်။' },
      { question: 'Late-arriving Update တွေ မပျောက်စေဖို့ Incremental Model မှာ ဘာထည့်သင့်လဲ?', options: ['`LIMIT 100`', 'Lookback Window (MAX(updated_at) - interval)', '`ORDER BY 1`', '`DISTINCT` ပဲ'], answer: 1, explanation: 'နောက်ဆုံး Watermark ထက် ရက်အနည်းငယ် နောက်ဆုတ်ထားတဲ့ Lookback Window က နောက်ကျရောက်တဲ့ Row/Update ကို ပြန် Process စေပါတယ်။' },
      { question: 'PR တစ်ခုမှာ ပြောင်းထားတဲ့ Model နဲ့ Downstream ကိုပဲ CI မှာ Run စေချင်ရင် ဘာ Selector သုံးသလဲ?', options: ['`--select state:modified+`', '`--full-refresh`', '`--select tag:all`', '`dbt debug`'], answer: 0, explanation: '`state:modified+` က ပြောင်းထားတဲ့ Model နဲ့ သူ့ Downstream အားလုံးကို ရွေးပြီး `--defer --state` နဲ့ Production Artifact ကို ရည်ညွှန်းပါတယ်။' },
    ],
    miniProject: {
      title: 'Production-Grade dbt Project — Tests, Snapshot & Slim CI',
      brief: 'Orders Model များကို Generic/Singular Test၊ Source Freshness၊ Incremental Fact + Snapshot Dim၊ Macro ၁ ခု၊ Exposure ၁ ခုနဲ့ GitHub Actions Slim CI တို့ဖြင့် ပြည့်စုံအောင် ဆောက်ပြီး PR Flow ကို Demo လုပ်ပါ။',
      deliverables: ['Models + schema.yml + singular test', 'Snapshot SQL + ၂ ခါ Run ရလဒ်', 'Macro/Exposure files', 'GitHub Actions Slim CI YAML', 'Test/Freshness output logs'],
    },
    resourceIds: ['dbt-docs', 'dbt-learn', 'de-zoomcamp', 'github-actions-docs', 'data-engineer-handbook', 'great-expectations-docs'],
    completion: ['dbt Test/Freshness/Snapshot ကို ရေးပြီး Run နိုင်ရမယ်။', 'Incremental Strategy/Lookback ကို ရွေးနိုင်ရမယ်။', 'Slim CI/Defer/Exposure ကို သုံးနိုင်ရမယ်။'],
    tags: ['dbt', 'data-quality', 'incremental', 'snapshot', 'ci-cd'],
  },
  {
    title: 'BI နှင့် Analytics Layer — QuickSight, Power BI, Semantic Layer, Dashboard Performance & Cost',
    titleEn: 'BI & the Analytics Layer: QuickSight, Power BI, Semantic Layers, Dashboard Performance & Cost',
    level: 'Intermediate',
    priority: 'Important',
    duration: '85 minutes',
    summary:
      'BI Tool က Data Warehouse ကို ဘယ်လိုဖတ်သလဲ (Import/SPICE vs Direct Query/Live)၊ QuickSight (Dataset/SPICE/Refresh/RLS/Embedding)၊ Power BI (Model/Import/DirectQuery/DAX/Premium/Fabric)၊ Semantic Layer/Metrics Layer၊ Dashboard ဒီဇိုင်း/Performance/Cost နဲ့ BI-to-Warehouse Feedback Loop ကို လေ့လာပါမယ်။',
    topics: ['BI architecture and the analytics layer', 'QuickSight datasets, SPICE and refresh', 'Power BI models, import vs DirectQuery and Fabric', 'Semantic layers and metrics layers', 'Dashboard modeling and star schema usage', 'Row-level security and sharing', 'Dashboard performance patterns', 'Cost drivers and monitoring', 'BI feedback loop into data pipelines'],
    objectives: [
      'Import/In-memory နဲ့ Direct Query/Live Connection ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'QuickSight Dataset/SPICE/Refresh/RLS ကို သတ်မှတ်နိုင်မယ်။',
      'Power BI Dataset/Star Schema/DAX Measure/Import vs DirectQuery ကို နားလည်မယ်။',
      'Semantic Layer/Metrics Layer ရဲ့ တန်ဖိုးကို ရှင်းပြနိုင်မယ်။',
      'Dashboard နှေးတာ/Cost များတာကို Warehouse Query/Dataset Design ကနေ ရှာပြီး ဖြေရှင်းနိုင်မယ်။',
    ],
    myanmar: [
      'BI Layer က Data Warehouse/Lakehouse ထဲက Mart တွေကို ဖတ်ပြီး Business User တွေအတွက် Dashboard/Report/Explore ဖန်တီးတဲ့ အလွှာပါ။ Data Engineer က Mart/Grain/Column Name/Refresh SLA ကို ပိုင်ပြီး BI Developer/Analyst က Visualization/DAX/Calculated Field ကို ပိုင်တယ် — နှစ်ဖက်ကြား **Contract** (Metric Definition, Grain, Freshness, RLS) ရှိရမယ်။ BI Tool တွေရဲ့ Query Mode ၂ မျိုး — (1) **Import/In-memory** (QuickSight SPICE, Power BI Import) — Data ကို BI Engine ထဲကို Copy ယူပြီး Columnar In-memory မှာ Query တာမို့ Dashboard မြန်တယ်; ဒါပေမယ့် Refresh Schedule/License/SPICE Capacity/Premium Capacity လိုပြီး Data Freshness က Refresh အပေါ် မူတည်တယ်။ (2) **Direct Query/Live** — Dashboard Query တိုင်းက Warehouse ကို တိုက်ရိုက်မေးတာမို့ Data Real-time/အသစ်ဆုံးရတယ်; ဒါပေမယ့် Warehouse Concurrency/Performance/Cost ကို ထိခိုက်နိုင်ပြီး Query နှေးရင် Dashboard နှေးတယ်။ (3) **Composite/Hybrid** — Fact ကြီးကို Import/Aggregate လုပ်ပြီး Dimension ကို DirectQuery သုံးတာမျိုး။',
      '**Amazon QuickSight** — AWS-native BI။ Data Source (Athena, Redshift, S3, RDS, Snowflake, BigQuery, Excel/CSV) → Dataset (SPICE ထဲ Import သို့ Direct Query) → Analysis → Dashboard။ SPICE (Super-fast Parallel In-memory Calculation Engine) က Columnar In-memory ဖြစ်ပြီး Capacity 10GB/User အစ (Extra SPICE Capacity ဝယ်နိုင်); Refresh က Full/Incremental (Lookback Window) Schedule သို့ API/Event (`create-ingestion`); Athena/Redshift ကို Direct Query လုပ်ရင် Query Timeout/Scan Cost ကို သတိထားပါ။ Calculated Field (`sum({order_amount})`, LAC-A/LAC-W — Level Aware Calculation), Parameters, Filters, Actions, **RLS** (Dataset RLS — User/Group → Region/Branch Filter; Namespace/Embedded RLS)၊ Dashboard Sharing/Embedded Analytics (`GenerateEmbedUrlForRegisteredUser`), Scheduled Email/Report၊ Pricing က Author/Reader Role အလိုက် + SPICE Capacity + Extra Refresh/Embedding (Reader က $5/လ ခန့်, Author $24/လ ခန့် — ဒေသ/စျေးနှုန်း စစ်ပါ)။ **QuickSight Q** က Natural Language Query (အပိုကျ)။ Athena/QuickSight ပေါင်းရင် Workgroup Output Location/CTAS/Partitioned Table က Scan လျှော့ဖို့ အရေးကြီးတယ်။',
      '**Microsoft Power BI** — Desktop Authoring (Model/Relationship/DAX/Report) → Power BI Service (Workspace/Dataset/Report/Dashboard) → Gateway (On-prem Source)။ **Import Mode** (VertiPaq In-memory, Compress ကောင်း, မြန်)၊ **DirectQuery** (Source ကို တိုက်ရိုက် Query; Live Connection to Analysis Services/Snowflake/Redshift)၊ **Composite Model** (Import + DirectQuery ရောစပ်, Aggregation Table — Import Aggregation + DirectQuery Detail)။ Star Schema (Fact → Dimension, One-to-Many Single Direction Relationship) က Model ကောင်းဖို့ အခြေခံ; DAX Measure (`SUM`, `CALCULATE`, `DIVIDE`, Time Intelligence `TOTALYTD`) က Filter Context ကို နားလည်ရမယ်; Calculated Column ကို မလိုအပ်ဘဲ များများမလုပ်ပါနဲ့။ Premium/Fabric Capacity (F-SKU) က Refresh/Storage/Deployment Pipeline/Paginated Report ပေးတယ်; Pro License (~$10/user/လ ခန့်) က Workspace Sharing အတွက်; Power BI က Microsoft Fabric (OneLake/Lakehouse/Warehouse/Direct Lake) နဲ့ ပေါင်းစည်းလာပြီး Databricks/Synapse နဲ့လည်း သုံးနိုင်တယ်။',
      '**Semantic Layer / Metrics Layer** — Metric တစ်ခုချင်းစီရဲ့ Definition (Revenue = SUM(net_amount) WHERE status IN (...), Grain, Filter, Join Path, Owner) ကို ဗဟိုတစ်နေရာတည်းမှာ သတ်မှတ်ပြီး BI/Notebook/API အားလုံးက အတူတူသုံးတယ် (dbt Semantic Layer/MetricFlow, Cube, LookML/Looker, Power BI Dataset, AtScale, Snowflake Semantic Views)။ မရှိရင် Dashboard တစ်ခုစီမှာ Revenue ကွာနေတာ (Definition Drift) ဖြစ်တယ်။ **Dashboard Design** — ဥပမာ ၅ စက္ကန့်အောက် Load, Star Schema Mart ကိုပဲ Query, Pre-aggregate/Small Aggregate Table, Page/Filter တွင် High-Cardinality Column မထည့်, Limit Visual/Row, Query Folding (Power Query Native Query), Import Mode သုံးနိုင်ရင် သုံး, Warehouse Sort/Dist Key ကို WHERE/Join Column နဲ့ ကိုက်အောင် စီ, Workload Isolation (Redshift WLM/Serverless Workgroup, Snowflake Separate Warehouse)။ **Cost/Feedback** — QuickSight SPICE Refresh/Athena Scan/Power BI Capacity/Snowflake Credit တွေကို Monitor (CloudWatch/Usage Metrics) လုပ်ပြီး နှေးတဲ့ Visual/Query ကို Warehouse Query History (`STL_WLM_QUERY`/`SVL_QUERY_SUMMARY`, `QUERY_HISTORY`, `INFORMATION_SCHEMA.JOBS`) ကနေ ရှာပြီး Mart/Model ကို ပြန်ပြင်တဲ့ Feedback Loop ထားပါ။',
    ],
    definition:
      'The BI and analytics layer turns curated warehouse marts into dashboards, reports and embedded analytics. BI tools either import data into an in-memory engine (QuickSight SPICE, Power BI Import) for fast visuals with scheduled refresh, query the warehouse directly (DirectQuery/Live) for fresh data at the cost of warehouse load, or combine both in composite models. QuickSight provides datasets, SPICE refresh, calculated fields, row-level security and embedding; Power BI provides semantic models, DAX measures, star-schema relationships and Fabric/Premium capacity. Semantic/metrics layers centralize metric definitions, and dashboard performance and cost depend on star-schema marts, aggregation, query folding, filters, workload isolation and a feedback loop from slow visuals to warehouse query tuning.',
    why: [
      'Data Engineer ရဲ့ Mart/Grain/Refresh ရွေးချယ်မှုက Dashboard မြန်/နှေး နဲ့ Warehouse Cost ကို တိုက်ရိုက်ဆုံးဖြတ်တယ်။',
      'BI Tool က Data ကို ဘယ်လို Query လဲ (Import vs Direct) မသိရင် Athena Scan Bill/Redshift Concurrency ပြဿနာ ဖြစ်တယ်။',
      'RLS/Semantic Layer/Metric Definition ကို နားလည်တာက Senior Data Engineer ရဲ့ Stakeholder/Governance စွမ်းရည်ပါ။',
    ],
    how: [
      'Dashboard ရဲ့ Business Question/Grain/Freshness SLA ကို ရယူပါ။',
      'Mart (Star Schema/Aggregate) ကို BI Query Pattern အတိုင်း ဖန်တီးပါ။',
      'BI Mode (Import vs Direct) ကို Data Freshness/Cost/Concurrency အလိုက် ရွေးပါ။',
      'QuickSight Dataset သို့ Power BI Model ကို Star Schema Relationship နဲ့ ဆောက်ပါ။',
      'SPICE/Import Refresh Schedule ကို Source Pipeline ပြီးချိန် (Event/API) နဲ့ ချိတ်ပါ။',
      'RLS (Region/Branch) နဲ့ Role/Sharing ကို သတ်မှတ်ပါ။',
      'Metric Definition/Semantic Layer ကို Document လုပ်ပါ။',
      'Slow Visual ကို Query History/Performance Analyzer နဲ့ စစ်ပြီး Mart/Aggregate/Index/Partition ပြင်ပါ။',
      'Refresh Failure/SPICE Capacity/Cost/Usage ကို Monitor + Alert ထားပါ။',
    ],
    realWorld: [
      'Bank: Athena Silver → QuickSight SPICE Dataset (Daily Refresh 06:00) → Branch Manager Dashboard (RLS on branch_code) → Regional Head View။ SPICE က Query Scan Cost ကို သုညချပြီး Dashboard Load ၂ စက္ကန့်အောက်။',
      'Enterprise: Redshift Mart → Power BI Import Model (Daily 05:00 Refresh) + DirectQuery Detail for Ad-hoc; Month-end မှာ Aggregate Table 14M → 5K Row ဖြင့် Dashboard မြန်အောင် လုပ်တယ်။',
    ],
    code: [
      {
        title: 'QuickSight — SPICE Dataset ကို Athena/Redshift ကနေ Incremental Refresh (Boto3 အကျဉ်း)',
        language: 'python',
        code: `import time\nimport boto3\n\nqs = boto3.client("quicksight", region_name="ap-southeast-1")\nACCOUNT = "111122223333"\nDATASET_ID = "orders-mart-dataset"\n\n# 1) Create (or update) an ingestion into SPICE. INCREMENTAL needs a lookback window.\nresp = qs.create_ingestion(\n    DataSetId=DATASET_ID,\n    IngestionId=f"daily-{int(time.time())}",\n    AwsAccountId=ACCOUNT,\n    IngestionType="INCREMENTAL",\n    IngestionConfiguration={\n        "LookbackWindow": {"LookbackWindowSize": 2, "LookbackWindowUnit": "DAY"}\n    },\n)\nprint("Ingestion:", resp["IngestionId"], resp["IngestionStatus"])\n\n# 2) Poll status until COMPLETED / FAILED\nfor _ in range(30):\n    ing = qs.describe_ingestion(\n        DataSetId=DATASET_ID, IngestionId=resp["IngestionId"], AwsAccountId=ACCOUNT\n    )["Ingestion"]\n    print(ing["IngestionStatus"], ing.get("IngestionErrorCode"))\n    if ing["IngestionStatus"] in ("COMPLETED", "FAILED", "CANCELLED"):\n        break\n    time.sleep(10)\n\n# 3) Optional: enable Row-Level Security on the dataset and apply a permission rule\nqs.update_dataset_permissions(\n    AwsAccountId=ACCOUNT,\n    DataSetId=DATASET_ID,\n    GrantPermissions=[\n        {\n            "Principal": "arn:aws:quicksight:ap-southeast-1:111122223333:group/default/CloudPathReaders",\n            "Actions": [\n                "quicksight:DescribeDataSet",\n                "quicksight:DescribeDataSetPermissions",\n                "quicksight:PassDataSet",\n                "quicksight:DescribeIngestion",\n                "quicksight:ListIngestions",\n            ],\n        }\n    ],\n)`,
        note: 'SPICE Incremental Ingestion အတွက် Dataset မှာ `refresh_properties`/Incremental Refresh ကို ဖွင့်ထားရပြီး Source Table မှာ Lookback Filter ကို သတ်မှတ်ထားရပါတယ်။ At-rest/In-transit/SPICE Encryption ကို KMS Key နဲ့ ဖွင့်ပါ။',
      },
      {
        title: 'Redshift/Athena Query Pattern — Dashboard ကို မြန်စေတဲ့ Mart SQL',
        language: 'sql',
        code: `-- Pre-aggregate dashboard grain (daily x branch x product) so BI scans thousands of rows, not millions\ncreate table if not exists marts.mart_daily_branch_sales diststyle key distkey(branch_key) sortkey(sale_date)\nas\nselect\n    d.full_date              as sale_date,\n    b.branch_key,\n    b.branch_name,\n    p.product_key,\n    p.product_name,\n    sum(f.net_amount)        as net_revenue,\n    sum(f.quantity)          as units_sold,\n    count(distinct f.order_id) as orders\nfrom marts.fct_order_items f\njoin marts.dim_date d     on f.order_date_key = d.date_key\njoin marts.dim_branch b   on f.branch_key = b.branch_key\njoin marts.dim_product p  on f.product_key = p.product_key\nwhere f.status = 'paid'\ngroup by 1, 2, 3, 4, 5;\n\n-- Typical BI filter: last 30 days + one branch. Pruning depends on sortkey + selective WHERE.\nselect sale_date, product_name, net_revenue\nfrom marts.mart_daily_branch_sales\nwhere sale_date between current_date - 30 and current_date\n  and branch_key = 42\norder by sale_date;`,
        note: 'BI Filter က Sort/Partition Column နဲ့ ကိုက်ရင် Scan လျှော့ကျတယ်။ High-cardinality Filter (order_id) ကို Import/SPICE/Aggregate မှာသာ သုံးပါ။',
      },
    ],
    comparison: {
      title: 'QuickSight နှင့် Power BI နှင့် Semantic Layer Pattern',
      rows: [
        { aspect: 'Ecosystem', fullstack: 'QuickSight: AWS-native (Athena/Redshift/S3/Lake Formation)။', dataEngineering: 'Power BI: Microsoft/Fabric, On-prem Gateway, Excel/Teams Integration; Semantic Layer: Multi-tool API။' },
        { aspect: 'In-memory', fullstack: 'SPICE (Capacity 10GB/User အစ, Extra ဝယ်)။', dataEngineering: 'Power BI Import (VertiPaq) + Premium/Fabric Capacity; Cube/Semantic Layer Cache/Pre-aggregate။' },
        { aspect: 'Live Query', fullstack: 'Direct Query (Athena/Redshift) — Scan/Concurrency ထိခိုက်။', dataEngineering: 'DirectQuery/Live; Composite + Aggregation Tables။' },
        { aspect: 'Security', fullstack: 'Dataset RLS (User/Group), Namespace/Embedded RLS, KMS။', dataEngineering: 'RLS/OLS via DAX/Model Roles, Sensitivity Labels, Workspace Roles; Semantic Layer Access Policies။' },
        { aspect: 'Cost Driver', fullstack: 'Author/Reader Seat + SPICE Capacity + Extra Refresh/Embedding + Athena Scan။', dataEngineering: 'Pro/Premium Seat/Capacity (F-SKU) + Gateway; Semantic Layer Compute/Seats။' },
        { aspect: 'Best For', fullstack: 'AWS Data Lake/Athena/Redshift Dashboard, Embedded Analytics။', dataEngineering: 'Microsoft-centric Enterprise, Complex DAX/Self-service; Semantic Layer: Multi-BI Metric Consistency။' },
      ],
    },
    prerequisites: ['Phase 09 Lesson 1–4 (Warehouse/dbt)', 'Phase 06 Lesson 9 (Redshift/Athena)', 'Phase 04 SQL Aggregation/CTE', 'Basic Dashboard/Chart literacy'],
    mistakes: [
      'Dashboard တိုင်း Direct Query/Live ချိတ်တာ — Query 100 ခုကို Warehouse က တစ်ပြိုင်နက် Run ပြီး Scan Bill/CPU ကုန်တယ်။',
      'SPICE/Import Refresh Schedule ကို Pipeline ပြီးချိန်နဲ့ မချိတ်ဘဲ ရက်စောပြီး Run တာ — Dashboard က Data အဟောင်း/မပြည့်သေးတာကို ပြတယ်။',
      'Mart မဖန်တီးဘဲ Raw/Lake Table ကို BI က တိုက်ရိုက် Query တာ — Join/Window/Aggregate ကြီးတွေကို Visual တိုင်း ထပ်လုပ်ရတယ်။',
      'RLS မသတ်မှတ်ဘဲ Region/Branch Dashboard ကို အားလုံးကို Share လုပ်တာ — Data Leak ဖြစ်တယ်။',
      'High-cardinality Column ကို Filter/Slicer အားလုံးထဲ ထည့်တာ — Query 100 မျိုးဖြစ်ပြီး Dashboard နှေးတယ်။',
      'Revenue Metric ကို Dashboard တစ်ခုစီမှာ ကိုယ်တိုင် Define တာ — နံပါတ်မကိုက်ဘဲ ယုံကြည်မှု ပျက်တယ်။',
    ],
    exercises: [
      'QuickSight/Athena Dataset တစ်ခုဖန်တီးပြီး SPICE Refresh ကို Manual/API နဲ့ Run ပါ။',
      'Power BI/QuickSight မှာ Star Schema Relationship ၃ ခုနဲ့ Measure ၂ ခု ဆောက်ပါ။',
      'RLS Rule တစ်ခုရေးပြီး User နှစ်ယောက်အတွက် မတူတဲ့ Data မြင်ရအောင် စမ်းပါ။',
      'Import vs Direct Query Runtime/Cost ကို Query Pattern ၂ ခုနဲ့ နှိုင်းယှဉ်ပါ။',
      'Metric ၃ ခုအတွက် Semantic Layer Definition (Formula/Grain/Filter/Owner) ကို Document လုပ်ပါ။',
    ],
    quiz: [
      { question: 'Dashboard က Data ကို BI Engine ထဲ Copy ယူပြီး Query လုပ်တာ ဘယ်ဟာလဲ?', options: ['Direct Query', 'QuickSight SPICE / Power BI Import', 'Live Connection', 'Database View'], answer: 1, explanation: 'SPICE/Power BI Import က Data ကို Columnar In-memory ထဲယူပြီး Query တာမို့ Visual မြန်ပြီး Refresh Schedule လိုပါတယ်။' },
      { question: 'Athena/Redshift ပေါ် QuickSight Dashboard မှာ Scan Cost များနေရင် ပထမဆုံး ဘာလုပ်သင့်လဲ?', options: ['Visual အားလုံးဖျက်', 'SPICE Import/Aggregate Mart ကို သုံးပြီး Athena Query Scan လျှော့', 'User အားလုံး Admin ပေး', 'Direct Query ကို ပိုတိုး'], answer: 1, explanation: 'Direct Query တိုင်း Athena Scan ဖြစ်တာမို့ SPICE/Aggregate Table/Partition Pruning နဲ့ Scan ကို လျှော့ပြီး Refresh Schedule ကို Pipeline နဲ့ ချိတ်သင့်ပါတယ်။' },
      { question: 'Semantic Layer ရဲ့ အဓိကတန်ဖိုးက?', options: ['Dashboard အရောင် ပိုလှ', 'Metric Definition ကို ဗဟိုတစ်နေရာတည်းက သတ်မှတ်ပြီး Tool အားလုံး တူညီစွာ သုံးနိုင်ခြင်း', 'Warehouse မလိုအပ်', 'Extract ပိုမြန်'], answer: 1, explanation: 'Semantic/Metrics Layer က Metric Formula/Grain/Filter/Owner ကို ဗဟိုမှာ သတ်မှတ်တာမို့ BI/Notebook/API အားလုံး နံပါတ်တူညီစွာ ရပါတယ်။' },
    ],
    miniProject: {
      title: 'Analytics Dashboard Delivery — Mart to BI with RLS',
      brief: 'Sales Mart (Daily × Branch × Product) ကို Athena/Redshift မှာ ဆောက်ပြီး QuickSight သို့ Power BI မှာ Dashboard ၁ ခု (KPI ၃, Trend ၁, Table ၁)၊ RLS၊ Refresh Schedule/API နဲ့ Query Performance Notes ကို ပြီးစီးပါ။',
      deliverables: ['Mart SQL + sample result', 'BI Dataset/Model definition & refresh plan', 'Dashboard screenshots/description', 'RLS test evidence', 'Performance & cost notes'],
    },
    resourceIds: ['quicksight-docs', 'powerbi-docs', 'aws-big-data-blog', 'redshift-docs', 'athena-docs', 'dbt-docs', 'data-engineer-handbook'],
    completion: ['BI Import/Direct/Composite Mode ကို ရှင်းပြနိုင်ရမယ်။', 'QuickSight/Power BI Dataset/Model/RLS ကို ဆောက်နိုင်ရမယ်။', 'Dashboard နှေး/Cost များတာကို Query/Mart ကနေ ဖြေရှင်းနိုင်ရမယ်။'],
    tags: ['bi', 'quicksight', 'power-bi', 'semantic-layer', 'dashboard', 'rls'],
  },
];
