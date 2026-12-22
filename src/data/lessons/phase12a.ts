import type { LessonSeed } from '@/types/content';

export const phase12LessonsA: LessonSeed[] = [
  {
    title: 'Lakehouse Architecture — Apache Iceberg, Apache Hudi နှင့် Delta Lake',
    titleEn: 'Lakehouse Architecture: Apache Iceberg, Apache Hudi & Delta Lake',
    level: 'Advanced',
    priority: 'Important',
    duration: '95 minutes',
    summary:
      'Lakehouse ဆိုတာ Data Lake ရဲ့ ဈေးသက်သာ/Object Storage နဲ့ Data Warehouse ရဲ့ ACID Transaction/Schema/Performance ကို ပေါင်းထားတဲ့ Architecture ပါ။ Open Table Format (Iceberg/Hudi/Delta) ရဲ့ Metadata/Snapshot/Manifest/Time Travel/Schema Evolution/Hidden Partitioning/Compaction/MERGE နဲ့ Medallion Layer ကို လေ့လာပါမယ်။',
    topics: ['Data lake limitations and the lakehouse idea', 'Open table formats: metadata, manifests and snapshots', 'ACID transactions and optimistic concurrency on object storage', 'Apache Iceberg: catalog, snapshots, hidden partitioning, partition evolution', 'Apache Hudi: copy-on-write vs merge-on-read, upserts and incremental pulls', 'Delta Lake: transaction log, merge, time travel, optimization', 'Schema evolution, time travel and rollback', 'Small files, compaction and maintenance', 'Choosing between Iceberg, Hudi and Delta', 'Lakehouse medallion layers on S3'],
    objectives: [
      'Data Lake ရဲ့ အားနည်းချက်နဲ့ Lakehouse ဘယ်လိုဖြေရှင်းလဲ ရှင်းပြနိုင်မယ်။',
      'Iceberg/Hudi/Delta တို့ရဲ့ Metadata/Snapshot/Transaction Log ကို နားလည်ပြီး နှိုင်းယှဉ်နိုင်မယ်။',
      'Iceberg Table ကို Partition/Schema Evolution/MERGE/Time Travel နဲ့ သုံးနိုင်မယ်။',
      'Small File/Compaction/Snapshot Expiry/Maintenance ကို စီမံနိုင်မယ်။',
      'Use Case အလိုက် Table Format ကို ရွေးချယ်နိုင်မယ်။',
    ],
    myanmar: [
      '**Data Lake ရဲ့ အားနည်းချက်** — S3 ပေါ်မှာ Parquet File တွေကို Folder/Prefix (`dt=2026-01-10/`) နဲ့ သိမ်းတာက ဈေးသက်သာပြီး Schema-on-Read လွယ်ပေမယ့် ပြဿနာတွေရှိတယ် — (၁) **No ACID Transaction** — Job တစ်ခုက File တွေရေးနေတုန်း Reader က ဖတ်ရင် Half-written Data/Torn Read မြင်နိုင်တယ်; (၂) **No Atomic Commit** — Task ၁၀၀ ခုထဲ ၉၉ ခုအောင်ပြီး ၁ ခုကျရင် Partial Data ကျန်နေပြီး Rerun ရင် Duplicate; (၃) **Schema Evolution** မလွယ် — Column ထည့်/နာမည်ပြောင်း/Type ပြောင်းရင် File တွေကွဲတယ်; (၄) **No Row-level Update/Delete** — PDPA/Right to Erasure/CDC Upsert အတွက် Partition တစ်ခုလုံး Rewrite လုပ်ရတယ်; (၅) **No Time Travel/Snapshot Isolation** — မနေ့က Data ပြန်ကြည့်ချင်ရင် Copy ပွားထားရတယ်; (၆) **Small Files/Partition Overload** — နာရီတိုင်း/မိနစ်တိုင်း File ရေးရင် File သန်းချီဖြစ်ပြီး Listing/Query Plan နှေးတယ်; (၇) **Metadata ကို Catalog နဲ့ မချိတ်ဆက်** — Table Schema/Partition/File List ကို Glue Catalog က ခေတ်မမီဖြစ်လွယ်တယ်။',
      '**Lakehouse** က Object Storage (S3) + **Open Table Format** (Iceberg/Hudi/Delta) + Query/Compute Engine (Athena/Spark/Trino/Flink/Redshift Spectrum/Snowflake) + Catalog (Glue Catalog/REST Catalog/Unity/Polaris/Nessie) ကို ပေါင်းစပ်တယ်။ **Open Table Format** ရဲ့ အဓိကအကြောင်းအရာ — Data File (Parquet/ORC/Avro) တွေအပြင် **Metadata Layer** ကို အသုံးပြုပြီး ဘယ် File တွေက Snapshot တစ်ခုရဲ့ အစိတ်အပိုင်းလဲ၊ Column Schema/Statistics (Min/Max/Null Count) က ဘာလဲ၊ Partition Spec က ဘာလဲ ကို Table က သိတယ်။ **ACID Commit** — Writer က Data File အသစ်တွေကို အရင်ရေးပြီး Metadata Pointer (Iceberg Metadata JSON / Delta `_delta_log` / Hudi Timeline) ကို Atomic Rename/Conditional Put နဲ့ တစ်ချက်တည်း Switch လုပ်တယ် → Reader က Old Snapshot (သို့ New Snapshot) တစ်ခုလုံးကို တစ်ပြိုင်နက် မြင်တယ် (Snapshot Isolation)။ Multiple Writer ဆိုရင် **Optimistic Concurrency** — Commit လုပ်ချိန်မှာ Base Snapshot မပြောင်းသွားကြောင်း စစ်ပြီး Conflict ဆိုရင် Retry/Rebase လုပ်တယ်။ **Time Travel** — Snapshot ID/Timestamp (`VERSION AS OF`/`TIMESTAMP AS OF`) နဲ့ ဖတ်နိုင်တယ်; **Schema Evolution** — Column Add/Drop/Rename/Reorder/Widen Type (Iceberg Field ID နဲ့ Track) ကို File Rewrite မလိုဘဲ လုပ်နိုင်တယ်။ **MERGE/Upsert/Delete** — CDC/SCD Type 2/Right to Erasure ကို SQL `MERGE INTO`/`DELETE FROM`/`UPDATE` နဲ့ Row Level လုပ်ပြီး Commit က Copy-on-Write/Deletion Vector နဲ့ အလိုအလျောက် Data File အသစ်ရေးပေးတယ်။',
      '**Iceberg vs Hudi vs Delta** — **Apache Iceberg** — Table Specification/Open Standard, Snapshot + Manifest List + Manifest File, Partition Spec Evolution/Hidden Partitioning (`days(event_ts)`, `bucket(16, customer_id)`), Field ID နဲ့ Schema Evolution, Branch/Tag, Row-level Delete File, Engine Neutral (Spark/Flink/Trino/Athena/Redshift/Snowflake/BigQuery/DuckDB), REST Catalog/Glue Catalog; Batch + Streaming Sink နှစ်မျိုးလုံးကောင်း; Analytics/Open Lakehouse အတွက် လူကြိုက်များလာတယ်။ **Apache Hudi** — Upsert-heavy/CDC Ingestion အတွက် မွေးဖွားလာ, Table Type ၂ မျိုး — **Copy-on-Write (COW)** (Update ရင် File Rewrite; Read မြန်/Write နှေး) နဲ့ **Merge-on-Read (MOR)** (Delta Log/Row-based Log File ရေး; Read ရင် Merge; Write မြန်/Read နှေး, Compaction လို); Incremental Pull (Last N Commits ကနေ ဖတ်) က Stream/Downstream Job အတွက် ကောင်း; Record Key + Precombine Field + Partition Path; Timeline (Metadata/Delta/Commit/Compaction)။ **Delta Lake** — Databricks Ecosystem + Open Source Delta Lake, `_delta_log` JSON Transaction Log (Checkpoint Parquet), ACID/Time Travel/Schema Evolution/`MERGE`/Deletion Vectors/Liquid Clustering, Databricks Unity Catalog/Photon နဲ့ တွဲသုံးရင် အလွန်ကောင်း; Delta Sharing; Spark/Databricks Team နဲ့ Data Lakehouse အတွက် အလွန်သင့်; Delta Standalone/Delta Connect/Delta on AWS (EMR/Glue? Support စစ်ပါ)။',
      '**Maintenance/Performance** — (၁) **Small File Problem** → Compaction (`OPTIMIZE`/`rewrite_data_files`/Hudi Compaction) က File ငယ်တွေကို ၁၂၈–၅၁၂MB File ဖြစ်အောင် ပေါင်းတယ်; ရက်တိုင်း/အပတ်တိုင်း Schedule လုပ်ပါ; (၂) **Snapshot/Commit Expiry** — `expire_snapshots`/`VACUUM` ကို Retention (၇–၃၀ ရက်) နဲ့ Run ပါ — မလုပ်ရင် Metadata/Storage ပွပြီး Time Travel မဖြစ်နိုင်တာကို သိထားပါ; (၃) **Compaction + Manifest Rewrite** — Iceberg `rewrite_manifests`/`rewrite_data_files`; (၄) **Metadata/File Pruning** — Partition Filter + Column Stats (Min/Max) ကို Query Engine က သုံးပြီး File Skip လုပ်တယ်; (၅) **Hidden Partitioning** — User က `event_ts` Column ကိုပဲ Query ရေးရတယ်; Partition Transform ပြောင်းရင် Old Data ကို Rewrite မလိုဘဲ Partition Evolution လုပ်နိုင်တယ်; (၆) **Z-Order/Clustering/Sort** — `OPTIMIZE ... ZORDER BY (customer_id)`/Liquid Clustering/Sort Key က File Skip ကို ပိုကောင်းစေတယ်; (၇) **Field-level Access/Lake Formation** — Lake Formation Tag-based Access + Row/Column Filter ကို Iceberg Table ပေါ်မှာ သုံးနိုင်တယ် (Iceberg Support Region/Version စစ်ပါ)။',
    ],
    definition:
      'A lakehouse combines cheap, scalable object storage with an open table format and catalog so that data files behave like warehouse tables: ACID commits, snapshot isolation, schema evolution, time travel and row-level updates/deletes. Apache Iceberg, Apache Hudi and Delta Lake each maintain a metadata/transaction log (snapshots, manifests, timeline or delta log) and atomic pointer swaps to commit Parquet/ORC files. Iceberg is engine-neutral with hidden partitioning and broad query-engine support; Hudi focuses on upsert-heavy ingestion with copy-on-write and merge-on-read tables plus incremental pulls; Delta Lake is closely integrated with Databricks and Spark. Regular compaction, snapshot expiry, manifest rewrites and clustering keep lakehouse tables fast, small-file-free and cost-efficient.',
    why: [
      'Lakehouse က Data Lake (S3) ပေါ်မှာ Warehouse-grade Table (ACID/Rollback/CDCRow-level) ကို ရစေတာမို့ လက်ရှိ AWS Data Platform တွေမှာ အဓိက Architecture Pattern ဖြစ်လာတယ်။',
      'Iceberg/Hudi/Delta ကို နားလည်ထားရင် Senior Data Engineer/Data Platform Engineer အလုပ်အကိုင်တွေမှာ အားသာချက်ရှိတယ်။',
      'Small File/Compaction/Time Travel/Expiry မသိရင် Lakehouse Table တွေ နှေးလာပြီး Cost တက်လာတယ်။',
    ],
    how: [
      'Table Format ကို Team/Engine/Use Case နဲ့ ရွေးပါ (Iceberg/Delta/Hudi)။',
      'Catalog (Glue/REST/Unity) နဲ့ Database/Table Namespace ကို သတ်မှတ်ပါ။',
      'Bronze/Silver/Gold Layer တစ်ခုချင်းစီအတွက် Partition Strategy/Field ID/Schema ကို ရေးပါ။',
      'Streaming/Batch Writer ကို Idempotent Upsert/MERGE နဲ့ ရေးပါ။',
      'Time Travel Query နဲ့ Rollback/Recovery ကို စမ်းပါ။',
      'Compaction/Snapshot Expiry/Manifest Rewrite ကို Schedule (Airflow/dbt/Glue) လုပ်ပါ။',
      'Query Engine ၂ မျိုး (Athena + Spark/Trino) နဲ့ ဖတ်ပြီး Compatibility ကို စစ်ပါ။',
      'Table Size/File Count/Snapshot Count/Scan Bytes/Cost ကို Monitor လုပ်ပါ။',
    ],
    realWorld: [
      'Bank CDC Lakehouse — Debezium/MSK/DMS CDC → Glue/Spark Structured Streaming (၁ မိနစ် Trigger) → Iceberg Bronze (`transactions_cdc`) → MERGE နဲ့ Silver (`transactions_current`, Key=txn_id, Partition days(posted_at)) → Gold Table ၅ ခု → Athena/QuickSight; Iceberg Snapshot ကို ၁၄ ရက် ထား, ရက်တိုင်း Compaction + `expire_snapshots`; ၂၀၂၆-၀၁-၁၀ က Data ကို `TIMESTAMP AS OF` နဲ့ ပြန်စစ်ပြီး Finance Report ကို Restatement လုပ်တယ်။',
      'Retail Hudi Merge-on-Read — POS Event ကို Upsert (Write မြန်, မိနစ်တိုင်း Upsert ၁၀ သန်း) → ၁ နာရီတိုင်း Compaction → Incremental Pull နဲ့ Downstream Elasticsearch/Redshift Sync; Delta ကို Databricks Team မှာ Gold Mart/ML Feature Table အတွက် သုံးတယ်။',
    ],
    architecture: {
      caption: 'Lakehouse on S3 — Medallion Layers with Iceberg Tables, Catalog, Compaction and Time Travel',
      mermaid: `flowchart LR
  SRC[Apps / CDC / Files / Streams] --> ING[Glue / Spark / Flink / Firehose]
  ING -->|append| BR[(Bronze: S3 + Iceberg Raw)]
  BR -->|MERGE dedup / clean| SI[(Silver: Iceberg Current)]
  SI -->|dbt / Spark SQL| GO[(Gold: Iceberg Marts)]
  CAT[Glue Catalog / REST Catalog] -.-> BR
  CAT -.-> SI
  CAT -.-> GO
  GO --> ATH[Athena / Trino / Redshift Spectrum]
  GO --> RS[(Redshift / Snowflake)]
  ATH --> QS[QuickSight / BI]
  SI --> ML[ML Feature / RAG Index]
  ICE[Maintenance: OPTIMIZE / rewrite_manifests / expire_snapshots] -.-> BR
  ICE -.-> SI
  ICE -.-> GO
  TT[Time Travel & Rollback] -.-> SI
  LF[Lake Formation: column/row-level access] -.-> GO`,
    },
    code: [
      {
        title: 'Spark SQL — Iceberg Table, MERGE Upsert, Schema Evolution, Time Travel နှင့် Compaction',
        language: 'sql',
        code: `-- Catalog: Glue Catalog (example). Namespace: bank_lakehouse
CREATE TABLE IF NOT EXISTS glue_catalog.bank_lakehouse.transactions_current (
  txn_id         STRING,
  account_id     STRING,
  amount         DECIMAL(18, 2),
  currency       STRING,
  status         STRING,
  posted_at      TIMESTAMP,
  updated_at     TIMESTAMP
)
USING iceberg
PARTITIONED BY (days(posted_at))
TBLPROPERTIES (
  'format-version' = '2',
  'write.merge.mode' = 'copy-on-write',
  'write.update.mode' = 'copy-on-write',
  'write.delete.mode' = 'copy-on-write'
);

-- Idempotent CDC MERGE (staging has one latest row per txn_id)
MERGE INTO glue_catalog.bank_lakehouse.transactions_current t
USING (
  SELECT txn_id, account_id, amount, currency, status, posted_at, updated_at
  FROM staging.txn_cdc_batch
  WHERE txn_id IS NOT NULL
) s
ON t.txn_id = s.txn_id
WHEN MATCHED AND s.updated_at > t.updated_at THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

-- Schema evolution without rewriting data files
ALTER TABLE glue_catalog.bank_lakehouse.transactions_current
  ADD COLUMN channel STRING AFTER currency;
ALTER TABLE glue_catalog.bank_lakehouse.transactions_current
  RENAME COLUMN posted_at TO posted_at_utc;

-- Time travel: yesterday's snapshot as of a timestamp
SELECT COUNT(*) AS txn_count, SUM(amount) AS total_amount
FROM glue_catalog.bank_lakehouse.transactions_current
TIMESTAMP AS OF '2026-01-10 00:00:00';

-- Rollback to a previous snapshot (by snapshot id found in .history)
CALL glue_catalog.system.set_current_snapshot(
  'bank_lakehouse.transactions_current',
  <snapshot_id>
);`,
        note: 'Iceberg `days(posted_at)` က Hidden Partitioning ဖြစ်တာမို့ Query မှာ `WHERE posted_at >= ...` လို့ပဲ ရေးရတယ်။ `updated_at` ကို MERGE Condition မှာ ထည့်ထားတာက Replay/အဟောင်း Event က New Row ကို မဖျက်စေဖို့ပါ။ Time Travel/MERGE/ALTER TABLE ကို Spark SQL/Iceberg Runtime မှာ Run ပါ။',
      },
      {
        title: 'Iceberg Maintenance — OPTIMIZE/Files Rewrite, Snapshot Expiry နှင့် Manifest Rewrite (Spark SQL)',
        language: 'sql',
        code: `-- 1) Compact small files and rewrite manifests (run daily for active tables)
CALL glue_catalog.system.rewrite_data_files(
  table => 'bank_lakehouse.transactions_current',
  strategy => 'binpack',
  options => map(
    'target-file-size-bytes', '268435456',   -- 256 MB target file
    'min-input-files', '5',
    'max-concurrent-file-group-rewrites', '8'
  )
);

CALL glue_catalog.system.rewrite_manifests(
  table => 'bank_lakehouse.transactions_current'
);

-- 2) Expire old snapshots (keeps 14 days of history; removes old data files)
CALL glue_catalog.system.expire_snapshots(
  table => 'bank_lakehouse.transactions_current',
  older_than => TIMESTAMP '2026-01-01 00:00:00',
  retain_last => 20
);

-- 3) Optional: remove orphan files not referenced by any snapshot (older than 3 days)
CALL glue_catalog.system.remove_orphan_files(
  table => 'bank_lakehouse.transactions_current',
  older_than => TIMESTAMP '2026-01-07 00:00:00'
);

-- 4) Inspect table health before/after
SELECT snapshot_id, committed_at, operation, summary['added-data-files'] AS added_files,
       summary['deleted-data-files'] AS deleted_files
FROM glue_catalog.bank_lakehouse.transactions_current.snapshots
ORDER BY committed_at DESC
LIMIT 10;

SELECT COUNT(*) AS file_count, SUM(file_size_in_bytes) / 1024 / 1024 AS total_mb
FROM glue_catalog.bank_lakehouse.transactions_current.files;`,
        note: 'Production မှာ Maintenance ကို Streaming Job နဲ့ တစ်ချိန်တည်း Run တာက Conflict ဖြစ်နိုင်တာမို့ Off-peak/Schedule (Airflow/Glue Workflow) နဲ့ Run ပါ။ Orphan File Removal က Time Travel/Streaming Reader ရဲ့ File Lock ကို မသိဘဲ ဖျက်နိုင်တာမို့ `older_than` ကို သေချာထားပါ။',
      },
    ],
    comparison: {
      title: 'Iceberg vs Hudi vs Delta Lake',
      rows: [
        { aspect: 'Open Standard / Ecosystem', fullstack: 'Iceberg: Open Table Spec; Engine Neutral; REST/Glue Catalog; Snowflake/BigQuery/Athena/Trino/Spark/Flink။', dataEngineering: 'Hudi: Apache Top-level; Spark/Flink/Presto/Trino; Timeline/COW/MOR။ Delta: Databricks + Open Source Delta; Spark/Databricks နဲ့ အဆင်ပြေ။' },
        { aspect: 'Metadata Layer', fullstack: 'Iceberg: Metadata JSON + Manifest List + Manifest File (File-level Stats)။', dataEngineering: 'Hudi: Timeline + `.hoodie` Metadata + Log File; Delta: `_delta_log` JSON + Checkpoint Parquet။' },
        { aspect: 'Update/Delete Model', fullstack: 'Iceberg: Copy-on-Write + Merge-on-Read (Delete File); Row-level MERGE/UPDATE/DELETE။', dataEngineering: 'Hudi: COW (Rewrite File) / MOR (Delta Log then Compaction) — Upsert/CDC အလွန်ကောင်း; Delta: Copy-on-Write + Deletion Vectors။' },
        { aspect: 'Partitioning', fullstack: 'Iceberg: Hidden Partitioning + Partition Evolution (days/bucket/truncate)။', dataEngineering: 'Hudi/Delta: Explicit Partition Columns + Clustering/Z-Order/Liquid Clustering။' },
        { aspect: 'Best Use', fullstack: 'Iceberg: Multi-engine Open Lakehouse, Big Analytics/Streaming, Vendor Neutral။', dataEngineering: 'Hudi: High-frequency Upsert/CDC/Incremental Pull; Delta: Databricks/Spark Team, ML+BI Lakehouse။' },
        { aspect: 'Maintenance', fullstack: 'Iceberg: rewrite_data_files/rewrite_manifests/expire_snapshots။', dataEngineering: 'Hudi: Compaction/Clean/Archive; Delta: OPTIMIZE/VACUUM/ZORDER/Checkpoint။' },
      ],
    },
    prerequisites: ['Phase 07 Spark/PySpark', 'Phase 05 Medallion/Data Lake', 'Phase 06 S3/Glue Catalog', 'Phase 10 CDC/Streaming basics', 'SQL MERGE/window functions'],
    mistakes: [
      'Iceberg/Delta Table ကို ရက်တိုင်း File ငယ်ငယ် သန်းချီရေးပြီး Compaction မလုပ်တာ — Query Plan/Listing နှေးပြီး Scan Cost တက်တယ်။',
      'Hudi MOR Table ကို Compaction မလုပ်ဘဲ Read တာ — Log File များပြားပြီး Read Latency မြင့်တယ်။',
      'Partition Column ကို `event_ts` Timestamp အလိုက် (Cardinality အလွန်မြင့်) Partition လုပ်တာ — Small Partition/File ပေါင်း သန်းချီဖြစ်တယ်; `days(event_ts)`/`months` သုံးပါ။',
      'MERGE Condition မှာ Timestamp/Version မထည့်ဘဲ `WHEN MATCHED THEN UPDATE` ပဲထားတာ — Late/Replay Event က New Data ကို အဟောင်းနဲ့ ဖျက်ပစ်တယ်။',
      '`expire_snapshots`/`VACUUM` ကို Retention အလွန်တိုထားတာ — Time Travel/Rollback/Reader Recovery မလုပ်နိုင်တော့ဘူး။',
      'Iceberg Table ကို Engine Version (Spark/Trino/Athena) မကိုက်ဘဲ Format Version 2/Row-level Delete သုံးတာ — Query Error/Unsupported Operation ဖြစ်တယ်။',
      'Catalog နဲ့ Table Metadata ကို Sync မလုပ်ဘဲ S3 Folder ကို Table အဖြစ် Direct Query တာ — Snapshot/Commit/Time Travel ရဲ့ အကျိုးမရဘူး။',
    ],
    exercises: [
      'Iceberg Table တစ်ခုကို Partition `days(posted_at)` နဲ့ ဆောက်ပြီး `MERGE` နဲ့ Upsert ၁၀၀ Row ထည့်ပါ။',
      'Snapshot ၂ ခုကြား `TIMESTAMP AS OF` နဲ့ Row Count ကို နှိုင်းယှဉ်ပါ။',
      'Column တစ်ခုကို `ALTER TABLE ... ADD COLUMN` လုပ်ပြီး Old File ကို Rewrite မလိုဘဲ Query ဖတ်နိုင်တာ စမ်းပါ။',
      'Small File ၅၀ ခုကို ဖန်တီးပြီး `rewrite_data_files` မတိုင်မီ/ပြီးနောက် File Count ကို နှိုင်းယှဉ်ပါ။',
      'Iceberg/Hudi/Delta ကို Use Case ၃ ခုအတွက် Table နဲ့ ရွေးချယ်ပါ။',
    ],
    quiz: [
      { question: 'Data Lake ထဲမှာ Parquet File တွေကို ACID Table လိုဖြစ်စေတဲ့ အဓိကအရာက?', options: ['File ကို JSON ပြောင်း', 'Open Table Format ရဲ့ Metadata/Snapshot Pointer ကို Atomic Commit လုပ်ခြင်း', 'Bucket ကို Public ဖွင့်', 'Parquet Compression ပိတ်'], answer: 1, explanation: 'Iceberg/Hudi/Delta က Data File တွေအပြင် Metadata/Snapshot ကို သိမ်းပြီး Pointer ကို Atomic ပြောင်းတာမို့ Reader က Snapshot တစ်ခုလုံးကို တစ်ပြိုင်နက် မြင်ပြီး ACID/Time Travel ရပါတယ်။' },
      { question: 'Hudi Merge-on-Read (MOR) Table ရဲ့ အဓိကလိုအပ်ချက်က?', options: ['Compaction မလို', 'Delta Log ကို Data File ထဲ Merge ဖို့ Compaction လုပ်ရမယ်', 'Partition မထားရ', 'Parquet မသုံးရ'], answer: 1, explanation: 'MOR က Update ကို Delta/Log File အဖြစ် မြန်မြန်ရေးတာမို့ Read Latency မတက်အောင် Compaction လုပ်ပြီး Base File အဖြစ် ပြန်ပေါင်းရပါတယ်။' },
      { question: 'Iceberg Table ကို `WHERE posted_at >= ...` နဲ့ Query ရင် Partition Pruning အလုပ်လုပ်နိုင်တာက?', options: ['Partition Column ကို Select လုပ်ထားလို့', '`days(posted_at)` ကို Hidden Partitioning အဖြစ် Metadata မှာ သိမ်းထားလို့', 'Spark က File အားလုံးဖတ်လို့', 'Parquet Row Group မရှိလို့'], answer: 1, explanation: 'Iceberg က Partition Transform ကို Column Value ကနေ Derive လုပ်ပြီး Hidden Partitioning အဖြစ် သိမ်းတာမို့ User က Source Column ကို Filter ရေးရုံနဲ့ Query Planner က File/Partition Prune လုပ်နိုင်ပါတယ်။' },
    ],
    miniProject: {
      title: 'Lakehouse Lake — Iceberg Bronze/Silver/Gold on S3 with Maintenance',
      brief: 'S3 + Glue Catalog ပေါ်မှာ Iceberg Table ၃ ခု (Bronze/Silver/Gold) ဆောက်၊ PySpark/Spark SQL နဲ့ CDC MERGE + Time Travel + Compaction/Expiry ကို Run ပြီး Athena နဲ့ Query လုပ်ကာ Scan Bytes/File Count/Cost ကို မှတ်တမ်းတင်ပါ။',
      deliverables: ['Iceberg DDL + MERGE/ALTER/Time travel SQL', 'Spark/PySpark job + maintenance DAG/script', 'Athena query results + partition pruning evidence', 'Before/after file count & scan bytes table', 'Design note: format choice + retention policy'],
    },
    resourceIds: ['iceberg-docs', 'hudi-docs', 'delta-docs', 'lakehouse-paper', 'spark-docs', 'glue-docs', 'athena-docs', 'aws-big-data-blog'],
    completion: ['Lakehouse/Open Table Format ရဲ့ Metadata/ACID/Time Travel ကို ရှင်းပြနိုင်ရမယ်။', 'Iceberg MERGE/Schema Evolution/Compaction ကို လက်တွေ့လုပ်နိုင်ရမယ်။', 'Iceberg/Hudi/Delta ကို Use Case အလိုက် ရွေးနိုင်ရမယ်။'],
    tags: ['lakehouse', 'iceberg', 'hudi', 'delta-lake', 'acid', 's3'],
  },
  {
    title: 'Data Mesh, Data Fabric နှင့် Enterprise Data Governance — Lake Formation, Lineage & Privacy',
    titleEn: 'Data Mesh, Data Fabric & Enterprise Data Governance with Lake Formation, Lineage and Privacy',
    level: 'Advanced',
    priority: 'Important',
    duration: '90 minutes',
    summary:
      'Data Mesh (Domain Ownership/Data as a Product/Self-serve Platform/Federated Governance) နဲ့ Data Fabric (Metadata-driven/Automation)၊ Data Catalog/Glue/Lake Formation Permission Model (LF-Tags/Row-Column Security), Data Lineage/DataHub/OpenLineage, Data Contracts/SLA, Privacy/PII/Data Residency/Masking နဲ့ Governance Operating Model ကို လေ့လာပါမယ်။',
    topics: ['Centralized vs decentralized data architecture', 'Data Mesh four principles', 'Domain-oriented data products and ownership', 'Self-serve data platform and golden paths', 'Federated computational governance', 'Data Fabric and metadata-driven automation', 'Amazon Lake Formation permissions, LF-Tags and row/column security', 'Data catalog, business glossary and lineage', 'Data contracts, SLAs and sharing', 'Privacy, PII, residency, retention and audit'],
    objectives: [
      'Data Mesh ရဲ့ Principle ၄ ခုနဲ့ Data Fabric ကို ရှင်းပြနိုင်မယ်။',
      'Domain Data Product တစ်ခုရဲ့ Owner/SLA/Interface/Quality/Documentation ကို သတ်မှတ်နိုင်မယ်။',
      'Lake Formation Permission Model (Data Lake Location/Table/Column/Row/Tag-based) ကို ဒီဇိုင်းဆွဲနိုင်မယ်။',
      'Governance (Catalog/Glossary/Lineage/Contract/Privacy/Audit) Operating Model ကို ရေးနိုင်မယ်။',
      'Centralized Team နဲ့ Federated Model ဘယ်အချိန်ရွေးမလဲ ဆုံးဖြတ်နိုင်မယ်။',
    ],
    myanmar: [
      '**Data Mesh** (Zhamak Dehghani) က Data Platform ကို Central Data Team တစ်ခုတည်းက Data အားလုံးကို ပိုင်ပြီး Pipeline/Report/Bug Fix လုပ်တဲ့ Bottleneck မဖြစ်အောင် Organizational/Architectural ပြောင်းလဲမှုပါ။ **Principle ၄ ခု** — (၁) **Domain-Oriented Decentralization** — Business Domain တစ်ခုချင်းစီ (Payments, Cards, Risk, Core Banking) က သူ့ Data ကို သူပိုင်ပြီး Produce/Analyze/Quality/Owner ခံယူတယ်; (၂) **Data as a Product** — Domain Data ကို အသုံးပြုသူ (Data Analyst/ML/Other Domain) အတွက် Product တစ်ခုလို တည်ဆောက်တယ် — Discoverable (Catalog/Search), Addressable (Unique Name), Trustworthy (Quality/SLA), Self-describing (Schema/Docs/Owner), Interoperable (Standard Format/Contract), Secure (Access/Policy); (၃) **Self-serve Data Platform** — Domain Team တွေ Data Product ဆောက်ဖို့ Golden Path/Template/Managed Infra (Storage/Compute/Ingestion/Orchestration/Observability/Policy) ကို Central Platform Team က ပေးတယ် — Domain Team ကိုယ်တိုင် Compute/Cluster ဖန်တီးစရာ မလိုပါနဲ့; (၄) **Federated Computational Governance** — Global Policy (Naming/Classification/PII/Retention/Access/Quality/SLA/Interoperability) ကို Federated Council က သတ်မှတ်ပြီး Policy as Code (Lake Formation/SCP/IAM/CI Check) နဲ့ Automated Enforce လုပ်တယ်။ **Goes Well With** — Domain Data Product on S3/Iceberg Table + Data Contract (Schema/Quality/Owner/SLA) + Catalog Entry + Lineage + Access via Lake Formation/Tag Policy + Cost/Usage Chargeback။',
      '**Data Fabric** — Data Mesh က Organization/Ownership အဓိကဖြစ်ပြီး Data Fabric က Metadata-driven/AI-assisted Integration/Orchestration Layer အဓိကပါ — Metadata (Technical/Business/Operational/Lineage) ကို Active သုံးပြီး Data Discovery/Integration/Virtualization/Access/Quality ကို Intelligent/Automated လုပ်တယ်; Vendor Products (IBM/Informatica/Denodo/Talend...) က Fabric Solution ပေးတယ်; Cloud-native မှာ Glue Catalog/Lake Formation/DataZone/DataHub/Collibra/Atlan/OpenLineage တွေက Fabric/Governance Components အဖြစ် ဆောင်ရွက်တယ်။ Mesh vs Fabric — Mesh က "ဘယ်သူပိုင်လဲ/ဘယ်လိုဖွဲ့စည်းမလဲ" (Operating Model); Fabric က "Metadata/Automation နဲ့ Data ကို ဘယ်လိုချိတ်ဆက်ပေးမလဲ" (Technology Approach); နှစ်ခုကို ပေါင်းသုံးနိုင်တယ်။ Centralized Data Lakehouse ကနေ Mesh ကို တစ်ခါတည်း မခုန်ပါနဲ့ — Domain Team Capacity/Platform Maturity/Governance Readiness ရှိမှ Step-by-step (Pilot Domain ၁ ခု → Golden Path → Expand) လုပ်ပါ။',
      '**AWS Lake Formation** — Data Lake Permission Management Layer (Glue Catalog Table/Column/Row/Cell + S3 Location) — **Grant Model** — Data Lake Administrator က Resource Owner ကို `CREATE_TABLE`/`CREATE_DATABASE` Database Location Permission ပေးပြီး Owner က သူ့ Table ကို Audience (IAM User/Role/SSO Group) ကို Grant လုပ်တယ်။ **IAM vs Lake Formation** — LF Permission က Data Catalog/S3 Location Level ကို စီမံပြီး IAM က `lakeformation:GetDataAccess`/Glue Permission လိုတယ်; Query Engine (Athena/Redshift Spectrum/Glue/EMR) က LF ကနေ Temporary Credential ယူပြီး S3 ကို ဖတ်တယ်။ **LF-Tags (Tag-based Access Control)** — Classification/Department/Privacy Tag (`classification=Restricted`, `domain=payments`) ကို Table/Column မှာ တပ်ပြီး Role/User ကို Tag Permission ပေးတာမို့ Table အသစ်တွေအတွက် Policy ကို ထပ်မရေးရဘဲ Auto အလုပ်လုပ်တယ်။ **Row/Column/Cell-level Security** — Column Filter (`exclude_cols: ["nrc_number", "phone"]` / `DataFilters`), Row Filter (`WHERE region = \'Yangon\'`/`branch_id IN ...`), Cell Filter (Row Filter + Column Filter), `SELECT`/`DESCRIBE`/`ALTER` ခွင့်ပြု; **Audit** — CloudTrail Data Events/S3 Access Logs/LF Audit Logs; **Data Catalog/Glossary** — Glue Catalog + Business Glossary + Tags; **Data Lineage** — OpenLineage Events (Airflow/Spark/dbt) → DataHub/Marquez; **GDPR/PDPA/Myanmar PDP Law** — Classification/Purpose/Consent/Lawful Basis/Retention/Deletion/Cross-border Transfer/Data Subject Request (Access/Correct/Erase) — Legal/DPO Team နဲ့ အတည်ပြုပါ။',
    ],
    definition:
      'Data Mesh is an organizational and architectural approach that decentralizes data ownership to business domains who publish data as products, supported by a self-serve data platform and federated computational governance. Data Fabric is a metadata-driven approach that automates discovery, integration, access and quality across heterogeneous data. In practice both rely on catalogs, business glossaries, lineage (OpenLineage/DataHub), data contracts and enforced policy. On AWS, Lake Formation manages fine-grained data lake permissions (database/table/column/row and LF-Tags) on Glue Catalog and S3 locations, integrates with Athena/Redshift/Glue/EMR, and records access via CloudTrail. Privacy controls—classification, minimization, masking/tokenization, retention, deletion and cross-border transfer rules—are legal and organizational responsibilities supported by technical enforcement and audit.',
    why: [
      'Company တွေမှာ Central Data Team Bottleneck/Data Silos/Trust ပြဿနာတွေ ကြုံရပြီး Data Mesh/Fabric/Governance ကို Architecture/Platform Role တွေမှာ မေးတယ်။',
      'Lake Formation Row/Column/Tag Security ကို သိထားတာက AWS Data Engineer အလုပ်မှာ တိုက်ရိုက်သုံးရတဲ့ Skill ပါ။',
      'PII/Financial Data ကို ကိုင်တဲ့သူအနေနဲ့ Privacy/Audit/Retention/Data Contract ကို နားမလည်ရင် Compliance Risk ရှိတယ်။',
    ],
    how: [
      'လက်ရှိ Data Team/Organization Structure နဲ့ Pain Point ကို စစ်ပါ။',
      'Domain Map နဲ့ Data Product Owner တွေကို သတ်မှတ်ပါ။',
      'Data Product Template (Name/Owner/Contract/Schema/Quality/SLA/Access/Cost) ကို ရေးပါ။',
      'Self-serve Platform Golden Path (S3/Iceberg/Glue/Airflow/dbt/Catalog/Lineage) ကို ပံ့ပိုးပါ။',
      'Federated Policy — Naming/Classification/Tag/Retention/Access/Quality ကို Code နဲ့ Enforce လုပ်ပါ။',
      'Lake Formation Administrator/Owner/Consumer Role နဲ့ LF-Tags ကို သတ်မှတ်ပါ။',
      'Row Filter/Column Filter (PII Mask) ကို Consumer အုပ်စုအလိုက် စမ်းပါ။',
      'Catalog/Glossary/Owner/Lineage/Contract Test ကို CI/Dashboard မှာ ပြပါ။',
      'Pilot Domain တစ်ခုနဲ့ စမ်းပြီး Feedback/Lesson Learned နဲ့ ချဲ့ပါ။',
    ],
    realWorld: [
      'Bank Data Mesh Journey — Central EDW Bottleneck (Report Request ကုတ် ၃ ပတ်) → Domain ၄ ခု (Payments/Cards/Risk/Customer) က Data Product Owner ထားပြီး သူတို့ Data ကို Iceberg Table + Data Contract (Schema/Quality/SLA/Freshness 05:30) + Glue Catalog/Glossary + OpenLineage နဲ့ ထုတ်တယ်; Central Platform Team က Terraform Golden Path, Glue/Athena/QuickSight Template ပေးတယ်; Governance Council က PII Classification/Retention ၇ နှစ်/Cross-border/Deletion Process ကို Policy as Code (LF-Tags + CI Schema Check) နဲ့ Enforce တယ်; Lake Formation LF-Tag `pii=high` ကို `nrc_number/phone` Column မှာ တပ်ပြီး Teller Role ကို `pii=high` ဖတ်ခွင့်မပေးဘဲ Row Filter `branch_id` နဲ့ ခွဲတယ်။',
      'Fabric/Lineage — DataHub/OpenLineage ကို Airflow/Spark/dbt ကနေ Emit ပြီး Column-level Lineage/Dashboard Impact Analysis; Glue Data Quality Rule နဲ့ Data Contract CI Test က Breaking Schema Change ကို PR မှာ Block တယ်။',
    ],
    architecture: {
      caption: 'Federated Governance on AWS — Domains, Data Products, Lake Formation, Catalog & Lineage',
      mermaid: `flowchart TB
  subgraph Domains[Business Domains]
    D1[Payments Domain] --> DP1[Data Product: transactions]
    D2[Cards Domain] --> DP2[Data Product: card_events]
    D3[Risk Domain] --> DP3[Data Product: risk_scores]
  end
  subgraph Platform[Self-Serve Data Platform - Golden Path]
    PLAT[S3 + Iceberg + Glue Catalog + Airflow/dbt + Athena/QuickSight]
    CONTRACT[Data Contract CI: Schema + Quality + Naming]
    OBS[Observability: Freshness/DQ/Lineage]
  end
  DP1 --> S3[(S3 Lakehouse Tables)]
  DP2 --> S3
  DP3 --> S3
  PLAT --> S3
  CONTRACT -.-> DP1
  CONTRACT -.-> DP2
  S3 --> LF[Lake Formation: LF-Tags + Row/Column Filters]
  LF --> ATH[Athena / Redshift / EMR / Glue]
  ATH --> CONSUMERS[Analysts / ML / Other Domains / BI]
  CAT[Glue Catalog + Business Glossary] -.-> LF
  LIN[OpenLineage -> DataHub] -.-> S3
  AUD[CloudTrail / LF Audit Logs] -.-> LF
  GOV[Federated Governance Council: Policy as Code] -.-> LF
  GOV -.-> CONTRACT
  OBS -.-> GOV`,
    },
    code: [
      {
        title: 'Lake Formation — LF-Tags, Tag-Based Grant နှင့် Row/Column Filter (CLI + SQL Pattern)',
        language: 'bash',
        code: `# 1) Create LF-Tags: classification and domain
aws lakeformation create-lf-tag --tag-key classification --tag-values '["public","internal","confidential","restricted"]'
aws lakeformation create-lf-tag --tag-key domain --tag-values '["payments","cards","risk","customer"]'

# 2) Tag a table and sensitive columns (table-level + column-level tags)
aws lakeformation add-lf-tags-to-resource \\
  --resource '{"Table":{"DatabaseName":"bank_lakehouse","Name":"customers"}}' \\
  --lf-tags '[{"TagKey":"domain","TagValues":["customer"]},{"TagKey":"classification","TagValues":["restricted"]}]'

aws lakeformation add-lf-tags-to-resource \\
  --resource '{"TableWithColumns":{"DatabaseName":"bank_lakehouse","Name":"customers","ColumnNames":["nrc_number","phone"]}}' \\
  --lf-tags '[{"TagKey":"classification","TagValues":["restricted"]}]'

# 3) Grant tag-based SELECT to an analyst role for internal data only
aws lakeformation grant-permissions \\
  --principal '{"DataLakePrincipalIdentifier":"arn:aws:iam::111122223333:role/DataAnalystRole"}' \\
  --resource '{"LFTagPolicy":{"ResourceType":"TABLE","Expression":[{"TagKey":"classification","TagValues":["internal","public"]}]}}' \\
  --permissions '["SELECT","DESCRIBE"]'

# 4) Column filter (hide PII) for a role that still needs the customer table
aws lakeformation create-data-cells-filter \\
  --table-data '{"TableCatalogId":"111122223333","DatabaseName":"bank_lakehouse","TableName":"customers","Name":"hide-pii-columns","RowFilter":{"AllRowsWildcard":{}},"ColumnNames":["customer_id","full_name","segment","branch_id"],"ColumnWildcard":{"ExcludedColumnNames":["nrc_number","phone","email"]}}'

# 5) Row filter (branch-scoped access) for tellers
aws lakeformation create-data-cells-filter \\
  --table-data '{"TableCatalogId":"111122223333","DatabaseName":"bank_lakehouse","TableName":"customers","Name":"branch-only","RowFilter":{"FilterExpression":"branch_id = '\${aws:PrincipalTag/branch_id}'"},"ColumnNames":["customer_id","full_name","segment","branch_id"]}'`,
        note: 'Row Filter Expression မှာ `\${aws:PrincipalTag/branch_id}` ကို IAM Identity Center/SSO Attribute/Principal Tag နဲ့ ချိတ်နိုင်တယ်။ LF-Tag Policy ကို Table အသစ်တွေအတွက် အလိုအလျောက် သက်ရောက်စေတာမို့ Tags မတပ်ထားတဲ့ Table ကို Deny လုပ်တဲ့ Guardrail (Tag Policy/SCP) ထားပါ။ Data Filter ၁ ခုကို Grant ချိန်မှာ `DataCellsFilter` Resource နဲ့ ပေးရတယ်; CLI Syntax ကို AWS CLI Version နဲ့ စစ်ပါ။',
      },
      {
        title: 'Data Contract & Data Product Metadata — Machine-Readable YAML (CI Check Pattern)',
        language: 'yaml',
        code: `data_product:
  name: payments.transactions
  version: 2.1.0
  domain: payments
  owner: payments-data@example.internal
  steward: payments-analytics-lead
  description: "Authorized and settled card/payment transactions, one row per transaction event."
  lifecycle: production
  sla:
    freshness: "05:30 Asia/Yangon daily"
    availability: "99.9% monthly"
    max_latency_minutes: 30
  interface:
    type: iceberg_table
    catalog: glue_catalog
    database: bank_lakehouse
    table: transactions_current
    primary_key: [txn_id]
    partition_spec: "days(posted_at_utc)"
    format: parquet
    location: "s3://bank-lakehouse/silver/transactions/"
  schema:
    - name: txn_id
      type: string
      nullable: false
      classification: internal
    - name: account_id
      type: string
      nullable: false
      classification: confidential
    - name: amount
      type: decimal(18,2)
      nullable: false
      classification: confidential
    - name: currency
      type: string
      nullable: false
      allowed_values: [MMK, USD, SGD, THB]
    - name: status
      type: string
      nullable: false
      allowed_values: [authorized, posted, declined, reversed]
    - name: posted_at_utc
      type: timestamp
      nullable: false
    - name: channel
      type: string
      nullable: true
      classification: internal
  quality:
    tests:
      - unique(txn_id)
      - not_null(txn_id, account_id, amount, posted_at_utc)
      - amount > 0
      - freshness(posted_at_utc) < 30 minutes
    expectations_suite: gx/suites/payments_transactions.json
  compatibility:
    policy: BACKWARD
    breaking_change_window_days: 30
  access:
    classification: confidential
    lf_tags: { classification: confidential, domain: payments }
    pii_columns: []
    consumers: [finance_mart, risk_features, fraud_realtime]
  lineage:
    upstream: [core_banking.transactions_cdc, cards.authorizations]
    downstream: [finance.daily_close, risk.features_txn_30d]
  retention:
    days: 2555
    archive_after_days: 365
  change_log:
    - version: 2.1.0
      date: "2026-01-10"
      change: "Added optional channel column; backward compatible."`,
        note: 'ဒီ YAML ကို Data Product Repo ထဲမှာ Version Control လုပ်ပြီး CI မှာ (၁) Schema နှင့် Glue/Iceberg Table နဲ့ ကိုက်မကိုက် (၂) Breaking Change မဟုတ်ကြောင်း (၃) Naming/Allowed Value/Classification Tag ပါဝင်ကြောင်း (၄) Quality Test Pass ဖြစ်ကြောင်း စစ်ပါ။ Contract ကို Catalog/DataHub/OpenMetadata မှာ Register လုပ်ပြီး Consumer က Contract Test ကို Downstream Pipeline CI မှာ Run ပါ။',
      },
    ],
    comparison: {
      title: 'Centralized, Data Mesh နှင့် Data Fabric',
      rows: [
        { aspect: 'Ownership', fullstack: 'Central: Central Data Team က Data/Pipeline အားလုံးပိုင်။', dataEngineering: 'Mesh: Domain Team က သူ့ Data Product ကို ပိုင်; Fabric: Ownership မပြောင်းဘဲ Metadata Layer က ချိတ်ဆက်။' },
        { aspect: 'Scaling', fullstack: 'Central: Team/Queue Bottleneck။', dataEngineering: 'Mesh: Domain များစွာ Parallel Scale; Platform Team က Golden Path ပေး။' },
        { aspect: 'Governance', fullstack: 'Central: ရိုးရှင်း/တစ်နေရာတည်း; Business နဲ့ ဝေးနိုင်။', dataEngineering: 'Mesh: Federated Policy as Code; Fabric: Metadata-driven/Automated Policy/Discovery။' },
        { aspect: 'Prerequisites', fullstack: 'Central: Platform ရှိရုံ။', dataEngineering: 'Mesh: Domain Data Literacy/Owner/Platform Maturity/Governance Council လို; Fabric: Metadata/Catalog/Lineage Integration လို။' },
        { aspect: 'Best Fit', fullstack: 'Central: အသေးစား/စတင်တဲ့ Organization, Strong Central Team။', dataEngineering: 'Mesh: Domain များပြီး Bottleneck ရှိတဲ့ အဖွဲ့ကြီး; Fabric: Heterogeneous Systems များပြီး Integration/Automation လိုတဲ့ Enterprise။' },
      ],
    },
    prerequisites: ['Phase 05 Data Modeling/Governance basics', 'Phase 06 Lake Formation/Glue/IAM', 'Phase 09 dbt/BI', 'Phase 11 Security/Well-Architected', 'Phase 12 Lesson 1 (Lakehouse) helpful'],
    mistakes: [
      'Data Mesh ကို Tool/Technology Project လို့မြင်ပြီး Organization/Ownership/Platform မပြင်ဘဲ Iceberg Table တွေပဲ ခွဲတာ — Silo တွေ ပိုဆိုးလာတယ်။',
      'Data Product ကို Table တစ်ခုပဲပေးပြီး Owner/Contract/SLA/Quality/Documentation/Access မပါတာ — Consumer က ယုံကြည်နိုင်တဲ့ Product မဟုတ်ဘူး။',
      'Lake Formation LF-Tags ကို Table တွေမှာ မတပ်ဘဲ Tag-based Grant ပေးတာ — Policy သက်ရောက်မှု မရှိဘဲ Access Denied/Over-permission ဖြစ်တယ်။',
      'IAM Policy မှာ `s3:GetObject` ကျယ်ကျယ်ပေးထားပြီး Lake Formation Row/Column Filter ကိုပဲ အားကိုးတာ — IAM က S3 ကို တိုက်ရိုက်ဖတ်နိုင်သေးတာမို့ Filter ကို Bypass လုပ်နိုင်တယ်။',
      'Row Filter ကို Table/Dataset Level မှာပဲ စမ်းပြီး Column-level PII (NRC/Phone) ကို မဖုံးထားတာ — Least Privilege မဖြစ်ဘူး။',
      'PII/Retention/Deletion/Cross-border Policy ကို Legal/DPO နဲ့ မစစ်ဘဲ Technical Team ပဲ ဆုံးဖြတ်တာ — Regulatory Risk ဖြစ်တယ်။',
      'Business Glossary/Owner/Lineage မရှိဘဲ Catalog ကို Table Name List အနေနဲ့ပဲ သုံးတာ — Discovery/Trust/Impact Analysis မရဘူး။',
    ],
    exercises: [
      'Domain ၃ ခုအတွက် Data Product Card (Owner/Consumer/SLA/Schema/Quality/Access) ကို ရေးပါ။',
      'Lake Formation LF-Tag `classification` နဲ့ Tag-based Grant တစ်ခု ဖန်တီးပါ။',
      'Column Filter နဲ့ PII Column ၂ ခု ဖုံးထားတဲ့ Analyst Role ကို စမ်းပါ။',
      'Row Filter (`branch_id`/`region`) တစ်ခုကို Principal Tag နဲ့ စမ်းပါ။',
      'Data Contract YAML တစ်ခုရေးပြီး CI Check (Schema/Quality/Naming) ကို Run ပါ။',
      'Data Mesh vs Fabric vs Centralized ကို Company Use Case တစ်ခုအတွက် ရွေးပြီး Trade-off ရေးပါ။',
    ],
    quiz: [
      { question: 'Data Mesh ရဲ့ Principle ၄ ခုမှာ မပါတဲ့အချက်က?', options: ['Domain Ownership', 'Data as a Product', 'Self-serve Data Platform', 'Single Central Data Team က Data အားလုံးပိုင်ခြင်း'], answer: 3, explanation: 'Data Mesh က Domain Decentralization/Data as a Product/Self-serve Platform/Federated Computational Governance ဖြစ်တာမို့ Central Team တစ်ခုတည်းပိုင်တာက Mesh မဟုတ်ပါ။' },
      { question: 'Lake Formation Row/Column Filter ကို Bypass မလုပ်နိုင်အောင် ဘာကို သတိထားရမလဲ?', options: ['IAM Policy က S3 Bucket/Object ကို ကျယ်ကျယ်ဖတ်ခွင့်မပေးရ', 'Athena ကို မသုံးရ', 'Glue Catalog ကို မသုံးရ', 'KMS ကို မသုံးရ'], answer: 0, explanation: 'Lake Formation က Temporary Credential ပေးပြီး Data Filter ကို သက်ရောက်စေတာမို့ IAM Policy က S3 Data ကို တိုက်ရိုက် ဖတ်ခွင့်မပေးဘဲ LF/Query Engine ကတစ်ဆင့်သာ ခွင့်ပြုရပါတယ်။' },
      { question: 'Data Fabric ရဲ့ အဓိကလုပ်ဆောင်ချက်က?', options: ['Domain Team အားလုံးကို ဖျက်', 'Metadata/Lineage/Catalog ကို Active သုံးပြီး Discovery/Integration/Access/Quality ကို Automated လုပ်ခြင်း', 'Warehouse ကို ဖယ်ရှား', 'Data ကို Manual Copy ပိုလုပ်'], answer: 1, explanation: 'Data Fabric က Metadata-driven Automation Layer ဖြစ်ပြီး Heterogeneous Data တွေကို Discover/Integrate/Govern/Access လုပ်တာကို ပိုမိုအလိုအလျောက်ဖြစ်စေပါတယ်။' },
    ],
    miniProject: {
      title: 'Governance Blueprint — Lake Formation Access Matrix + Data Contract + Lineage',
      brief: 'Bank Lakehouse အတွက် Domains ၃ ခု၊ LF-Tags ၂ ခု၊ Role ၄ ခုအတွက် Access Matrix (Table/Column/Row), Data Contract YAML ၁ ခု၊ Glossary/LINEAGE Diagram နဲ့ PII Handling/Retention Runbook ကို ရေးပါ။',
      deliverables: ['Domain/Data Product map + RACI', 'LF-Tag + Grant/Filter CLI/config', 'Access test matrix (allow/deny evidence)', 'Data Contract + quality tests', 'Governance policy one-pager + privacy/audit checklist'],
    },
    resourceIds: ['lakeformation-docs', 'data-mesh-principles', 'ibm-data-fabric', 'datahub-docs', 'openlineage-docs', 'aws-lakeformation', 'glue-docs', 'aws-well-architected'],
    completion: ['Data Mesh/Fabric/Governance Operating Model ကို ရှင်းပြနိုင်ရမယ်။', 'Lake Formation LF-Tags/Row/Column Security ကို ဒီဇိုင်းဆွဲ/စမ်းနိုင်ရမယ်။', 'Data Contract/Privacy/Audit/Lineage ကို စီမံနိုင်ရမယ်။'],
    tags: ['data-mesh', 'data-fabric', 'governance', 'lake-formation', 'privacy', 'lineage'],
  },
];
