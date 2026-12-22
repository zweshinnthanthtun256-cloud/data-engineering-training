import type { LessonSeed } from '@/types/content';

export const phase06LessonsG: LessonSeed[] = [
  {
    title: 'AWS Step Functions နှင့် Lake Formation — Workflow Orchestration နှင့် Lake Governance',
    titleEn: 'AWS Step Functions & Lake Formation: Serverless Orchestration and Data Lake Governance',
    level: 'Advanced',
    priority: 'Important',
    duration: '85 minutes',
    summary:
      'Step Functions ရဲ့ State Machine/State/ASL နဲ့ Serverless Workflow၊ Error Handling/Retry/Map/Callback Pattern နှင့် Lake Formation ရဲ့ Data Lake Permission/LF-Tags/Row-Column Security ကို လေ့လာပါမယ်။',
    topics: ['AWS Step Functions', 'State Machines and ASL', 'Task, Choice, Map, Parallel and Wait States', 'Retries, Catch and Error Handling', 'Standard vs Express Workflows', 'AWS Lake Formation', 'Lake Formation Permissions and LF-Tags', 'Row and Column Level Security'],
    objectives: [
      'Step Functions State Machine ကို Amazon States Language (ASL) နဲ့ ရေးနိုင်မယ်။',
      'Task, Choice, Map, Parallel, Wait, Pass State တွေရဲ့ အသုံးပြုပုံကို ရှင်းပြနိုင်မယ်။',
      'Retry/Catch နဲ့ Lambda/Glue/ECS Failure ကို ကိုင်တွယ်နိုင်မယ်။',
      'Standard နဲ့ Express Workflow ကို ရွေးချယ်နိုင်မယ်။',
      'Lake Formation Permission, LF-Tag, Table/Column/Prefix Level Access နဲ့ Grant/Revoke ကို နားလည်မယ်။',
      'Glue/Athena/Redshift Spectrum အတွက် Governance ကို ဒီဇိုင်းဆွဲနိုင်မယ်။',
    ],
    myanmar: [
      'AWS Step Functions က Serverless Workflow Orchestration Service ပါ။ Workflow ကို State Machine လို့ခေါ်ပြီး JSON-based Amazon States Language (ASL) နဲ့ ရေးတယ်။ State တွေက — `Task` (Lambda/Glue/ECS/SNS/SQS/Step Functions/Activity စတာကို ခေါ်တယ်)၊ `Choice` (Condition နဲ့ လမ်းခွဲ)၊ `Map` (Array ထဲက Item တစ်ခုချင်းစီအတွက် Parallel Branch Run — Distributed Map နဲ့ S3 ထဲက Object သန်းချီကို Chunk အလိုက် Process နိုင်တယ်)၊ `Parallel` (Branch တွေကို တစ်ပြိုင်နက် Run)၊ `Wait` (နာရီ/မိနစ် စောင့်)၊ `Pass` (Data ပို့/ပြောင်း)၊ `Succeed`/`Fail`။ Input/Output ကို JSONPath (`$.order.id`, `$$.Execution.Id`) နဲ့ ဖတ်ပြီး `ResultPath`/`OutputPath` နဲ့ ပို့တယ်။',
      'Step Functions ရဲ့ အားသာချက်က Orchestration Code ကို Server မထိန်းရဘဲ လုံခြုံစွာ Error Handling လုပ်နိုင်ခြင်းပါ။ Task တစ်ခုချင်းစီမှာ `Retry` (Error Name, IntervalSeconds, BackoffRate, MaxAttempts) နဲ့ `Catch` (Error → Next State, ResultPath) ထားနိုင်တယ်။ ဥပမာ Lambda Throttle ကို Exponential Backoff နဲ့ Retry လုပ်ပြီး Fail ဖြစ်ရင် Notify Failure State ကို ပို့တယ်။ `.waitForTaskToken` (Callback Pattern) က Long-running External System ပြီးဆုံးတဲ့အထိ Workflow ကို စောင့်စေတယ်။ Standard Workflow က Long-running (၁ နှစ်အထိ)၊ At-least-once Execution နဲ့ Audit History ကောင်းတယ်။ Express Workflow က စက္ကန့် ၅ မိနစ်အောက်၊ High-volume Event Processing အတွက် ဈေးသက်သာပြီး At-least-once/At-most-once ရွေးနိုင်တယ်။',
      'AWS Lake Formation က Data Lake Permission/Governance Service ပါ။ S3 Data Lake ကို Glue Catalog ပေါ်မှာ Database/Table/Column/Prefix Level Permission ပေးနိုင်တယ်။ Permission Model မှာ — IAM က Lake Formation API ကို ခေါ်ခွင့်၊ Lake Formation က Data (Catalog/S3/Table) ကို ခွင့်ပြုတဲ့ “Hybrid Access Control”၊ Principal (IAM User/Role, SAML, QuickSight) တွေကို Database/Table/Column `SELECT`/`INSERT`/`ALTER`/`DESCRIBE` ပေးတယ်။ `Data Lake Location` ကို Register လုပ်ပြီး Data Lake Admin က စီမံတယ်။ LF-Tags (ဥပမာ `PII=true`, `Department=Risk`, `Tier=Confidential`) ကို Resource နဲ့ Principal နှစ်ဖက်လုံးမှာ Attach လုပ်ကာ Tag-based Permission ပေးနိုင်တယ် — Table များစွာအတွက် Admin Overhead သက်သာတယ်။',
      'Row/Column-level Security အတွက် — Column-level Permission ကို Grant/Revoke Table/Column API နဲ့ ပေးနိုင်တယ်။ Row-level က Data Filters (`RowFilter` Expression — ဥပမာ `region = \'Yangon\'` သို့ `customer_id IN (...)` — Query ကို ဖတ်တဲ့ User/Team အလိုက် သက်ဆိုင်ရာ Row ပဲ မြင်စေတာ) ကို Table Permission နဲ့ ချိတ်တယ်။ `Cell-level Security` လည်း ရှိတယ်။ Athena/Redshift Spectrum/Glue/QuickSight တို့က Lake Formation Permission ကို လိုက်နာတယ်။ S3 Data ကို Lake Formation ကနေ ဝင်ရောက်ဖို့ IAM Role မှာ S3 Permission မလိုအပ်တော့ဘဲ (Lake Formation က Credential Vending လုပ်တယ်) — ဒါပေမယ့် Register လုပ်ထားတဲ့ Location အောက်မှာ ရှိရမယ်။',
    ],
    definition:
      'AWS Step Functions is a serverless orchestration service that coordinates distributed components and long-running workflows as JSON state machines written in Amazon States Language (ASL). Workflows compose Task, Choice, Map, Parallel and Wait states with built-in Retry, Catch and callback patterns; Standard workflows support long-running, auditable, exactly-once-started executions, while Express workflows target high-volume short-duration event processing. AWS Lake Formation is a data lake governance service layered over the Glue Data Catalog and S3 that centralizes permissions on databases, tables, columns, rows and prefixes, using named-resource grants, tag-based access control (LF-Tags), data filters and credential vending honored by Athena, Glue, Redshift Spectrum and QuickSight.',
    why: [
      'Glue Workflow/EventBridge က Simple Trigger အတွက်ကောင်းပေမယ့် Multi-step Branch/Retry/Callback ပါတဲ့ Workflow ကို Step Functions က ရှင်းလင်းစွာ ဖော်ပြနိုင်တယ်။',
      'Pipeline ရဲ့ ဘယ် Step မှာ ဘယ်လို Fail ဖြစ်ခဲ့လဲ ကို Execution History မှာ ကြည့်နိုင်တာမို့ Debug လွယ်တယ်။',
      'Data Lake မှာ PII/Department/Region အလိုက် လူတိုင်း Data အားလုံး မမြင်သင့်ဘူး — Lake Formation မရှိရင် S3/Table Permission ကို ကိုယ်တိုင် စီမံရမှာ ရှုပ်ထွေးပြီး လုံခြုံရေးပေါက်နိုင်တယ်။',
    ],
    how: [
      'Step Functions State Machine ကို ASL JSON နဲ့ ရေးပါ (StartAt, States, TimeoutSeconds)။',
      'Task State တွေမှာ Resource ARN (Lambda/Glue Job/SNS/SQS) ကို သတ်မှတ်ပါ။',
      'Error Handling ကို `Retry` (States.TaskFailed/Throttling) နဲ့ `Catch` (Notifying Failure State) ထည့်ပါ။',
      'Multiple File Processing အတွက် `Map` (သို့ Distributed Map) ကို S3 List Result ပေါ်မှာ သုံးပါ။',
      'Execution Role မှာ လိုတဲ့ Service Action ပဲ Least Privilege ပေးပါ။',
      'Lake Formation မှာ Data Lake Location (`s3://bank-lake-silver/`) ကို Register လုပ်ပါ။',
      'LF-Tags (`PII`, `Department`, `Tier`) ကို ဖန်တီးပြီး Database/Table/Column မှာ Attach လုပ်ပါ။',
      'LF-Tag Policy (Principal → Tag Permission) နဲ့ `SELECT` ကို PII-sensitive Column ကို ဖယ်ထားပါ။',
      'Row Filter (`region = ...`) ကို Team Role နဲ့ ချိတ်ပြီး Athena Query နဲ့ စမ်းပါ။',
    ],
    realWorld: [
      'Bank ETL: Step Functions က Glue Crawler → Data Quality Check → Glue Job (Silver) → Glue Job (Gold) → SNS Report; Fail ရင် Retry ၂ ခါ → Notify + Run Book State။',
      'Risk Team က Fraud Data Table ကို Lake Formation Row Filter (`region = \'Yangon\'`) နဲ့ `PII = false` Column တွေပဲ မြင်နိုင်ပြီး Data Lake Admin က LF-Tag နဲ့ စီမံတယ်။',
    ],
    architecture: {
      caption: 'Step Functions Orchestrated Lakehouse + Lake Formation Access Control',
      mermaid: `flowchart TB
  EB[EventBridge Schedule] --> SF[Step Functions State Machine]
  SF --> Crawl[Glue Crawler]
  SF --> DQ[Lambda Data Quality Gate]
  DQ -->|pass| SJ[Glue Job: Silver]
  DQ -->|fail| Fail[Notify Failure - SNS]
  SJ --> GJ[Glue Job: Gold]
  GJ --> SNS[SNS Report]
  SJ -.->|retry on error| SJ
  subgraph Govern["Lake Formation Governance"]
    LF[LF-Tags: PII, Dept, Tier] --> Cat[(Glue Data Catalog)]
    Cat --> At[Athena]
    At -->|Row Filter region=Yangon| Analyst[Analyst Role]
    Cat -->|Column: no PII| Sci[Data Science Role]
  end
  GJ --> Cat
  SJ --> S3[(S3 Silver/Gold)]
  S3 --- Cat`,
    },
    awsServices: [
      {
        name: 'AWS Step Functions',
        category: 'Data Engineering',
        what: 'Serverless Workflow Orchestrator — State Machine (ASL) နဲ့ AWS Service များကို စီစဉ်တယ်။ Standard/Express Workflow, Distributed Map, Callback Pattern, Execution History ပါဝင်တယ်။',
        why: 'Multi-step Data Pipeline ရဲ့ Retry/Catch/Parallel/Choice ကို Code နဲ့ ကိုယ်တိုင် မရေးဘဲ Visual/JSON Workflow နဲ့ စီမံပြီး Execution တစ်ခုချင်းစီကို Audit/Debug လုပ်နိုင်ဖို့ပါ။',
        how: 'State Machine Definition ကို ASL JSON/YAML နဲ့ ဖန်တီးပြီး Trigger (API/EventBridge/Manual) နဲ့ စတင်တယ်။ ရလဒ်ကို Input → States → Output JSON အဖြစ် စီးဆင်းပြီး Task များကို Step Functions Service က ခေါ်တယ်။',
        useCases: ['Multi-step ETL/ELT orchestration (Glue, Lambda, EMR, ECS)', 'Distributed Map for millions of S3 objects', 'Long-running approval/callback workflows', 'Saga pattern for microservice compensation', 'ML/GenAI pipelines and Bedrock flows'],
        pricing: 'Standard: State Transition ၁,၀၀၀ လျှင် $0.025 (ပထမ 4,000/လ အခမဲ့)။ Express: Request ၁ သန်းလျှင် $1.00 + GB-second/GB-transfer ကျတယ်။ Distributed Map က Child Execution သီးသန့်ကျတယ်။',
        freeTier: 'အမြဲ Free Tier — Standard Workflow State Transition 4,000/လ (အသေးစိတ် စစ်ပါ)။ Express အခမဲ့ မရှိ။',
        security: ['Execution Role ကို Step/Resource ARN ပေါ်မှာ Least Privilege ပေးပါ', 'Input/Output ထဲမှာ Secret/PII မထည့်ဘဲ Secrets Manager Reference သုံးပါ', 'Logging (Execution History/CloudWatch Logs) ကို KMS Encryption ဖွင့်ပါ', 'API Gateway Trigger ကို Auth (Cognito/IAM/Lambda Authorizer) ထားပါ', 'State Machine Definition ကို Version Control/Terraform နဲ့ စီမံပါ'],
        handsOn: 'Lambda ၂ ခုနဲ့ Glue Job ၁ ခုကို Choice/Retry/Catch ပါတဲ့ State Machine တစ်ခုနဲ့ စီစဉ်ပါ။ Fail ဖြစ်တဲ့ Execution တစ်ခုကို History မှာ ကြည့်ပါ။ Distributed Map ကို S3 List Result ပေါ်မှာ စမ်းပါ။',
        whenToUse: ['Multi-step, Multi-service Workflow အတွက်', 'Error Handling/Retry/Compensation လိုရင်', 'Long-running/Callback Workflow လိုရင်', 'S3 Object များစွာကို Parallel Process လိုရင်'],
        whenNotToUse: ['Row/Transform Logic ကို Step Functions ထဲ မရေးပါနဲ့ — Glue/Spark/Lambda မှာ ရေးပါ', 'Simple Time-based Job Trigger တစ်ခုတည်းအတွက် — EventBridge Schedule ပိုရိုးရှင်းတယ်', 'အလွန်များတဲ့ Short Event ကို Per-event Workflow လုပ်ရင် — Cost များနိုင်တယ် (Batch/Aggregate စဉ်းစားပါ)'],
        interview: [
          { question: 'Standard နဲ့ Express Workflow ကွာခြားချက်က?', answer: 'Standard က Long-running (၁ နှစ်အထိ), At-least-once, Execution History ကောင်းပြီး State Transition အလိုက် ကျတယ်။ Express က စက္ကန့် ၅ မိနစ်အောက် High-volume Event Workload အတွက် ဖြစ်ပြီး Request/GB-second အလိုက် ကျတယ်။' },
          { question: 'Step Functions မှာ Retry နဲ့ Catch ဘယ်လိုကွာသလဲ?', answer: 'Retry က Task တစ်ခုတည်းကို ပြန်ကြိုးစားတာပါ (Backoff/MaxAttempts သတ်မှတ်)။ Catch က Retry ကုန်ဆုံးပြီး Fail ဖြစ်တဲ့အခါ အခြား Recovery/Notification State ကို ပို့တာပါ။' },
          { question: 'Map State နဲ့ Distributed Map ကွာခြားချက်က?', answer: 'Map က Execution တစ်ခုတည်းမှာ Branch ၄၀ ခန့်အထိ Parallel Run လုပ်တယ်။ Distributed Map က S3 List Result လို Data ကြီးမားတာကို Item သန်းချီအတွက် Child Workflow အဖြစ် Redrive/Concurrency Limit နဲ့ Run စေတယ်။' },
        ],
        equivalents: { azure: 'Azure Logic Apps / Durable Functions', gcp: 'Google Cloud Workflows' },
      },
      {
        name: 'AWS Lake Formation',
        category: 'Data Engineering',
        what: 'Data Lake Permission & Governance Service — Glue Catalog/S3 ပေါ်မှာ Database/Table/Column/Row/Prefix Level Permission, LF-Tags, Data Filters, Cell-level Security, Credential Vending ပေးတယ်။',
        why: 'Data Lake ကို Team/User များစွာ သုံးတဲ့အခါ Fine-grained, Centralized Permission ကို စီမံဖို့နဲ့ Compliance (PII/Region) ကို ကာကွယ်ဖို့ပါ။',
        how: 'Data Lake Admin က S3 Location ကို Register လုပ်တယ်။ Table/Column Permission ကို Grant/Revoke လုပ်တယ်။ LF-Tags ကို Resource/Principal မှာ Attach လုပ်ပြီး Tag-based Grant ပေးတယ်။ Row Filter Expression ကို Table Permission နဲ့ ချိတ်တယ်။ Athena/Glue/Redshift Spectrum/QuickSight က Credential Vending နဲ့ Data ကို ဖတ်တယ်။',
        useCases: ['Fine-grained access control for S3 Data Lake', 'Column masking/exclusion for PII', 'Row-level regional/team filters', 'Tag-based access across thousands of tables', 'Central audit & governance with CloudTrail', 'Cross-account data sharing with permissions'],
        pricing: 'Lake Formation ကုန်ကျစရိတ် အခြေခံအားဖြင့် အခမဲ့ပါ (သို့) သီးသန့်စျေးမရှိဘဲ ကိုယ်သုံးတဲ့ Glue Catalog/Athena/Glue Job/QuickSight ကုန်ကျစရိတ်ပဲ ကျတယ်။ (နောက်ဆုံးအခြေအနေကို စစ်ပါ)။',
        freeTier: 'Lake Formation ကို အပိုကုန်ကျစရိတ်မရှိဘဲ သုံးနိုင်ပြီး Glue Catalog/Athena ရဲ့ Free Tier အတွင်း Lab လုပ်နိုင်တယ်။',
        security: ['Data Lake Admin ကို အနည်းငယ်ဆုံးထားပါ', 'IAM မှာ Lake Formation API Permission ပေးပြီး Data Permission ကို Lake Formation မှာပဲ စီမံပါ', 'Default Database Permission ကို ဂရုတစိုက် သတ်မှတ်ပါ', 'LF-Tag Policy နဲ့ Least Privilege ပေးပြီး `PII` Tag ကို လိုတဲ့ Role ကိုပဲ ပေးပါ', 'Row Filter ကို User Input မပါဘဲ Column Value (`region`) နဲ့ သတ်မှတ်ပါ', 'CloudTrail Data Events + Lake Formation Audit ကို စောင့်ကြည့်ပါ'],
        handsOn: 'S3 Silver Prefix ကို Lake Formation မှာ Register လုပ်ပါ။ Analyst Role ကို `customers` Table ရဲ့ `full_name/nric` Column မပေးဘဲ Grant လုပ်ပြီး Row Filter `region = \'Yangon\'` ချိတ်ပါ။ Athena မှာ Analyst Role နဲ့ Query လုပ်ကြည့်ပါ။',
        whenToUse: ['S3 Data Lake ကို Fine-grained Permission လိုတဲ့အခါ', 'PII/Compliance Column & Row Level Security လိုရင်', 'Table အများအပြားကို Tag-based Permission နဲ့ စီမံချင်ရင်', 'Athena/Glue/Redshift/QuickSight ကို တူညီတဲ့ Permission အောက်မှာ ထားချင်ရင်'],
        whenNotToUse: ['RDS/Application DB Permission အတွက် — Database User/IAM Auth သုံးပါ', 'Kafka/Streaming Schema အတွက် — Glue Schema Registry/IAM သုံးပါ', 'အသုံးပြုသူ တစ်ဦးတည်း Lab အတွက် Lake Formation Setup မလိုအပ်ဘဲ IAM S3 Policy နဲ့ လုံလောက်နိုင်တယ်'],
        interview: [
          { question: 'Lake Formation က ဘယ်လို Permission ပေးနိုင်သလဲ?', answer: 'Database/Table/Column Level `SELECT`, `INSERT`, `ALTER`, `DROP`, `DESCRIBE` နဲ့ Row Filter (Data Filter), Cell-level Security၊ LF-Tag Based Access Control (TBAC) နဲ့ S3 Prefix/Data Location Level Permission ပေးနိုင်ပါတယ်။' },
          { question: 'LF-Tag (Tag-based access control) ရဲ့ အကျိုးကျေးဇူးက?', answer: 'Table/Column များစွာကို တစ်ခုချင်း Grant မလုပ်ဘဲ `Department=Risk`, `PII=true` စတဲ့ Tag နဲ့ တစ်ပြိုင်နက် Permission ပေးနိုင်တာမို့ Admin Overhead ကို လျှော့ချပြီး Scale လုပ်လွယ်စေပါတယ်။' },
          { question: 'Lake Formation သုံးပြီး Athena Query လုပ်ရင် IAM Role မှာ S3 Permission လိုသလား?', answer: 'Lake Formation က Credential Vending လုပ်ပေးတာမို့ Athena/Glue Engine က S3 Data ကို Lake Formation Permission အောက်မှာ ဖတ်တယ်။ IAM Role မှာ Lake Formation API (`GetDataAccess` စတဲ့) Permission နဲ့ Catalog Permission လိုပြီး Table/Prefix S3 Permission ကို Lake Formation က စီမံပါတယ်။' },
        ],
        equivalents: { azure: 'Microsoft Purview (Data Governance) + Unity Catalog (Databricks)', gcp: 'BigQuery IAM / Dataplex (fine-grained)' },
      },
    ],
    code: [
      {
        title: 'Step Functions ASL — Glue → DQ Choice → Report with Retry/Catch',
        language: 'json',
        code: `{
  "Comment": "Orders ETL workflow: Silver Glue Job then Data Quality gate",
  "StartAt": "RunSilverJob",
  "States": {
    "RunSilverJob": {
      "Type": "Task",
      "Resource": "arn:aws:states:::glue:startJobRun.sync",
      "Parameters": {
        "JobName": "orders-bronze-to-silver",
        "Arguments": {
          "--RAW_PATH": "s3://bank-lake-raw/orders/",
          "--SILVER_PATH": "s3://bank-lake-silver/orders/"
        }
      },
      "Retry": [
        {
          "ErrorEquals": ["Glue.ConcurrentRunsExceededException", "States.TaskFailed"],
          "IntervalSeconds": 30,
          "MaxAttempts": 2,
          "BackoffRate": 2.0
        }
      ],
      "Catch": [
        {
          "ErrorEquals": ["States.ALL"],
          "ResultPath": "$.error",
          "Next": "NotifyFailure"
        }
      ],
      "Next": "QualityGate"
    },
    "QualityGate": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:ap-southeast-1:111122223333:function:orders-dq-check",
      "ResultPath": "$.dq",
      "Retry": [
        { "ErrorEquals": ["States.TaskFailed"], "IntervalSeconds": 10, "MaxAttempts": 2 }
      ],
      "Catch": [
        { "ErrorEquals": ["States.ALL"], "ResultPath": "$.error", "Next": "NotifyFailure" }
      ],
      "Next": "CheckDQ"
    },
    "CheckDQ": {
      "Type": "Choice",
      "Choices": [
        { "Variable": "$.dq.passed", "BooleanEquals": true, "Next": "NotifySuccess" }
      ],
      "Default": "NotifyFailure"
    },
    "NotifySuccess": {
      "Type": "Task",
      "Resource": "arn:aws:states:::sns:publish",
      "Parameters": {
        "TopicArn": "arn:aws:sns:ap-southeast-1:111122223333:data-alerts",
        "Message.$": "States.Format('Orders ETL succeeded: {} rows', $.dq.rows)"
      },
      "End": true
    },
    "NotifyFailure": {
      "Type": "Task",
      "Resource": "arn:aws:states:::sns:publish",
      "Parameters": {
        "TopicArn": "arn:aws:sns:ap-southeast-1:111122223333:data-alerts",
        "Subject": "Orders ETL FAILED",
        "Message.$": "States.JsonToString($.error)"
      },
      "End": true
    }
  }
}`,
        note: '`startJobRun.sync` က Glue Job ပြီးဆုံးတဲ့အထိ စောင့်တယ်။ Execution Role မှာ `glue:StartJobRun`, `glue:GetJobRun`, `lambda:InvokeFunction`, `sns:Publish` ပေးပါ။',
      },
      {
        title: 'Lake Formation — Register Location, Grant Column Permission နှင့် Row Filter (CLI)',
        language: 'bash',
        code: `# 1) Register the S3 data lake location (data lake admin)\naws lakeformation register-resource \\\n  --resource-arn arn:aws:s3:::bank-lake-silver \\\n  --use-service-linked-role\n\n# 2) Grant table-level SELECT to the analyst role (no PII columns)\naws lakeformation grant-permissions \\\n  --principal DataLakePrincipalIdentifier=arn:aws:iam::111122223333:role/CloudPathAnalyst \\\n  --resource '{\"Table\":{\"DatabaseName\":\"silver\",\"Name\":\"customers\"}}' \\\n  --permissions SELECT DESCRIBE\n\n# 3) Revoke a sensitive column (PII) from that table grant\naws lakeformation revoke-permissions \\\n  --principal DataLakePrincipalIdentifier=arn:aws:iam::111122223333:role/CloudPathAnalyst \\\n  --resource '{\"TableWithColumns\":{\"DatabaseName\":\"silver\",\"Name\":\"customers\",\"ColumnNames\":[\"nric\",\"phone\"]}}' \\\n  --permissions SELECT\n\n# 4) Create a row filter and attach it with SELECT\nFILTER_EXPR='{\"FilterExpression\":\"region = \\'Yangon\\'\"}'\naws lakeformation grant-permissions \\\n  --principal DataLakePrincipalIdentifier=arn:aws:iam::111122223333:role/CloudPathYangonAnalyst \\\n  --resource '{\"TableWithColumns\":{\"DatabaseName\":\"silver\",\"Name\":\"customers\",\"ColumnWildcard\":{}}}' \\\n  --permissions SELECT \\\n  --permissions-with-grant-option '[]' \\\n  --condition '{"Expression": "region = \\'Yangon\\'"}'\n\n# 5) Tag-based access: create LF-Tag and attach to table\naws lakeformation create-lf-tag --tag-key Department --tag-values Risk Finance\naws lakeformation add-lf-tags-to-resource \\\n  --resource '{\"Table\":{\"DatabaseName\":\"silver\",\"Name\":\"customers\"}}' \\\n  --lf-tags '[{\"LFTagKey\":\"Department\",\"TagValues\":[\"Risk\"]}]'`,
        note: 'Data Filter Expression ကို `create-data-cells-filter` နဲ့ ဖန်တီးပြီး Table Permission မှာ ချိတ်တာက ပိုမှတ်ရလွယ်တယ်။ Query User က Lake Formation Permission နဲ့ပဲ Athena/Glue သုံးရပါမယ်။',
      },
    ],
    comparison: {
      title: 'Glue Workflow / EventBridge နှင့် Step Functions',
      rows: [
        { aspect: 'Orchestration', fullstack: 'Glue Workflow: Glue Trigger/Task အတွက်ပဲ။', dataEngineering: 'Step Functions: Lambda/Glue/ECS/SNS/SQS/HTTP စတဲ့ Service များစွာ။' },
        { aspect: 'Error Handling', fullstack: 'Glue Workflow: Retry နည်းငယ် + Fail Notification။', dataEngineering: 'Retry (Backoff/Max), Catch, Parallel, Callback, Map အားလုံး။' },
        { aspect: 'Observability', fullstack: 'Glue Job Run/CloudWatch Logs။', dataEngineering: 'Execution History (State အလိုက် Input/Output) + CloudWatch Logs/Traces။' },
        { aspect: 'Event-driven', fullstack: 'EventBridge က Trigger/Routing အတွက်။', dataEngineering: 'EventBridge → Step Functions ကို Trigger အဖြစ်တွဲသုံးတာ အကောင်းဆုံး။' },
      ],
    },
    prerequisites: ['Phase 06 Lesson 2–5, 8 (IAM, S3, Lambda, Glue Catalog, Athena)', 'Phase 03 Python/JSON', 'Phase 05 Pipeline concepts'],
    mistakes: [
      'State Machine Input/Output ကို မြင်သာစွာ မစီမံဘဲ State တိုင်း Data ကြီးမားတာ ပို့ထားတာ — Payload Limit (256KB) ကျော်နိုင်တယ်။ S3 Pointer ပို့ပါ။',
      'Retry ကို အကန့်အသတ်မရှိ ထားတာ — ငွေကုန်ပြီး Loop ဖြစ်နိုင်တယ်။ MaxAttempts/BackoffRate ထားပါ။',
      'Step Functions ကို Compute/Row Transform အတွက် သုံးတာ — Glue/Spark/Lambda မှာသာ Transform လုပ်ပါ။',
      'Lake Formation Permission မပေးဘဲ IAM S3 Full Access ကို ဆက်ပေးထားတာ — Permission Bypass ဖြစ်နိုင်တယ် (Data Lake Setting ကို စစ်ပါ)။',
      'Analyst Role ကို `PII` Column ပါ Table အားလုံးကို Default Grant လုပ်တာ — Least Privilege မဖြစ်ဘူး။',
    ],
    exercises: [
      'Glue Job တစ်ခုကို Step Functions နဲ့ Run ပြီး Fail ဖြစ်အောင် လုပ်ကာ Catch/History ကို စစ်ပါ။',
      'Choice State နဲ့ Data Quality အောင်ရင် ဆက်သွား၊ Fail ရင် SNS ပို့ပါ။',
      'Map State နဲ့ S3 Prefix ထဲက File ၅ ခုကို Parallel Process လုပ်ပါ။',
      'Lake Formation မှာ Analyst Role ကို Column-level Permission နဲ့ Grant/Revoke စမ်းပါ။',
      'Row Filter တစ်ခုချိတ်ပြီး Athena မှာ Row အနည်းငယ်ပဲ ပေါ်ကြောင်း စစ်ပါ။',
      'LF-Tag ၁ ခုနဲ့ Table Permission ပေးပြီး အလုပ်လုပ်ကြောင်း စမ်းပါ။',
    ],
    quiz: [
      { question: 'Step Functions မှာ Task Fail ဖြစ်ပြီး Retry ကုန်ဆုံးရင် Recovery State ကို ပို့ဖို့ ဘာသုံးသလဲ?', options: ['Choice', 'Catch', 'Wait', 'Pass'], answer: 1, explanation: 'Catch က Error ဖြစ်တဲ့အခါ Next State ကို သတ်မှတ်ပြီး Recovery/Notification ကို ပို့စေပါတယ်။ Retry က Task တစ်ခုတည်းကို ပြန်ကြိုးစားတာပါ။' },
      { question: 'High-volume, ၅ မိနစ်အောက် Event Workflow အတွက် ဘယ် Workflow Type သင့်တော်သလဲ?', options: ['Standard', 'Express', 'Distributed Map', 'Activity'], answer: 1, explanation: 'Express Workflow က စက္ကန့် ၅ မိနစ်အောက် High-volume Event Processing အတွက် ဈေးသက်သာပြီး Throughput မြင့်တယ်။' },
      { question: 'Lake Formation မှာ Analyst ကို `region = \'Yangon\'` Row ပဲ မြင်စေချင်ရင် ဘာသုံးသလဲ?', options: ['IAM S3 Prefix Policy', 'Row Filter (Data Filter) Expression', 'Bucket Policy', 'Glacier Lifecycle'], answer: 1, explanation: 'Row Filter Expression ကို Table Permission နဲ့ ချိတ်ပြီး Query ဖတ်တဲ့အခါ Expression နဲ့ ကိုက်ညီတဲ့ Row ကိုပဲ ပြန်ပေးပါတယ်။' },
    ],
    miniProject: {
      title: 'Governed Step Functions ETL Workflow',
      brief: 'Step Functions နဲ့ Glue Job → DQ Choice → SNS Workflow တစ်ခု တည်ဆောက်ပြီး Lake Formation Column/Row Permission ကို Analyst Role နဲ့ စမ်းပါ။',
      deliverables: ['State Machine ASL JSON', 'Execution Role IAM JSON', 'Success + Failure execution screenshots', 'Lake Formation grants (CLI/Console)', 'Analyst Athena query result showing filtered rows', 'README + cleanup steps'],
    },
    resourceIds: ['stepfunctions-docs', 'aws-stepfunctions', 'lakeformation-docs', 'aws-lakeformation', 'glue-docs', 'athena-docs', 'aws-cli-docs'],
    completion: ['Step Functions State Machine ရေးပြီး Run နိုင်ရမယ်။', 'Retry/Catch/Map ကို သုံးနိုင်ရမယ်။', 'Lake Formation Permission/Row Filter/LF-Tag ကို ရှင်းပြနိုင်ရမယ်။'],
    tags: ['aws', 'step-functions', 'lake-formation', 'orchestration', 'governance'],
  },
];
