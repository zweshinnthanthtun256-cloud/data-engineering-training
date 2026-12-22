import type { LessonSeed } from '@/types/content';

export const phase07LessonsB: LessonSeed[] = [
  {
    title: 'Spark Performance Tuning — Partitioning, Shuffle, Skew, Join Strategy နှင့် File Formats',
    titleEn: 'Spark Performance Tuning: Partitioning, Shuffle, Skew, Joins, Caching & File Formats',
    level: 'Advanced',
    priority: 'Important',
    duration: '100 minutes',
    summary:
      'Spark Job နှေးတဲ့ အကြောင်းရင်းတွေ၊ Partition အရေအတွက်/Size၊ Shuffle၊ Data Skew၊ Join Strategy (Broadcast/SortMerge/AQE)၊ Cache/Persist၊ Small Files၊ Parquet/Compression နဲ့ Executor Memory/Core တွက်ချက်ပုံကို လေ့လာပါမယ်။',
    topics: ['Spark performance model', 'Partition sizing and coalesce/repartition', 'Shuffle tuning', 'Data skew and salting', 'Broadcast vs sort-merge joins', 'Adaptive Query Execution (AQE)', 'Caching and persistence', 'Parquet, compression and small files', 'Executor memory and core sizing'],
    objectives: [
      'Spark Job နှေးတဲ့ အကြောင်းရင်း ၅ မျိုးကို Spark UI Metric နဲ့ ချိတ်ဆက်နိုင်မယ်။',
      'Partition Size/အရေအတွက်ကို တွက်ပြီး `coalesce`/`repartition` ရွေးနိုင်မယ်။',
      'Data Skew ကို ရှာပြီး Salting/Broadcast/AQE နဲ့ ဖြေရှင်းနိုင်မယ်။',
      'Cache/Persist ကို ဘယ်အချိန်သုံးမလဲ ဆုံးဖြတ်နိုင်မယ်။',
      'File Format/Compression/Partition Layout ကို Query Pattern အလိုက် ရွေးနိုင်မယ်။',
    ],
    myanmar: [
      'Spark Job နှေးတာကို များသောအားဖြင့် — (1) Input Data များလွန်း/မလိုတဲ့ Column တွေပါ ဖတ်တာ (Column Pruning/Filter Pushdown မရ)၊ (2) Shuffle Data များလွန်း (Wide Transformation အများ)၊ (3) Data Skew (Partition တစ်ခုမှာ Data အလွန်များ)၊ (4) Small Files သန်းချီ၊ (5) Executor Memory/Core/Partition Size မမှန် စတာတွေကြောင့်ပါ။ Spark UI မှာ Stages ကို ကြည့်ပြီး Duration, Shuffle Read/Write, Spill (Memory/Disk), GC Time, Task Duration Distribution (Median vs Max — Max က အဆ ၁၀ ပိုကြာရင် Skew ဖြစ်နိုင်တယ်) တွေကို စစ်တယ်။',
      'Partitioning — Spark က Data ကို Partition ခွဲပြီး Task တစ်ခုစီက Partition တစ်ခုကို Process တယ်။ Partition Size က 100–200MB ခန့် သင့်တော်တယ် (သေးလွန်းရင် Task Overhead/များ၊ ကြီးလွန်းရင် OOM/Spill)။ `repartition(n)` က Shuffle လုပ်ပြီး အရေအတွက် တိုး/အညီဖြန့် (Full Shuffle)။ `coalesce(n)` က Shuffle မလုပ်ဘဲ Partition လျှော့ (Narrow — Output File အရေအတွက် လျှော့ဖို့ သင့်)။ `repartition(n, col)` က Column အလိုက် ဖြန့်တယ် (Join/Write Layout အတွက်)။ Data Skew — Key တစ်ခုတည်းမှာ Row အများကြီး (ဥပမာ `status=null`/`customer_id=0`) ရှိရင် Partition တစ်ခုက နာရီချီကြာပြီး ကျန်တာ ပြီးလျက်သားနဲ့ စောင့်တယ်။ ဖြေရှင်းဖို့ — Filter Null/Default Key ကို ခွဲထုတ်ခြင်း၊ Salting (Key ကို Random Suffix ထည့်ပြီး Repartition/Aggregate ၂ ဆင့်)၊ Broadcast Join (Skew ရှိတဲ့ Side ကို ငယ်ရင်)၊ AQE Skew Join (`spark.sql.adaptive.skewJoin.enabled`) သုံးခြင်း။',
      'Join Strategy — Sort-Merge Join က Key နှစ်ဖက်လုံးကို Shuffle/Sort လုပ်တယ် (Large × Large)။ Broadcast Hash Join က Table ငယ် (< `spark.sql.autoBroadcastJoinThreshold`, Default 10MB) ကို Executor တိုင်းဆီ Copy ပို့တယ် (Shuffle မလို)။ Shuffle Hash Join က Partition တစ်ခုချင်း Hash Table ဆောက်တယ်။ Adaptive Query Execution (AQE, Spark 3+) က Runtime Statistics အရ Shuffle Partition ကို ပေါင်းချုံ့တယ် (Coalesce Shuffle Partitions), SortMerge Join ကို Broadcast ပြောင်းတယ်, Skew Join ကို ခွဲဖြတ်တယ်။ Cache/Persist — DataFrame တစ်ခုကို Action များစွာ/Iterative ML မှာ ထပ်ခါတလဲသုံးရင် `persist(StorageLevel.MEMORY_AND_DISK)` လုပ်ပါ။ `cache()` (= MEMORY_AND_DISK in PySpark) က Memory မလုံရင် Disk ကို ရောက်တယ်။ Data ကြီးတဲ့ DataFrame ကို Cache လုပ်ရင် Driver/Executor Memory ပြည့်နိုင်တာမို့ လိုအပ်မှပဲ သုံးပြီး ပြီးရင် `unpersist()` လုပ်ပါ။',
      'File Format — Parquet/ORC (Columnar, Compressed SNAPPY/ZSTD, Predicate Pushdown, Column Pruning) က Analytics အတွက် အခြေခံပါ။ CSV/JSON က Row-based, Verbose, Type မရှိတာမို့ Bronze/Raw အတွက်ပဲ သုံးပါ။ Partition Layout (`order_date=2026-01-10/`) က Partition Pruning ပေးတယ်။ File တစ်ခုက 128MB–1GB ခန့် ထားပြီး Small Files သန်းချီကို `repartition`/Compaction Job နဲ့ ပေါင်းပါ။ Executor Sizing က — Data Size ÷ Partition Size = Task အရေအတွက်၊ Core အရေအတွက်နဲ့ Slots၊ `spark.executor.cores` ၄–၅ ခန့်၊ `spark.executor.memory` အများဆုံး Memory-budget ၆၀–၇၀% (ကျန် ၄၀% က Overhead/Off-heap/Py4J)။ `spark.sql.shuffle.partitions` (Default 200) ကို Data Size အလိုက် ချိန်ပါ (AQE ရှိလို့ ၂–၃ ဆ ပိုထားတာလည်း ရတယ်)။',
    ],
    definition:
      'Spark performance tuning starts from Spark UI metrics—task duration distribution, shuffle read/write, spill and GC time—to address partitions (target 100–200 MB, coalesce without shuffle, repartition with shuffle), shuffles (reduce wide operations, early filtering), data skew (separate nulls, salting, broadcast or AQE skew join handling), join strategy selection (broadcast small tables), caching only reused DataFrames, compact columnar Parquet files with SNAPPY/ZSTD and partition pruning, and right-sizing executors (cores, memory incl. overhead, shuffle partitions).',
    why: [
      'သင်ယူသူအများစုက Spark Code ရေးတတ်ပေမယ့် ၂ နာရီကြာတဲ့ Job ကို ၅ မိနစ်အောက် လျှော့ချနိုင်တာကို မလုပ်တတ်ဘူး — ဒါက အလုပ်အကိုင်မှာ တိုက်ရိုက်တန်ဖိုးရှိတဲ့ စွမ်းရည်ပါ။',
      'Cost ကလည်း Runtime အပေါ် မူတည်တာမို့ Glue/EMR Bill ကို Tuning နဲ့ လျှော့နိုင်တယ်။',
      'Interview Senior/Mid Data Engineer မေးခွန်းတွေမှာ Spark Tuning Scenario မေးလေ့ရှိတယ်။',
    ],
    how: [
      'Spark UI/Glue Job Metrics မှာ အကြီးဆုံး Stage နဲ့ Slowest Task ကို ရှာပါ။',
      'Input Scan Amount နဲ့ Shuffle Read/Write ကို နှိုင်းယှဉ်ပါ။',
      'Filter/Select ကို အစောဆုံးနေရာမှာ ထားပြီး Column Pruning/Filter Pushdown ရအောင် လုပ်ပါ။',
      'Small Table Join ကို `F.broadcast()` သုံးပါ။',
      'AQE ကို ဖွင့်ထားပြီး (`spark.sql.adaptive.enabled=true`) Shuffle Partition/Coalesce ကို စောင့်ကြည့်ပါ။',
      'Skew ရှိရင် Null/Default Key ခွဲပြီး Salting/AQE Skew Join စမ်းပါ။',
      'Output ကို `coalesce`/`repartition` နဲ့ File Size 128MB–512MB ခန့် ဖြစ်အောင် ရေးပါ။',
      'Executor Core/Memory/Shuffle Partition ကို Data Size အလိုက် ပြင်ပြီး Benchmark Table လုပ်ပါ။',
      'Glue/EMR မှာ Dynamic Allocation/Spot/Job Bookmark နဲ့ Incremental Run ကို သုံးပါ။',
    ],
    realWorld: [
      'Glue Job တစ်ခုက 200GB Data၊ `groupBy(customer_id)` မှာ Customer 0 (Unknown) က Row 40% ပါတာမို့ ၃ နာရီကြာတယ်။ Null/Unknown ကို ခွဲထုတ်ပြီး Broadcast Join + AQE Skew Join ဖွင့်လိုက်ရင် ၁၈ မိနစ်ကျသွားတယ်။',
      'Output ကို Partition 200 ခုနဲ့ ရေးထားတဲ့အတွက် File ငယ်ငယ် 100,000 ခုဖြစ်နေတာ — Daily Compaction Job (coalesce 16) နဲ့ ATHENA Scan Time 5 ဆ လျှော့ချတယ်။',
    ],
    comparison: {
      title: 'မမှန်သော Setting နှင့် Tuned Setting',
      rows: [
        { aspect: 'Input', fullstack: '`inferSchema` + CSV အားလုံးဖတ်။', dataEngineering: 'Schema + Parquet + Column Pruning + Filter Pushdown။' },
        { aspect: 'Join', fullstack: 'Large × Small = SortMerge Shuffle။', dataEngineering: 'Small = Broadcast; Large = AQE/Salting/Skew Join။' },
        { aspect: 'Partitions', fullstack: 'Default 200 (သို့) `repartition(1)`။', dataEngineering: '100–200MB/Partition, Output ကို coalesce 128–512MB File။' },
        { aspect: 'Memory', fullstack: 'Executor Memory ကို အမြင့်ဆုံးထား။', dataEngineering: 'Core ၄–၅, Memory Budget ၆၀–၇၀%, Overhead ချန်။' },
        { aspect: 'Reuse', fullstack: 'DataFrame တိုင်း Cache။', dataEngineering: 'Action များစွာရှိမှ Persist, ပြီးရင် unpersist။' },
      ],
    },
    prerequisites: ['Phase 07 Lesson 2–3 (Architecture, DataFrame)', 'Phase 02 Linux/IO basics', 'Phase 05 Parquet/Partitioning'],
    mistakes: [
      '`repartition(1)`/`coalesce(1)` နဲ့ Large Dataset ရေးတာ — Single Task ပေါ်ကျပြီး OOM/နှေးတယ်။',
      'Skew ကို မစစ်ဘဲ Memory တိုးတာ — Slowest Task က အကြောင်းရင်း ဖြစ်တယ်။',
      'UDF/Row-by-row Python Loop သုံးတာ — Built-in/DataFrame Function က အဆရာချီ မြန်တယ်။',
      'Action တစ်ခုတည်းအတွက် DataFrame ကို Cache လုပ်တာ — Memory ကုန်ပြီး အကျိုးမရှိဘူး။',
      'Small Files ကို မပေါင်းဘဲ Query တိုင်း S3 LIST ဖတ်တာ — Athena/Spark နှေးပြီး Request Cost များတယ်။',
    ],
    exercises: [
      'Spark UI မှာ Task Duration Max/Median Ratio ကို တွက်ပြီး Skew ရှိမရှိ ဆုံးဖြတ်ပါ။',
      'Broadcast Join မပါ/ပါ Benchmark ၂ ခု Run ပြီး Shuffle Bytes နှိုင်းယှဉ်ပါ။',
      '`groupBy` Skew ကို Salting ၂ ဆင့် Aggregate နဲ့ ဖြေရှင်းပါ။',
      'Output File Size 128–512MB ဖြစ်အောင် Partition အရေအတွက် တွက်ပါ။',
      'AQE ဖွင့်/ပိတ်နဲ့ Stage/Task အရေအတွက် ကွာခြားချက် မှတ်တမ်းတင်ပါ။',
    ],
    quiz: [
      { question: 'Spark Stage တစ်ခုမှာ အနည်းငယ်သော Task တွေက နာရီချီကြာပြီး ကျန်တာ မြန်ရင် အကြောင်းရင်းက?', options: ['Driver Memory နည်း', 'Data Skew', 'File Format မှား', 'Driver Core နည်း'], answer: 1, explanation: 'Key အချို့မှာ Row အလွန်များတဲ့ Data Skew ကြောင့် Task အနည်းငယ်က အလွန်ကြာပြီး ကျန်တာ စောင့်နေရတာပါ။' },
      { question: 'Small Dimension Table ကို Large Fact Table နဲ့ Join ရင် Shuffle ကို ဘယ်လိုရှောင်မလဲ?', options: ['`orderBy`', '`F.broadcast(small_df)`', '`cache()`', '`repartition(1)`'], answer: 1, explanation: 'Broadcast Join က Small Table ကို Executor တိုင်းဆီ Copy ပို့ပြီး Fact Table ကို Shuffle မလုပ်ဘဲ Local Join လုပ်ပါတယ်။' },
      { question: '`coalesce(n)` နဲ့ `repartition(n)` ကွာခြားချက်က?', options: ['နှစ်ခုလုံး Shuffle လုပ်', '`coalesce` က Shuffle မလုပ်ဘဲ Partition လျှော့; `repartition` က Shuffle လုပ်ပြီး ဖြန့်', '`repartition` က Shuffle မလုပ်', '`coalesce` က Partition တိုး'], answer: 1, explanation: '`coalesce` က Narrow Transformation အနေနဲ့ Partition လျှော့တာမို့ Output File လျှော့ဖို့ သင့်တယ်။ `repartition` က Full Shuffle လုပ်ပြီး အရေအတွက်/ဖြန့်မှုကို ထိန်းတယ်။' },
    ],
    miniProject: {
      title: 'Spark Job Tuning Case Study',
      brief: 'Slow PySpark Job တစ်ခု (Skew + Small Files + SortMerge Join) ကို Baseline Run ပြီး Tuning ၃ ခုနဲ့ Runtime/Shuffle Bytes/File Count ကို နှိုင်းယှဉ်ပါ။',
      deliverables: ['Baseline vs tuned code', 'Spark UI metrics table', 'Before/after runtime chart', 'Explain/plan of broadcast & AQE', 'Lessons learned notes'],
    },
    resourceIds: ['spark-tuning', 'spark-docs', 'pyspark-docs', 'glue-pyspark-docs', 'aws-big-data-blog', 'de-zoomcamp'],
    completion: ['Slow Stage ကို Metric နဲ့ ရှာနိုင်ရမယ်။', 'Skew/Join/Partition Tuning လုပ်နိုင်ရမယ်။', 'Parquet/Partition/File Size ကို စီမံနိုင်ရမယ်။'],
    tags: ['spark', 'performance', 'tuning', 'skew', 'shuffle', 'parquet'],
  },
  {
    title: 'AWS ပေါ်မှာ Spark — Glue Job, Amazon EMR နှင့် EMR Serverless ရွေးချယ်ခြင်း',
    titleEn: 'Running Spark on AWS: AWS Glue Jobs, Amazon EMR & EMR Serverless',
    level: 'Intermediate',
    priority: 'Important',
    duration: '90 minutes',
    summary:
      'Managed Spark ကို Glue Job (Serverless Spark/Python Shell)၊ Amazon EMR (Cluster/Serverless) နဲ့ Athena for Spark တို့နဲ့ Run ပုံ၊ Worker/DPU/Core/Task Node၊ Glue Job Bookmark/Connections/Parameters၊ EMR Step/Transient Cluster နဲ့ ရွေးချယ်ပုံကို လေ့လာပါမယ်။',
    topics: ['Managed Spark options on AWS', 'AWS Glue Jobs (Spark/Python Shell)', 'Glue worker types and cost', 'Glue job parameters and bookmarks', 'Amazon EMR architecture', 'EMR transient vs long-running clusters', 'EMR Serverless', 'Choosing Glue vs EMR vs EMR Serverless'],
    objectives: [
      'Glue Job, EMR Cluster, EMR Serverless, Athena for Spark တို့ရဲ့ ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'Glue Job တစ်ခုကို Parameter/Bookmark/Connection နဲ့ Run နိုင်မယ်။',
      'EMR Cluster ရဲ့ Master/Core/Task Node နဲ့ Transient Cluster Pattern ကို နားလည်မယ်။',
      'Cost/Control/Startup Time/သတ်မှတ်ချက်အလိုက် ရွေးချယ်နိုင်မယ်။',
      'Glue Job Metadata (`--enable-metrics`, `--enable-continuous-cloudwatch-log`) ကို သတ်မှတ်နိုင်မယ်။',
    ],
    myanmar: [
      'AWS မှာ Spark Run ဖို့ ရွေးချယ်စရာ ၄ မျိုးရှိတယ်။ (1) AWS Glue Job — Fully Serverless, PySpark/Python Shell/Scala, Glue Catalog/Connection/Bookmark ပါဝင်။ Worker Type (G.1X: 4 vCPU+16GB, G.2X: 8 vCPU+32GB, G.4X, G.025X စတဲ့ အသေးစားအတွက်) နဲ့ Worker အရေအတွက် (Number of Workers)၊ Job အလိုက် DPU-နာရီ ကျတယ်။ Serverless ဆိုတော့ Cluster မစီမံရဘဲ Startup ~၁ မိနစ်အောက်။ Glue Job Bookmark က နောက်ဆုံး Process လုပ်ထားတဲ့ Data ကို မှတ်ထားပြီး Incremental Run ကို ကူညီတယ်။ (2) Amazon EMR — Managed Hadoop/Spark Cluster ကို ကိုယ်တိုင်ဒီဇိုင်းဆွဲ (Master, Core, Task Node; Instance Group/Fleet)။ Spark/Flink/HBase/Presto စတဲ့ Ecosystem အပြည့်အဝ၊ JAR/Library/Config ကို ထိန်းချုပ်လိုတဲ့ Large/Bespoke Spark Workload အတွက်။ Startup ၅–၁၀ မိနစ်၊ Cluster ကို အမြဲဖွင့်ထားရင် နာရီအလိုက် ကုန်တာမို့ Transient (Job ပြီးရင် Auto-terminate) Pattern ကို သုံးတယ်။ (3) EMR Serverless — EMR ရဲ့ Serverless Option, Application ဖန်တီးပြီး Job ကို Pre-initialized Capacity/Capacity အလိုက် Run, DPU-နာရီ ကျတယ်၊ Cluster မထိန်းရဘူး။ (4) Athena for Spark — Serverless Spark ကို Athena Console/API က ခေါ်ပြီး S3/Glue Catalog ပေါ်မှာ Notebook/SQL လုပ်နိုင်တယ်။',
      'Glue vs EMR ရွေးချယ်ပုံ — Glue က S3/Glue Catalog/JDBC အလုပ်တွေ၊ PySpark ETL Standard Job၊ Quick Schedule/EventBridge Trigger၊ Catalog/Bookmark/Data Quality တို့နဲ့ တွဲသုံးလိုတဲ့အခါ အသက်သာဆုံးနဲ့ အလုပ်အများဆုံး။ EMR/EMR Serverless က Spark Configuration (Memory/Off-heap/Executor/Dynamic Allocation), Custom JAR/Library, Spark Submit Args အပြည့်အဝ၊ Streaming/ML/Long-running Interactive Workload, Hudi/Iceberg/Deltalake စတဲ့ Framework Customization လိုတဲ့အခါ။ Glue 4.0/5.0 က Spark 3.3/3.5 ကို ပံ့ပိုးပြီး Iceberg/Delta/Hudi ကို Glue မှာလည်း သုံးနိုင်ပြီမို့ စတင်သူများအတွက် Glue က ပိုလွယ်ကူတယ်။',
      'EMR Architecture — Master Node က Resource Manager/Spark Driver ကို Run၊ Core Node က HDFS/Data + Compute (Core Node ကို လျှော့ရင် HDFS Data နဲ့ Shuffle ထိခိုက်)၊ Task Node က Compute ပဲ (Spot Instance နဲ့ စျေးသက်သာစွာ Scale လုပ်နိုင်ပြီး ပျက်သွားလည်း HDFS Data မထိခိုက်)။ EMRFS/S3 ကို Storage အဖြစ်သုံးရင် HDFS ကို မလိုအပ်ဘဲ Compute ကို Spot နဲ့ ရွှေ့နိုင်တယ်။ Transient Cluster Pattern — S3 Event/EventBridge/Step Functions က Lambda နဲ့ EMR Cluster ကို ဖန်တီး → Step (Spark Application) Run → Auto-terminate → Log/SNS Notify။ Cost Control — Glue Worker အရေအတွက်/`--enable-metrics`, `--enable-continuous-cloudwatch-log`, `--enable-job-insights`, Auto Scaling (Glue Auto Scaling ဖွင့်ရင် `--enable-auto-scaling`? Glue 4.0+ Auto Scaling)၊ EMR Managed Scaling, Spot, Tag-based Cost Allocation ကို သုံးပါ။',
    ],
    definition:
      'On AWS, Spark runs on managed services with different control and cost models: AWS Glue Jobs are fully serverless PySpark/Python Shell jobs billed per DPU-hour with built-in Data Catalog, connections, bookmarks, triggers and Data Quality; Amazon EMR runs managed Spark/Hadoop clusters (master, core and task nodes, transient auto-terminating or long-running) billed per node-hour with full configuration control; EMR Serverless runs Spark/other EMR applications without clusters billed per DPU-hour; Athena for Spark offers serverless Spark from the Athena console over S3 and Glue Catalog. Choose Glue for standard S3/Catalog ETL and lowest operational effort, EMR for custom libraries, fine-grained Spark tuning and long-running or streaming workloads.',
    why: [
      'Glue က Interview/Project နှစ်ခုလုံးမှာ အသုံးအများဆုံး Serverless Spark ဖြစ်လို့ Job Parameter/Bookmark/Worker Type ကို သိထားရမယ်။',
      'EMR/Glue ရွေးချယ်မှားရင် Startup Time/Cost အလွန်ကွာသွားနိုင်တယ်။',
      'EMR Cluster Terminate မလုပ်ဘဲ ထားတာက AWS Cost Leak ရဲ့ အဖြစ်များဆုံး အကြောင်းရင်းပါ။',
    ],
    how: [
      'S3 Raw/Silver Prefix နဲ့ Glue Database/Table ကို ပြင်ဆင်ပါ။',
      'Glue Job Role (S3 Read/Write, Glue Catalog, CloudWatch Logs, KMS) ဖန်တီးပါ။',
      'Glue Job မှာ `--RAW_PATH`, `--SILVER_PATH` Job Parameters သတ်မှတ်ပါ။',
      '`--enable-metrics`၊ `--enable-continuous-cloudwatch-log=true`၊ Worker Type/Number ကို သတ်မှတ်ပါ။',
      'Job Bookmark ကို ဖွင့်ပြီး Incremental Run/Backfill ကို စီမံပါ။',
      'EventBridge Schedule/Glue Trigger နဲ့ Run စေပြီး CloudWatch Alarm ထားပါ။',
      'Custom Library/Spark Config လိုရင် EMR/EMR Serverless ကို ရွေးပြီး `spark-submit` Args/Configurations JSON သတ်မှတ်ပါ။',
      'Transient EMR ကို Auto-terminate + Spot Task Node နဲ့ Run ပြီး Log/S3 Output စစ်ပါ။',
      'ပြီးရင် Job/Cluster/Application အားလုံးကို ဖျက်/ရပ်ပါ။',
    ],
    realWorld: [
      'Bank: S3 Bronze Orders (ရက်စဉ်) → EventBridge Schedule → Glue Job (G.1X × 10, Bookmark) → Silver Parquet → Crawler → Athena။ Runtime ၁၅ မိနစ်၊ အလစဉ် ကုန်ကျစရိတ် ဆယ်စုနှစ်ဆင့် Accounting ကန့်သတ်ချက်အောက်မှာ ထိန်းနိုင်တယ်။',
      'E-commerce: Custom Spark ML + Hudi Upsert + Kafka Streaming ကို EMR Transient Cluster (Task Nodes on Spot) နဲ့ နေ့စဉ် Run ပြီး Auto-terminate လုပ်တယ်။',
    ],
    architecture: {
      caption: 'Glue Serverless ETL vs EMR Transient Spark Cluster on AWS',
      mermaid: `flowchart LR
  subgraph GluePath["AWS Glue (Serverless ETL)"]
    EB[EventBridge Schedule] --> GJ[Glue Job - PySpark / G.1X workers]
    GJ -->|Bookmark + Metrics| CW[CloudWatch Logs/Metrics]
    GJ --> Silver[(S3 Silver Parquet)]
    Cat[(Glue Data Catalog)] -.-> GJ
    GJ -->|Job Bookmark| Cat
  end
  subgraph EMRPath["Amazon EMR (Transient Cluster)"]
    SF[Step Functions / Lambda] --> Master[EMR Master Node]
    Master --> Core[Core Node - Data/Compute]
    Master --> Task[Task Node - Compute on Spot]
    Core --> EMRFS[(S3 via EMRFS)]
    Task --> EMRFS
    Core -->|Auto-terminate when done| Done[Logs + SNS]
  end
  Bronze[(S3 Bronze)] --> GJ
  Bronze --> Master
  Silver --> Athena[Athena / QuickSight]`,
    },
    awsServices: [
      {
        name: 'AWS Glue',
        category: 'Data Engineering',
        what: 'Serverless ETL Orchestration + Data Integration — Glue Jobs (Spark/Python Shell/Scala), Crawlers, Data Catalog, Connections, Triggers/Workflows, Data Quality (DQDL), DataBrew, Schema Registry။',
        why: 'Serverless Spark/PySpark ကို Cluster မထိန်းရဘဲ S3/Data Catalog နဲ့ တွဲသုံးပြီး Standard ETL ကို လျင်မြန်စွာ တည်ဆောက်နိုင်ဖို့ပါ။',
        how: 'Job Definition (Script Location, Role, Worker Type, Number of Workers, Timeout, Connections, Parameters) ကို ဖန်တီးပြီး Run လုပ်တယ်။ Glue 4.0/5.0 Runtime က Spark/Python ကို Manage လုပ်ပေးတယ်။ Glue Service က Worker တွေကို Startup/Scale/Terminate လုပ်တယ်။',
        useCases: ['S3 CSV/JSON → Parquet Silver/Gold ETL', 'Crawler + Data Catalog table registration', 'JDBC/RDS/Redshift Data Load', 'Scheduled/Event-driven Batch Jobs', 'Glue Data Quality gates and Lakehouse table writes (Iceberg/Delta/Hudi)'],
        pricing: 'DPU-နာရီ အလိုက် — G.1X worker ၁ ခု = 1 DPU (~$0.44/DPU-hour, ဒေသအလိုက် ကွာ; ဥပမာ ခန့်မှန်းချက်)၊ Job Runtime ကို စက္ကန့်အလိုက် (အနည်းဆုံး ၁ မိနစ်)၊ Python Shell က `0.0625` DPU/worker (အနည်းဆုံး ၁ မိနစ်)။ Catalog/Crawler/Trigger က သီးသန့်အနည်းငယ်။',
        freeTier: 'Glue အတွက် Free Tier မရှိပါ (သို့) သီးသန့် Credit ရှိနိုင်တယ်။ Lab မှာ Data သေးသေးနဲ့ Worker ၂ ခု ၅ မိနစ် Run ရင် ဒေါ်လာ ၁ အောက်သာ ကုန်တယ် — Budget Alarm ထားပါ။',
        security: ['Job Role ကို S3 Prefix/Glue DB/CloudWatch/KMS/Connection အတွက် Least Privilege ပေးပါ', 'Connection Password ကို Secrets Manager/Glue Connection Encryption သုံးပါ', 'S3/CloudWatch Logs KMS Encryption ဖွင့်ပါ', 'VPC Connection လိုရင် Private Subnet + Security Group ကို သတ်မှတ်ပါ', 'Development Endpoint/Notebook ကို မလိုအပ်ဘဲ မဖွင့်ပါနဲ့', 'Job Run/Bookmark/Access ကို CloudTrail/CloudWatch နဲ့ Audit လုပ်ပါ'],
        handsOn: 'Glue Job (PySpark) တစ်ခုဖန်တီးပြီး S3 Bronze CSV ကို Silver Parquet (partitioned) ထုတ်၊ Job Parameters ၂ ခု၊ Worker 2×G.1X၊ Metrics/Continuous Logging ဖွင့်ကာ Run ပါ။ Bookmark ဖွင့်ပြီး ၂ ခါ Run ရင် ဒုတိယအကြိမ် Input ဘာဖြစ်လဲ စစ်ပါ။',
        whenToUse: ['Serverless Standard Spark/PySpark ETL အတွက်', 'S3/Glue Catalog/Athena တို့နဲ့ တွဲသုံးရင်', 'အခါအားလျော်စွာ Run ပြီး Ops နည်းချင်ရင်', 'Crawler/Data Quality/Bookmark လိုရင်'],
        whenNotToUse: ['Custom JAR/Library/Spark Config အပြည့်အဝလိုရင် — EMR/EMR Serverless', 'Multi-hour Large Interactive/Streaming Spark Cluster အတွက် — EMR', 'Sub-second/Real-time Processing အတွက် — Lambda/Kinesis/Flink', 'Python Shell နဲ့ ကြီးမားတဲ့ Distributed Processing လိုရင် — Spark Runtime သုံးပါ'],
        interview: [
          { question: 'Glue Job Bookmark က ဘယ်လိုအလုပ်လုပ်သလဲ?', answer: 'Job Run က နောက်ဆုံး အောင်မြင်စွာ Process လုပ်ထားတဲ့ Input (S3 Path/Table/State) ကို Bookmark မှတ်တယ်။ နောက် Run မှာ အဲဒီနောက်ပိုင်း ရောက်လာတဲ့ Data ကိုပဲ ဖတ်ပြီး Process လုပ်တာမို့ Incremental Run ဖြစ်တယ်။ Backfill/Rerun လိုရင် Bookmark ကို Reset/Disable လုပ်ရတယ်။' },
          { question: 'Glue နဲ့ EMR ဘယ်အချိန်ရွေးမလဲ?', answer: 'Standard S3/Catalog/JDBC ETL ကို Ops နည်းအောင် Serverless Run ချင်ရင် Glue။ Spark Config/Custom Library/JAR, Spot/Core/Task Cluster, Streaming/ML/Long-running Job, Iceberg/Hudi Custom Setup လိုရင် EMR/EMR Serverless။' },
          { question: 'Glue Worker Type နဲ့ Number of Workers ကို ဘယ်လိုရွေးမလဲ?', answer: 'Data Size/Job Runtime နဲ့ CPU/Memory Needs ကြည့်ပြီး ရွေးတယ်။ Memory-heavy Join/Window ဆိုရင် G.1X/G.2X နဲ့ Worker ပိုထားတယ်။ Worker နည်းလွန်းရင် Spill/OOM, များလွန်းရင် DPU ကုန်တယ်။ Glue Auto Scaling ဖွင့်ပြီး Metric (CPU/Heap/Spill) ကြည့်ကာ Benchmark လုပ်ပါ။' },
        ],
        equivalents: { azure: 'Azure Data Factory + Azure Synapse Spark', gcp: 'Cloud Data Fusion / Dataproc Serverless' },
      },
      {
        name: 'Amazon EMR',
        category: 'Data Engineering',
        what: 'Managed Hadoop/Spark/Big Data Platform — EMR on EC2 (Master/Core/Task Nodes), EMR Serverless, EMR on EKS။ Spark, Hadoop, Hive, Presto, Flink, HBase, Iceberg/Hudi/Delta Support။',
        why: 'Large-scale/customized Spark Workload ကို Cluster Configuration အပြည့်အဝထိန်းချုပ်ပြီး Spot/Transient Pattern နဲ့ Cost သက်သာအောင် Run နိုင်ဖို့ပါ။',
        how: 'Cluster ကို Console/CLI/Step Functions/Terraform နဲ့ ဖန်တီးပြီး Applications (Spark/Hive) ကို Install တယ်။ Steps (Spark Submit/Command) ကို Submit လုပ်တယ်။ S3 (EMRFS) ကို Storage အဖြစ်သုံးပြီး Job ပြီးရင် Auto-terminate လုပ်တယ်။',
        useCases: ['Large-scale PySpark/Spark SQL Batch ETL', 'Spark Streaming + Kafka/Hudi/Iceberg Pipelines', 'Interactive/Notebook Analytics via EMR Studio', 'Legacy Hadoop/Hive/Presto Workloads', 'ML/Feature Engineering with Custom Libraries'],
        pricing: 'Instance (Master/Core/Task) နာရီအလိုက် — EC2 On-Demand/Spot စျေးနှုန်းအပေါ် မူတည်ပြီး EMR Service Charge ထပ်ကျတယ် (ဥပမာ ~25% ခန့် On-Demand; Spot က သက်သာ; ဒေသ/Instance အလိုက်ကွာ)။ EMR Serverless က vCPU-နာရီ + GB-နာရီ။ Storage/Data Transfer သီးသန့်။',
        freeTier: 'EMR Instance အတွက် Free Tier မရှိ (EC2 Free Tier ကို EMR မှာ သုံးလို့မရပါ)။ Instance ကြီးတွေ နာရီချီ ဖွင့်ထားရင် ဒေါ်လာများစွာ ကုန်နိုင်တာမို့ Auto-terminate + Budget Alarm မဖြစ်မနေ ထားပါ။',
        security: ['Cluster ကို Private Subnet + VPC Endpoint/PrivateLink နဲ့ ထားပါ', 'Security Configuration မှာ At-rest (S3/KMS) နဲ့ In-transit Encryption ဖွင့်ပါ', 'EMRFS Encryption/Consistent View ကို စစ်ပါ', 'IAM EC2 Instance Profile/Service Role ကို Least Privilege ပေးပါ', 'Kerberos/IAM Runtime Roles for S3 Access ကို စဉ်းစားပါ', 'Cluster/Step Log ကို S3/CloudWatch ပို့ပြီး CloudTrail နဲ့ Audit လုပ်ပါ'],
        handsOn: 'EMR Serverless Application တစ်ခု (Spark) ဖန်တီးပြီး Job Run ကို Submit ပါ။ ပြီးရင် EMR on EC2 Cluster (1 Master + 2 Core, transient) တစ်ခုနဲ့ Step တစ်ခု Run ကာ Auto-terminate လုပ်ပါ။ S3/CloudWatch Log ကို စစ်ပါ။',
        whenToUse: ['Custom Spark/Hadoop Config လိုရင်', 'Long-running/Streaming/Multi-tenant Cluster လိုရင်', 'Spot Task Nodes နဲ့ စျေးသက်သာစွာ Large Batch လိုရင်', 'EMR Studio Interactive Analytics/ML အတွက်'],
        whenNotToUse: ['Ops နည်းတဲ့ Simple ETL အတွက် — Glue က ပိုလွယ်ပြီး သက်သာနိုင်တယ်', 'Cluster ကို မစီမံချင်ဘဲ EMR Config ပဲလိုရင် — EMR Serverless သုံးပါ', 'သေးငယ်တဲ့ Ad-hoc Query အတွက် — Athena/Glue', 'မလိုဘဲ ၂၄ နာရီ ဖွင့်ထားတဲ့ Cluster အတွက် — ငွေအလွန်ကုန်တယ်'],
        interview: [
          { question: 'EMR Core Node နဲ့ Task Node ကွာခြားချက်က?', answer: 'Core Node က Compute + (HDFS Storage သုံးရင်) Data ကို သိမ်းတယ်၊ ဖျက်ရင် Data ထိခိုက်နိုင်တယ်။ Task Node က Compute ပဲ လုပ်တာမို့ လိုသလောက် ထပ်/ဖျက်၊ Spot နဲ့ သက်သာစွာ Scale လုပ်နိုင်ပြီး ပျက်သွားလည်း Data မထိခိုက်ဘူး။' },
          { question: 'EMR Transient Cluster ဆိုတာ ဘာလဲ?', answer: 'Job တစ်ခု/Workflow တစ်ခုအတွက်ပဲ Cluster ကို ဖန်တီးပြီး Step ပြီးဆုံးတာနဲ့ Auto-terminate လုပ်တဲ့ Pattern ပါ။ နာရီအလိုက် ငွေကုန်တာကို လျှော့ချပြီး Startup Delay ကို လက်ခံနိုင်တဲ့ Batch Workload အတွက် သင့်တော်တယ်။' },
          { question: 'EMR Cluster ကုန်ကျစရိတ်ကို ဘယ်လိုလျှော့မလဲ?', answer: 'Transient Cluster + Auto-terminate၊ Task Nodes ကို Spot၊ EMR Managed Scaling/Instance Fleets၊ မလိုတဲ့ Applications မဖွင့်၊ S3 ကို EMRFS Storage သုံးပြီး HDFS မလိုအောင်၊ Log Rotation/Lifecycle၊ Tag နဲ့ Cost Allocation စစ်ပါ။' },
        ],
        equivalents: { azure: 'Azure HDInsight / Synapse Spark Pools', gcp: 'Dataproc (Clusters & Serverless)' },
      },
    ],
    code: [
      {
        title: 'AWS Glue PySpark Job — JSON Logging, Parameters နှင့် Job Bookmark ဖြင့် Run',
        language: 'python',
        code: `import sys
import logging
from awsglue.utils import getResolvedOptions
from awsglue.context import GlueContext
from awsglue.job import Job
from pyspark.context import SparkContext
from pyspark.sql import functions as F

args = getResolvedOptions(sys.argv, ["JOB_NAME", "RAW_PATH", "SILVER_PATH"])
logging.basicConfig(level=logging.INFO)
log = logging.getLogger("orders-etl")

sc = SparkContext()
glue_context = GlueContext(sc)
spark = glue_context.spark_session
job = Job(glue_context)
job.init(args["JOB_NAME"], args)

spark.conf.set("spark.sql.sources.partitionOverwriteMode", "dynamic")

raw = spark.read.option("header", True).csv(args["RAW_PATH"])
clean = (
    raw.withColumn("amount", F.col("amount").cast("double"))
    .withColumn("status", F.lower(F.trim("status")))
    .withColumn("order_date", F.to_date("ordered_at"))
    .filter(F.col("order_id").isNotNull() & (F.col("amount") >= 0))
    .dropDuplicates(["order_id"])
)

log.info("raw_count=%s clean_count=%s", raw.count(), clean.count())
(
    clean.write.mode("overwrite")
    .partitionBy("order_date")
    .parquet(args["SILVER_PATH"])
)
job.commit()`,
        note: 'Job Parameters `--RAW_PATH`, `--SILVER_PATH`; `--enable-metrics`, `--enable-continuous-cloudwatch-log=true`, `--enable-job-insights=true` ကို Job Definition မှာ သတ်မှတ်ပါ။ `mode("overwrite")` ကို Dynamic Partition Overwrite နဲ့ သုံးပါ။',
      },
      {
        title: 'Glue Job ဖန်တီး/Run ခြင်းနှင့် EMR Serverless Spark Job (CLI)',
        language: 'bash',
        code: `# ---- Glue Job ----
aws glue create-job --name orders-bronze-to-silver \\
  --role arn:aws:iam::111122223333:role/CloudPathGlueRole \\
  --command Name=glueetl,ScriptLocation=s3://bank-lake-scripts/glue/orders_etl.py,PythonVersion=3 \\
  --glue-version "4.0" --worker-type G.1X --number-of-workers 4 --timeout 60 \\
  --default-arguments '{
    "--RAW_PATH":"s3://bank-lake-raw/orders/",
    "--SILVER_PATH":"s3://bank-lake-silver/orders/",
    "--enable-metrics":"true",
    "--enable-continuous-cloudwatch-log":"true",
    "--enable-job-insights":"true",
    "--job-bookmark-option":"job-bookmark-enable"
  }'

RUN_ID=$(aws glue start-job-run --job-name orders-bronze-to-silver --query JobRunId --output text)
aws glue get-job-run --job-name orders-bronze-to-silver --run-id "$RUN_ID" \\
  --query "JobRun.[JobRunState,ExecutionTime,DPUSeconds]" --output table

# Cleanup
aws glue delete-job --job-name orders-bronze-to-silver

# ---- EMR Serverless ----
aws emr-serverless create-application --name cloudpath-spark \\
  --type SPARK --release-label emr-7.2.0 \\
  --maximum-capacity '{"cpu":"16 vCPU","memory":"64 GB","disk":"200 GB"}'

aws emr-serverless start-job-run \\
  --application-id 00f1abcd2efgh3i --execution-role-arn arn:aws:iam::111122223333:role/CloudPathEMRServerlessRole \\
  --job-driver '{
    "sparkSubmit": {
      "entryPoint": "s3://bank-lake-scripts/spark/orders_clean.py",
      "entryPointArguments": ["s3://bank-lake-raw/orders/", "s3://bank-lake-silver/orders/"],
      "sparkSubmitParameters": "--conf spark.executor.cores=4 --conf spark.executor.memory=8g --conf spark.dynamicAllocation.enabled=true"
    }
  }'`,
        note: 'EMR Serverless Application/Job Run ကို Lab ပြီးရင် `stop-application`/`delete-application` လုပ်ပါ (မလုပ်ရင် Capacity က စောင့်နေပြီး ကုန်ကျစရိတ် ရှိနိုင်တယ်)။',
      },
    ],
    comparison: {
      title: 'Glue Job, EMR, EMR Serverless နှင့် Athena for Spark',
      rows: [
        { aspect: 'Ops Effort', fullstack: 'Glue: အလွန်နည်း (Serverless)။', dataEngineering: 'EMR on EC2: အများ (Cluster စီမံ); EMR Serverless: နည်း; Athena Spark: နည်း။' },
        { aspect: 'Control', fullstack: 'Glue: Runtime/Worker Limit; Spark Config ကန့်သတ်။', dataEngineering: 'EMR: Spark Config/Library/JAR အပြည့်အဝ။' },
        { aspect: 'Cost Model', fullstack: 'Glue: DPU-နာရီ (စက္ကန့်အလိုက်)။', dataEngineering: 'EMR: Instance-နာရီ + EMR Charge; Serverless: vCPU/GB-နာရီ။' },
        { aspect: 'Startup', fullstack: 'Glue: ~၁ မိနစ်။', dataEngineering: 'EMR on EC2: ၅–၁၀ မိနစ်; Serverless: ၁–၂ မိနစ်။' },
        { aspect: 'Best For', fullstack: 'Standard S3/Catalog ETL, Scheduled Jobs။', dataEngineering: 'Custom/Streaming/ML/Interactive, Large-Scale Tuning။' },
      ],
    },
    prerequisites: ['Phase 07 Lesson 3–4 (PySpark, Tuning)', 'Phase 06 Lesson 2, 4, 8 (IAM, VPC, Glue Catalog)', 'Phase 03 Python'],
    mistakes: [
      'EMR Cluster ကို Auto-terminate မဖွင့်ဘဲ ထားတာ — ညအိပ်ရင်း ဒေါ်လာရာချီ ကုန်တယ်။',
      'Glue Job Role မှာ `s3:*`/`AdministratorAccess` ပေးတာ — Least Privilege မဖြစ်ဘူး။',
      'Worker အရေအတွက်ကို Data Size မတွက်ဘဲ အလွန်များအောင် ထားတာ — DPU Cost များပြီး Startup/Spill မကောင်းဘူး။',
      'Glue Job ကို Driver Memory (`--conf spark.driver.memory`) မသတ်မှတ်ဘဲ `collect()` ခေါ်တာ — Driver OOM ဖြစ်တယ်။',
      'Bookmark ဖွင့်ထားတာကို မသိဘဲ Backfill Run လုပ်ရင် Data အဟောင်း မပြန် Process တာ — Bookmark Reset လိုတယ်။',
    ],
    exercises: [
      'Glue Job တစ်ခုကို Job Parameters ၂ ခုနဲ့ ဖန်တီးပြီး Run ပါ။',
      'Job Bookmark ဖွင့်ပြီး ၂ ခါ Run ရင် Row Count ကွာခြားချက်ကို စစ်ပါ။',
      'EMR Serverless Application တစ်ခုဖန်တီးပြီး Spark Job တစ်ခု Submit ပါ။',
      'Glue Job ရဲ့ DPUSeconds/ExecutionTime ကို `get-job-run` နဲ့ ထုတ်ပြီး Cost ခန့်မှန်းပါ။',
      'Glue vs EMR Serverless ကို သင့် Project အတွက် ရွေးချယ်ပြီး အကြောင်းရင်း ၃ ခု ရေးပါ။',
    ],
    quiz: [
      { question: 'Custom Spark Config/Library နဲ့ Streaming Job ကို Long-running Run ချင်ရင် ဘယ်ဟာ သင့်တော်ဆုံးလဲ?', options: ['Glue Python Shell', 'Amazon EMR', 'Athena', 'CloudTrail'], answer: 1, explanation: 'Amazon EMR က Spark Config/Library အပြည့်အဝနဲ့ Long-running/Streaming/ML Cluster ကို ပံ့ပိုးပေးပါတယ်။' },
      { question: 'Glue Job Bookmark ရဲ့ အလုပ်က?', options: ['Error Log သိမ်း', 'Process လုပ်ထားတဲ့ Data ကို မှတ်ထားပြီး Incremental Run ကူညီ', 'S3 Bucket ဖန်တီး', 'Spark UI ဖွင့်'], answer: 1, explanation: 'Bookmark က နောက်ဆုံး Process လုပ်ထားတဲ့ State ကို မှတ်ထားတာမို့ နောက် Run မှာ အသစ်ရောက်လာတဲ့ Data ကိုပဲ Process လုပ်ပါတယ်။' },
      { question: 'EMR Cluster မှာ Spot Instance နဲ့ စျေးသက်သာအောင် ထားသင့်တဲ့ Node အမျိုးအစားက?', options: ['Master Node', 'Core Node', 'Task Node', 'NameNode'], answer: 2, explanation: 'Task Node က Data မသိမ်းဘဲ Compute ပဲလုပ်တာမို့ Spot ပျက်သွားလည်း HDFS Data မထိခိုက်ဘဲ စျေးသက်သာစွာ Scale လုပ်နိုင်ပါတယ်။' },
    ],
    miniProject: {
      title: 'Glue vs EMR Serverless Benchmark',
      brief: 'တူညီတဲ့ PySpark Orders ETL ကို Glue Job နဲ့ EMR Serverless Application ၂ မျိုးနဲ့ Run ပြီး Runtime/DPU Cost/Setup Effort ကို နှိုင်းယှဉ်ပါ။',
      deliverables: ['Glue Job script + create/run commands', 'EMR Serverless job run commands', 'Benchmark table (time + cost)', 'Architecture diagram', 'Recommendation + cleanup checklist'],
    },
    resourceIds: ['glue-docs', 'glue-samples', 'glue-pyspark-docs', 'aws-glue', 'spark-tuning', 'aws-cli-docs', 'aws-pricing-calculator'],
    completion: ['Glue Job ကို Parameter/Bookmark/Worker နဲ့ Run နိုင်ရမယ်။', 'EMR/EMR Serverless ကို ဖန်တီး/ဖျက်နိုင်ရမယ်။', 'Glue vs EMR ရွေးချယ်နိုင်ရမယ်။'],
    tags: ['aws', 'glue', 'emr', 'spark', 'serverless', 'managed-spark'],
  },
];
