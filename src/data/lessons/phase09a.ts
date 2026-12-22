import type { LessonSeed } from '@/types/content';

export const phase09LessonsA: LessonSeed[] = [
  {
    title: 'Data Warehousing အခြေခံ — OLTP vs OLAP, Star/Snowflake Schema, Fact/Dimension နှင့် SCD',
    titleEn: 'Data Warehousing Fundamentals: OLTP vs OLAP, Star & Snowflake Schemas, Facts, Dimensions & SCDs',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Data Warehouse/Mart ကွာခြားချက်၊ OLTP/OLAP၊ Grain၊ Fact/Dimension၊ Star/Snowflake Schema၊ SCD Type 1/2/3၊ Surrogate Key၊ Conformed Dimension နဲ့ Kimball Dimensional Modeling ကို လေ့လာပါမယ်။',
    topics: ['Data warehouse, data mart and lakehouse', 'OLTP vs OLAP workloads', 'Dimensional modeling and grain', 'Fact tables and additive measures', 'Dimension tables and attributes', 'Star and snowflake schemas', 'Slowly changing dimensions (SCD types)', 'Surrogate keys and conformed dimensions', 'Staging, ODS and presentation layers'],
    objectives: [
      'OLTP နဲ့ OLAP Workload ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'Business Process တစ်ခုအတွက် Grain/Fact/Dimension ကို သတ်မှတ်နိုင်မယ်။',
      'Star Schema နဲ့ Snowflake Schema ကို နှိုင်းယှဉ်ရွေးနိုင်မယ်။',
      'SCD Type 1/2/3 ကို နားလည်ပြီး Type 2 History Table ဒီဇိုင်းဆွဲနိုင်မယ်။',
      'Surrogate Key/Conformed Dimension/Additive vs Non-additive Measure ကို သုံးနိုင်မယ်။',
    ],
    myanmar: [
      'Application Database (OLTP) က Transaction များစွာ (Insert/Update/Delete လျင်မြန်, Row အနည်းငယ် ဖတ်) အတွက် Normalize လုပ်ထားပြီး Index/Primary Key/Foreign Key နဲ့ Data ထပ်မနေအောင် စီစဉ်တယ်။ Data Warehouse (OLAP) က Analytical Query (Column အနည်းငယ်, Row သန်းချီ Scan, Aggregate/Join/Window) အတွက် ဖြစ်ပြီး Denormalized/Star Schema, Columnar Storage, Partition/Cluster နဲ့ မြန်အောင် စီစဉ်တယ်။ Data Warehouse က အဖွဲ့အစည်းတစ်ခုလုံးရဲ့ Clean/Integrated/Historical Data ကို သိမ်း၊ Data Mart က Department တစ်ခုအတွက် Subset (Sales Mart, Finance Mart)၊ Data Lake က Raw/Any-format Data ကို S3 မှာ သိမ်း၊ Lakehouse က Lake Storage ပေါ်မှာ Warehouse Table Format/ACID (Iceberg/Delta/Hudi) နဲ့ SQL/BI ကို ပေးတယ်။',
      'Dimensional Modeling (Kimball) ရဲ့ အဆင့်များက — (1) Business Process ရွေး (Order Fulfillment, Claims, Payments)၊ (2) Grain သတ်မှတ် (“Fact Row တစ်ခုက ဘာကို ကိုယ်စားပြုလဲ?” — ဥပမာ Order Line တစ်ခု)၊ (3) Dimension တွေ ရွေး (Date, Customer, Product, Branch, Channel)၊ (4) Fact/Measure တွေ သတ်မှတ် (quantity, amount, discount)။ Fact Table က Foreign Key တွေ + Measure တွေ + (တခါတရံ Degenerate Dimension/Order Number) ပါပြီး Row အရေအတွက် အလွန်များတယ်။ Measure တွေက — Additive (sum ရ), Semi-additive (Balance — Time ပေါ် sum မရ, Snapshot Date ပေါ် sum ရ), Non-additive (Ratio/Percentage — Recompute လုပ်ရ)။ Dimension Table က Business Context (Customer Name/City/Segment, Product Category, Date Fiscal Year) ကို သိမ်းပြီး Row အနည်းငယ်၊ Attribute များစွာ ရှိတယ်။ Star Schema က Dimension တွေကို Denormalize လုပ်ထားတာမို့ Join နည်း၊ ဖတ်မြန်၊ BI Tool နဲ့ ကောင်းတယ်။ Snowflake Schema က Dimension ကို Normalize ခွဲထားတာ (Product → Category → Department) မို့ Storage သက်သာ/Consistent ပိုရပေမယ့် Join များပြီး Query နှေးနိုင်တယ်။',
      'SCD (Slowly Changing Dimension) — Dimension Attribute ပြောင်းလဲမှုကို ဘယ်လိုမှတ်မလဲ။ Type 1 — Overwrite (History မသိမ်း၊ ရိုးရှင်း)။ Type 2 — အသစ်တစ်တန်း ထပ်ထည့် (Surrogate Key အသစ်, `valid_from`, `valid_to`, `is_current`) — History ရ၊ Fact ကိုရက်စွဲအလိုက် မှန် Join နိုင်တယ် (အသုံးအများဆုံး)။ Type 3 — Previous Value Column ထည့် (တစ်ခါ/နှစ်ခါ ပြောင်းမှုအတွက်ပဲ)။ Type 4 — History Table သီးသန့်။ Type 6 — 1+2+3 ပေါင်း။ Surrogate Key က Warehouse က ဖန်တီးတဲ့ Integer Key (Auto Increment/Sequence/Hash) — Source System ရဲ့ Natural Key (Customer Code) က ပြောင်း/ထပ်နိုင်တာမို့ Fact/Dim Join ကို Surrogate Key နဲ့ လုပ်တယ်။ Conformed Dimension က Mart များစွာက အတူတူသုံးတဲ့ Dimension (Date, Customer) — ဒါရှိမှ Mart တွေ Join/Consistent Report လုပ်နိုင်တယ်။ Modeling အတွက် Layer — Staging (Raw Extract) → ODS/Core (Cleansed, 3NF/DV or Star) → Presentation Mart (Star Schema/Gold Aggregate)။',
    ],
    definition:
      'Data warehousing separates analytical workloads (OLAP) from transactional databases (OLTP), consolidating cleaned, historical, subject-oriented data into dimensional models. Kimball dimensional modeling chooses a business process, declares the fact grain, identifies dimensions and measures (additive, semi-additive, non-additive). Star schemas denormalize dimensions for fast joins; snowflake schemas normalize dimensions for consistency at the cost of more joins. Slowly changing dimensions preserve attribute history—Type 1 overwrites, Type 2 adds new rows with surrogate keys and validity ranges, Type 3 keeps previous values. Surrogate keys and conformed dimensions make facts joinable and reports consistent across marts.',
    why: [
      'BI Dashboard/Report တွေက Star Schema ပေါ်မှာ ဆောက်တာမို့ Grain/Fact/Dim/SCD မသိရင် dbt/Redshift/Snowflake Modeling မလုပ်နိုင်ဘူး။',
      'Grain မှားရင် Revenue/Count ပွား/လျော့နိုင်တယ် — ဒါက Data မှားတဲ့ အဖြစ်များဆုံး အကြောင်းရင်းပါ။',
      'SCD Type 2 က “အရင်လ Customer Segment ဘာလဲ” လို Historical Report တွေအတွက် မရှိမဖြစ်လိုတယ်။',
    ],
    how: [
      'Business Question တွေကို စုပြီး Business Process ရွေးပါ။',
      'Fact Grain ကို တစ်ကြောင်းတည်း ရှင်းအောင် ရေးပါ (ဥပမာ “Order Line တစ်ခု”)။',
      'Grain နဲ့ ကိုက်ညီတဲ့ Dimension/Attribute ကို ရွေးပါ။',
      'Measure တွေကို Additive/Semi/Non-additive ခွဲပါ။',
      'Surrogate Key နဲ့ Dimension Table (SCD Type 2 Column ပါ) ဒီဇိုင်းဆွဲပါ။',
      'Star Schema ကို Mermaid/DBML နဲ့ Diagram ဆွဲပါ။',
      'Fact Table Partition (Date) နဲ့ Sort/Dist Key (Warehouse) ကို စဉ်းစားပါ။',
      'Data Quality Test (Unique Grain, Not Null Key, Referential Integrity) ကို ရေးပါ။',
    ],
    realWorld: [
      'Bank: Fact `fact_loan_payments` Grain = Payment Transaction တစ်ခု; Dimension `dim_customer` (SCD2 for segment/branch), `dim_date`, `dim_product`, `dim_branch`။ Report — Branch/Product အလိုက် Monthly Collection, Customer Segment ပြောင်းခဲ့တဲ့အခါ အရင်လ Segment နဲ့ နှိုင်းယှဉ်နိုင်တယ်။',
      'E-commerce: Fact `fact_order_items` Grain = Order Item တစ်ခု; Measure quantity (additive), unit_price (non-additive), discount_amount (additive); Dim `dim_product` (snowflake to category)၊ `dim_customer` SCD2။',
    ],
    architecture: {
      caption: 'Star Schema — Fact Table နှင့် Dimension များ (Warehouse Layer)',
      mermaid: `erDiagram
  DIM_DATE ||--o{ FACT_ORDER_ITEMS : order_date_key
  DIM_CUSTOMER ||--o{ FACT_ORDER_ITEMS : customer_key
  DIM_PRODUCT ||--o{ FACT_ORDER_ITEMS : product_key
  DIM_CHANNEL ||--o{ FACT_ORDER_ITEMS : channel_key
  DIM_PRODUCT }o--|| DIM_CATEGORY : category_key
  DIM_DATE {
    int date_key PK
    date full_date
    int year
    int month
    string fiscal_period
  }
  DIM_CUSTOMER {
    bigint customer_key PK "surrogate"
    string customer_code "natural key"
    string segment
    string city
    date valid_from
    date valid_to
    boolean is_current
  }
  DIM_PRODUCT {
    bigint product_key PK
    string sku
    string product_name
    int category_key FK
  }
  DIM_CATEGORY {
    int category_key PK
    string category_name
    string department
  }
  FACT_ORDER_ITEMS {
    bigint order_item_key PK
    int order_date_key FK
    bigint customer_key FK
    bigint product_key FK
    int channel_key FK
    int quantity "additive"
    decimal net_amount "additive"
    decimal unit_price "non-additive"
  }`,
    },
    comparison: {
      title: 'OLTP (Laravel/MySQL) နှင့် OLAP Warehouse Model',
      rows: [
        { aspect: 'Design', fullstack: '3NF Normalized, Table များစွာ, Foreign Key။', dataEngineering: 'Star Schema, Denormalized Dimension, Few Joins။' },
        { aspect: 'Operation', fullstack: 'INSERT/UPDATE/DELETE (Row-level)။', dataEngineering: 'Batch Load/MERGE (Bulk), Append/Partition Overwrite။' },
        { aspect: 'Query', fullstack: 'Primary Key/Index Lookup, Row အနည်းငယ်။', dataEngineering: 'Column Scan, Aggregate/Window, Row သန်းချီ။' },
        { aspect: 'Storage', fullstack: 'Row-based (InnoDB)။', dataEngineering: 'Columnar (Redshift/Snowflake/Parquet) + Compression။' },
        { aspect: 'History', fullstack: 'Current State ပဲ (တခါတရံ Soft Delete)။', dataEngineering: 'Full History + SCD2 + Time-travel Partitions။' },
      ],
    },
    prerequisites: ['Phase 04 SQL Joins/Keys/Normalization', 'Phase 05 Star Schema intro', 'Phase 06 Lesson 1 (Cloud basics)'],
    mistakes: [
      'Grain မသတ်မှတ်ဘဲ Fact Table ရေးတာ — Order-level နဲ့ Item-level Row တွေ ရောပြီး Count/Sum ပွားတယ်။',
      'Non-additive (Rate/Percentage) ကို Fact မှာ သိမ်းပြီး SUM လုပ်တာ — ရလဒ်မှားတယ်; Numerator/Denominator ကို သိမ်း။',
      'SCD Type 2 Table မှာ `is_current`/Validity Date မထားဘဲ Join လုပ်တာ — Row ပွားတယ်။',
      'Natural Key ကို Fact မှာ သုံးတာ — Source Key ပြောင်းရင် History Join ပျက်တယ်။',
      'Dimension တစ်ခုချင်း Mart တစ်ခုစီ သီးသန့်ဖန်တီးတာ — Customer Definition မတူဘဲ Report မကိုက်တယ် (Conformed Dim မရှိ)။',
    ],
    exercises: [
      'Orders Business Process အတွက် Grain ကို တစ်ကြောင်းရေးပါ။',
      'Fact/Dimension ၅ ခုနဲ့ Column/Measure အမျိုးအစား Table ဆောက်ပါ။',
      'SCD Type 2 Customer Dimension DDL ရေးပါ။',
      'Star vs Snowflake ကို Product Category ဥပမာနဲ့ နှိုင်းယှဉ်ပါ။',
      'Fact Grain ကို စစ်မယ့် Data Quality Test ၂ ခု ရေးပါ။',
    ],
    quiz: [
      { question: 'Fact Table တစ်ခုရဲ့ Grain ကို ဆုံးဖြတ်တာ ဘာကို ဆိုလိုသလဲ?', options: ['Fact Row အရေအတွက်', 'Fact Row တစ်ခုစီက ဘယ် Business Event/Level ကို ကိုယ်စားပြုလဲ', 'Partition အရေအတွက်', 'Column Type'], answer: 1, explanation: 'Grain က Fact Row တစ်ခုရဲ့ အသေးဆုံး အဓိပ္ပာယ် (ဥပမာ Order Line တစ်ခု) ဖြစ်ပြီး Dimension/Measure အားလုံး အဲဒီ Grain နဲ့ ကိုက်ညီရပါတယ်။' },
      { question: 'Customer Segment ပြောင်းလဲမှုကို History သိမ်းချင်ရင် ဘယ် SCD Type သုံးသလဲ?', options: ['Type 1', 'Type 2', 'Type 3', 'None'], answer: 1, explanation: 'SCD Type 2 က Row အသစ် (Surrogate Key အသစ် + valid_from/valid_to/is_current) ထည့်ပြီး History ကို အပြည့်အဝ သိမ်းပါတယ်။' },
      { question: 'Additive Measure မဟုတ်တာ ဘယ်ဟာလဲ?', options: ['quantity', 'net_amount', 'discount_amount', 'unit_price'], answer: 3, explanation: 'Unit Price/Rate/Percentage ကို ပေါင်းလို့မရပါဘူး (Non-additive)။ Quantity/Amount တို့က Additive ဖြစ်ပါတယ်။' },
    ],
    miniProject: {
      title: 'Bank Loan Mart — Dimensional Model Design',
      brief: 'Loan Payments Business Process အတွက် Grain, Fact Table, Dimension ၄ ခု (SCD2 Customer အပါ), Star Schema Diagram, Sample DDL နဲ့ Data Quality Tests ရေးပါ။',
      deliverables: ['Grain statement + business questions', 'Star schema Mermaid/DBML', 'DDL (fact + dims + SCD2 columns)', 'Measure catalog (additive type)', 'DQ test list'],
    },
    resourceIds: ['data-engineer-handbook', 'de-wiki', 'kaggle-advanced-sql', 'de-zoomcamp', 'aws-big-data-blog'],
    completion: ['OLTP/OLAP/DW/Mart/Lakehouse ကို ရှင်းပြနိုင်ရမယ်။', 'Grain→Fact→Dim→Measures ဒီဇိုင်းဆွဲနိုင်ရမယ်။', 'SCD Type 1/2/3 ကို သုံးနိုင်ရမယ်။'],
    tags: ['data-warehouse', 'dimensional-modeling', 'star-schema', 'scd', 'oltp-olap'],
  },
  {
    title: 'Cloud Warehouse Architecture — Redshift, Snowflake နှင့် BigQuery နှိုင်းယှဉ်ခြင်း',
    titleEn: 'Cloud Data Warehouse Architectures: Redshift, Snowflake & BigQuery Compared',
    level: 'Intermediate',
    priority: 'Important',
    duration: '95 minutes',
    summary:
      'Warehouse ရဲ့ Columnar/MPP Architecture၊ Partition/Cluster/Distribution/Sort Key၊ Redshift/Snowflake/BigQuery တို့ရဲ့ Architecture/Pricing/Scale/Features နဲ့ Workload အလိုက် ရွေးချယ်ပုံကို လေ့လာပါမယ်။',
    topics: ['Warehouse architecture patterns', 'Columnar storage and compression', 'MPP, distribution and partitioning', 'Amazon Redshift architecture and RA3/Serverless', 'Snowflake architecture (storage, compute, services)', 'BigQuery architecture and pricing', 'Partitioning, clustering and pruning', 'Pricing models: provisioned vs serverless', 'Choosing a warehouse'],
    objectives: [
      'Columnar Storage/Compression/Zone Map က Query ကို ဘယ်လိုမြန်စေလဲ ရှင်းပြနိုင်မယ်။',
      'Redshift, Snowflake, BigQuery Architecture ကို နှိုင်းယှဉ်နိုင်မယ်။',
      'Partition/Cluster/Dist/Sort Key ရွေးချယ်ပုံကို နားလည်မယ်။',
      'Warehouse Pricing Model (Provisioned/Serverless/Credit/On-demand) ကို တွက်နိုင်မယ်။',
      'Workload/Cost/Team အလိုက် Warehouse ရွေးချယ်နိုင်မယ်။',
    ],
    myanmar: [
      'Analytics Warehouse တွေရဲ့ အခြေခံသဘောတရားက — (1) **Columnar Storage** — Data ကို Row အလိုက်မဟုတ်ဘဲ Column အလိုက် သိမ်းတာမို့ Query က လိုတဲ့ Column တွေကိုပဲ ဖတ်တယ် (Column Pruning)၊ Column Type တူတာမို့ Compression ပိုကောင်းတယ် (Dictionary/RLE/ZSTD)။ Zone Map/Min-Max Statistics က Data Block ကို မဖတ်ဘဲ ကျော်နိုင်တယ်။ (2) **MPP (Massively Parallel Processing)** — Query ကို Node/Slice/Worker များစွာပေါ် Parallel Run တယ်။ (3) **Partitioning/Clustering/Sort** — Data ကို Date/Region အလိုက် ခွဲသိမ်းပြီး Query က လိုတဲ့ Slice/Block ကိုပဲ ဖတ်တယ်။ (4) **Separation of Storage/Compute** — Modern Cloud Warehouse (Snowflake/BigQuery/Redshift RA3+Managed Storage) က Storage ကို သီးသန့်ထားပြီး Compute ကို လိုသလောက် Scale/Stop လုပ်နိုင်တယ်။',
      '**Amazon Redshift** — Provisioned Cluster (Leader Node + Compute Node; RA3 က Managed Storage အသုံးပြု) သို့ Serverless (RPU)။ `DISTKEY` (Join Co-location)၊ `SORTKEY` (Zone Map Skipping)၊ `ENCODE`/Compression၊ `COPY` Bulk Load၊ Spectrum (S3 External Table)၊ Concurrency Scaling၊ WLM (Workload Management)၊ AQUA (Hardware Cache)၊ Zero-ETL/Streaming Ingestion။ Pricing က Node/နာရီ (RA3 ~$1.086/နာရီ/`ra3.xlplus`, Serverless RPU-စက္ကန့်) + Managed Storage GB-လ + Spectrum Scan TB လျှင် $5။ **Snowflake** — Multi-cluster Shared Data Architecture: Database Storage (S3/Blob — automatic, compressed, micro-partition), Query Processing (Virtual Warehouse — T-shirt size XS–6XL, per-second Credit, auto-suspend/resume, multi-cluster), Cloud Services (Metadata/Auth/Optimizer). Warehouse က Compute ပဲဖြစ်လို့ Query အများအပြား/Team အလိုက် Warehouse ခွဲ Run နိုင်တယ် (Workload Isolation)။ Virtual Warehouse က Credit/နာရီ (XS = 1 credit/hour, Standard ~$2/credit On-demand, ဒေသ/Plan အလိုက်; Pre-purchased Capacity ပိုသက်သာ) + Storage က TB-လ ~$23 (On-demand, ဥပမာ) + Cloud Services က သီးသန့်မကျဘဲ နေ့စဉ် 10% ပိုရင် ကျတယ်။ Micro-partition pruning/clustering keys ကုန်ကျစရိတ်ကို လျှော့ချတယ်။',
      '**Google BigQuery** — Fully Serverless, Dremel/F1/Java Columnar Storage, Capacitor Storage; Compute က Slot (On-demand Slot Pool/Autoscaling) သို့ Editions (Standard/Enterprise/Enterprise Plus — Slot Reservation)။ Pricing က **On-demand: Scan Bytes 1TB လျှင် $6.25** (ပထမ 1TB/လ အခမဲ့) — Columnar/Partitioned/Clustered Table + `CREATE TABLE AS SELECT`/BI Engine ဖြင့် Scan လျှော့နိုင်တယ်။ Storage က Active GB-လ ~$0.02, Long-term ($0.01)။ Partition (`DATE`/`TIMESTAMP`/`INT` Column), Cluster (Clustered Table) က Pruning ပေးတယ်။ Streaming Insert/Materialized View/BigQuery Omni/BigLake (Iceberg) စတဲ့ Feature ရှိတယ်။ **ရွေးချယ်ပုံ** — AWS-centric ပြီး Fixed Provisioned/RI နဲ့ စျေးကြီးကြီးသုံးနိုင်ရင် Redshift (Redshift Spectrum/Zero-ETL); Multi-cloud/Workload Isolation/Team အလိုက် Warehouse ခွဲ/Data Sharing/Streaming (Snowpipe)/Semi-structured JSON အများအပြားအတွက် Snowflake; GCP/Serverless ကို Scan-based Cost/Auto-scale/Zero Ops လို/Team က SQL ပဲသုံးရင် BigQuery; S3 Lake Ad-hoc တွေကို ဈေးသက်သာစွာ မေးခွန်းလိုတိုင်း မေးရင် Athena; Streaming/Lakehouse တွင် Databricks SQL လည်း ရွေးချယ်စရာ ရှိတယ်။',
    ],
    definition:
      'Modern cloud warehouses combine columnar storage (column pruning, compression, zone maps), massively parallel processing and partition/cluster pruning, often separating storage from elastic compute. Amazon Redshift runs leader/compute nodes (or serverless RPU) with distribution keys, sort keys, COPY loading and Spectrum over S3. Snowflake separates database storage (micro-partitions), virtual warehouses (credit-based, auto-suspend/resume, workload isolation) and cloud services. BigQuery is serverless with partition/cluster pruning and slot- or scan-based (on-demand per terabyte scanned) pricing. Choice depends on cloud ecosystem, workload concurrency/isolation, data formats, pricing model and team skills.',
    why: [
      'Redshift/Snowflake/BigQuery တို့ဟာ Data Engineer ရဲ့ နေ့စဉ်သုံး Tool ဖြစ်ပြီး Architecture/Pricing မသိရင် Cost မထိန်းနိုင်ဘူး။',
      'Pricing Model (Provisioned/Serverless/Credit/Scan Bytes) ကွာတာမို့ ရွေးချယ်မှားရင် လစဉ် ကုန်ကျစရိတ် သိသိသာသာ ကွာတယ်။',
      'Senior Interview မှာ “Redshift vs Snowflake vs BigQuery” ကို အမြဲမေးတယ်။',
    ],
    how: [
      'Workload (Concurrency, Data Size, Latency, Data Format) ကို စာရင်းပြုပါ။',
      'Cloud Ecosystem (AWS/GCP/Multi-cloud) နဲ့ Team Skill ကို စစ်ပါ။',
      'Pricing Model (နာရီ/Credit/Scan Bytes) နဲ့ ခန့်မှန်း Cost တွက်ပါ။',
      'Partition/Cluster/Dist/Sort Key ကို Query Pattern (WHERE/JOIN/ORDER) အလိုက် ရွေးပါ။',
      'Columnar Format + Compression + Statistics (`ANALYZE`) ကို ထိန်းပါ။',
      'Workload Isolation (Snowflake Warehouse ခွဲ/Redshift WLM) ကို စီစဉ်ပါ။',
      'Auto-suspend/Auto-stop/Reservation/Serverless ဖြင့် အသုံးမလုပ်ချိန် Cost လျှော့ပါ။',
      'Benchmark Query ၅ ခုနဲ့ Scan Bytes/Runtime/Cost ကို နှိုင်းယှဉ်ပါ။',
    ],
    realWorld: [
      'Bank AWS-native: Core Banking CDC → S3 → Redshift Serverless (Workgroup per team) → QuickSight; Raw Lake ကို Spectrum နဲ့ Join။',
      'SaaS Analytics: Multi-tenant JSON Events → Snowflake (Warehouse S က ETL, Warehouse M က BI, Warehouse S က Data Science) → 3 Workload ခွဲထားလို့ BI နှေးရင် ETL မထိခိုက်။',
      'Startup: Clickstream → BigQuery Partitioned/Clustered Table → Looker Studio; On-demand Scan Cost ကို Partition Pruning/BI Engine နဲ့ ထိန်း။',
    ],
    comparison: {
      title: 'Redshift နှင့် Snowflake နှင့် BigQuery',
      rows: [
        { aspect: 'Architecture', fullstack: 'Redshift: Leader + Compute Nodes (RA3 + RMS) / Serverless။', dataEngineering: 'Snowflake: Storage + Virtual Warehouse (Compute) + Services; BigQuery: Serverless Dremel/Slots။' },
        { aspect: 'Scaling', fullstack: 'Redshift: Node/Concurrency Scaling/WLM။', dataEngineering: 'Snowflake: Warehouse Size/Multi-cluster Auto-scale; BigQuery: Auto Slot/On-demand။' },
        { aspect: 'Pricing', fullstack: 'Redshift: Node-နာရီ/RPU + Storage + Spectrum Scan။', dataEngineering: 'Snowflake: Credit-နာရီ (XS=1 credit) + Storage; BigQuery: On-demand TB Scan ($6.25/TB) သို့ Slots။' },
        { aspect: 'Optimization', fullstack: 'Redshift: Dist/Sort Key, ENCODE, VACUUM/ANALYZE။', dataEngineering: 'Snowflake: Micro-partition Clustering/Pruning; BigQuery: Partition/Cluster/BI Engine/Materialized View။' },
        { aspect: 'Best For', fullstack: 'AWS-native Enterprise, Spectrum/Zero-ETL။', dataEngineering: 'Snowflake: Multi-workload/Multi-cloud, JSON/Sharing; BigQuery: Serverless/GCP, Ad-hoc Analytics။' },
      ],
    },
    prerequisites: ['Phase 09 Lesson 1 (Dimensional Modeling)', 'Phase 06 Lesson 9 (Redshift/Spectrum basics)', 'Phase 04 SQL performance basics'],
    mistakes: [
      'Partition/Cluster Column ကို Query WHERE မှာ မထည့်ဘဲ Table တစ်ခုလုံး Scan တာ — BigQuery/Redshift Spectrum မှာ ငွေအလွန်ကုန်တယ်။',
      'Snowflake Warehouse ကို XS ထားပြီး Job ကြီးတွေ Run တာ — Runtime ကြာပြီး Credit ပိုကုန်နိုင်တယ် (Size နဲ့ Runtime ကို Benchmark လုပ်ပါ)။',
      'Redshift Cluster ကို Auto-pause/Delete မလုပ်ဘဲ ထားတာ — အသုံးမလုပ်လည်း နာရီအလိုက် ကုန်တယ်။',
      'Stats (`ANALYZE`) မလုပ်ဘဲ Query Plan မှား — Join Order/Data Skew ဖြစ်နိုင်တယ်။',
      'Warehouse တစ်ခုတည်းမှာ ETL/BI/Ad-hoc အားလုံး Run တာ — Dashboard နှေးပြီး SLA ကျတယ် (Workload Isolation မရှိ)။',
    ],
    exercises: [
      'Redshift/Snowflake/BigQuery နှိုင်းယှဉ်ဇယား (Architecture/Pricing/Use Case) ရေးပါ။',
      'Daily Query (100GB Data, 10 Users) အတွက် BigQuery On-demand Scan Cost နဲ့ Redshift/Snowflake ခန့်မှန်း Cost တွက်ပါ။',
      'Partition Column/Cluster Column ကို Query Pattern ၃ ခုအတွက် ရွေးပါ။',
      'Snowflake Warehouse အရေအတွက်/Size/Normalization (သို့ Redshift WLM) ကို Plan ရေးပါ။',
      'Athena vs Redshift Spectrum vs Warehouse Local Table ကို ရွေးချယ်မယ့် Criteria ၅ ခု ရေးပါ။',
    ],
    quiz: [
      { question: 'BigQuery On-demand Pricing ကို အခြေခံတာက?', options: ['Query Runtime (စက္ကန့်)', 'Scan လုပ်ရတဲ့ Data Bytes', 'Table အရေအတွက်', 'Active Users'], answer: 1, explanation: 'BigQuery On-demand က Query Scan Bytes (TB လျှင် သတ်မှတ်စျေး) ပေါ် မူတည်တာမို့ Partition/Cluster/Column Pruning ကုန်ကျစရိတ်ကို လျှော့ချပေးပါတယ်။' },
      { question: 'Snowflake မှာ Workload Isolation (ETL နဲ့ BI) ကို ဘယ်လိုလုပ်သလဲ?', options: ['Table ကို Copy', 'Virtual Warehouse သီးသန့် နှစ်ခုခွဲ', 'Partition Key တစ်ခုတည်းသုံး', 'Database ကို ကွာတာမှာ သိမ်း'], answer: 1, explanation: 'Snowflake Virtual Warehouse က Compute Cluster ဖြစ်တာမို့ ETL Warehouse နဲ့ BI Warehouse ခွဲထားရင် တစ်ခုက နှေးလည်း ကျန်တစ်ခုက မထိခိုက်ပါဘူး။' },
      { question: 'Redshift မှာ Fact Table ကို Join Key ပေါ် Co-locate လုပ်ဖို့ ဘာသုံးသလဲ?', options: ['DISTSTYLE ALL', 'DISTSTYLE KEY', 'SORTKEY', 'ENCODE ZSTD'], answer: 1, explanation: '`DISTSTYLE KEY` + `DISTKEY(customer_id)` က Join Column တူတဲ့ Table Row တွေကို Slice တစ်ခုတည်းမှာ ထားပေးတာမို့ Join (Co-located Join) ကို Shuffle မလိုဘဲ မြန်စေပါတယ်။' },
    ],
    miniProject: {
      title: 'Warehouse Selection & Cost Estimation Report',
      brief: 'Dataset 500GB (Daily Query 20 Users, BI + ETL Mix) အတွက် Redshift Serverless, Snowflake, BigQuery On-demand ကို Cost/Performance/Architecture နှိုင်းယှဉ်ပြီး Recommendation Report ရေးပါ။',
      deliverables: ['Assumptions & workload profile', 'Cost estimate sheet per option', 'Architecture diagram for recommended option', 'Partition/Cluster/Dist/Sort key plan', 'Risk & mitigation notes'],
    },
    resourceIds: ['redshift-docs', 'snowflake-docs', 'bigquery-docs', 'aws-redshift', 'snowflake-trial', 'aws-big-data-blog'],
    completion: ['Warehouse 3 မျိုး Architecture/Pricing ကို နှိုင်းယှဉ်နိုင်ရမယ်။', 'Partition/Cluster/Dist/Sort Key ရွေးနိုင်ရမယ်။', 'Workload အလိုက် Warehouse ရွေးချယ်နိုင်ရမယ်။'],
    tags: ['warehouse', 'redshift', 'snowflake', 'bigquery', 'pricing', 'architecture'],
  },
  {
    title: 'dbt (data build tool) အခြေခံ — Analytics Engineering, Models, Staging → Marts နှင့် Materializations',
    titleEn: 'dbt Fundamentals: Analytics Engineering, Models, Staging-to-Marts & Materializations',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '100 minutes',
    summary:
      'dbt ရဲ့ အလုပ်လုပ်ပုံ (ELT ရဲ့ T), Project Structure (models/macros/tests/seeds/snapshots), `source`/`ref` DAG, Staging/Intermediate/Marts Layer, Materialization (view, table, incremental, ephemeral), Profiles နဲ့ Profiles Secrets, dbt Core/Cloud, Models ရေးနည်းကို လေ့လာပါမယ်။',
    topics: ['Analytics engineering and ELT', 'dbt project structure', 'Sources and models', 'ref() and the dbt DAG', 'Staging, intermediate and mart layers', 'Materializations (view, table, incremental, ephemeral)', 'YAML configuration and docs', 'dbt connection profiles and targets', 'dbt Core vs dbt Cloud'],
    objectives: [
      'dbt က ELT ရဲ့ ဘယ်အပိုင်းကို ဖြေရှင်းသလဲ ရှင်းပြနိုင်မယ်။',
      'dbt Project Folder Structure နဲ့ Model File ကို ဖန်တီးနိုင်မယ်။',
      '`source()`/`ref()` ဖြင့် DAG ကို အနှောင့်အယှက်မရှိ ချိတ်နိုင်မယ်။',
      'Staging/Intermediate/Marts Layer ကို ခွဲပြီး Model ရေးနိုင်မယ်။',
      'Materialization တစ်ခုချင်းစီကို Workload အလိုက် ရွေးနိုင်မယ်။',
    ],
    myanmar: [
      '**dbt (data build tool)** က Data Warehouse ထဲမှာ SQL `SELECT` Statement တွေကို Manage လုပ်တဲ့ Transformation Tool ပါ။ ETL (Extract-Transform-Load) အစား ELT (Extract-Load-Transform) — Data ကို Raw အတိုင်း Warehouse/Lake ထဲ Load ပြီး Warehouse ရဲ့ Compute/Storage နဲ့ Transform လုပ်တယ်။ dbt က **T** ကို ကိုင်တွယ်တယ် — Model (`.sql` File မှာ SELECT တစ်ခု) ကို dbt က Table/View အဖြစ် Warehouse မှာ ဖန်တီး/Update လုပ်တယ်။ dbt က SQL ကို Compile (Jinja `ref()`/`source()`/Macro ကို Expand) → Dependency Graph (DAG) ဆောက် → အစဉ်လိုက် Run → Test/Docs လုပ်တယ်။ Data ကို ကိုယ်တိုင် Move မလုပ်ဘဲ Warehouse Engine ကိုပဲ ခိုင်းတာမို့ Database ရဲ့ Compute ကို သုံးတယ်။ dbt မှာ **dbt Core** (Open-source CLI, အခမဲ့) နဲ့ **dbt Cloud** (Managed IDE/Jobs/CI/CD/Scheduler/Docs Hosting; Team/Developer/Starter Plan) ရှိတယ်။',
      '**Project Structure** — `dbt_project.yml` (Project Name, Profile, Model Paths, Materialization Defaults), `profiles.yml` (Connection: Type, Host, User, Password/Path, Database, Schema, Threads — Secret ကို Env var/`env_var()` နဲ့ထည့်; Git မတင်ပါနဲ့), `models/staging/` (Source ကို Rename/Cast/Clean — 1 Source Table → 1 Staging Model), `models/intermediate/` (Join/Aggregate အလယ်အလတ်), `models/marts/` (Star Schema Fact/Dim, Business Marts — BI ကဖတ်), `macros/` (Reusable Jinja/SQL), `tests/` (Singular/Generic Test), `seeds/` (CSV Lookup), `snapshots/` (SCD2), `analyses/` (Ad-hoc SQL). Model Layer Rule — Staging: Clean/Cast/Standardize, No Join; Intermediate: Complex Logic, Not Exposed to BI; Marts: Final Dimensions/Facts, BI-facing, Materialized as Table/Incremental/View။',
      '**`source()` နဲ့ `ref()`** — `sources.yml` မှာ Raw Table (Schema/Table/Loader/Freshness) ကို သတ်မှတ်ပြီး Model မှာ `{{ source("raw", "orders") }}` နဲ့ ခေါ်တယ်။ Model တစ်ခုက အခြား Model ကို `{{ ref("stg_orders") }}` နဲ့ ခေါ်ရင် dbt က Dependency DAG ကို တည်ဆောက်ပြီး အစဉ်လိုက် Run စေတယ်။ Hard-coded Table Name ရေးတာထက် `ref()` ကို သုံးရင် Rename/Lineage/`dbt docs`/Selective Run (`+stg_orders`, `my_mart+`) အားလုံး အလုပ်လုပ်တယ်။ **Materialization** — `view` (Logical View, Storage မယူ, Query တိုင်း Compute — Staging/Ad-hoc), `table` (CTAS, Query မြန်, နေ့စဉ် Rebuild — Marts ငယ်), `incremental` (နောက်ဆုံးအကြောင်း/တိုးလာတဲ့ Data ကိုပဲ Process — `{% if is_incremental() %}` Filter; Fact ကြီး), `ephemeral` (CTE အဖြစ် Inline, Warehouse မှာ Object မဖန်တီး — အသေးအဖွဲ Reuse), `materialized view`/`dynamic_table`/`iceberg` (Adapter/Platform အလိုက်)။ `dbt run` (Models), `dbt test` (Tests), `dbt build` (Run + Test + Snapshot + Seed), `dbt compile`/`dbt parse` (Debug), `dbt docs generate` + `dbt docs serve` (Lineage/Docs UI)။',
    ],
    definition:
      'dbt (data build tool) is a SQL-first transformation framework for the Transform step of ELT. Each model is a SELECT statement compiled with Jinja and executed by the warehouse as a view, table, incremental table or ephemeral CTE; source() declares raw tables and ref() connects models into a DAG that dbt runs in dependency order. Typical projects layer staging models (cleaning and renaming source tables), intermediate models (reusable joins and business logic) and marts (facts, dimensions and aggregates consumed by BI), configured in YAML and stored in Git. dbt Core is the open-source CLI; dbt Cloud adds a hosted IDE, scheduler, CI/CD and docs.',
    why: [
      'dbt က ခေတ်မီ Analytics Engineering ရဲ့ စံ Tool ဖြစ်ပြီး Job Description တွေမှာ အများဆုံးတွေ့ရတဲ့ Skill ပါ။',
      'SQL တွေကို Git/Code Review/Test/Docs/Lineage ပါတဲ့ Software Engineering ပုံစံ ပြောင်းပေးတယ်။',
      'Staging/Marts Layer နဲ့ Materialization မှန်မှ Query Cost/Performance ကောင်းပြီး Team က Model ကို နားလည်လွယ်တယ်။',
    ],
    how: [
      'Venus/Project ဖန်တီးပါ — `dbt init analytics` / Folder Structure ဆောက်ပါ။',
      '`profiles.yml`/Env var နဲ့ Warehouse Connection ကို သတ်မှတ်ပါ (`dbt debug` နဲ့ စစ်)။',
      '`sources.yml` မှာ Raw Table ကို Declare လုပ်ပါ။',
      '`stg_orders.sql` (Cast/Rename/Clean) ကို `source()` နဲ့ ရေးပါ။',
      '`int_orders_joined.sql`/`fct_orders.sql`/`dim_customers.sql` ကို `ref()` နဲ့ ရေးပါ။',
      '`dbt_project.yml` မှာ Layer အလိုက် Default Materialization သတ်မှတ်ပါ။',
      '`dbt build` Run ပြီး `dbt docs generate` + `dbt docs serve` နဲ့ Lineage ကြည့်ပါ။',
      'Git Branch/PR/CI (`dbt build --select state:modified+`) ကို သုံးပါ။',
    ],
    realWorld: [
      'Bank: Raw `raw.orders`, `raw.customers` → `stg_orders` (View) → `int_orders_with_customers` (Ephemeral/View) → `fct_orders` (Incremental) + `dim_customers` (Table) → `mart_daily_sales` (Table) → QuickSight။',
      'Team Workflow: Analyst တစ်ဦးက `stg_*` ကို Source Rename ပြောင်းရင် `ref()` သုံးထားတဲ့ Model အားလုံး အလိုအလျောက် လိုက်ပြောင်းပြီး Lineage Graph မှာ မြင်ရတယ်။',
    ],
    architecture: {
      caption: 'dbt DAG — Raw Source → Staging → Intermediate → Marts → BI (Lineage)',
      mermaid: `flowchart LR
  subgraph RAW["Raw Sources (loaded by Glue/Fivetran/Airbyte)"]
    R1[raw.orders]
    R2[raw.customers]
    R3[raw.order_items]
  end
  subgraph STG["Staging Models - View - clean & rename"]
    S1[stg_orders]
    S2[stg_customers]
    S3[stg_order_items]
  end
  subgraph INT["Intermediate Models - Ephemeral/View - joins & logic"]
    I1[int_orders_with_items]
  end
  subgraph MARTS["Marts - Table / Incremental - BI facing"]
    F1[fct_order_items]
    D1[dim_customers - SCD2]
    M1[mart_daily_sales]
  end
  BI[BI: QuickSight / Power BI]
  R1 --> S1
  R2 --> S2
  R3 --> S3
  S1 --> I1
  S3 --> I1
  I1 --> F1
  S2 --> D1
  F1 --> M1
  D1 --> M1
  M1 --> BI
  F1 --> BI`,
    },
    code: [
      {
        title: 'dbt Model များ — Source, Staging, Intermediate, Mart နှင့် Project Config',
        language: 'sql',
        code: `-- models/staging/orders/_sources.yml  (YAML)
-- version: 2
-- sources:
--   - name: raw
--     schema: raw
--     loaded_at_field: _loaded_at
--     tables:
--       - name: orders
--         freshness:
--           warn_after: {count: 12, period: hour}
--           error_after: {count: 24, period: hour}
--       - name: customers

-- models/staging/orders/stg_orders.sql
with source as (
    select * from {{ source('raw', 'orders') }}
),
renamed as (
    select
        order_id::varchar        as order_id,
        customer_id::varchar     as customer_id,
        lower(trim(status))      as status,
        amount::numeric(12, 2)   as order_amount,
        ordered_at::timestamp    as ordered_at,
        ordered_at::date         as order_date
    from source
    where order_id is not null
)
select * from renamed

-- models/intermediate/orders/int_orders_with_customers.sql
{{ config(materialized='ephemeral') }}
select
    o.order_id,
    o.customer_id,
    c.city,
    c.segment,
    o.status,
    o.order_amount,
    o.ordered_at,
    o.order_date
from {{ ref('stg_orders') }} o
left join {{ ref('stg_customers') }} c on o.customer_id = c.customer_id

-- models/marts/core/fct_orders.sql
{{ config(
    materialized='incremental',
    unique_key='order_id',
    partition_by={'field': 'order_date', 'data_type': 'date'},
    incremental_strategy='merge'
) }}
select * from {{ ref('int_orders_with_customers') }}
{% if is_incremental() %}
where ordered_at > (select coalesce(max(ordered_at), '1900-01-01') from {{ this }})
{% endif %}

-- models/marts/core/mart_daily_sales.sql
{{ config(materialized='table') }}
select
    order_date,
    segment,
    count(*) filter (where status = 'paid')            as paid_orders,
    sum(order_amount) filter (where status = 'paid')   as paid_revenue
from {{ ref('fct_orders') }}
group by 1, 2`,
        note: 'Syntax (`::` cast, `filter`) က Warehouse (Postgres/Snowflake/Redshift/DuckDB) အလိုက် ကွာတယ်။ dbt Adapter က သင့် Warehouse SQL ကို သုံးပါ။',
      },
      {
        title: 'dbt_project.yml အကျဉ်းနှင့် Commands',
        language: 'yaml',
        code: `name: 'bank_analytics'
version: '1.0.0'
config-version: 2
profile: 'bank_analytics'

model-paths: ["models"]
macro-paths: ["macros"]
test-paths: ["tests"]
seed-paths: ["seeds"]
snapshot-paths: ["snapshots"]

models:
  bank_analytics:
    staging:
      +materialized: view
      +schema: staging
    intermediate:
      +materialized: ephemeral
    marts:
      +materialized: table
      +schema: marts
      core:
        +materialized: table
    # Sources configured in staging/**/_sources.yml`,
        note: 'Profiles (`~/.dbt/profiles.yml` or Env) မှာ Connection ထည့်ပါ; Password ကို `{{ env_var("DBT_PASSWORD") }}`/Secrets Manager ကနေ ပေးပါ။',
      },
    ],
    comparison: {
      title: 'Stored Procedure/Hand-written SQL နှင့် dbt',
      rows: [
        { aspect: 'Organization', fullstack: 'SQL Script Folder (Dependency အလိုအလျောက် မသိ)။', dataEngineering: 'ref() DAG — Dependency အလိုက် အစဉ်လိုက် Run။' },
        { aspect: 'Environment', fullstack: 'Dev/Prod Connection ကို ကိုယ်တိုင်ပြောင်း။', dataEngineering: '`target`/Profile (`dev`/`prod`) — Schema ခွဲ အလိုအလျောက်။' },
        { aspect: 'Tests', fullstack: 'Manual SQL Check။', dataEngineering: '`dbt test` — Unique/Not Null/Relationships/Accepted Values + Singular Tests။' },
        { aspect: 'Docs/Lineage', fullstack: 'Confluence/Excel။', dataEngineering: '`dbt docs generate` — Auto Lineage + Column Docs + Catalog။' },
        { aspect: 'Reuse', fullstack: 'Copy-Paste SQL။', dataEngineering: 'Jinja Macro/`ref()`/Ephemeral Model။' },
      ],
    },
    prerequisites: ['Phase 09 Lesson 1 (Dimensional Modeling)', 'Phase 04 Advanced SQL (CTE, Joins, Aggregates)', 'Phase 03 Python/Jinja basics helpful'],
    mistakes: [
      'Staging Model ထဲမှာ Join/Aggregate ရေးတာ — Layer အခန်းကဏ္ဍ ရောပြီး Reuse/Test ခက်တယ်။',
      '`ref()`/`source()` မသုံးဘဲ Hard-coded Table Name ရေးတာ — DAG/Lineage/Environment မအလုပ်လုပ်ဘူး။',
      'Incremental Model မှာ `unique_key`/Late-arriving Data ကို မစဉ်းစားဘဲ Filter ရေးတာ — Late Data ပျောက်တယ်။',
      'Profiles Password/Target Schema ကို Git မှာ Commit တာ — Secret Leak/Prod ကို မတော်တဆ Run မိတယ်။',
      'Mart တွေကို အားလုံး Table လုပ်တာ — Storage/Run Time များတယ်; View/Incremental ကို သင့်တော်သလို သုံးပါ။',
    ],
    exercises: [
      'dbt Project ဖန်တီးပြီး `dbt debug` ကို စစ်ပါ။',
      'Source ၂ ခုကို `sources.yml` မှာ သတ်မှတ်ပြီး Staging Model ၂ ခု ရေးပါ။',
      '`ref()` နဲ့ Mart ၁ ခု ရေးပြီး `dbt build` Run ပါ။',
      'Materialization view/table/incremental ကို ပြောင်းကြည့်ပြီး Warehouse Object ကို စစ်ပါ။',
      '`dbt docs generate` + `dbt docs serve` နဲ့ Lineage Graph ကို ကြည့်ပါ။',
    ],
    quiz: [
      { question: 'dbt က ELT ရဲ့ ဘယ်အဆင့်ကို ကိုင်တွယ်သလဲ?', options: ['Extract', 'Load', 'Transform', 'Storage'], answer: 2, explanation: 'Data ကို Extract/Load လုပ်ပြီးနောက် Warehouse ထဲမှာ SQL Model တွေနဲ့ Transform လုပ်တဲ့ T ကို dbt က ကိုင်တွယ်ပါတယ်။' },
      { question: 'Model တစ်ခုက အခြား Model ကို ခေါ်ဖို့ ဘာသုံးသလဲ?', options: ['`source()`', '`ref()`', '`var()`', '`this`'], answer: 1, explanation: '`ref("model_name")` က Model အချင်းချင်း Dependency ကို သတ်မှတ်ပြီး dbt က DAG တည်ဆောက်နိုင်သလို Environment အလိုက် Schema ကိုလည်း Resolve လုပ်ပေးပါတယ်။ `source()` က Raw Table အတွက်ပါ။' },
      { question: 'Fact Table ကြီးမားပြီး နေ့စဉ် အသစ်ရောက်တဲ့ Row ကိုပဲ Process ချင်ရင် ဘယ် Materialization သုံးသင့်လဲ?', options: ['view', 'table', 'incremental', 'ephemeral'], answer: 2, explanation: '`incremental` Model က ပထမအကြိမ် Full ဖန်တီးပြီး နောက်ပိုင်း `is_incremental()` Filter/unique_key Merge နဲ့ အသစ်/ပြောင်းလဲမှုကိုပဲ Process ပါတယ်။' },
    ],
    miniProject: {
      title: 'dbt Analytics Project — Orders Staging to Marts',
      brief: 'Local dbt (Postgres/DuckDB) သို့မဟုတ် dbt Cloud Trial မှာ Raw Orders/Customers ကနေ Staging ၂ ခု → Intermediate → `fct_orders` (Incremental) + `mart_daily_sales` (Table) ကို ရေးပြီး `dbt build` + Docs Lineage ကို Screenshot/Report လုပ်ပါ။',
      deliverables: ['Project Tree (models/macros/tests)', 'dbt_project.yml + profiles (secrets masked)', 'Models SQL', 'dbt build output', 'Lineage graph + docs notes'],
    },
    resourceIds: ['dbt-docs', 'dbt-learn', 'dbt-docs', 'de-zoomcamp', 'snowflake-docs'],
    completion: ['dbt Model/ref/source/Layer ကို ရှင်းပြနိုင်ရမယ်။', 'dbt Project တစ်ခုကို Run နိုင်ရမယ်။', 'Materialization ကို Workload အလိုက် ရွေးနိုင်ရမယ်။'],
    tags: ['dbt', 'analytics-engineering', 'elt', 'sql', 'data-modeling'],
  },
];
