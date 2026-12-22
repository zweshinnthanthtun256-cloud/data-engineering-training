import type { LessonSeed } from '@/types/content';

export const phase01Lessons: LessonSeed[] = [
  {
    title: 'Data ဆိုတာ ဘာလဲ၊ Structured, Semi-structured နှင့် Unstructured Data',
    titleEn: 'What is Data? Structured, Semi-structured & Unstructured Data',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '60–75 minutes',
    summary:
      'Data ရဲ့ အဓိပ္ပာယ်၊ အမျိုးအစား သုံးမျိုးနဲ့ အမျိုးအစားတစ်ခုချင်းစီအတွက် သင့်တော်တဲ့ Storage နဲ့ Processing နည်းလမ်းတွေကို လေ့လာပါမယ်။',
    topics: ['What is Data?', 'Structured vs Unstructured Data', 'Semi-structured Data', 'Choosing a storage system'],
    objectives: [
      'Data ဆိုတာ ဘာလဲ၊ Information နဲ့ ဘယ်လိုကွာလဲ ရှင်းပြနိုင်မယ်။',
      'Structured, semi-structured, unstructured data ကို ဥပမာနဲ့ ခွဲခြားနိုင်မယ်။',
      'Data အမျိုးအစားအလိုက် သင့်တော်တဲ့ Storage နဲ့ Query နည်းလမ်းကို ရွေးချယ်နိုင်မယ်။',
    ],
    myanmar: [
      'Data ဆိုတာ အကြမ်းဖျင်းအားဖြင့် အချက်အလက် (facts) တွေပါ။ ဥပမာ — customer တစ်ယောက်ရဲ့ အမည်၊ order တစ်ခုရဲ့ ပမာဏ၊ server log ထဲက error message၊ ဓာတ်ပုံတစ်ပုံ။ Data ကို စီမံခန့်ခွဲပြီး အဓိပ္ပာယ်ဖော်လိုက်တဲ့အခါ Information ဖြစ်လာပါတယ်။ "ဒီလမှာ order ၁၂၀၀ ခု ရှိတယ်" ဆိုတာ data ကနေ ထွက်လာတဲ့ information ပါ။ Data Engineer ရဲ့ အလုပ်က ဒီ data တွေကို ယုံကြည်စိတ်ချရအောင် စုဆောင်း၊ သန့်ရှင်းပြီး အသုံးပြုလို့ရတဲ့ ပုံစံအထိ ပို့ဆောင်ပေးတာပါ။',
      'Structured data က Row နဲ့ Column ရှိတဲ့ Table ပုံစံပါ။ Schema သတ်မှတ်ထားပြီးသား ဖြစ်လို့ SQL နဲ့ တိကျစွာ Query လုပ်နိုင်ပါတယ်။ ဥပမာ — MySQL ထဲက orders table၊ PostgreSQL ထဲက payments table။ Semi-structured data က Table မဟုတ်ပေမယ့် key/value သို့မဟုတ် tag နဲ့ အဆင်ပြေတဲ့ ဖွဲ့စည်းပုံ ရှိပါတယ်။ ဥပမာ — REST API က ပြန်လာတဲ့ JSON၊ application log၊ Parquet file။ Unstructured data ကတော့ ကြိုတင်သတ်မှတ်ထားတဲ့ Model မရှိတဲ့ data ပါ — ဓာတ်ပုံ၊ ဗီဒီယို၊ အသံဖိုင်၊ PDF၊ အခမဲ့စာသား။',
      'ဒီခွဲခြားမှုက အရေးကြီးတာက Storage နဲ့ Tool ရွေးချယ်မှုကို တိုက်ရိုက် သက်ရောက်လို့ပါ။ Structured data ကို RDBMS ထဲ ထည့်ပြီး SQL နဲ့ ချက်ချင်း Query လုပ်နိုင်ပါတယ်။ JSON တွေကို S3 လို Object Storage ထဲ ထည့်ပြီး Athena/Spark နဲ့ Query လုပ်တာ ပိုသင့်တော်ပါတယ်။ ဓာတ်ပုံတွေကို S3 ထဲ ထည့်ပြီး metadata (owner, date, category) ကို သီးသန့် Table မှာ သိမ်းထားရပါတယ်။ Data Engineer တစ်ယောက်အနေနဲ့ "ဒီ data ကို ဘယ်လို သိမ်းမလဲ၊ ဘယ်လို query လုပ်မလဲ" ဆိုတာကို အမျိုးအစားကနေ စဉ်းစားတတ်ရပါတယ်။',
    ],
    definition:
      'Data is a collection of raw facts, observations or records — numbers, text, events, images, audio or logs — that can be stored, processed and analysed to produce information. Structured data follows a fixed schema of tables, rows and columns. Semi-structured data carries organisational metadata such as keys, tags or a self-describing format (JSON, XML, Parquet) without a rigid table schema. Unstructured data has no predefined data model (images, video, audio, free text, PDFs).',
    why: [
      'Data အမျိုးအစားကို မသိဘဲ Storage ရွေးရင် နောက်ပိုင်း Query နှေးတာ၊ ကုန်ကျစရိတ်များတာ၊ Schema ပြောင်းရခက်တာတွေ ဖြစ်လာပါတယ်။',
      'JSON ကို SQL Table ထဲ အတင်းထည့်တာနဲ့ Parquet ကို Row Store ထဲ ထည့်တာဟာ Performance နဲ့ Cost နှစ်ခုလုံးကို ထိခိုက်စေပါတယ်။',
      'Interview မှာ structured vs unstructured data ကို ဥပမာနဲ့ ရှင်းပြနိုင်ခြင်းက Data Modeling နဲ့ Architecture မေးခွန်းတွေအတွက် အခြေခံဖြစ်ပါတယ်။',
    ],
    how: [
      'Data ကို Source ကနေ စုဆောင်းပါ — transaction database, REST API, log file, event stream, file upload။',
      'ဖွဲ့စည်းပုံကို ဆုံးဖြတ်ပါ — schema ရှိလား (structured)၊ key-value/tag ရှိလား (semi)၊ လုံးဝ free-form လား (unstructured)။',
      'သင့်တော်တဲ့ သိမ်းဆည်းမှု ရွေးပါ — RDBMS (structured), object storage + JSON/Parquet (semi), object storage + metadata index (unstructured)။',
      'Query လုပ်ပုံကို ရွေးပါ — SQL, DataFrame API, full-text search သို့မဟုတ် vector search။',
      'Data ကို Analytics Warehouse သို့မဟုတ် Lakehouse ထဲ ပို့ပြီး အသုံးပြုသူတွေအတွက် အဆင်သင့်ဖြစ်အောင် ပြင်ပါ။',
    ],
    realWorld: [
      'E-commerce: MySQL ထဲမှာ orders/customers (structured)၊ S3 ထဲမှာ clickstream JSON (semi-structured)၊ S3 ထဲမှာ product ဓာတ်ပုံတွေ (unstructured)။',
      'Banking: Core banking tables (structured)၊ mobile app event log (semi-structured)၊ KYC PDF နဲ့ ဓာတ်ပုံ (unstructured)။',
    ],
    architecture: {
      caption: 'Data အမျိုးအစားအလိုက် Storage နှင့် Query လမ်းကြောင်း',
      mermaid: `flowchart LR
  A[Transaction DB] -->|structured| B[(PostgreSQL)]
  C[REST API / Logs] -->|semi-structured JSON| D[(S3 + JSON/Parquet)]
  E[Images / PDFs / Audio] -->|unstructured| F[(S3 Object Storage)]
  B --> G[Analytics / Warehouse]
  D --> G
  F --> H[Search / AI Index]`,
    },
    code: [
      {
        title: 'Data အမျိုးအစား သုံးမျိုးကို Python နဲ့ ကိုယ်တိုင်ကိုယ်ကျ ကြည့်ခြင်း',
        language: 'python',
        code: `import json

order_row = {"order_id": 1001, "amount": 25000, "currency": "MMK"}   # structured
click_event = json.dumps({"user_id": 7, "event": "add_to_cart", "ts": "2026-01-10T08:00:00Z"})  # semi-structured
kyc_document = b"%PDF-1.7 ...binary content..."  # unstructured

print(type(order_row), order_row["amount"])
print(click_event)          # stored as JSON text or Parquet in a data lake
print(len(kyc_document))    # stored as an object in S3, indexed by metadata`,
        note: 'Python မှာ data အမျိုးအစားတိုင်းကို object အဖြစ် ကိုင်တွယ်နိုင်ပေမယ့် Storage နဲ့ Query လုပ်နည်းက data အမျိုးအစားပေါ်မှာ မူတည်ပါတယ်။',
      },
    ],
    comparison: {
      title: 'Full-Stack App နှင့် Data Platform မှာ Data ကို ကြည့်ပုံ',
      rows: [
        { aspect: 'Data ရင်းမြစ်', fullstack: 'အသုံးပြုသူ Form/Transaction Data (structured) ကို CRUD လုပ်တာ။', dataEngineering: 'Transaction, log, event, file, API အားလုံးကို စုစည်းတာ။' },
        { aspect: 'Schema', fullstack: 'Laravel Migration နဲ့ Table ကို ကြိုသတ်မှတ်တယ်။', dataEngineering: 'Source Schema ကို လိုက်လျောညီထွေ ပြောင်းပြီး Analytics Schema ကို သီးသန့် ဒီဇိုင်းဆွဲတယ်။' },
        { aspect: 'အဓိကမေးခွန်း', fullstack: '"ဒီ request ကို ဘယ်လို response ပြန်မလဲ?"', dataEngineering: '"ဒီ data ကို ဘယ်လိုယုံကြည်စိတ်ချရအောင် သိမ်းပြီး ဘယ်သူတွေ ဘယ်လို သုံးနိုင်မလဲ?"' },
      ],
    },
    prerequisites: ['Programming အတွေ့အကြုံ (PHP/JS ဖြစ်လည်း ရပါတယ်)', 'MySQL/PostgreSQL ကို အခြေခံသိထားခြင်း'],
    mistakes: [
      'Data ဆိုတာ စာသားနဲ့ နံပါတ်တွေပဲ ထင်တာ — log, text, event, image တွေလည်း data ဖြစ်ပါတယ်။',
      'JSON ကို အတင်းရှိပြီးသား Table ထဲ text column အဖြစ် ထည့်ပြီး နောက်ပိုင်း query မလုပ်နိုင်တာ။',
      'Unstructured data ကို သိမ်းပြီး metadata (owner, date, source, category) မှတ်မထားတာ။',
    ],
    exercises: [
      'သင်လုပ်ဖူးတဲ့ Web App တစ်ခုကို ရွေးပြီး data အားလုံးကို structured / semi-structured / unstructured ခွဲပြီး Table တစ်ခု ရေးပါ။',
      'Food Delivery App တစ်ခုအတွက် Orders, Restaurant Menu, Chat, Driver Location, Food Photo တွေကို ဘယ် storage မှာ သိမ်းမလဲ ဆုံးဖြတ်ပါ။',
      'JSON object တစ်ခုကို Python dict အဖြစ် ဖတ်ပြီး key တွေကို print လုပ်ပါ။',
    ],
    quiz: [
      {
        question: 'အောက်ပါထဲက ဘယ်ဟာက Semi-structured data ဖြစ်ပါသလဲ?',
        options: ['MySQL orders table', 'JSON API response', 'PDF scan ဓာတ်ပုံ', 'MP3 အသံဖိုင်'],
        answer: 1,
        explanation: 'JSON မှာ key-value ဖွဲ့စည်းပုံ ရှိပေမယ့် table schema မလိုအပ်တဲ့အတွက် semi-structured ဖြစ်ပါတယ်။',
      },
      {
        question: 'Unstructured data ကို သိမ်းတဲ့အခါ ဘာကို မဖြစ်မနေ မှတ်ထားသင့်ပါသလဲ?',
        options: ['Row အရေအတွက်ပဲ', 'Metadata (owner, date, source, category)', 'Column data type တွေပဲ', 'Foreign key တွေပဲ'],
        answer: 1,
        explanation: 'ဓာတ်ပုံ/PDF တွေကို object storage မှာ သိမ်းပြီး metadata ကို သီးသန့် မှတ်ထားမှ ရှာဖွေနိုင်မှာပါ။',
      },
    ],
    miniProject: {
      title: 'Data Inventory တစ်ခု ဖန်တီးခြင်း',
      brief: 'သင်လုပ်ဖူးတဲ့ project တစ်ခုရဲ့ data အားလုံးကို စာရင်းပြုစုပြီး အမျိုးအစား၊ ရင်းမြစ်၊ ပမာဏနဲ့ သင့်တော်တဲ့ storage ကို ဆုံးဖြတ်ပါ။',
      deliverables: ['Data asset အနည်းဆုံး ၈ ခုပါတဲ့ Table (name, type, source, estimated size, store)', 'Data flow diagram (Mermaid)', 'ရွေးချယ်မှုတစ်ခုချင်းစီအတွက် အကြောင်းပြချက် အတိုချုပ်'],
    },
    resourceIds: ['de-zoomcamp', 'de-wiki', 'mermaid-docs'],
    completion: ['Structured / Semi-structured / Unstructured ကို ဥပမာနဲ့ ရှင်းပြနိုင်ရမယ်။', 'Data Inventory မှာ storage ရွေးချယ်မှုတိုင်းအတွက် အကြောင်းပြချက် ပေးနိုင်ရမယ်။', 'Quiz နှစ်ခုလုံးကို မှန်အောင် ဖြေနိုင်ရမယ်။'],
    tags: ['data', 'structured', 'unstructured', 'json', 'foundations'],
  },
  {
    title: 'OLTP vs OLAP နှင့် Data Engineering ရဲ့ တာဝန်များ',
    titleEn: 'OLTP vs OLAP, Data Engineering Roles & Career Boundaries',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '75 minutes',
    summary:
      'Application Database (OLTP) နဲ့ Analytics System (OLAP) ကွာခြားချက်၊ Data Engineer တစ်ယောက်ရဲ့ တာဝန်နဲ့ Data Analyst, Data Scientist, Backend Engineer တို့နဲ့ ဘယ်လိုကွာလဲ လေ့လာပါမယ်။',
    topics: ['OLTP vs OLAP', 'What is Data Engineering?', 'What is a Data Engineer?', 'Data Engineer vs Data Analyst vs Data Scientist', 'Data Engineering vs Backend Engineering'],
    objectives: [
      'OLTP နဲ့ OLAP ရဲ့ Design ကွာခြားချက်နဲ့ အသုံးချမှုကို ရှင်းပြနိုင်မယ်။',
      'Data Engineer တစ်ယောက်ရဲ့ နေ့စဉ်တာဝန်တွေကို ဖော်ပြနိုင်မယ်။',
      'Data Engineer, Data Analyst, Data Scientist, Backend Engineer တို့ရဲ့ တာဝန်တွေ ဘယ်လိုကွာလဲ ခွဲခြားနိုင်မယ်။',
      'သင့်ရဲ့ Full-Stack skill တွေထဲက ဘယ်ဟာတွေ ဆက်သုံးနိုင်လဲ ဖော်ထုတ်နိုင်မယ်။',
    ],
    myanmar: [
      'OLTP (Online Transaction Processing) ဆိုတာ နေ့စဉ် အသုံးပြုသူတွေ လုပ်တဲ့ Transaction တွေကို ချက်ချင်း Process လုပ်တဲ့ စနစ်ပါ။ ဥပမာ — order တင်တာ၊ ငွေလွှဲတာ၊ login ဝင်တာ။ OLTP မှာ တစ်ချိန်တည်း Transaction အများကြီး ဖြစ်ပေါ်ပြီး တစ်ခုချင်းစီကို မြန်မြန် ပြီးစီးဖို့ လိုပါတယ်။ ဒါကြောင့် Row-oriented storage၊ ကျဉ်းမြောင်းတဲ့ Table တွေ၊ Index တွေ၊ Transaction နဲ့ ACID ကို အလေးထားပါတယ်။',
      'OLAP (Online Analytical Processing) ကတော့ Data သန်းချီကို စုပြီး ခွဲခြမ်းစိတ်ဖြာတဲ့ စနစ်ပါ။ "ဒီသုံးလအတွင်း region အလိုက် အရောင်းပမာဏ ဘယ်လောက်လဲ" ဆိုတဲ့ မေးခွန်းတွေကို ဖြေဖို့ Columnar storage၊ Star Schema၊ Partitioning နဲ့ Parallel Processing ကို သုံးပါတယ်။ OLAP Query တွေက စက္ကန့်နဲ့ချီ ကြာနိုင်ပေမယ့် Data ပမာဏ ကြီးကြီးကို ကိုင်တွယ်နိုင်ပါတယ်။ OLTP နဲ့ OLAP ကို ရောပြီး ဒီဇိုင်းဆွဲရင် နှစ်ခုလုံး နှေးလာနိုင်တဲ့အတွက် ခွဲထားတာ ပုံမှန်ဖြစ်ပါတယ်။',
      'Data Engineer တစ်ယောက်ရဲ့ တာဝန်က ဒီ OLTP စနစ်တွေကနေ Data ကို ယူပြီး OLAP/Analytics စနစ်တွေဆီ ယုံကြည်စိတ်ချရအောင် ပို့ပေးတာပါ။ Pipeline တည်ဆောက်တာ၊ Data Quality စစ်တာ၊ Schema ဒီဇိုင်းဆွဲတာ၊ Orchestration လုပ်တာ၊ Monitoring လုပ်တာ၊ Cost ထိန်းတာ အားလုံး ပါဝင်ပါတယ်။ Backend Engineer က application ရဲ့ business logic နဲ့ API ကို တာဝန်ယူပြီး၊ Data Analyst က Data ကို နားလည်ပြီး Dashboard/Report လုပ်တယ်၊ Data Scientist က Model တည်ဆောက်တယ်။ Data Engineer က ဒီအားလုံးအတွက် အခြေခံ Data အဆောက်အအုံကို ပေးတာပါ။',
      'သင့်အနေနဲ့ Backend Developer အတွေ့အကြုံ ရှိထားတဲ့အတွက် API ဒီဇိုင်း၊ Database Query၊ Linux၊ Git၊ Docker တွေကို ဆက်သုံးနိုင်ပါတယ်။ အသစ်သင်ရမှာက Distributed Processing၊ Data Modeling for Analytics၊ Orchestration၊ Data Quality နဲ့ Cloud Data Service တွေပါ။ အစကနေ ပြန်မစရပါဘူး — သင့်ရဲ့ အတွေ့အကြုံကို Data Platform ဘက်ကို တိုးချဲ့တာပါ။',
    ],
    definition:
      'OLTP systems handle high-volume, low-latency transactional workloads (insert/update single records) and are optimized with row storage, indexes and ACID transactions. OLAP systems handle large-scale analytical queries over historical data and are optimized with columnar storage, dimensional models, partitioning and parallel execution. A Data Engineer builds and operates the pipelines, storage and quality controls that move data from operational (OLTP) systems into analytical (OLAP) systems.',
    why: [
      'OLTP နဲ့ OLAP ကို မခွဲခြားနိုင်ရင် Application Database ပေါ်မှာ Analytics Query ထည့်ပြီး Production ကို နှေးစေတာမျိုး ဖြစ်တတ်ပါတယ်။',
      'Role တစ်ခုချင်းစီရဲ့ တာဝန်ကို သိထားမှ သင်ယူရမယ့် skill ကို မှန်ကန်စွာ ရွေးချယ်နိုင်ပါတယ်။',
      'Interview မှာ "Data Engineer နဲ့ Backend Engineer ဘာကွာလဲ" ဆိုတာ အဖြစ်များတဲ့ မေးခွန်းဖြစ်ပါတယ်။',
    ],
    how: [
      'Application ရဲ့ Transaction တွေကို OLTP Database (PostgreSQL/MySQL) မှာ ထားပါ။',
      'Analytics အတွက် Data ကို Extract လုပ်ပြီး Warehouse/Lake ထဲ ကူးပါ။',
      'Analytics မေးခွန်းတွေအတွက် Star Schema နဲ့ Columnar Storage ကို သုံးပါ။',
      'Data Quality, Freshness, Lineage တွေကို စောင့်ကြည့်ပါ။',
      'Dashboard/ML လိုအပ်ချက်အလိုက် Data Mart သို့မဟုတ် Feature Table တွေ ဖန်တီးပါ။',
    ],
    realWorld: [
      'Bank: Core banking system (OLTP) မှာ ငွေလွှဲမှုတွေ ချက်ချင်း မှတ်တယ်။ ညတိုင်း/နာရီတိုင်း Data ကို Warehouse (OLAP) ထဲ ကူးပြီး Fraud Report နဲ့ Management Dashboard ထုတ်တယ်။',
      'E-commerce: Checkout (OLTP) က မြန်ဖို့လိုတယ်။ Sales by category, cohort retention (OLAP) က နေ့စဉ်/အပတ်စဉ် Run တဲ့ Query တွေပါ။',
    ],
    comparison: {
      title: 'OLTP နှင့် OLAP',
      rows: [
        { aspect: 'အဓိကအလုပ်', fullstack: 'Transaction မြန်မြန် မှတ်တမ်းတင်တာ (OLTP)။', dataEngineering: 'Data ပမာဏကြီးကို ခွဲခြမ်းစိတ်ဖြာတာ (OLAP)။' },
        { aspect: 'Storage', fullstack: 'Row-oriented (PostgreSQL/MySQL)။', dataEngineering: 'Columnar (Redshift/Snowflake/BigQuery/Parquet)။' },
        { aspect: 'Query ပုံစံ', fullstack: 'Point lookup, INSERT/UPDATE, တစ်ခုချင်း row။', dataEngineering: 'Scan, JOIN, GROUP BY, Window Function, သန်းချီ row။' },
        { aspect: 'Optimization', fullstack: 'Index, Transaction, Connection pool။', dataEngineering: 'Partition, Distribution key, Sort key, Compression, Parallelism။' },
      ],
    },
    prerequisites: ['Phase 01 Lesson 1 (data types)', 'SQL အခြေခံ (SELECT/INSERT/UPDATE)'],
    mistakes: [
      'Production OLTP Database ပေါ်မှာ Heavy Analytics Query တွေ တိုက်ရိုက် Run တာ။',
      'Data Engineer ဆိုတာ "SQL ရေးတဲ့ Backend Developer" လို့ ထင်တာ — တာဝန်က Data Platform တစ်ခုလုံးရဲ့ Reliability ပါ။',
      'Data Analyst နဲ့ Data Engineer ရဲ့ တာဝန်ကို ရောထွေးတာ။',
    ],
    exercises: [
      'သင့် Laravel project ရဲ့ Table တွေထဲက OLTP အတွက် သင့်တော်တဲ့ Table ၃ ခုနဲ့ OLAP Report အတွက် လိုအပ်တဲ့ Table ၃ ခုကို ခွဲပြပါ။',
      'Data Engineer, Data Analyst, Data Scientist တို့ရဲ့ နေ့စဉ်အလုပ်ကို စာကြောင်း ၃ ကြောင်းစီနဲ့ ရေးပါ။',
      'သင့်ရဲ့ လက်ရှိ skill ၅ ခုကို "ဆက်သုံးနိုင်" နဲ့ "အသစ်သင်ရမယ်" ဆိုပြီး ခွဲပါ။',
    ],
    quiz: [
      {
        question: 'OLAP စနစ်တွေမှာ Columnar Storage ကို ဘာကြောင့် ပိုသုံးပါသလဲ?',
        options: ['Row တစ်ခုချင်း မြန်မြန် ရေးဖို့', 'Column တစ်ခုချင်းစီကို Scan လုပ်ပြီး Aggregate လုပ်ရတာ ပိုမြန်လို့', 'Foreign key မလိုအပ်လို့', 'Transaction မလိုအပ်လို့'],
        answer: 1,
        explanation: 'Analytics Query တွေက column အနည်းငယ်ကို row သန်းချီဖြတ်ပြီး aggregate လုပ်တာဖြစ်လို့ columnar storage က ဖတ်ရတဲ့ data ပမာဏကို လျှော့ချပေးပါတယ်။',
      },
      {
        question: 'အောက်ပါထဲက ဘယ်ဟာက Data Engineer ရဲ့ အဓိကတာဝန် မဟုတ်ပါဘူး?',
        options: ['Data Pipeline တည်ဆောက်တာ', 'Data Quality စစ်ဆေးတာ', 'Dashboard ရဲ့ Business Insight ကို ရေးသားတာ', 'Pipeline Monitoring လုပ်တာ'],
        answer: 2,
        explanation: 'Business Insight ရေးသားတာက Data Analyst ရဲ့ အဓိကတာဝန်ပါ။ Data Engineer က Insight ရနိုင်အောင် Data အဆောက်အအုံကို ပေးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Role & Workload Map',
      brief: 'သင့် လက်ရှိ company (သို့) စိတ်ကူးထားတဲ့ company တစ်ခုအတွက် OLTP နဲ့ OLAP workload တွေကို ခွဲပြီး ဘယ် role က ဘာကို တာဝန်ယူမလဲ ရေးပါ။',
      deliverables: ['OLTP workload စာရင်း', 'OLAP workload စာရင်း', 'Role တစ်ခုချင်းစီရဲ့ တာဝန် (RACI ပုံစံ)'],
    },
    resourceIds: ['de-wiki', 'system-design-primer', 'de-zoomcamp'],
    completion: ['OLTP နဲ့ OLAP ကို ဥပမာနဲ့ ရှင်းပြနိုင်ရမယ်။', 'Data Engineer နဲ့ အခြား role တွေ ကွာခြားချက်ကို ရှင်းပြနိုင်ရမယ်။', 'သင့် skill transfer plan ကို စာရင်းချနိုင်ရမယ်။'],
    tags: ['oltp', 'olap', 'roles', 'career'],
  },
  {
    title: 'Data Pipeline, ETL vs ELT, Batch vs Stream နှင့် Data Lifecycle',
    titleEn: 'Data Pipelines, ETL vs ELT, Batch vs Streaming & the Data Lifecycle',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '80 minutes',
    summary:
      'Data တစ်ခုက ရင်းမြစ်ကနေ သုံးစွဲသူဆီ ဘယ်လိုစီးဆင်းလဲ၊ ETL/ELT ဘယ်ဟာကို ဘယ်အချိန်သုံးမလဲ၊ Batch နဲ့ Stream ကွာခြားချက်ကို လေ့လာပါမယ်။',
    topics: ['Data Pipeline Fundamentals', 'ETL vs ELT', 'Batch Processing vs Stream Processing', 'Data Lifecycle'],
    objectives: [
      'Data pipeline တစ်ခုရဲ့ အဆင့်တွေကို ဖော်ပြနိုင်မယ်။',
      'ETL နဲ့ ELT ကွာခြားချက်နဲ့ ရွေးချယ်မှု အခြေအနေတွေကို ရှင်းပြနိုင်မယ်။',
      'Batch နဲ့ Stream Processing ကို Latency၊ Cost၊ Complexity အလိုက် နှိုင်းယှဉ်နိုင်မယ်။',
      'Data lifecycle ရဲ့ အဆင့်တစ်ခုချင်းစီမှာ Data Engineer ရဲ့ တာဝန်ကို ဖော်ပြနိုင်မယ်။',
    ],
    myanmar: [
      'Data Pipeline ဆိုတာ Data ကို ရင်းမြစ်တစ်ခုကနေ ဦးတည်ရာတစ်ခုဆီ အလိုအလျောက် ပို့ပေးတဲ့ စနစ်ပါ။ အဆင့်တွေက — Source (Database, API, File, Event) → Ingest → Transform (clean, join, aggregate) → Validate → Store (Lake/Warehouse) → Serve (Dashboard, ML, API)။ ဒီအဆင့်တွေကို လက်ဖြင့် လုပ်ရင် မှားလွယ်၊ အချိန်ကုန်တဲ့အတွက် Pipeline နဲ့ အလိုအလျောက် လုပ်ပါတယ်။ Pipeline တစ်ခုမှာ Idempotency (တစ်ခါ Run လုပ်တာနဲ့ နှစ်ခါ Run လုပ်တာ ရလဒ်တူခြင်း)၊ Retry၊ Logging၊ Monitoring ပါဝင်ဖို့ လိုပါတယ်။',
      'ETL ဆိုတာ Extract → Transform → Load။ Data ကို ရင်းမြစ်ကနေ ယူပြီး Warehouse မထည့်ခင် Transform လုပ်တာပါ။ ဒါက On-premise Warehouse ခေတ်မှာ အသုံးများပြီး Transform အတွက် သီးသန့် Server လိုပါတယ်။ ELT ကတော့ Extract → Load → Transform။ Data ကို အရင်အတိုင်း Warehouse/Lake ထဲ ထည့်ပြီး အတွင်းမှာ SQL/Spark နဲ့ Transform လုပ်တာပါ။ Cloud Warehouse တွေ (Redshift, Snowflake, BigQuery) က Compute ကို သီးသန့် ချဲ့နိုင်တဲ့အတွက် ဒီနေ့ခေတ်မှာ ELT က ပိုအသုံးများပါတယ်။',
      'Batch Processing က Data ကို အချိန်တစ်ခုမှာ စုပြီး Process လုပ်တာပါ — ဥပမာ ညတိုင်း 2 AM မှာ မနေ့က Order တွေကို Process လုပ်တာ။ Stream Processing က Event ဖြစ်တာနဲ့ ချက်ချင်း (milliseconds–seconds) Process လုပ်တာပါ — ဥပမာ Fraud Detection၊ Live Dashboard။ Batch က ရိုးရှင်း၊ ကုန်ကျစရိတ်သက်သာပေမယ့် Latency မြင့်တယ်။ Stream က Latency နိမ့်ပေမယ့် Complexity နဲ့ Cost ပိုမြင့်တယ်။ အားလုံးကို Stream လုပ်စရာ မလိုပါဘူး — လိုအပ်ချက်နဲ့ ကိုက်ညီတဲ့ နည်းလမ်းကို ရွေးရပါတယ်။',
      'Data Lifecycle က Data မွေးဖွားတာကနေ ဖျက်ပစ်တာအထိ အဆင့်တွေပါ — Create/Capture → Store → Process → Analyze → Share → Archive → Delete။ ဒီအဆင့်တစ်ခုချင်းစီမှာ Ownership၊ Security၊ Retention နဲ့ Quality ကို စဉ်းစားရပါတယ်။ ဥပမာ Personal Data ကို ဘယ်လောက်ကြာ သိမ်းမလဲ၊ ဘယ်သူ ကြည့်ခွင့်ရှိလဲ၊ Backup ဘယ်လိုလုပ်မလဲ ဆိုတာတွေပါ။',
    ],
    definition:
      'A data pipeline is an automated series of steps that ingests data from sources, transforms it, validates it and loads it into a destination for analytics or applications. ETL transforms data before loading it into the target; ELT loads raw data first and transforms it inside the target using the warehouse/lake compute. Batch processing runs on bounded chunks of data at intervals, while stream processing handles unbounded events continuously with low latency. The data lifecycle covers creation, storage, processing, analysis, sharing, archiving and deletion.',
    why: [
      'Pipeline မရှိရင် Data ကို လက်ဖြင့် ကူးရမှာဖြစ်ပြီး မှားယွင်းမှုနဲ့ နောက်ကျမှု များလာပါတယ်။',
      'ETL/ELT ရွေးချယ်မှုက Cost၊ Latency နဲ့ Maintainability ကို တိုက်ရိုက် သက်ရောက်ပါတယ်။',
      'Batch/Stream ကို မှန်ကန်စွာ ရွေးချယ်နိုင်ခြင်းက Architecture ဒီဇိုင်းရဲ့ အဓိကအစိတ်အပိုင်းပါ။',
    ],
    how: [
      'Source နဲ့ Destination ကို သတ်မှတ်ပါ။',
      'Latency လိုအပ်ချက် စစ်ပါ — မိနစ်/နာရီ ရလည်း ရလား၊ စက္ကန့်ပိုင်း လိုအပ်လား။',
      'ETL ဒါမှမဟုတ် ELT ကို ရွေးပါ — Warehouse compute ရှိရင် ELT က ပိုရိုးရှင်းတတ်ပါတယ်။',
      'Transform logic ကို Version Control ထဲ ထည့်ပြီး Test ရေးပါ။',
      'Schedule၊ Retry၊ Alert နဲ့ Data Quality Check တွေ ထည့်ပါ။',
    ],
    realWorld: [
      'Retail: ညတိုင်း POS system ကနေ S3 ထဲ raw sales file တင်တယ်၊ Glue နဲ့ clean ပြီး Redshift ထဲ load လုပ်တယ်၊ မနက်ခင်း Dashboard မှာ မနေ့က အရောင်းကို ကြည့်တယ် (Batch ELT)။',
      'Fintech: Mobile app က transaction event တွေကို Kinesis ထဲ ပို့တယ်၊ Lambda/Spark Streaming က စက္ကန့်ပိုင်းအတွင်း Fraud Rule စစ်ပြီး Alert ပို့တယ် (Stream)။',
    ],
    architecture: {
      caption: 'ELT Pipeline နှင့် Batch/Stream နှစ်လမ်းကြောင်း',
      mermaid: `flowchart LR
  subgraph Sources
    A[(PostgreSQL OLTP)]
    B[REST APIs]
    C[App Events]
  end
  A --> D[Ingest]
  B --> D
  C --> E[Stream Ingest]
  D --> F[(Raw / Bronze)]
  E --> F
  F --> G[Transform & Validate]
  G --> H[(Silver)]
  H --> I[Aggregate / Model]
  I --> J[(Gold / Warehouse)]
  J --> K[Dashboards]
  J --> L[ML / APIs]`,
    },
    code: [
      {
        title: 'Mini ETL နမူနာ — CSV ဖတ်၊ သန့်ရှင်း၊ PostgreSQL ထဲ ထည့်',
        language: 'python',
        code: `import pandas as pd
from sqlalchemy import create_engine

engine = create_engine("postgresql+psycopg2://de_user:secret@localhost:5432/analytics")

raw = pd.read_csv("orders_2026_01.csv")
clean = (
    raw.dropna(subset=["order_id", "amount"])
       .drop_duplicates(subset=["order_id"])
       .assign(amount=lambda d: d["amount"].clip(lower=0))
)
clean.to_sql("stg_orders", engine, if_exists="replace", index=False)
print(f"loaded {len(clean)} rows")`,
        note: 'ဒါက ELT ရဲ့ အစိတ်အပိုင်းတစ်ခုပါ — raw data ကို staging table ထဲ load ပြီး နောက်မှ SQL နဲ့ transform လုပ်နိုင်ပါတယ်။',
      },
    ],
    comparison: {
      title: 'ETL နှင့် ELT',
      rows: [
        { aspect: 'Transform ဘယ်မှာလဲ', fullstack: 'Warehouse မထည့်ခင် ပြင်ပ Server မှာ။', dataEngineering: 'Warehouse/Lake ထဲ ထည့်ပြီးမှ အတွင်းမှာ။' },
        { aspect: 'သင့်တော်တဲ့အခါ', fullstack: 'On-premise၊ Compute ကန့်သတ်ချက် ရှိတဲ့အခါ။', dataEngineering: 'Cloud Warehouse၊ Compute ချဲ့နိုင်တဲ့အခါ။' },
        { aspect: 'Raw Data', fullstack: 'မူလအတိုင်း မသိမ်းထားတတ်။', dataEngineering: 'Raw/Bronze ကို မူလအတိုင်း သိမ်းထားတယ်။' },
      ],
    },
    prerequisites: ['Phase 01 Lesson 1–2', 'SQL အခြေခံ', 'Python အခြေခံ (optional for code example)'],
    mistakes: [
      'Latency မလိုအပ်ဘဲ Stream ကို ရွေးပြီး Complexity နဲ့ Cost မြှင့်တာ။',
      'Transform logic ကို Code မှာပဲ ထားပြီး Test/Version Control မလုပ်တာ။',
      'Idempotency မရှိတဲ့ Pipeline ရေးပြီး Retry လုပ်တိုင်း Data နှစ်ခါသွင်းတာ။',
    ],
    exercises: [
      'CSV file တစ်ခုကို Python နဲ့ ဖတ်၊ duplicate ဖျက်၊ null စစ်ပြီး PostgreSQL ထဲ ထည့်ပါ။',
      'Order data အတွက် Batch နဲ့ Stream နှစ်မျိုးလုံး ဘယ်လိုသုံးနိုင်မလဲ ဥပမာ ၂ ခု ရေးပါ။',
      'Data lifecycle အဆင့်တစ်ခုချင်းစီမှာ ဘယ်သူက တာဝန်ရှိလဲ ဇယားဆွဲပါ။',
    ],
    quiz: [
      {
        question: 'ELT မှာ Transform ကို ဘယ်နေရာမှာ လုပ်ပါသလဲ?',
        options: ['Source database မှာ', 'Warehouse/Lake ထဲ ထည့်ပြီးနောက် အတွင်းမှာ', 'CSV file ထဲမှာ', 'Network ပေါ်မှာ'],
        answer: 1,
        explanation: 'ELT က Extract → Load → Transform အစီအစဉ်ဖြစ်လို့ target ထဲ ထည့်ပြီးမှ အတွင်းက compute နဲ့ transform လုပ်ပါတယ်။',
      },
      {
        question: 'ညတိုင်း 2 AM မှာ မနေ့က data ကို process လုပ်တာက ဘယ်အမျိုးအစားလဲ?',
        options: ['Stream Processing', 'Batch Processing', 'Real-time Processing', 'Event-driven Processing'],
        answer: 1,
        explanation: 'အချိန်တစ်ခုမှာ data အစုတစ်ခုကို process လုပ်တဲ့အတွက် batch processing ဖြစ်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Pipeline Blueprint',
      brief: 'သင့် project တစ်ခုအတွက် Source → Transform → Destination ပါတဲ့ Pipeline တစ်ခုကို ဒီဇိုင်းဆွဲပြီး Batch ဒါမှမဟုတ် Stream ရွေးချယ်မှုကို အကြောင်းပြပါ။',
      deliverables: ['Mermaid pipeline diagram', 'ETL vs ELT ရွေးချယ်မှုနဲ့ အကြောင်းပြချက်', 'Failure/Retry scenario ၂ ခုအတွက် ဖြေရှင်းချက်'],
    },
    resourceIds: ['de-zoomcamp', 'de-wiki', 'aws-big-data-blog', 'mermaid-docs'],
    completion: ['Pipeline အဆင့်တွေကို ရှင်းပြနိုင်ရမယ်။', 'ETL/ELT နဲ့ Batch/Stream ကို ရွေးချယ်နိုင်ရမယ်။', 'Pipeline diagram တစ်ခု ရေးဆွဲနိုင်ရမယ်။'],
    tags: ['pipeline', 'etl', 'elt', 'batch', 'streaming'],
  },
  {
    title: 'Distributed Computing အခြေခံ',
    titleEn: 'Distributed Computing Fundamentals',
    level: 'Beginner',
    priority: 'Important',
    duration: '60 minutes',
    summary:
      'Computer တစ်လုံးတည်းနဲ့ မလုပ်နိုင်တဲ့ Data ပမာဏကို Cluster ပေါ်မှာ ဘယ်လို ခွဲပြီး Process လုပ်လဲ၊ အကျိုးအမြတ်နဲ့ ဆုံးရှုံးမှုတွေကို လေ့လာပါမယ်။',
    topics: ['Distributed Computing Fundamentals', 'Horizontal vs Vertical Scaling', 'Partitioning & Parallelism', 'Fault Tolerance'],
    objectives: [
      'Distributed computing ဆိုတာ ဘာလဲ၊ ဘာကြောင့် လိုအပ်လဲ ရှင်းပြနိုင်မယ်။',
      'Vertical Scaling နဲ့ Horizontal Scaling ကွာခြားချက်ကို နားလည်မယ်။',
      'Partitioning နဲ့ Parallelism က Data Processing ကို ဘယ်လိုမြန်စေလဲ ရှင်းပြနိုင်မယ်။',
      'Distributed System ရဲ့ Failure နဲ့ Trade-off တွေကို ဖော်ပြနိုင်မယ်။',
    ],
    myanmar: [
      'Distributed Computing ဆိုတာ Computer တစ်လုံးတည်းမှာ မလုပ်နိုင်တဲ့ အလုပ်ကို Computer အများကြီး (Cluster) ပေါ်မှာ အပိုင်းခွဲပြီး တစ်ပြိုင်နက် လုပ်တဲ့ နည်းပါ။ ဥပမာ 1 TB CSV ကို pandas နဲ့ ဖတ်ရင် Memory မလုံနိုင်ပါဘူး။ Spark ဆိုရင် အဲဒီ File ကို Partition တွေအဖြစ် ခွဲပြီး Machine များစွာပေါ်မှာ တစ်ပြိုင်နက် Process လုပ်နိုင်ပါတယ်။',
      'Scaling မှာ နှစ်မျိုးရှိပါတယ်။ Vertical Scaling (Scale Up) က Machine တစ်လုံးရဲ့ CPU/RAM ကို တိုးတာပါ — ရိုးရှင်းပေမယ့် ကန့်သတ်ချက် ရှိတယ်၊ ကြီးလာရင် ကုန်ကျစရိတ် အလွန်မြင့်တယ်။ Horizontal Scaling (Scale Out) က Machine အရေအတွက် တိုးတာပါ — Data ပမာဏကြီးအတွက် သင့်တော်ပြီး Fault Tolerance လည်း ပိုကောင်းတယ်။ ဒါပေမယ့် Data ကို ခွဲတာ (Partitioning)၊ ရလဒ်တွေ ပြန်ပေါင်းတာ (Shuffle)၊ Node တစ်ခု Fail ရင် ပြန်လုပ်တာ စတဲ့ ရှုပ်ထွေးမှုတွေ ပါလာပါတယ်။',
      'Distributed System ရဲ့ အခြေခံသဘောတရားက "အလုပ်ကို အပိုင်းခွဲပြီး တစ်ပြိုင်နက် လုပ်၊ ပြီးရင် ပြန်ပေါင်း" ပါ။ ဒါကြောင့် Data ကို Partition လုပ်တဲ့နည်း၊ Key အလိုက် ခွဲတဲ့နည်း၊ ရလဒ်ကို Reduce လုပ်တဲ့နည်းတွေ အရေးကြီးပါတယ်။ Network က နှေးတာ၊ Node တစ်ခု ပျက်တာ၊ Data မညီတာ စတဲ့ ပြဿနာတွေ ဖြစ်နိုင်တဲ့အတွက် Retry၊ Replication၊ Checkpoint စတဲ့ နည်းလမ်းတွေ သုံးပါတယ်။',
    ],
    definition:
      'Distributed computing is the use of multiple networked computers to solve a problem by partitioning work across nodes and combining the results. It enables horizontal scalability and fault tolerance for datasets too large for a single machine, at the cost of network overhead, coordination complexity, data shuffling and partial-failure handling.',
    why: [
      'Data ပမာဏဟာ တစ်လုံးတည်းရဲ့ Memory/Disk ထက် ကြီးလာတဲ့အခါ Distributed Processing မဖြစ်မနေ လိုအပ်ပါတယ်။',
      'Spark, Kafka, Redshift, BigQuery အားလုံးရဲ့ အောက်ခံသဘောတရားက Distributed Computing ပါ။',
      'Partitioning နဲ့ Shuffle ကို နားမလည်ရင် Spark Job တွေ နှေးတဲ့ အကြောင်းရင်းကို ရှာမတွေ့နိုင်ပါဘူး။',
    ],
    how: [
      'အလုပ်ကို အပိုင်းခွဲနိုင်လား စဉ်းစားပါ (partition by date, key, file block)။',
      'Node တစ်ခုချင်းစီကို အပိုင်းတစ်ခု ပေးပြီး တစ်ပြိုင်နက် process လုပ်ပါ။',
      'Node တွေရဲ့ ရလဒ်ကို Shuffle/Reduce နဲ့ ပြန်ပေါင်းပါ။',
      'Failure ဖြစ်ရင် ပြန်လုပ်နိုင်အောင် Checkpoint/Retry ထည့်ပါ။',
      'Network နဲ့ Data Skew ကို စောင့်ကြည့်ပြီး Partition Key ကို ချိန်ညှိပါ။',
    ],
    realWorld: [
      'Facebook/Meta: သန်းချီ event ကို Cluster ပေါ်မှာ ခွဲ process ပြီး daily aggregate ထုတ်တယ်။',
      'Bank: နေ့စဉ် transaction သန်းချီကို Partition အလိုက် ခွဲပြီး nightly reconciliation လုပ်တယ်။',
    ],
    architecture: {
      caption: 'Distributed Batch Processing ၏ အခြေခံပုံစံ',
      mermaid: `flowchart LR
  D[Large Dataset] --> P[Split into Partitions]
  P --> N1[Node 1: process partition 1]
  P --> N2[Node 2: process partition 2]
  P --> N3[Node 3: process partition 3]
  N1 --> R[Shuffle / Reduce]
  N2 --> R
  N3 --> R
  R --> O[Result / Aggregated Output]`,
    },
    comparison: {
      title: 'Single Machine vs Distributed',
      rows: [
        { aspect: 'Data ပမာဏ', fullstack: 'RAM/Disk အတွင်း ဝင်တဲ့အထိ။', dataEngineering: 'TB/PB အထိ ခွဲပြီး process လုပ်နိုင်တယ်။' },
        { aspect: 'Scaling', fullstack: 'Scale up (CPU/RAM တိုး)။', dataEngineering: 'Scale out (Node တိုး)။' },
        { aspect: 'ရှုပ်ထွေးမှု', fullstack: 'နည်းတယ်၊ debug လွယ်တယ်။', dataEngineering: 'Shuffle, skew, failure handling ရှုပ်တယ်။' },
      ],
    },
    prerequisites: ['Phase 01 Lesson 3 (batch/stream)', 'Basic understanding of files and memory'],
    mistakes: [
      'Data နည်းနည်းအတွက် Distributed System သုံးပြီး မလိုအပ်ဘဲ ရှုပ်ထွေးစေတာ။',
      'Partition Key မကောင်းလို့ Data Skew ဖြစ်ပြီး Node တစ်ခုပဲ အလုပ်များနေတာ။',
      'Failure ဖြစ်ရင် ပြန်လုပ်နိုင်တဲ့ Idempotent design မထည့်တာ။',
    ],
    exercises: [
      '1 GB CSV ကို pandas နဲ့ ဖတ်ရင် ဘာဖြစ်နိုင်လဲ၊ Spark နဲ့ ဘယ်လိုကွာမလဲ စာတိုရေးပါ။',
      'Order data ကို date အလိုက် partition လုပ်ရင် ဘာအကျိုးရှိလဲ ရှင်းပါ။',
      'Node တစ်ခု Fail ဖြစ်တဲ့အခါ Pipeline ဘယ်လို ဆက်အလုပ်လုပ်သင့်လဲ ရေးပါ။',
    ],
    quiz: [
      {
        question: 'Horizontal Scaling ဆိုတာ ဘာကို ဆိုလိုပါသလဲ?',
        options: ['Machine တစ်လုံးရဲ့ RAM တိုးတာ', 'Machine အရေအတွက် တိုးတာ', 'Disk size လျှော့တာ', 'Network ဖြုတ်တာ'],
        answer: 1,
        explanation: 'Horizontal scaling က node/machine အရေအတွက် တိုးပြီး အလုပ်ကို ခွဲလုပ်တာပါ။',
      },
      {
        question: 'Distributed Processing မှာ Shuffle ဆိုတာ ဘာလဲ?',
        options: ['Data ကို node တွေကြား ပြန်ဖြန့်တာ', 'File ဖျက်တာ', 'Query ရေးတာ', 'Backup လုပ်တာ'],
        answer: 0,
        explanation: 'Shuffle က group/join အတွက် data ကို partition တွေကြား ရွှေ့ပြောင်းတာဖြစ်ပြီး Spark မှာ အဓိက performance bottleneck ပါ။',
      },
    ],
    miniProject: {
      title: 'Scaling Decision Memo',
      brief: 'Data 500 GB ရှိတဲ့ workload တစ်ခုအတွက် Single Machine နဲ့ Distributed နည်းလမ်း နှစ်ခုကို နှိုင်းယှဉ်ပြီး ဘယ်ဟာရွေးမလဲ ဆုံးဖြတ်ချက် ရေးပါ။',
      deliverables: ['Cost/Latency/Complexity နှိုင်းယှဉ်ဇယား', 'ရွေးချယ်မှုနဲ့ အကြောင်းပြချက်', 'Failure scenario ၂ ခုအတွက် ဖြေရှင်းချက်'],
    },
    resourceIds: ['system-design-primer', 'spark-docs', 'de-wiki'],
    completion: ['Distributed Computing ရဲ့ အကျိုးအမြတ်နဲ့ ဆုံးရှုံးမှုကို ရှင်းပြနိုင်ရမယ်။', 'Scale up/out ကွာခြားချက်ကို သိရမယ်။', 'Partitioning ဘာကြောင့် အရေးကြီးလဲ ရှင်းပြနိုင်ရမယ်။'],
    tags: ['distributed', 'scaling', 'partitioning', 'spark'],
  },
  {
    title: 'လက်တွေ့ Data Platform နှင့် သင့် Full-Stack အတွေ့အကြုံ ဘယ်လိုဆက်စပ်လဲ',
    titleEn: 'How a Real Data Platform Works & Transferring Your Full-Stack Skills',
    level: 'Beginner',
    priority: 'Important',
    duration: '70 minutes',
    summary:
      'လုပ်ငန်းသုံး Data Platform တစ်ခုရဲ့ အစိတ်အပိုင်းတွေနဲ့ သင့်ရဲ့ Laravel/MySQL/Linux/Docker/Git အတွေ့အကြုံကို ဘယ်လို ဆက်သုံးမလဲ လေ့လာပါမယ်။',
    topics: ['Data Platform components', 'Transferable Full-Stack skills', 'Skill gaps', 'Career transition without restarting'],
    objectives: [
      'Data Platform တစ်ခုရဲ့ အဓိက အစိတ်အပိုင်း ၆ ခုကို ဖော်ပြနိုင်မယ်။',
      'သင့် Full-Stack skill တစ်ခုချင်းစီကို Data Engineering မှာ ဘယ်လို ဆက်သုံးမလဲ ရှင်းပြနိုင်မယ်။',
      'သင့်ရဲ့ Skill Gap တွေကို ဦးစားပေးအလိုက် စာရင်းချနိုင်မယ်။',
      'အစကနေ ပြန်မစဘဲ ဘယ်လို transition လုပ်မလဲ ဆိုတဲ့ Plan ရေးနိုင်မယ်။',
    ],
    myanmar: [
      'လုပ်ငန်းသုံး Data Platform တစ်ခုမှာ အစိတ်အပိုင်း ၆ ခု ရှိပါတယ် — (1) Sources (OLTP DB, APIs, events, files), (2) Ingestion (batch/stream connectors), (3) Storage (data lake, warehouse), (4) Processing (Spark, SQL, dbt), (5) Orchestration & Monitoring (Airflow, Step Functions, CloudWatch), (6) Governance & Security (IAM, catalog, lineage, quality)။ ဒီအစိတ်အပိုင်းတွေကို ကုမ္ပဏီအလိုက် ကွဲပြားတဲ့ Tool တွေနဲ့ တည်ဆောက်ပေမယ့် အခြေခံသဘောတရားက တူပါတယ်။',
      'သင့်ရဲ့ Laravel အတွေ့အကြုံက Backend နဲ့ API concept (request/response, validation, authentication, error handling) ကို ပေးထားပါတယ်။ MySQL/PostgreSQL က SQL နဲ့ Database အခြေခံကို ပေးတယ်။ Linux က Cloud Server တွေကို နားလည်စေတယ်။ Docker က Pipeline တွေကို Package လုပ်ပြီး Deploy လုပ်ဖို့ အခြေခံဖြစ်တယ်။ Git က Version Control နဲ့ CI/CD အတွက် အခြေခံဖြစ်တယ်။ Python က Data Processing နဲ့ Automation အတွက် အဓိကလက်နက်ဖြစ်တယ်။ AWS က Cloud Infrastructure ကို ပေးတယ်။ ဒါကြောင့် သင်ဟာ Zero ကနေ စတာမဟုတ်ပါဘူး။',
      'အသစ်သင်ရမယ့် အဓိက Gap တွေက — Distributed Processing (Spark)၊ Analytics Data Modeling (Star Schema/SCD)၊ Orchestration (Airflow/Step Functions)၊ Data Quality/Observability၊ Cloud Data Service (Glue/Athena/Redshift/Kinesis) နဲ့ Infrastructure as Code (Terraform) ပါ။ ဒီ Gap တွေကို Phase 05 ကနေ 12 အထိ အဆင့်လိုက် ဖြည့်သွားပါမယ်။ အရေးကြီးတာက Backend Developer အနေနဲ့ ရှိပြီးသား အတွေ့အကြုံကို ဖျက်ပစ်စရာ မလိုဘဲ၊ Data Platform ရဲ့ Reliability နဲ့ Scale ဘက်ကို တိုးချဲ့တာပါ။',
    ],
    definition:
      'A data platform is the combination of ingestion, storage, processing, orchestration, governance and serving layers that turns raw operational data into trusted analytical and AI-ready data products. Transferable skills from full-stack development include API/HTTP understanding, SQL, Linux, Git, Docker, testing and cloud basics; new skills include distributed processing, analytical modeling, orchestration, data quality/observability and cloud data services.',
    why: [
      'Platform တစ်ခုလုံးရဲ့ ပုံစံကို သိထားမှ Tool တစ်ခုချင်းစီကို ဘယ်နေရာမှာ ထည့်ရမလဲ နားလည်နိုင်ပါတယ်။',
      'သင့်ရဲ့ အတွေ့အကြုံကို မှန်ကန်စွာ တင်ပြနိုင်ရင် Junior အဆင့်ကနေ ပြန်မစဘဲ Mid-level Data Engineer အခန်းကဏ္ဍကို ရနိုင်ပါတယ်။',
      'Skill Gap ကို သိထားမှ အချိန်ကို ထိရောက်စွာ သုံးနိုင်ပါတယ်။',
    ],
    how: [
      'Source → Ingestion → Storage → Processing → Serving ကို Diagram ဆွဲပါ။',
      'သင့် skill တစ်ခုချင်းစီကို Platform အစိတ်အပိုင်းတစ်ခုနဲ့ ချိတ်ပါ။',
      'Gap တစ်ခုချင်းစီအတွက် သင်ယူချိန် ခန့်မှန်းပြီး ဦးစားပေးပါ။',
      'အသေးဆုံး Project တစ်ခုကနေ စပြီး လက်တွေ့လုပ်ပါ။',
      'Portfolio မှာ Business Problem → Architecture → Code → Result ပုံစံနဲ့ ပြပါ။',
    ],
    realWorld: [
      'အလတ်စား E-commerce မှာ MySQL → DMS/CDC → S3 Bronze → Glue → Redshift → QuickSight ဆိုတဲ့ Platform ကို Data Engineer ၂ ယောက်က ထိန်းသိမ်းတယ်။',
      'Fintech မှာ API → Kinesis → Lambda → S3 → Athena နဲ့ Fraud Monitoring၊ ညတိုင်း Airflow နဲ့ Batch Report ထုတ်တယ်။',
    ],
    architecture: {
      caption: 'Data Platform ၏ အလွှာ ၆ ခု',
      mermaid: `flowchart TB
  S[Sources: DB, API, Events, Files] --> I[Ingestion]
  I --> ST[Storage: Lake / Warehouse]
  ST --> P[Processing: SQL, Spark, dbt]
  P --> SV[Serving: BI, API, ML]
  O[Orchestration & Monitoring] -.-> I
  O -.-> P
  O -.-> SV
  G[Governance & Security] -.-> ST
  G -.-> P
  G -.-> SV`,
    },
    comparison: {
      title: 'သင့် Skill တွေကို ဘယ်လို ဆက်သုံးမလဲ',
      rows: [
        { aspect: 'Laravel / REST API', fullstack: 'Request validation, auth, error handling, API design။', dataEngineering: 'API ingestion, webhook/event sources, data contracts။' },
        { aspect: 'MySQL / PostgreSQL', fullstack: 'CRUD, migrations, joins, indexes။', dataEngineering: 'Analytical SQL, CDC source, schema evolution။' },
        { aspect: 'Linux', fullstack: 'Server setup, logs, cron။', dataEngineering: 'Cloud instances, pipeline debugging, cron/Airflow။' },
        { aspect: 'Docker', fullstack: 'Local dev environment။', dataEngineering: 'Pipeline packaging, Airflow/Spark deployment။' },
        { aspect: 'Git', fullstack: 'Code versioning။', dataEngineering: 'Data code, IaC, CI/CD, review workflow။' },
        { aspect: 'Python', fullstack: 'Scripts, backend logic။', dataEngineering: 'pandas/Spark, automation, tests။' },
        { aspect: 'AWS', fullstack: 'Hosting basics။', dataEngineering: 'S3, Glue, Athena, Redshift, IAM, cost control။' },
      ],
    },
    prerequisites: ['Phase 01 Lesson 1–4', 'သင့်ရဲ့ လက်ရှိ CV နဲ့ skill စာရင်း'],
    mistakes: [
      'Full-Stack အတွေ့အကြုံကို ဖျောက်ပြီး Junior Data Engineer အနေနဲ့ပဲ လျှောက်တာ။',
      'Tool အသစ်တွေ အများကြီး တစ်ချိန်တည်း သင်ပြီး အခြေခံ မခိုင်တာ။',
      'Portfolio မှာ Tool စာရင်းပဲ ပြပြီး Business Problem နဲ့ Result မပြတာ။',
    ],
    exercises: [
      'သင့် CV ထဲက အတွေ့အကြုံ ၅ ခုကို Data Engineering ဘာသာပြန်ပြီး ရေးပါ။',
      'သင့် Platform Diagram ကို ဆွဲပြီး ဘယ်အပိုင်းက အားနည်းလဲ မှတ်ပါ။',
      '၆ လအတွင်း သင်ယူမယ့် Skill ၅ ခုကို ဦးစားပေးစဉ်နဲ့ ရေးပါ။',
    ],
    quiz: [
      {
        question: 'အောက်ပါထဲက ဘယ်ဟာက Data Engineering အတွက် အသစ်သင်ရမယ့် skill ဖြစ်ပါသလဲ?',
        options: ['REST API အခြေခံ', 'SQL JOIN', 'Distributed Processing (Spark)', 'Git'],
        answer: 2,
        explanation: 'Spark/Distributed Processing က Full-Stack အတွေ့အကြုံမှာ မပါဝင်တတ်ဘဲ Data Engineering အတွက် အဓိက အသစ်သင်ရမယ့် skill ပါ။',
      },
      {
        question: 'Data Platform မှာ Orchestration က ဘာလုပ်ပေးပါသလဲ?',
        options: ['Data ကို သိမ်းတယ်', 'Task တွေကို အချိန်မှန် အစီအစဉ်နဲ့ Run စေတယ်', 'Dashboard ဆောက်တယ်', 'Network ချိတ်တယ်'],
        answer: 1,
        explanation: 'Orchestration က dependency နဲ့ schedule အလိုက် task တွေ run အောင်၊ retry/alert လုပ်အောင် စီမံပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Personal Transition Plan',
      brief: 'သင့်ရဲ့ လက်ရှိ skill၊ လိုအပ်တဲ့ skill နဲ့ ၁၂ လအတွင်း ရမယ့် Portfolio ကို ချိတ်ဆက်တဲ့ Plan တစ်ခု ရေးပါ။',
      deliverables: ['Skill transfer table', 'Gap list with priority', '12-month milestone plan', 'Target job title နဲ့ လိုအပ်တဲ့ project ၃ ခု'],
    },
    resourceIds: ['de-zoomcamp', 'de-wiki', 'system-design-primer', 'aws-big-data-blog'],
    completion: ['Data Platform အစိတ်အပိုင်းတွေကို ရှင်းပြနိုင်ရမယ်။', 'သင့် skill transfer plan ကို ရေးနိုင်ရမယ်။', 'Gap တွေကို ဦးစားပေးစဉ်ချနိုင်ရမယ်။'],
    tags: ['platform', 'career', 'transferable-skills', 'architecture'],
  },
];
