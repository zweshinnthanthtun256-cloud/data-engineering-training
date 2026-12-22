import type { LessonSeed } from '@/types/content';

export const phase07LessonsA: LessonSeed[] = [
  {
    title: 'Big Data အခြေခံ — 5 Vs, Distributed Computing, Hadoop, HDFS နှင့် MapReduce',
    titleEn: 'Big Data Foundations: 5 Vs, Distributed Computing, Hadoop, HDFS & MapReduce',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '80 minutes',
    summary:
      'Big Data ဆိုတာ ဘာလဲ၊ 5 Vs၊ Single Machine ရဲ့ ကန့်သတ်ချက်၊ Distributed Computing ရဲ့ အခြေခံသဘောတရား၊ Hadoop/HDFS/YARN/MapReduce နဲ့ Data Lake သမိုင်းကြောင်းကို လေ့လာပါမယ်။',
    topics: ['Big Data and the 5 Vs', 'Limits of single-machine processing', 'Distributed computing fundamentals', 'Hadoop ecosystem', 'HDFS architecture', 'MapReduce model', 'YARN resource management', 'Modern Hadoop vs object storage'],
    objectives: [
      'Big Data ကို Volume, Velocity, Variety, Veracity, Value နဲ့ ရှင်းပြနိုင်မယ်။',
      'Single Machine Processing ရဲ့ ကန့်သတ်ချက်နဲ့ Distributed Processing ရဲ့ အကျိုးကို ရှင်းပြနိုင်မယ်။',
      'HDFS NameNode/DataNode/Block/Replication ကို နားလည်မယ်။',
      'MapReduce ရဲ့ Map → Shuffle → Reduce အဆင့်တွေကို ရှင်းပြနိုင်မယ်။',
      'Hadoop/YARN နဲ့ Modern Cloud Data Lake (S3 + Spark/Athena) ကွာခြားချက်ကို နှိုင်းယှဉ်နိုင်မယ်။',
    ],
    myanmar: [
      'Big Data ဆိုတာ သာမန် Tool တစ်ခုနဲ့ ကိုင်တွယ်လို့မရတဲ့ ပမာဏ/အမြန်နှုန်း/မတူကွဲပြားမှု ကြီးတဲ့ Data ကို ဆိုလိုတယ်။ 5 Vs က — Volume (ပမာဏ — TB/PB), Velocity (ရောက်လာတဲ့ အမြန်နှုန်း — Batch vs Real-time), Variety (ပုံစံ — Table, JSON, Log, Image, Clickstream), Veracity (တိကျမှု/ညစ်ပတ်မှု — Missing, Duplicate, Late Data), Value (လုပ်ငန်းအတွက် တကယ့်တန်ဖိုး)။ Data က ကြီးလာတာနဲ့ တစ်လုံးတည်းသော Server ပေါ်မှာ RAM/Disk/CPU ကို တိုးရတာ စျေးကြီးပြီး အကန့်အသတ်ရှိတယ် (Vertical Scaling)။ Distributed Computing က အလုပ်ကို အပိုင်းလေးတွေခွဲပြီး ကွန်ပျူတာများစွာပေါ်မှာ တစ်ပြိုင်နက် Run စေတယ် (Horizontal Scaling) — ဒါပေမယ့် Data Shuffle, Network, Failure Handling, Skew စတဲ့ စိန်ခေါ်မှုအသစ်တွေ ရောက်လာတယ်။',
      'Hadoop က 2006 လောက်မှာ Google ရဲ့ GFS/MapReduce Paper ကို အကောင်အထည်ဖော်ထားတဲ့ Open-source ပါ။ HDFS (Hadoop Distributed File System) က File ကို Block (Default 128MB) ခွဲပြီး DataNode တွေပေါ်မှာ Replication Factor 3 နဲ့ သိမ်းတယ်။ NameNode က “ဘယ် Block ဘယ်မှာရှိလဲ” ဆိုတဲ့ Metadata ကို ထိန်းတယ် (Single Point of Failure ဖြစ်နိုင်လို့ HA NameNode/JournalNode သုံးတယ်)။ YARN (Yet Another Resource Negotiator) က Cluster ရဲ့ CPU/Memory ကို Application တွေကြား ခွဲဝေတဲ့ Resource Manager ပါ။',
      'MapReduce က Data ကို Map (Filter/Project/Key-Value ထုတ်) → Shuffle & Sort (Key အလိုက် Group) → Reduce (Aggregate) ဆိုပြီး အဆင့်သုံးဆင့်နဲ့ Process တယ်။ ဥပမာ Word Count — Map က စာလုံးတိုင်းအတွက် `(word, 1)` ထုတ်၊ Shuffle က Key အလိုက် စုပြီး Reduce က Count ပေါင်း။ MapReduce က Disk ကို အများကြီးသုံးတာမို့ နှေးတယ် — ဒါကြောင့် Spark က Data ကို Memory ထဲမှာ ထိန်းပြီး DAG နဲ့ Run လုပ်ကာ MapReduce ထက် အဆ ၁၀–၁၀၀ ပိုမြန်တယ်။ ယနေ့တွေမှာ Hadoop Cluster ကို On-prem Data Lake အဖြစ် တွေ့ရနိုင်သေးပေမယ့် Cloud မှာ HDFS အစား S3 ကို Storage အဖြစ်သုံးပြီး Spark/Athena/Trino နဲ့ Compute လုပ်တဲ့ Decoupled Architecture က ပိုအသုံးများတယ်။',
    ],
    definition:
      'Big data refers to datasets whose volume, velocity, variety, veracity and value exceed the practical capacity of single-machine tools, requiring distributed storage and parallel computation across commodity nodes. Hadoop provides HDFS (block-based, replicated distributed storage with a NameNode managing metadata), YARN (cluster resource management) and the MapReduce programming model (map, shuffle/sort, reduce over key-value pairs). Modern cloud architectures decouple storage (e.g., Amazon S3) from elastic compute (Spark, Athena, Trino), replacing HDFS replication with object storage durability.',
    why: [
      'PySpark/Glue/EMR သုံးတဲ့အခါ Shuffle, Partition, Executor, Task စတဲ့ စကားလုံးတွေက Distributed Computing အခြေခံက လာတာမို့ နားမလည်ရင် Tuning လုပ်လို့မရဘူး။',
      'Data ပမာဏနဲ့ Workload အလိုက် Batch/Distributed vs Single-node (pandas/DB) ကို ရွေးချယ်နိုင်ဖို့ပါ။',
      'Interview မှာ HDFS vs S3, MapReduce vs Spark, Hadoop vs Data Lake မေးလေ့ရှိတယ်။',
    ],
    how: [
      'Data Size ကို အကဲဖြတ်ပါ — RAM ထဲ ဝင်လား (pandas/DuckDB)၊ DB လား (SQL/Postgres)၊ Distributed လိုလား (Spark)။',
      'Distributed Processing ရဲ့ Cost (Shuffle/Network/Serialization) ကို နားလည်ထားပါ။',
      'S3 Data Lake မှာ Bronze/Silver/Gold Layer နဲ့ Partition Folder ဖွဲ့ပါ။',
      'Spark/Athena/Glue Job ကို S3 Data ပေါ်မှာ Run ပြီး MapReduce-style Aggregation ကို နှိုင်းယှဉ်ပါ။',
      'HDFS/YARN Architecture ကို On-prem Diagram နဲ့ ရှင်းပြနိုင်အောင် လေ့လာပါ။',
      'Cloud မှာ Storage/Compute Decoupling ရဲ့ အကျိုး (သီးသန့် Scale, ကုန်ကျစရိတ်) ကို နှိုင်းယှဉ်ပါ။',
    ],
    realWorld: [
      'Bank Card Transactions သန်း ၅၀/ရက် ကို Single MySQL Server မှာ Aggregate လုပ်ရင် နာရီချီကြာနိုင်တယ်။ S3 + Spark/Athena မှာတော့ Partition/Columnar ဖြင့် မိနစ်ပိုင်းအတွင်း Query ရနိုင်တယ်။',
      'Telecom Call Detail Records (CDR) PB Scale ကို On-prem Hadoop HDFS Cluster နဲ့ သိမ်းထားပြီး Spark Job တွေနဲ့ Batch Process လုပ်တယ်။',
    ],
    architecture: {
      caption: 'Hadoop (HDFS + YARN + MapReduce) နှင့် Cloud Decoupled (S3 + Spark) နှိုင်းယှဉ်ချက်',
      mermaid: `flowchart LR
  subgraph Hadoop["Classic Hadoop Cluster"]
    NN[NameNode - Metadata] --> DN1[DataNode 1 / Block Replicas]
    NN --> DN2[DataNode 2 / Block Replicas]
    NN --> DN3[DataNode 3 / Block Replicas]
    RM[YARN ResourceManager] --> NM1[NodeManager + Container]
    RM --> NM2[NodeManager + Container]
    MR[MapReduce Job: Map -> Shuffle -> Reduce] --> RM
  end
  subgraph Cloud["Cloud Decoupled Architecture"]
    S3[(Amazon S3 - durable object storage)] --> Spark[Spark on EMR / Glue]
    S3 --> Athena[Athena / Trino]
    Spark --> S3
  end`,
    },
    comparison: {
      title: 'HDFS + Hadoop နှင့် S3 + Spark (Cloud Lake)',
      rows: [
        { aspect: 'Storage', fullstack: 'Server Disk ကို RAID နဲ့ သိမ်း။', dataEngineering: 'HDFS: DataNode Block Replication 3x (Server လိုတယ်)။' },
        { aspect: 'Cloud', fullstack: '—', dataEngineering: 'S3: Serverless, 11 nines durability, သလောက်ပေး။' },
        { aspect: 'Compute', fullstack: 'App Server ပေါ် Cron Job။', dataEngineering: 'Hadoop: YARN Cluster ကို ထိန်း။ Cloud: EMR/Glue/Athena ကို လိုသလောက် Run။' },
        { aspect: 'Failure', fullstack: 'Server ပျက်ရင် Job ရပ်။', dataEngineering: 'Node/Task Fail ကို Spark/YARN က Retry/Recompute လုပ်။' },
        { aspect: 'Cost Model', fullstack: 'Server ဝယ်/ငှား (အမြဲ)။', dataEngineering: 'On-prem: Cluster အမြဲ။ Cloud: Storage + သုံးသလောက် Compute။' },
      ],
    },
    prerequisites: ['Phase 02 Linux/CLI', 'Phase 03 Python basics', 'Phase 05 Data Lake & Parquet concepts'],
    mistakes: [
      'Data နည်းနည်းလေးအတွက် Spark Cluster ဖွင့်တာ — pandas/DuckDB က ပိုမြန်ပြီး သက်သာတယ်။',
      'HDFS NameNode ကို HA မလုပ်ဘဲ Single Point of Failure ထားတာ။',
      'MapReduce ကို Real-time Streaming အတွက် သုံးဖို့ စဉ်းစားတာ — Batch Model ပါ။',
      'Cloud မှာ Hadoop Cluster ကို အမြဲဖွင့်ထားတာ — မလိုအပ်တဲ့ Compute/Storage Cost များတယ်။',
    ],
    exercises: [
      '5 Vs နဲ့ သင့်လုပ်ငန်း Data တစ်ခုကို ခွဲခြမ်းရေးပါ။',
      'HDFS Block 128MB, File 1GB ကို DataNode 3 ခုမှာ ဘယ်လို သိမ်းမလဲ Diagram ဆွဲပါ။',
      'Word Count ကို Map/Shuffle/Reduce အဆင့်နဲ့ လက်နဲ့ တွက်ပါ။',
      'Hadoop vs S3+Spark ကို အချက် ၅ ချက်နဲ့ နှိုင်းယှဉ်ဇယား ရေးပါ။',
    ],
    quiz: [
      { question: 'HDFS မှာ File ကို ဘယ်လိုသိမ်းသလဲ?', options: ['တစ်ခုတည်းသော Disk ပေါ် အကုန်ထည့်', 'Block ခွဲပြီး DataNode များပေါ် Replicate လုပ်', 'RAM ထဲမှာပဲ သိမ်း', 'Database Table အဖြစ် သိမ်း'], answer: 1, explanation: 'HDFS က File ကို Block (128MB) ခွဲပြီး DataNode များပေါ်မှာ Replication Factor (default 3) နဲ့ သိမ်းပါတယ်။' },
      { question: 'MapReduce ရဲ့ အလယ်အဆင့်က?', options: ['Shuffle & Sort', 'Commit', 'Merge Join', 'Checkpoint'], answer: 0, explanation: 'Map ပြီးရင် Key အလိုက် Group/Sort လုပ်တဲ့ Shuffle & Sort ကို ဖြတ်ပြီးမှ Reduce ကို Run ပါတယ်။' },
      { question: 'Spark က MapReduce ထက် ပိုမြန်ရတဲ့ အဓိကအကြောင်းရင်းက?', options: ['Python သုံးလို့', 'Disk မသုံးဘဲ Memory ထဲမှာ DAG အလိုက် ထိန်းပြီး Intermediate Data ကို Disk မရေးလို့', 'Partition မလိုလို့', 'Single Machine မှာ Run လို့'], answer: 1, explanation: 'Spark က RDD/DataFrame Lineage ကို DAG အဖြစ် စီစဉ်ပြီး Intermediate Data ကို Memory ထဲမှာ ထိန်းထားနိုင်တာမို့ MapReduce ရဲ့ Disk I/O များတဲ့ အဆင့်များကို လျှော့ချနိုင်ပါတယ်။' },
    ],
    miniProject: {
      title: 'Big Data Decision Report — Batch or Distributed?',
      brief: 'ငွေရေးကြေးရေး Dataset ၃ ခု (GB/TB/PB) အတွက် Storage/Compute Architecture ကို Hadoop vs S3+Spark နှိုင်းယှဉ်ပြီး ၁ မျက်နှာ Report + Mermaid Diagram ရေးပါ။',
      deliverables: ['5 Vs analysis', 'Architecture diagrams', 'Cost/Performance comparison table', 'Recommendation with rationale'],
    },
    resourceIds: ['hadoop-docs', 'spark-docs', 'de-zoomcamp', 'awesome-data-engineering', 'aws-big-data-blog'],
    completion: ['Big Data/Distributed Computing အခြေခံကို ရှင်းပြနိုင်ရမယ်။', 'HDFS/YARN/MapReduce ကို နားလည်ရမယ်။', 'Hadoop နဲ့ Cloud Lake ကွာခြားချက် နှိုင်းယှဉ်နိုင်ရမယ်။'],
    tags: ['big-data', 'hadoop', 'hdfs', 'mapreduce', 'distributed'],
  },
  {
    title: 'Apache Spark Architecture — Driver, Executors, Jobs, Stages, Tasks နှင့် Lazy Evaluation',
    titleEn: 'Apache Spark Architecture: Driver, Executors, Jobs, Stages, Tasks & Lazy Evaluation',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Spark ရဲ့ Driver/Executor/Cluster Manager၊ Job → Stage → Task၊ Narrow vs Wide Transformation၊ Shuffle၊ DAG Scheduler၊ Lazy Evaluation၊ RDD vs DataFrame vs Dataset နဲ့ Execution Model ကို လေ့လာပါမယ်။',
    topics: ['Spark architecture', 'Driver, executors and cluster managers', 'RDD, DataFrame and Dataset', 'Lazy evaluation and DAGs', 'Jobs, stages and tasks', 'Narrow vs wide transformations', 'Shuffle and partitioning', 'Deployment modes (local, YARN, K8s, standalone)'],
    objectives: [
      'Driver, Executor, Cluster Manager, Application, Job, Stage, Task ကို ရှင်းပြနိုင်မယ်။',
      'Transformation နဲ့ Action ကွာခြားချက်နဲ့ Lazy Evaluation ကို နားလည်မယ်။',
      'Narrow နဲ့ Wide Transformation ကို ခွဲခြားပြီး Stage ဘယ်လိုကွဲလဲ ပြောနိုင်မယ်။',
      'Shuffle ဘာကြောင့် ဖြစ်ပြီး ဘာကြောင့် စျေးကြီးလဲ ရှင်းပြနိုင်မယ်။',
      'RDD vs DataFrame vs Dataset ကို ရွေးချယ်နိုင်မယ်။',
    ],
    myanmar: [
      'Spark Application တစ်ခုမှာ Driver Program တစ်ခု (ယေဘုယျအားဖြင့် SparkSession/`spark-submit` ကို စတင်တဲ့ နေရာ) နဲ့ Executor များစွာ ပါဝင်တယ်။ Driver က သင့် Code ကို Run ပြီး DAG ကို ဆောက်ကာ Job/Stage/Task တွေကို စီစဉ်တယ်။ Cluster Manager (YARN, Kubernetes, Standalone, EMR/Glue Managed) က Executor များအတွက် CPU Core/Memory ကို ခွဲပေးတယ်။ Executor တစ်ခုချင်းစီက Task တွေကို Thread အနေနဲ့ Run ပြီး Cache/Shuffle Data ကို Memory/Disk မှာ သိမ်းတယ်။ Cluster Mode မှာ Driver က Cluster Node ပေါ်မှာ Run ပြီး Client Mode မှာ သင့် Machine/Submit Host ပေါ်မှာ Run တယ်။',
      'Spark Code မှာ Transformation (`select`, `filter`, `withColumn`, `groupBy`, `join`) က Lazy ဖြစ်တယ် — ခေါ်တာနဲ့ Data ကို Process မလုပ်ဘဲ Plan/Lineage ကိုပဲ မှတ်ထားတယ်။ Action (`count`, `show`, `collect`, `write`, `toPandas`) ခေါ်တဲ့အခါမှ Spark က Transformation အားလုံးကို ပေါင်းပြီး Optimized Physical Plan (Catalyst + AQE) ဆောက်ကာ Job တစ်ခုအဖြစ် Run တယ်။ Job ကို Shuffle Boundary (ဥပမာ `groupBy`, `join`, `repartition`, `distinct`, `orderBy`) တွေမှာ Stage တွေအဖြစ် ခွဲတယ်။ Stage တစ်ခုထဲက Partition တစ်ခုချင်းစီအတွက် အလုပ်တစ်ခုကို Task လို့ခေါ်တယ်။ ဒါကြောင့် Task အရေအတွက် ≈ Stage တွေရဲ့ Partition အရေအတွက် စုစုပေါင်းပါ။',
      'Narrow Transformation (`filter`, `select`, `map`, `withColumn`, `explode`) က Partition တစ်ခုက Data ကို Partition တစ်ခုတည်းမှာ Parent Data နဲ့ လုပ်တာမို့ Shuffle မလိုဘဲ Stage တစ်ခုတည်းမှာ Pipeline လုပ်နိုင်တယ်။ Wide Transformation (`groupBy().agg`, `join` on different keys, `repartition`, `distinct`, `orderBy`) က Partition များစွာကနေ Data ကို စုစည်းရတာမို့ Shuffle (Network + Disk Serialization/Sort) ဖြစ်တယ် — Shuffle က Spark ရဲ့ အဖိုးကြီးဆုံး Operation ပါ။ RDD (Low-level, Schema မရှိ, Java/Python Object)၊ DataFrame (Named Column + Catalyst Optimizer + Tungsten, PySpark မှာ အသုံးအများဆုံး)၊ Dataset (JVM-only Typed API — PySpark မှာ မရ)။ PySpark မှာ DataFrame ကို အဓိကသုံးပြီး RDD ကို လိုအပ်တဲ့ Low-level Control အတွက်ပဲ သုံးပါ။',
    ],
    definition:
      'Apache Spark is a distributed in-memory data processing engine. An application consists of a driver that builds a logical plan from lazy transformations, and executors that run tasks in parallel across partitions. When an action is invoked, the DAG scheduler splits the job into stages at shuffle boundaries created by wide transformations (groupBy, joins on different keys, repartition, distinct, orderBy), and each stage into tasks per partition. Narrow transformations pipeline within a partition; Catalyst and Adaptive Query Execution optimize DataFrames, which are the recommended API alongside low-level RDDs and JVM-only Datasets.',
    why: [
      'PySpark Code ရဲ့ ဘယ်လို Line က Shuffle ဖြစ်စေလဲ သိရင် Job နှေးတာကို ရှာပြီး ပြင်နိုင်တယ်။',
      'Executor Memory/Core/Partition အရေအတွက် ကို Workload အလိုက် သတ်မှတ်နိုင်ဖို့ Architecture ကို နားလည်ထားရမယ်။',
      'Interview မှာ “Spark Job ဘယ်လို Run လဲ?” “Stage ဘယ်လိုခွဲလဲ?” မေးလေ့ရှိတယ်။',
    ],
    how: [
      'Transformation တွေကို ရေးပြီး Action တစ်ခုနဲ့ Run ပါ။',
      '`.explain(True)` ဖြင့် Parsed/Analyzed/Optimized/Physical Plan ကို ကြည့်ပါ။',
      'Spark UI (Stages/Tasks/Shuffle Read/Write/Spill) မှာ Stage ဘယ်လိုခွဲထားလဲ စစ်ပါ။',
      '`groupBy`/`join`/`repartition` ကို Shuffle Operation အဖြစ် မှတ်ပြီး အရေအတွက်/Data ပမာဏ လျှော့ပါ။',
      'Filter/Aggregate ကို Join ရှေ့မှာ ထားပါ။',
      'Executor Core/Partition အရေအတွက်ကို Data Size (128MB–256MB/Partition ခန့်) နဲ့ ချိန်ပါ။',
      'Cache/Persist ကို Action များစွာ ပြန်သုံးတဲ့ DataFrame ပေါ်မှာပဲ သုံးပါ။',
    ],
    realWorld: [
      'Spark UI မှာ Stage တစ်ခုက Shuffle Read 200GB၊ Task အများစု ၁ နာရီကျော် — `repartition`/Skew Join/Small Files စတာတွေကို ရှာပြီး ပြင်ရတယ်။',
      'Glue Job မှာ Worker ၁၀ ခုထား၊ Data 10GB ကို `coalesce(8)` လုပ်ပြီး Parquet ထုတ်ရင် 2 မိနစ်အောက်သာ ကြာတယ်။',
    ],
    architecture: {
      caption: 'Spark Application — Driver → Stage/Task → Executors — Shuffle Boundary',
      mermaid: `flowchart TB
  subgraph Driver["Driver Program"]
    S[SparkSession / User Code] --> DAG[DAG Scheduler]
    DAG --> TS[Task Scheduler]
    S --> CAT[Catalyst Optimizer + AQE]
  end
  CM[Cluster Manager - YARN / K8s / Glue] -->|allocates| E1[Executor 1 - CPU/Memory]
  CM --> E2[Executor 2 - CPU/Memory]
  TS -->|Task Set| E1
  TS -->|Task Set| E2
  subgraph Job["Job = DAG of Stages (split at shuffle)"]
    ST1[Stage 1: read + filter + partial map - narrow] -->|Shuffle Write/Read| ST2[Stage 2: groupBy/join + aggregate - wide]
    ST2 --> ST3[Stage 3: write Parquet - narrow]
  end
  DAG -.-> Job
  E1 <-->|Shuffle files| E2
  S3[(S3 Source)] --> ST1
  ST3 --> Out[(S3 Output)]`,
    },
    comparison: {
      title: 'RDD, DataFrame နှင့် Dataset (PySpark)',
      rows: [
        { aspect: 'Abstraction', fullstack: 'Low-level Distributed Collection။', dataEngineering: 'DataFrame: Named Columns + Schema, Catalyst Optimizer။' },
        { aspect: 'Performance', fullstack: 'RDD: Serialization Overhead များ, Optimizer မရ။', dataEngineering: 'DataFrame: Tungsten Off-heap + Codegen + AQE မြန်။' },
        { aspect: 'PySpark', fullstack: 'RDD: Python Function Pickle လုပ်ရ။', dataEngineering: 'DataFrame: Pandas UDF/Arrow နဲ့ မြန်အောင် လုပ်နိုင်။' },
        { aspect: 'When', fullstack: '—', dataEngineering: 'Custom Low-level Logic လိုရင် RDD၊ ETL 90% DataFrame သုံးပါ။' },
      ],
    },
    prerequisites: ['Phase 07 Lesson 1 (Distributed Computing)', 'Phase 03 Python functions/comprehensions', 'Phase 04 SQL group by/join'],
    mistakes: [
      'Transformation ပြီးတိုင်း `count()`/`show()` ခေါ်တာ — Lineage ပြတ်ပြီး Recompute/Shuffle များတယ်။',
      'DataFrame ကို Action မရှိဘဲ Loop ထဲမှာ ထပ်ခါတလဲလဲ Define လုပ်တာ — Action ခေါ်တိုင်း Lineage အစမှ ပြန် Run တယ်။',
      '`collect()`/`toPandas()` ကို Data ကြီးပေါ် ခေါ်တာ — Driver OOM ဖြစ်တယ်။',
      'Shuffle ကို ဂရုမစိုက်ဘဲ `repartition`/`orderBy` ကို ထပ်ခါတလဲလဲ ခေါ်တာ — Stage အရေအတွက်/Shuffle Data အလွန်များတယ်။',
    ],
    exercises: [
      'Transformation ၁၀ ခုစာရေးပြီး Narrow/Wide ခွဲပါ။',
      '`groupBy` ပါတဲ့ PySpark Code တစ်ခုကို `.explain(True)` လုပ်ပြီး Stage အရေအတွက် ခန့်မှန်းပါ။',
      'Spark UI မှာ Shuffle Read Size အကြီးဆုံး Stage ကို ရှာပါ။',
      'RDD နဲ့ DataFrame နဲ့ တူညီတဲ့ Word Count ရေးပြီး Code နှိုင်းယှဉ်ပါ။',
    ],
    quiz: [
      { question: 'Spark မှာ Data ကို တကယ် Process စေတဲ့ Operation က?', options: ['filter', 'select', 'write', 'withColumn'], answer: 2, explanation: 'filter/select/withColumn က Lazy Transformation တွေပါ။ `write`/`count`/`show` စတဲ့ Action ခေါ်မှမှ Job Run ပါတယ်။' },
      { question: 'Wide Transformation တစ်ခု ဖြစ်တာက?', options: ['filter', 'select', 'groupBy().agg()', 'withColumn'], answer: 2, explanation: '`groupBy` က Partition များစွာကနေ Data ကို စုရတာမို့ Shuffle ဖြစ်ပြီး Stage အသစ် ခွဲတယ်။' },
      { question: 'Spark Stage ကို ဘယ်အချက်က ခွဲသလဲ?', options: ['Action အရေအတွက်', 'Shuffle Boundary', 'Executor အရေအတွက်', 'File Format'], answer: 1, explanation: 'Shuffle လုပ်ရတဲ့ Wide Transformation နေရာမှာ Stage အသစ် ခွဲပါတယ်။' },
    ],
    miniProject: {
      title: 'Spark DAG Explorer Notebook',
      brief: 'Sales CSV ကို PySpark DataFrame နဲ့ ဖတ်ပြီး filter → join → groupBy → orderBy → write Parquet လုပ်ကာ Spark UI/`explain` မှ Stage, Task, Shuffle Size ကို မှတ်တမ်းတင်ပါ။',
      deliverables: ['Notebook + dataset', 'Annotated `.explain(True)` output', 'Spark UI stage screenshot/notes', 'Before/after coalesce or broadcast comparison'],
    },
    resourceIds: ['spark-docs', 'pyspark-docs', 'spark-quickstart', 'spark-tuning', 'de-zoomcamp'],
    completion: ['Spark Architecture/Job/Stage/Task ကို ရှင်းပြနိုင်ရမယ်။', 'Narrow/Wide/Shuffle ကို ခွဲခြားနိုင်ရမယ်။', '`.explain()`/Spark UI ကို ဖတ်နိုင်ရမယ်။'],
    tags: ['spark', 'architecture', 'shuffle', 'pyspark', 'dag'],
  },
  {
    title: 'PySpark DataFrames နှင့် Spark SQL — Transformations, Aggregations, Joins, Windows နှင့် UDF',
    titleEn: 'PySpark DataFrames & Spark SQL: Transformations, Aggregations, Joins, Windows and UDFs',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '100 minutes',
    summary:
      'PySpark DataFrame/SQL ကို သုံးပြီး Schema, Ingestion, Cleaning, Joins/Shuffles, Aggregations, Window Functions, Built-in Functions နဲ့ UDF ရးနည်းကို လက်တွေ့ လေ့လာပါမယ်။',
    topics: ['SparkSession and DataFrame API', 'Schemas and ingestion', 'Column expressions and built-in functions', 'Missing values and cleaning', 'Joins and broadcast', 'Aggregations and window functions', 'Spark SQL and temporary views', 'UDFs and Pandas UDFs'],
    objectives: [
      'PySpark DataFrame ကို Read/Write (CSV/JSON/Parquet) လုပ်နိုင်မယ်။',
      'Explicit Schema သတ်မှတ်ပြီး Type Cast/Clean/Deduplicate လုပ်နိုင်မယ်။',
      'Left/Semi/Anti Join နဲ့ Broadcast Join ကို သုံးနိုင်မယ်။',
      'Window Function (row_number, lag, sum over) ကို ရေးနိုင်မယ်။',
      'Built-in Function ကို ဦးစားပေးပြီး UDF ကို လိုအပ်မှပဲ သုံးတတ်မယ်။',
    ],
    myanmar: [
      'PySpark မှာ Entry Point က `SparkSession.builder.appName(...).getOrCreate()` ပါ။ DataFrame က Row နဲ့ Named Column ရှိတဲ့ Distributed Table ဖြစ်ပြီး `spark.read.csv/json/parquet(...)` နဲ့ ဖတ်တယ်။ Production မှာ `inferSchema` က File တစ်ခုလုံးကို Scan ဖတ်ပြီး Type မှားနိုင်တာမို့ Explicit `StructType` Schema ပေးတာ ပိုကောင်းတယ်။ Column ကို `col("amount")`, `F.col("amount")`, `df["amount"]` နဲ့ ခေါ်ပြီး `withColumn`, `select`, `filter`/`where`, `drop`, `withColumnRenamed`, `cast`, `coalesce`/`fillna`/`dropna`, `when/otherwise` တွေနဲ့ Clean လုပ်တယ်။ Function တွေက `pyspark.sql.functions` (F) ထဲမှာ — `to_date`, `to_timestamp`, `trim`, `lower`, `regexp_replace`, `split`, `explode`, `round`, `sum`, `count`, `countDistinct`, `avg`, `date_trunc`, `date_format`။',
      'Join မှာ `inner`, `left`, `left_anti` (Left မှာ မရှိတဲ့ Row), `left_semi` (Left မှာ ရှိတဲ့ Row ပဲ Column မပါ), `cross` စတာတွေ ရှိတယ်။ Join Key တူရင် Sort-Merge Join ဖြစ်ပြီး Shuffle လုပ်တယ်။ Table ငယ် (Default Broadcast Threshold ~10MB) ကို Join ရင် `F.broadcast(small_df)` နဲ့ Broadcast Hash Join လုပ်ပြီး Large Table Shuffle ကို ရှောင်နိုင်တယ်။ Join ပြီးရင် Row ပွားသွားနိုင်တာမို့ Join မလုပ်ခင် Key Uniqueness/Null Key ကို စစ်ပါ။ Aggregation က `df.groupBy("status").agg(F.count("*").alias("cnt"), F.sum("amount").alias("revenue"))` ပုံစံပါ။ Window Function က `Window.partitionBy("customer_id").orderBy("order_date")` နဲ့ `F.row_number()/F.rank()/F.lag()/F.sum(...).over(w)` ကို သုံးပြီး Top-N per Group၊ Running Total၊ Previous Value ကို ရေးတယ်။',
      'Spark SQL ကို `df.createOrReplaceTempView("orders")` ပြီး `spark.sql("SELECT ...")` နဲ့ သုံးနိုင်တယ် — SQL ကို ကျွမ်းကျင်ရင် Join/Window/CTE ကို ပိုဖတ်လွယ်တယ်။ DataFrame API နဲ့ SQL က အတူတူ Physical Plan ကို ဖြစ်စေတာမို့ ကြိုက်တာ သုံးနိုင်တယ်။ Python UDF (`@udf`) က JVM ↔ Python Serialization ကြောင့် နှေးတယ် — Built-in Function နဲ့ မရမှပဲ သုံးပြီး သုံးရင် Vectorized Pandas UDF (`@pandas_udf`) ကို စဉ်းစားပါ။ Output ကို Parquet + Partition (`partitionBy("order_date")`) နဲ့ ရေးပြီး `spark.conf.set("spark.sql.sources.partitionOverwriteMode","dynamic")` ကို သုံးကာ Partition တစ်ခုချင်း Overwrite လုပ်ပါ။',
    ],
    definition:
      'PySpark exposes Spark DataFrames and Spark SQL, a distributed, schema-aware relational API optimized by Catalyst. DataFrames support typed ingestion, column expressions and built-in functions for cleaning, joins (including broadcast, semi and anti joins), aggregations and window functions over partitions. Spark SQL runs standard SQL against temporary views or catalog tables and compiles to the same physical plans. Built-in functions and vectorized pandas UDFs are strongly preferred over row-wise Python UDFs for performance.',
    why: [
      'Glue/EMR/Spark ETL ရဲ့ ၉၀% က DataFrame/SQL Transformation ပါ — ဒါကို ကျွမ်းကျင်ရင် Data ပမာဏ ကြီးတဲ့ Clean/Join/Aggregate ကို ရေးနိုင်တယ်။',
      'Explicit Schema, Join မလုပ်ခင် Key စစ်တာ, Built-in Function သုံးတာက Data Quality/Performance နှစ်ခုလုံးအတွက် အရေးကြီးတယ်။',
      'Pandas/PHP/MySQL ကနေ Spark ကို ကူးတဲ့အခါ Broadcast/Semi Join/Window Function က ခေတ်မီနည်းလမ်းတွေ ဖြစ်တယ်။',
    ],
    how: [
      'Explicit Schema သတ်မှတ်ပြီး Raw CSV/JSON/Parquet ကို ဖတ်ပါ။',
      'Null/Type/Duplicate ကို စစ်ပြီး Clean Column တွေ ဖန်တီးပါ။',
      'Dimension Table ငယ်ကို `F.broadcast()` နဲ့ Join ပါ။',
      '`groupBy().agg()` နဲ့ Business Aggregate ထုတ်ပါ။',
      'Window Function နဲ့ Top-N/Dedup (`row_number() == 1`) လုပ်ပါ။',
      'Result ကို Parquet + Partition နဲ့ `mode("overwrite")`/Dynamic Partition Overwrite နဲ့ ရေးပါ။',
      'UDF မလိုအပ်အောင် Built-in Function နဲ့ အရင်စမ်းပါ။',
    ],
    realWorld: [
      'Orders CSV ကို Schema နဲ့ ဖတ် → Status Normalize → Duplicate Order ID ဖယ် → Customers Broadcast Join → Customer အလိုက် Running Total (Window) → Daily Sales Parquet။',
      'Fraud Analyst က `left_anti` Join နဲ့ မှတ်ပုံတင်မထားတဲ့ Customer ရဲ့ Transaction ကို ရှာတယ်။',
    ],
    code: [
      {
        title: 'PySpark — Schema, Clean, Broadcast Join, Window နှင့် Partitioned Write',
        language: 'python',
        code: `from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, StringType, DoubleType, TimestampType

spark = SparkSession.builder.appName("orders-silver").getOrCreate()
spark.conf.set("spark.sql.sources.partitionOverwriteMode", "dynamic")

orders_schema = StructType([
    StructField("order_id", StringType()),
    StructField("customer_id", StringType()),
    StructField("status", StringType()),
    StructField("amount", StringType()),
    StructField("ordered_at", StringType()),
])
customers_schema = StructType([
    StructField("customer_id", StringType()),
    StructField("city", StringType()),
    StructField("segment", StringType()),
])

orders = (
    spark.read.option("header", True).schema(orders_schema)
    .csv("s3://bank-lake-raw/orders/ingest_date=2026-01-10/")
)
customers = spark.read.option("header", True).schema(customers_schema).csv("s3://bank-lake-raw/customers/")

clean_orders = (
    orders
    .withColumn("status", F.lower(F.trim("status")))
    .withColumn("amount", F.col("amount").cast(DoubleType()))
    .withColumn("ordered_at", F.to_timestamp("ordered_at"))
    .withColumn("order_date", F.to_date("ordered_at"))
    .filter(F.col("order_id").isNotNull() & F.col("customer_id").isNotNull())
    .filter((F.col("amount") >= 0) & F.col("status").isin("paid", "pending", "cancelled"))
    .dropDuplicates(["order_id"])
)

w = Window.partitionBy("customer_id").orderBy(F.col("ordered_at").desc())
cleaned = (
    clean_orders
    .withColumn("rn", F.row_number().over(w))
    .withColumn("running_total", F.sum("amount").over(
        Window.partitionBy("customer_id").orderBy("ordered_at").rowsBetween(Window.unboundedPreceding, Window.currentRow)
    ))
    .filter(F.col("rn") == 1)
)

enriched = cleaned.join(F.broadcast(customers), on="customer_id", how="left")

daily = (
    enriched.groupBy("order_date", "segment")
    .agg(
        F.count("*").alias("orders"),
        F.sum("amount").alias("revenue"),
        F.countDistinct("customer_id").alias("active_customers"),
    )
)

(
    enriched.write.mode("overwrite").partitionBy("order_date")
    .parquet("s3://bank-lake-silver/orders/")
)
(
    daily.write.mode("overwrite").partitionBy("order_date")
    .parquet("s3://bank-lake-gold/daily_segment_sales/")
)

final = spark.read.parquet("s3://bank-lake-gold/daily_segment_sales/")\nfinal.createOrReplaceTempView("daily_sales")\nspark.sql("SELECT order_date, sum(revenue) AS revenue FROM daily_sales GROUP BY order_date ORDER BY order_date").show(20, False)`,
        note: 'Output Parquet ကို `spark.read.parquet(...)` နဲ့ ပြန်ဖတ်ပြီး Temp View ဖန်တီးကာ Spark SQL Query လုပ်နိုင်တယ်။',
      },
    ],
    comparison: {
      title: 'Pandas/MySQL နှင့် PySpark DataFrame',
      rows: [
        { aspect: 'Data Size', fullstack: 'Pandas: RAM ထဲသာ (GB အနည်းငယ်)။', dataEngineering: 'Spark: TB/PB, Cluster ပေါ် Distributed။' },
        { aspect: 'Join', fullstack: 'pandas `merge`, MySQL `LEFT JOIN` (Index)။', dataEngineering: 'Sort-Merge/Broadcast/Semi/Anti Join (Shuffle ကို သတိထား)။' },
        { aspect: 'Missing/Dedup', fullstack: '`fillna`, `drop_duplicates`။', dataEngineering: '`fillna/coalesce`, `dropDuplicates(subset)` + Window `row_number`။' },
        { aspect: 'Execution', fullstack: 'Eager (ခေါ်တာနဲ့ Run)။', dataEngineering: 'Lazy + Catalyst Optimizer + AQE။' },
      ],
    },
    prerequisites: ['Phase 07 Lesson 2 (Spark Architecture)', 'Phase 03 Python/pandas basics', 'Phase 04 SQL joins & window functions'],
    mistakes: [
      '`inferSchema=True` ကို Production မှာသုံးတာ — ငွေပမာဏ/String Date မှား Type ဖြစ်နိုင်တယ်။',
      'Join Key Null/မတူ Duplicate ရှိကြောင်း မစစ်ဘဲ Join လုပ်တာ — Row ပွားပြီး Revenue မှားတယ်။',
      '`orderBy`/`repartition(1)` ကို Data ကြီးပေါ် ခေါ်တာ — Single Partition ပေါ် Data အားလုံးကျပြီး OOM/နှေးတယ်။',
      '`@udf` ကို Built-in Function ရှိသေးတဲ့အခါ သုံးတာ — အဆ ၁၀–၁၀၀ နှေးနိုင်တယ်။',
      'Window `partitionBy` မပါဘဲ `row_number` သုံးတာ — Data တစ်ခုလုံးကို Single Partition ပေါ် Sort လုပ်ရတယ်။',
    ],
    exercises: [
      'Explicit Schema နဲ့ CSV ဖတ်ပြီး Clean DataFrame ဖန်တီးပါ။',
      '`left_anti` Join နဲ့ Orphan Record ရှာပါ။',
      'Window Function နဲ့ Customer အလိုက် Latest Order ကို ရှာပါ။',
      'Daily Aggregate ကို Parquet + Partitioned ရေးပြီး Athena/Spark SQL နဲ့ ပြန်ဖတ်ပါ။',
    ],
    quiz: [
      { question: 'Table ငယ်တစ်ခုနဲ့ Join လုပ်တဲ့အခါ Shuffle ကို လျှော့ချဖို့ အကောင်းဆုံးက?', options: ['`repartition(1)`', '`F.broadcast(small_df)`', '`cache()`', '`toPandas()`'], answer: 1, explanation: 'Broadcast Join က Table ငယ်ကို Executor တိုင်းဆီ Copy ပို့ပြီး Large Table ကို Shuffle မလုပ်ဘဲ Local Join လုပ်ပါတယ်။' },
      { question: 'Duplicate Order ID ကို ဖယ်ဖို့ အကောင်းဆုံးနည်းက?', options: ['`dropDuplicates(["order_id"])`', '`fillna`', '`distinct()` Column အားလုံးပေါ်', '`orderBy`'], answer: 0, explanation: '`dropDuplicates(subset)` က Key သတ်မှတ်ပြီး Deduplicate လုပ်ပေးပါတယ်။ `distinct()` က Column အားလုံးတူမှ ဖယ်တာမို့ Duplicate Order ID မဖယ်နိုင်ပါဘူး။' },
      { question: 'PySpark မှာ UDF ကို ဘယ်လိုသုံးသင့်လဲ?', options: ['နေရာတိုင်းမှာ UDF သုံး', 'Built-in Function နဲ့ မရမှပဲ သုံးပြီး လိုရင် Pandas UDF စဉ်းစား', 'UDF က Built-in ထက်မြန်တယ်', 'UDF သုံးရင် Catalyst Optimizer ပိုကောင်းတယ်'], answer: 1, explanation: 'Row-wise Python UDF က Serialization Overhead ကြောင့် နှေးတာမို့ Built-in Function ကို ဦးစားပေးပြီး လိုအပ်မှ Vectorized Pandas UDF သုံးပါတယ်။' },
    ],
    miniProject: {
      title: 'PySpark Orders Silver Layer',
      brief: 'Raw Orders/Customers CSV ကနေ Clean/Dedup/Broadcast Join/Window Aggregate လုပ်ပြီး Partitioned Parquet Silver + Gold Table ကို PySpark နဲ့ ထုတ်ပါ။',
      deliverables: ['PySpark script', 'Sample raw + output Parquet layout', 'Data quality counts (raw vs clean vs output)', 'Run log + explain output'],
    },
    resourceIds: ['pyspark-docs', 'spark-docs', 'spark-tuning', 'glue-pyspark-docs', 'de-zoomcamp'],
    completion: ['PySpark DataFrame Read/Write/Clean လုပ်နိုင်ရမယ်။', 'Join/Window/Aggregate ရေးနိုင်ရမယ်။', 'UDF ကို မလိုအပ်ဘဲ မသုံးတတ်ရမယ်။'],
    tags: ['pyspark', 'dataframe', 'sparksql', 'window', 'joins'],
  },
];
