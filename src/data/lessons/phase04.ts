import type { LessonSeed } from '@/types/content';

export const phase04Lessons: LessonSeed[] = [
  {
    title: 'SQL အခြေခံ — SELECT, INSERT, UPDATE, DELETE, Filtering နှင့် Sorting',
    titleEn: 'SQL Fundamentals: DML, Filtering, Sorting & Data Types',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '75 minutes',
    summary:
      'Application CRUD SQL ကို ပြန်လည်စစ်ဆေးပြီး Analytics အတွက် လိုအပ်တဲ့ WHERE, ORDER BY, LIMIT, CASE, NULL ကိုင်တွယ်ပုံကို ခိုင်မာစေပါမယ်။',
    topics: ['SQL Fundamentals', 'SELECT, INSERT, UPDATE, DELETE', 'Filtering and Sorting', 'NULL and Data Types', 'PostgreSQL Setup'],
    objectives: [
      'SELECT Query ရဲ့ Logical Execution Order ကို ရှင်းပြနိုင်မယ်။',
      'WHERE, IN, BETWEEN, LIKE, IS NULL နဲ့ Data ကို စစ်ထုတ်နိုင်မယ်။',
      'INSERT/UPDATE/DELETE ကို Transaction-safe ဖြစ်အောင် ရေးနိုင်မယ်။',
      'ORDER BY, LIMIT/OFFSET, CASE နဲ့ Report ပုံစံ Data ထုတ်နိုင်မယ်။',
      'PostgreSQL ကို Docker နဲ့ Run ပြီး psql နဲ့ ချိတ်နိုင်မယ်။',
    ],
    myanmar: [
      'SQL ကို ရေးတဲ့အခါ Database က အလုပ်လုပ်တဲ့ အစီအစဉ်ကို သိထားဖို့ အရေးကြီးပါတယ် — FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT။ ဒါကြောင့် SELECT မှာ ပေးထားတဲ့ Alias ကို WHERE မှာ သုံးလို့မရပါဘူး (ORDER BY မှာ သုံးလို့ရတယ်)။ WHERE က Row တစ်ခုချင်းစီကို စစ်ပြီး HAVING က Group ကို စစ်တာပါ။',
      'CRUD လေးခုက — `SELECT` ဖတ်တာ၊ `INSERT` အသစ်ထည့်တာ၊ `UPDATE` ပြင်တာ၊ `DELETE` ဖျက်တာ။ `UPDATE`/`DELETE` ရေးတိုင်း `WHERE` ပါကြောင်း နှစ်ခါစစ်ပါ။ Production မှာ မတော်တဆ Table တစ်ခုလုံး ပြင်မိရင် ပြန်မရနိုင်ပါဘူး။ `RETURNING *` က ပြင်ဆင်ပြီး Row တွေကို ပြန်ပြပေးတယ်။',
      '`NULL` က "တန်ဖိုးမရှိ" ကို ကိုယ်စားပြုပြီး `= NULL` နဲ့ စစ်လို့မရပါဘူး — `IS NULL` / `IS NOT NULL` သုံးရပါတယ်။ `NULL + 5` က NULL ပါ။ `COALESCE(col, 0)` က NULL ကို Default တန်ဖိုးနဲ့ အစားထိုးပေးတယ်။ `COUNT(*)` က NULL ပါ ရေတွက်ပြီး `COUNT(col)` က NULL မပါ ရေတွက်ပါတယ်။ ဒီကွာခြားချက်က Analytics Query တွေမှာ အမှားများတဲ့ နေရာပါ။',
    ],
    definition:
      'SQL (Structured Query Language) is the declarative language for defining and manipulating relational data. SELECT retrieves rows and applies filtering (WHERE), grouping (GROUP BY/HAVING), projection and ordering (ORDER BY, LIMIT). INSERT, UPDATE and DELETE modify rows and should be wrapped in transactions with explicit WHERE clauses. NULL represents missing values and requires IS NULL and null-aware functions such as COALESCE.',
    why: [
      'Data Engineer ရဲ့ အလုပ်အားလုံးနီးပါးမှာ SQL ပါတယ် — Query မှန်မှ Data မှန်၊ Performance ကောင်းမှ Pipeline မြန်။',
      'NULL နဲ့ JOIN Duplication ကို နားမလည်ရင် Report ကိန်းဂဏန်းတွေ မှားတတ်ပါတယ်။',
      'Transaction-safe DML က Data မပျက်စေဖို့ အာမခံပါတယ်။',
    ],
    how: [
      'Docker နဲ့ PostgreSQL Run ပါ — `docker run --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres:16`။',
      '`psql -h localhost -U postgres` နဲ့ ချိတ်ပါ။',
      'Sample Table ဖန်တီးပြီး Data ထည့်ပါ။',
      'SELECT + WHERE + ORDER BY + LIMIT နဲ့ စမ်းပါ။',
      'UPDATE/DELETE ကို `BEGIN; ...; ROLLBACK;` နဲ့ စမ်းပြီးမှ COMMIT ပါ။',
    ],
    realWorld: [
      'E-commerce Admin Dashboard က "ဒီလ အတွင်း Cancelled ဖြစ်တဲ့ Order ၁၀ ခုကို ပြပါ" ဆိုတဲ့ Query ကို WHERE + ORDER BY + LIMIT နဲ့ ရေးတယ်။',
      'Data Engineer က Source System ကို မထိခိုက်ဘဲ Staging Table ထဲ Data Load လုပ်တဲ့ DML ရေးတယ်။',
    ],
    code: [
      {
        title: 'PostgreSQL Sample Schema နှင့် CRUD Query များ',
        language: 'sql',
        code: `CREATE TABLE customers (
  customer_id   bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name     text NOT NULL,
  email         text NOT NULL UNIQUE,
  city          text,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE orders (
  order_id     bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id  bigint NOT NULL REFERENCES customers(customer_id),
  status       text NOT NULL CHECK (status IN ('pending','paid','cancelled','refunded')),
  amount       numeric(12,2) NOT NULL CHECK (amount >= 0),
  currency     char(3) NOT NULL DEFAULT 'MMK',
  ordered_at   timestamptz NOT NULL DEFAULT now()
);

INSERT INTO customers (full_name, email, city) VALUES
  ('Aung Aung', 'aung@example.com', 'Yangon'),
  ('Su Su',     'susu@example.com', 'Mandalay'),
  ('Ko Ko',     'koko@example.com', NULL)
RETURNING customer_id, full_name;

INSERT INTO orders (customer_id, status, amount, ordered_at) VALUES
  (1, 'paid',      25000, '2026-01-05 10:00+06:30'),
  (1, 'paid',      78000, '2026-01-12 18:30+06:30'),
  (2, 'pending',   15000, '2026-01-13 09:15+06:30'),
  (2, 'cancelled', 99000, '2026-01-14 11:00+06:30'),
  (3, 'paid',      42000, '2026-01-15 20:45+06:30');

-- Filtering, sorting and limiting
SELECT order_id, amount, status, ordered_at
FROM orders
WHERE status = 'paid'
  AND amount BETWEEN 20000 AND 80000
  AND ordered_at >= timestamptz '2026-01-01 00:00+06:30'
ORDER BY amount DESC
LIMIT 10;

-- NULL handling and CASE labels
SELECT
  customer_id,
  COALESCE(city, 'Unknown') AS city,
  CASE WHEN city IS NULL THEN 'missing' ELSE 'ok' END AS city_status
FROM customers
WHERE email LIKE '%@example.com'
ORDER BY customer_id;

-- Safe UPDATE with RETURNING
UPDATE orders
SET status = 'refunded'
WHERE order_id = 4 AND status = 'paid'
RETURNING order_id, status;

-- DELETE only rows that match a condition
DELETE FROM orders
WHERE status = 'cancelled' AND ordered_at < timestamptz '2026-01-01 00:00+06:30';`,
        note: 'Production မှာ UPDATE/DELETE မလုပ်ခင် တူညီတဲ့ WHERE နဲ့ SELECT COUNT(*) ကို အရင်စစ်ပါ။',
      },
    ],
    comparison: {
      title: 'Laravel Eloquent နှင့် SQL',
      rows: [
        { aspect: 'Read', fullstack: '`Order::where("status", "paid")->orderByDesc("amount")->limit(10)->get()`။', dataEngineering: '`SELECT ... WHERE ... ORDER BY ... LIMIT 10`။' },
        { aspect: 'Insert', fullstack: '`Order::create($data)`။', dataEngineering: '`INSERT INTO ... VALUES ... RETURNING *`။' },
        { aspect: 'Safety', fullstack: 'Mass Assignment Guard။', dataEngineering: '`WHERE` စစ်၊ Transaction၊ `RETURNING`။' },
      ],
    },
    prerequisites: ['MySQL/PostgreSQL CRUD အတွေ့အကြုံ', 'Docker (PostgreSQL Run ဖို့)'],
    mistakes: [
      '`WHERE amount = NULL` ရေးတာ — ဘယ်တော့မှ မမှန်ပါဘူး၊ `IS NULL` သုံးပါ။',
      '`DELETE FROM orders` ကို WHERE မပါဘဲ Run တာ။',
      '`NOT IN (subquery with NULL)` က ဘယ်တော့မှ မမှန်တာ — `NOT EXISTS` သုံးပါ။',
      '`LIMIT` မပါဘဲ Sorting လုပ်ပြီး ကြီးမားတဲ့ Result ဆွဲတာ။',
    ],
    exercises: [
      'Paid Order တွေကို ပမာဏကြီးစဉ် စီပြီး Top 5 ထုတ်ပါ။',
      'City မရှိတဲ့ Customer တွေကို `IS NULL` နဲ့ ရှာပါ။',
      'Order တစ်ခုကို `BEGIN; UPDATE ...; ROLLBACK;` နဲ့ စမ်းပြီး မပြောင်းသွားကြောင်း စစ်ပါ။',
    ],
    quiz: [
      {
        question: '`WHERE amount = NULL` က ဘာကြောင့် မှားပါသလဲ?',
        options: ['Syntax Error ဖြစ်လို့', 'NULL နဲ့ `=` နှိုင်းယှဉ်တာ UNKNOWN ဖြစ်လို့ ဘယ်တော့မှ မမှန်တာမို့', 'amount က numeric မဟုတ်လို့', 'WHERE မှာ NULL မသုံးရလို့'],
        answer: 1,
        explanation: 'NULL က unknown ဖြစ်တဲ့အတွက် `= NULL` က true မဖြစ်ပါဘူး။ `IS NULL` ကို သုံးရပါတယ်။',
      },
      {
        question: '`COUNT(*)` နဲ့ `COUNT(col)` ကွာခြားချက်က?',
        options: ['တူတူပဲ', '`COUNT(*)` က NULL ပါ ရေတွက်ပြီး `COUNT(col)` က NULL မပါ', '`COUNT(col)` က ပိုမြန်တယ်', '`COUNT(*)` က NULL မပါ'],
        answer: 1,
        explanation: 'COUNT(*) က row အားလုံးကို ရေတွက်ပြီး COUNT(col) က col မှာ NULL မဟုတ်တဲ့ row တွေကိုပဲ ရေတွက်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Sales Dataset CRUD Lab',
      brief: 'PostgreSQL မှာ orders/customers Table ဖန်တီးပြီး CRUD Query ၁၀ ခုကို ရေးပြီး Result ကို မှတ်တမ်းတင်ပါ။',
      deliverables: ['schema.sql + seed.sql', 'queries.sql (10 queries)', 'Query output', 'NULL pitfalls ၂ ခု ရှင်းလင်းချက်'],
    },
    resourceIds: ['postgres-docs', 'postgres-tutorial', 'sqlbolt', 'mysql-docs'],
    completion: ['SELECT/WHERE/ORDER/LIMIT ကို သုံးနိုင်ရမယ်။', 'NULL ကို မှန်ကန်စွာ ကိုင်တွယ်နိုင်ရမယ်။', 'PostgreSQL ကို Docker နဲ့ Run နိုင်ရမယ်။'],
    tags: ['sql', 'postgresql', 'crud', 'null'],
  },
  {
    title: 'JOINs, GROUP BY, HAVING နှင့် Subqueries',
    titleEn: 'JOINs, Aggregations, GROUP BY/HAVING & Subqueries',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Table များစွာကို ပေါင်းခြင်း၊ Aggregate တွက်ခြင်း၊ Group စစ်ထုတ်ခြင်းနဲ့ Subquery ရေးခြင်းကို လက်တွေ့ Query များနဲ့ လေ့လာပါမယ်။',
    topics: ['JOINs', 'GROUP BY and HAVING', 'Subqueries', 'Aggregate functions', 'Query correctness'],
    objectives: [
      'INNER, LEFT, RIGHT, FULL, CROSS JOIN ကို ဘယ်အချိန်သုံးမလဲ သိမယ်။',
      'JOIN ကြောင့် Row များလာတဲ့ (Fan-out) ပြဿနာကို ရှာနိုင်မယ်။',
      'GROUP BY နဲ့ Aggregate လုပ်ပြီး HAVING နဲ့ Group ကို စစ်နိုင်မယ်။',
      'Scalar, IN, EXISTS Subquery ကို ရေးနိုင်မယ်။',
    ],
    myanmar: [
      'JOIN က Table နှစ်ခုကို Key တူတဲ့ Row တွေ ဆက်စပ်ပေးတာပါ။ `INNER JOIN` က နှစ်ဖက်လုံးမှာ တူတဲ့ Row တွေပဲ ပြန်တယ်။ `LEFT JOIN` က ဘယ်ဘက် Table ရဲ့ Row အားလုံးကို ထိန်းထားပြီး ညာဘက်မှာ မတွေ့ရင် NULL ထည့်တယ်။ "Order မရှိတဲ့ Customer" ကို ရှာချင်ရင် `LEFT JOIN ... WHERE o.order_id IS NULL` သုံးပါတယ်။ JOIN ရင် ဘယ် Table ရဲ့ Column လဲ `.` နဲ့ ရှင်းရှင်းလင်းလင်း ရေးပါ။',
      'Aggregate Function တွေက `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`။ `GROUP BY` မပါရင် Table တစ်ခုလုံးကို Group တစ်ခုအဖြစ် ယူတယ်။ GROUP BY လုပ်ရင် SELECT မှာ Group Key သို့မဟုတ် Aggregate ပဲ ထည့်ရပါတယ်။ `WHERE` က Group မဖွဲ့ခင် Row ကို စစ်ပြီး `HAVING` က Group ဖွဲ့ပြီးမှ စစ်တယ် — "Order ၅ ခုအထက် ရှိတဲ့ Customer" က HAVING ပါ။',
      'JOIN Fan-out ဆိုတာ One-to-Many Table ကို JOIN လုပ်ရင် Parent Row တွေ ထပ်လာတာပါ။ ဥပမာ orders JOIN order_items လုပ်ပြီး `SUM(orders.amount)` တွက်ရင် Order တစ်ခုကို Item အရေအတွက်အလိုက် ထပ်တွက်မိတယ်။ ဒါကြောင့် Aggregate မလုပ်ခင် Grain (Row တစ်ခုက ဘာကို ကိုယ်စားပြုလဲ) ကို စဉ်းစားပါ။ လိုအပ်ရင် Subquery/CTE နဲ့ အရင် Aggregate လုပ်ပြီးမှ Join ပါ။',
    ],
    definition:
      'Joins combine rows from two or more relations based on a join condition; LEFT JOIN preserves all left-side rows and fills unmatched right-side columns with NULL. GROUP BY collapses rows into groups per distinct key so aggregate functions can compute counts, sums and averages per group; HAVING filters groups after aggregation while WHERE filters rows before it. Subqueries nest a query inside another to compute scalar values, sets for IN/EXISTS or derived tables.',
    why: [
      'လုပ်ငန်းမေးခွန်းအများစုက Table များစွာကို ပေါင်းပြီး Group လုပ်ရတာပါ။',
      'Fan-out မသိရင် Revenue Report ကို ထပ်တွက်မိတာမျိုး ဖြစ်တတ်ပါတယ်။',
      'EXISTS/NOT EXISTS က Data Quality (Orphan Record) ရှာဖို့ အသုံးများပါတယ်။',
    ],
    how: [
      'မေးခွန်းကို Grain အရင် သတ်မှတ်ပါ (ဥပမာ Order တစ်ခုချင်း၊ Customer တစ်ခုချင်း)။',
      'လိုတဲ့ Table တွေနဲ့ Join Key ကို ရွေးပါ။',
      'WHERE နဲ့ မလိုတဲ့ Row တွေ ဖယ်ပါ။',
      'GROUP BY + Aggregate လုပ်ပါ။',
      'Group ကို စစ်ချင်ရင် HAVING၊ Subquery/CTE နဲ့ ရှင်းရှင်းလင်းလင်း ခွဲပါ။',
    ],
    realWorld: [
      'Customer အလိုက် Total Spend နဲ့ Order Count ကို LEFT JOIN + GROUP BY နဲ့ တွက်တယ်။',
      'Order ရှိပေမယ့် Customer မရှိတဲ့ Orphan Row ကို `NOT EXISTS` နဲ့ ရှာတယ်။',
    ],
    code: [
      {
        title: 'Analytical JOIN + GROUP BY နှင့် Fan-out ရှင်းလင်းပုံ',
        language: 'sql',
        code: `-- Grain: one row per customer, including customers with zero orders
SELECT
  c.customer_id,
  c.full_name,
  COUNT(o.order_id)                          AS order_count,
  COUNT(*) FILTER (WHERE o.status = 'paid')  AS paid_orders,
  COALESCE(SUM(o.amount) FILTER (WHERE o.status = 'paid'), 0) AS paid_revenue
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.full_name
HAVING COUNT(o.order_id) >= 1
ORDER BY paid_revenue DESC;

-- Orders that have no matching customer (orphans)
SELECT o.order_id, o.customer_id
FROM orders o
WHERE NOT EXISTS (
  SELECT 1 FROM customers c WHERE c.customer_id = o.customer_id
);

-- Subquery: customers whose average paid order is above the overall average
SELECT customer_id, ROUND(AVG(amount), 2) AS avg_paid
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING AVG(amount) > (
  SELECT AVG(amount) FROM orders WHERE status = 'paid'
);

-- Fan-out warning: joining items multiplies each order row
-- Suppose order 1 has 3 items and order 2 has 2 items:
-- SELECT COUNT(*) FROM orders o JOIN order_items i USING (order_id);
-- returns 5 rows, not 2. Aggregate the child table first:
SELECT o.order_id, o.amount, COALESCE(i.item_count, 0) AS item_count
FROM orders o
LEFT JOIN (
  SELECT order_id, COUNT(*) AS item_count
  FROM order_items
  GROUP BY order_id
) i ON i.order_id = o.order_id
ORDER BY o.order_id;`,
        note: '`FILTER (WHERE ...)` က PostgreSQL ရဲ့ အားသာချက်ဖြစ်ပြီး Conditional Aggregate ကို ရှင်းရှင်းလင်းလင်း ရေးနိုင်စေတယ်။',
      },
    ],
    comparison: {
      title: 'Eloquent Relationship နှင့် SQL JOIN',
      rows: [
        { aspect: 'One-to-many', fullstack: '`$customer->orders` (N+1 ဖြစ်နိုင်တယ်)။', dataEngineering: '`LEFT JOIN` + `GROUP BY` တစ်ချက်တည်း။' },
        { aspect: 'Filter Group', fullstack: '`havingRaw` သို့မဟုတ် Collection filter။', dataEngineering: '`HAVING` (Group), `WHERE` (Row)။' },
        { aspect: 'Fan-out', fullstack: '`withSum` က Subquery ကို သုံးတယ်။', dataEngineering: 'Child Table ကို အရင် Aggregate လုပ်ပြီးမှ Join။' },
      ],
    },
    prerequisites: ['Phase 04 Lesson 1', 'Primary/Foreign Key အခြေခံ'],
    mistakes: [
      'LEFT JOIN ပြီး ညာဘက် Table Column ကို WHERE မှာ စစ်တာ — INNER JOIN ဖြစ်သွားတယ်။',
      'One-to-many JOIN ပြီး Parent Amount ကို SUM လုပ်တာ — ထပ်တွက်တယ်။',
      '`NOT IN (subquery)` မှာ NULL ပါလာတာ — Result ဗလာဖြစ်တယ်။ `NOT EXISTS` သုံးပါ။',
      'SELECT မှာ GROUP BY မပါတဲ့ Column ထည့်တာ။',
    ],
    exercises: [
      'Customer တစ်ယောက်ချင်းရဲ့ paid revenue ကို တွက်ပါ။',
      'Order မရှိတဲ့ Customer တွေကို LEFT JOIN နဲ့ ရှာပါ။',
      'Overall Average ထက် မြင့်တဲ့ Customer တွေကို Subquery နဲ့ ရှာပါ။',
      'Order ၃ ခုအထက် ရှိတဲ့ Customer တွေကို HAVING နဲ့ ရှာပါ။',
    ],
    quiz: [
      {
        question: 'GROUP ဖွဲ့ပြီးမှ စစ်ထုတ်ချင်ရင် ဘယ်ဟာကို သုံးသလဲ?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        answer: 1,
        explanation: 'WHERE က Row တစ်ခုချင်းကို စစ်ပြီး HAVING က GROUP BY ပြီးနောက် Group တွေကို စစ်ထုတ်ပါတယ်။',
      },
      {
        question: 'orders JOIN order_items ပြီး SUM(orders.amount) လုပ်ရင် ဘာဖြစ်နိုင်လဲ?',
        options: ['မှန်တယ်', 'Order တစ်ခုကို Item အရေအတွက်အလိုက် ထပ်တွက်နိုင်တယ်', 'Error ဖြစ်တယ်', 'NULL ဖြစ်သွားတယ်'],
        answer: 1,
        explanation: 'One-to-many JOIN က Parent Row ကို ပွားစေလို့ SUM ကို ထပ်တွက်မိနိုင်ပါတယ်။ Child Table ကို အရင် aggregate လုပ်ပါ။',
      },
    ],
    miniProject: {
      title: 'Sales Analytics SQL Pack',
      brief: 'Customer, Order, OrderItem Table တွေနဲ့ Business မေးခွန်း ၈ ခုကို SQL နဲ့ ဖြေပါ။',
      deliverables: ['Schema + seed', '8 analytical queries', 'Grain explanation per query', 'Fan-out trap တစ်ခု ရှင်းလင်းချက်'],
    },
    resourceIds: ['postgres-docs', 'pgexercises', 'sqlbolt', 'mode-sql'],
    completion: ['JOIN အမျိုးအစားတွေကို ရွေးသုံးနိုင်ရမယ်။', 'GROUP BY/HAVING ကို မှန်ကန်စွာ ရေးနိုင်ရမယ်။', 'Fan-out ကို ရှာပြီး ပြင်နိုင်ရမယ်။'],
    tags: ['sql', 'joins', 'group-by', 'subqueries'],
  },
  {
    title: 'CTEs နှင့် Window Functions များ',
    titleEn: 'CTEs & Window Functions for Analytical SQL',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Query ကို အဆင့်လိုက် ဖတ်ရလွယ်အောင် CTE ရေးခြင်းနဲ့ Ranking, Running Total, Lag/Lead စတဲ့ Window Function တွေကို လေ့လာပါမယ်။',
    topics: ['CTEs', 'Window Functions', 'ROW_NUMBER, RANK, DENSE_RANK', 'Running totals and LAG/LEAD', 'Top-N per group and deduplication'],
    objectives: [
      'WITH (CTE) နဲ့ Complex Query ကို အဆင့်လိုက် ခွဲရေးနိုင်မယ်။',
      'Window Function ရဲ့ OVER (PARTITION BY ... ORDER BY ...) ကို နားလည်မယ်။',
      'ROW_NUMBER/RANK/DENSE_RANK ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
      'Running Total, Moving Average, LAG/LEAD, Top-N per Group ကို ရေးနိုင်မယ်။',
    ],
    myanmar: [
      'CTE (Common Table Expression) ကို `WITH name AS (SELECT ...) SELECT ... FROM name` လို့ ရေးပါတယ်။ Subquery ကို အပေါ်မှာ နာမည်ပေးပြီး ခွဲရေးတာပါ။ Query ကို အဆင့်လိုက် ဖတ်ရလွယ်သွားပြီး ပြန်သုံးလို့လည်း ရပါတယ်။ Data Engineer အနေနဲ့ CTE ကို Staging → Cleaned → Aggregated ဆိုပြီး အဆင့်ခွဲရေးဖို့ အသုံးများပါတယ်။',
      'Window Function က Row တွေကို မကျဉ်းမသွားစေဘဲ (GROUP BY လို မပေါင်းဘဲ) အခြား Row တွေနဲ့ နှိုင်းယှဉ်တွက်ချက်ပေးတယ်။ ပုံစံက `FUNCTION() OVER (PARTITION BY ... ORDER BY ...)`။ ဥပမာ `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY ordered_at DESC)` က Customer တစ်ယောက်ချင်းရဲ့ နောက်ဆုံး Order ကို ရွေးဖို့ သုံးတယ်။ `SUM(amount) OVER (PARTITION BY customer_id ORDER BY ordered_at)` က Running Total ဖြစ်တယ်။',
      'Ranking Function တွေ ကွာခြားချက်က — `ROW_NUMBER` က 1,2,3,4 (ထပ်တန်ဖိုးရှိရင် မည်သူ့ကို မဆို ကြိုက်သလို)၊ `RANK` က 1,1,3 (ထပ်ရင် နောက်နံပါတ် ကျော်)၊ `DENSE_RANK` က 1,1,2 (မကျော်)။ `LAG(col) OVER (...)` က ယခင်တန်ဖိုး၊ `LEAD` က နောက်တန်ဖိုး၊ `FIRST_VALUE/LAST_VALUE` က အစ/အဆုံးတန်ဖိုး။ `AVG() OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` က 7 ရက် Moving Average ပါ။ Deduplication အတွက် CTE + ROW_NUMBER က အသုံးအများဆုံး Pattern ပါ။',
    ],
    definition:
      'A Common Table Expression (WITH clause) names a subquery so a complex statement can be expressed as readable, composable steps; it can be recursive. Window functions compute values across a set of rows related to the current row without collapsing them, defined by OVER (PARTITION BY ... ORDER BY ... frame). They enable ranking per group, running totals, moving averages, previous/next row comparisons and deduplication.',
    why: [
      'Analytics Query ရဲ့ 80% ဟာ "Group အလိုက် Top-N"၊ "Running Total"၊ "နောက်ဆုံးတစ်ခု" စတဲ့ မေးခွန်းတွေပါ။',
      'Window Function မသိရင် Self-JOIN တွေနဲ့ ရှုပ်ရှုပ်ထွေးထွေး ရေးရတယ်၊ နှေးတယ်။',
      'CTE က Query ကို ဖတ်ရလွယ်စေပြီး dbt Model ရေးတဲ့အခါ အခြေခံဖြစ်တယ်။',
    ],
    how: [
      'Query ကို အဆင့်ခွဲပါ (staged CTE)။',
      'Window Function ရဲ့ Partition Key နဲ့ Order Key ကို သတ်မှတ်ပါ။',
      'Frame (ROWS/RANGE BETWEEN) လိုအပ်လား စဉ်းစားပါ။',
      'Ranking/Dedup ရလဒ်ကို အပြင်မှာ WHERE/QUALIFY နဲ့ စစ်ပါ။',
      'EXPLAIN နဲ့ Window Sort Cost ကို စစ်ပါ။',
    ],
    realWorld: [
      'E-commerce: Customer တစ်ယောက်ချင်းရဲ့ နောက်ဆုံးဝယ်တဲ့ Order ကို ROW_NUMBER နဲ့ ရွေးတယ်။',
      'Bank: Account တစ်ခုချင်းရဲ့ Running Balance ကို SUM() OVER (PARTITION BY account ORDER BY txn_date) နဲ့ တွက်တယ်။',
    ],
    code: [
      {
        title: 'Top-N per Group, Deduplication နှင့် Running Total',
        language: 'sql',
        code: `-- 1) Latest order per customer
WITH ranked_orders AS (
  SELECT
    o.*,
    ROW_NUMBER() OVER (
      PARTITION BY customer_id
      ORDER BY ordered_at DESC, order_id DESC
    ) AS rn
  FROM orders o
)
SELECT customer_id, order_id, amount, ordered_at
FROM ranked_orders
WHERE rn = 1
ORDER BY customer_id;

-- 2) Top 2 paid orders per customer with ties handled by DENSE_RANK
WITH paid AS (
  SELECT customer_id, order_id, amount,
         DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS rnk
  FROM orders
  WHERE status = 'paid'
)
SELECT * FROM paid WHERE rnk <= 2 ORDER BY customer_id, rnk;

-- 3) Running total and previous order amount per customer
SELECT
  customer_id,
  order_id,
  ordered_at,
  amount,
  SUM(amount) OVER (
    PARTITION BY customer_id ORDER BY ordered_at
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total,
  amount - LAG(amount, 1, 0) OVER (
    PARTITION BY customer_id ORDER BY ordered_at
  ) AS diff_from_previous
FROM orders
WHERE status = 'paid'
ORDER BY customer_id, ordered_at;

-- 4) 3-order moving average (frame matters!)
SELECT
  customer_id, ordered_at, amount,
  ROUND(AVG(amount) OVER (
    PARTITION BY customer_id ORDER BY ordered_at
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ), 2) AS moving_avg_3
FROM orders
WHERE status = 'paid'
ORDER BY customer_id, ordered_at;

-- 5) RANK vs DENSE_RANK difference on ties: 100, 100, 90 -> 1,1,3 / 1,1,2
SELECT amount,
       RANK()       OVER (ORDER BY amount DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY amount DESC) AS dense_rnk,
       ROW_NUMBER() OVER (ORDER BY amount DESC, order_id) AS row_num
FROM orders;`,
        note: 'Dedup အတွက် ROW_NUMBER ကို CTE ထဲမှာ တွက်ပြီး အပြင်မှာ `rn = 1` နဲ့ စစ်တာ အသုံးအများဆုံး Pattern ပါ။',
      },
    ],
    comparison: {
      title: 'Collection Sorting/Loop နှင့် Window Function',
      rows: [
        { aspect: 'Top-N per Group', fullstack: '`groupBy()->map(fn($g) => $g->sortByDesc(...)->take(n))` — Memory များတယ်။', dataEngineering: '`ROW_NUMBER() OVER (PARTITION BY ...)` — DB ထဲမှာ တွက်တယ်။' },
        { aspect: 'Running Total', fullstack: 'Loop နဲ့ ထပ်ပေါင်းတယ်။', dataEngineering: '`SUM() OVER (ORDER BY ... ROWS BETWEEN ...)`။' },
      ],
    },
    prerequisites: ['Phase 04 Lesson 2 (JOIN/GROUP BY/Subquery)', 'PostgreSQL running locally'],
    mistakes: [
      'Dedup အတွက် ORDER BY မတိကျတာ — ဘယ် Row ရမလဲ မသေချာတာ။',
      'Frame (ROWS BETWEEN) မသတ်မှတ်ဘဲ Moving Average လုပ်တာ — Default Frame က RANGE ဖြစ်လို့ မတူတတ်ဘူး။',
      'Window Function ကို WHERE မှာ တိုက်ရိုက် စစ်တာ — CTE/Subquery ထဲ ထည့်ပြီးမှ စစ်ရပါတယ်။',
      'NULL Ordering (NULLS FIRST/LAST) ကို မစဉ်းစားတာ။',
    ],
    exercises: [
      'Customer တစ်ယောက်ချင်းရဲ့ နောက်ဆုံး Order ကို ROW_NUMBER နဲ့ ရွေးပါ။',
      'Account တစ်ခုချင်းရဲ့ Running Total ကို တွက်ပါ။',
      'LAG နဲ့ ယခင် Order နဲ့ ကွာခြားချက်ကို တွက်ပါ။',
      'Dense Rank နဲ့ Category အလိုက် Top 3 ရွေးပါ။',
    ],
    quiz: [
      {
        question: 'တူညီတဲ့ တန်ဖိုးတွေ ရှိရင် RANK က 1,1,3 ပေးပြီး DENSE_RANK က ဘာပေးပါသလဲ?',
        options: ['1,2,3', '1,1,2', '1,1,3', '2,2,2'],
        answer: 1,
        explanation: 'DENSE_RANK က နံပါတ် မကျော်ဘဲ 1,1,2 ပေးပါတယ်။ RANK က 1,1,3 ပေးပါတယ်။',
      },
      {
        question: 'Window Function နဲ့ GROUP BY ရဲ့ အဓိက ကွာခြားချက်က?',
        options: ['တူတူပဲ', 'Window Function က Row တွေကို မပေါင်းဘဲ တစ်ခုချင်းစီအတွက် တွက်ပေးတယ်', 'GROUP BY က ပိုမြန်တယ်', 'Window Function မှာ ORDER BY မသုံးရ'],
        answer: 1,
        explanation: 'Window Function က Original Row တွေကို ထိန်းထားပြီး အခြား Row တွေနဲ့ နှိုင်းယှဉ်တွက်ချက်ပေးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Customer Analytics with Windows',
      brief: 'Orders Data ကနေ Latest Order, Running Total, Moving Average, Top-N per Group ကို Window Function နဲ့ ထုတ်ပါ။',
      deliverables: ['CTE-based queries', 'Output table ၄ ခု', 'RANK vs DENSE_RANK vs ROW_NUMBER နှိုင်းယှဉ်ချက်', 'Frame မသတ်မှတ်ရင် ဖြစ်တဲ့ ပြဿနာ ရှင်းလင်းချက်'],
    },
    resourceIds: ['postgres-docs', 'mode-sql', 'pgexercises', 'use-index-luke'],
    completion: ['CTE နဲ့ Query ခွဲရေးနိုင်ရမယ်။', 'Ranking/Window Function တွေ ရေးနိုင်ရမယ်။', 'Dedup နဲ့ Top-N Pattern ကို သိရမယ်။'],
    tags: ['sql', 'cte', 'window-functions', 'analytics'],
  },
  {
    title: 'Indexes, EXPLAIN နှင့် Query Optimization',
    titleEn: 'Indexing, EXPLAIN & Query Optimization',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '85 minutes',
    summary:
      'Index ဘယ်လိုအလုပ်လုပ်လဲ၊ EXPLAIN ANALYZE ဖတ်နည်း၊ Query နှေးတဲ့ အကြောင်းရင်းနဲ့ မြန်အောင် ပြင်နည်းကို လက်တွေ့ လေ့လာပါမယ်။',
    topics: ['Indexing', 'B-tree indexes', 'Query Optimization', 'EXPLAIN and EXPLAIN ANALYZE', 'Composite and partial indexes'],
    objectives: [
      'B-tree Index က Query ကို ဘယ်လိုမြန်စေလဲ ရှင်းပြနိုင်မယ်။',
      'EXPLAIN ANALYZE Output ကို ဖတ်နိုင်မယ် (Seq Scan, Index Scan, Nested Loop, Hash Join, cost, rows, actual time)။',
      'Index မသုံးတဲ့ Query Pattern တွေကို ရှာနိုင်မယ်။',
      'Composite, Covering, Partial Index ကို သင့်တော်သလို ဖန်တီးနိုင်မယ်။',
    ],
    myanmar: [
      'Index က Book ရဲ့ အညွှန်း (Table of Contents) နဲ့ တူတယ်။ Index မရှိရင် Database က Row အားလုံးကို တစ်ခုချင်း ဖတ်ရတယ် (Seq Scan)။ Index ရှိရင် B-tree သုံးပြီး လိုတဲ့ Row တွေကို လျင်မြန်စွာ ရှာနိုင်တယ်။ ဒါပေမယ့် Index ကိုလည်း INSERT/UPDATE တိုင်း Update လုပ်ရတဲ့အတွက် Write နှေးစေတယ်၊ Disk ပိုသုံးတယ်။ ဒါကြောင့် Index ကို Query Pattern နဲ့ ကိုက်ညီအောင် ထည့်ရပါတယ်။',
      'PostgreSQL မှာ Default Index က B-tree ဖြစ်ပြီး `=`, `<`, `>`, `BETWEEN`, `ORDER BY` တွေအတွက် ကောင်းတယ်။ Composite Index `(customer_id, ordered_at)` က ပထမ Column ပါမှ သုံးနိုင်တဲ့ Leftmost Prefix Rule ရှိတယ်။ `WHERE status = "paid"` လို သေးငယ်တဲ့ အစုအတွက် Partial Index က သေးပြီး မြန်တယ်။ Function သုံးထားတဲ့ Column (`WHERE lower(email) = ...`) ကို သုံးချင်ရင် Expression Index လိုတယ်။',
      'Query နှေးတဲ့အခါ ပထမဆုံးလုပ်ရမှာက `EXPLAIN (ANALYZE, BUFFERS) SELECT ...` နဲ့ Plan ကို ကြည့်တာပါ။ `Seq Scan` က Row အားလုံး ဖတ်နေတာ၊ `Index Scan`/`Index Only Scan` က Index သုံးနေတာ။ `rows=1000` (planner ခန့်မှန်း) နဲ့ `actual rows=500000` ကွာနေရင် Statistics မမှန်တာ (`ANALYZE` လိုတာ)။ `Nested Loop` ထဲမှာ ကြီးမားတဲ့ Row တွေ ပြန်လုပ်နေရင် Hash Join ဖြစ်အောင် Join Order/Index ကို ချိန်ပါ။ Join Column နှစ်ဖက်လုံးမှာ Index/Appropriate Type ရှိဖို့ လိုတယ်။',
    ],
    definition:
      'An index is an auxiliary data structure (most commonly a B-tree) that lets the database locate rows without scanning the whole table. EXPLAIN shows the planner’s chosen plan with estimated costs; EXPLAIN ANALYZE executes the query and reports actual times and row counts. Query optimization uses accurate statistics, selective predicates, sargable conditions, appropriate composite/covering/partial indexes, correct join strategies and avoidance of unnecessary sorting or repeated scans.',
    why: [
      'Data များလာတဲ့အခါ Index မရှိတဲ့ Query က စက္ကန့်ကနေ မိနစ်အထိ ကြာနိုင်ပါတယ်။',
      'EXPLAIN ဖတ်တတ်ခြင်းက "ဘာကြောင့်နှေးလဲ" ဆိုတာကို ခန့်မှန်းတာမဟုတ်ဘဲ သက်သေနဲ့ သိနိုင်စေတယ်။',
      'Interview မှာ Slow Query ကို ဘယ်လိုကိုင်တွယ်မလဲ မေးတာ အဖြစ်များပါတယ်။',
    ],
    how: [
      'Slow Query ကို ရှာပါ (pg_stat_statements / Log / Slow Query Log)။',
      '`EXPLAIN (ANALYZE, BUFFERS)` နဲ့ Plan ကို ကြည့်ပါ။',
      'အကြီးဆုံးကုန်ကျတဲ့ Node (Seq Scan, Sort, Hash, Nested Loop) ကို ရှာပါ။',
      'Filter/Join/Sort Column တွေအတွက် Index ထည့်ပါ (Composite/Partial/Covering စဉ်းစားပါ)။',
      'ပြန်တိုင်းပါ — Before/After အချိန်နဲ့ Rows ကို နှိုင်းယှဉ်ပါ။',
    ],
    realWorld: [
      'Orders Table ၁၀ သန်း Row မှာ `WHERE customer_id = ? ORDER BY ordered_at DESC LIMIT 20` ကို `(customer_id, ordered_at DESC)` Composite Index နဲ့ မြန်စေတယ်။',
      'Data Warehouse Load မလုပ်ခင် Index တွေကို ဖြုတ်ထားပြီး Load ပြီးမှ ပြန်တည်ဆောက်တာက ပိုမြန်တယ်။',
    ],
    code: [
      {
        title: 'Index ဖန်တီးခြင်းနှင့် EXPLAIN ANALYZE ဖတ်ခြင်း',
        language: 'sql',
        code: `-- Problem query: no index on customer_id / ordered_at
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, amount, ordered_at
FROM orders
WHERE customer_id = 42 AND status = 'paid'
ORDER BY ordered_at DESC
LIMIT 20;

-- Composite index matching filter + sort (leftmost prefix: customer_id first)
CREATE INDEX idx_orders_customer_paid_ordered_at
  ON orders (customer_id, ordered_at DESC)
  WHERE status = 'paid';

-- Re-run the same EXPLAIN: expect Index Scan + Limit (no big Sort)
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, amount, ordered_at
FROM orders
WHERE customer_id = 42 AND status = 'paid'
ORDER BY ordered_at DESC
LIMIT 20;

-- Covering index for a hot aggregate (Index Only Scan)
CREATE INDEX idx_orders_cover_paid
  ON orders (customer_id) INCLUDE (amount)
  WHERE status = 'paid';

-- Sargable vs non-sargable predicate
-- BAD: function on indexed column disables the index
SELECT * FROM orders WHERE date_trunc('day', ordered_at) = date '2026-01-10';
-- GOOD: range predicate uses the index
SELECT * FROM orders
WHERE ordered_at >= timestamptz '2026-01-10 00:00+06:30'
  AND ordered_at <  timestamptz '2026-01-11 00:00+06:30';

-- Refresh planner statistics after bulk loads
ANALYZE orders;

-- Find unused/duplicate indexes (PG 9.2+)
SELECT relname, indexrelname, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan ASC
LIMIT 20;`,
        note: 'Output မှာ `Planning Time`, `Execution Time`, `Buffers: shared hit/read`, `Rows Removed by Filter` ကို အဓိကကြည့်ပါ။',
      },
    ],
    comparison: {
      title: 'Eloquent `where` နှင့် Index/Explain',
      rows: [
        { aspect: 'Query ရေးပုံ', fullstack: '`Order::where("customer_id", $id)->latest()->limit(20)->get()`။', dataEngineering: 'Plan ကြည့်ပြီး Index က ညာဘက် Column ကို ထောက်ပံ့လား စစ်တယ်။' },
        { aspect: 'နှေးတဲ့အခါ', fullstack: 'Query Log ကြည့်တယ်။', dataEngineering: 'pg_stat_statements + EXPLAIN (ANALYZE, BUFFERS)။' },
      ],
    },
    prerequisites: ['Phase 04 Lesson 1–3', 'PostgreSQL local instance'],
    mistakes: [
      'Column အားလုံးကို Index ထည့်တာ — Write နှေးပြီး Disk ကုန်တယ်။',
      'Composite Index ရဲ့ Leftmost Column ကို မသုံးဘဲ ကျော်သုံးတာ။',
      'Column ပေါ်မှာ Function (`lower`, `date_trunc`) သုံးပြီး Index မသုံးမိအောင် လုပ်တာ။',
      '`EXPLAIN ANALYZE` ကို UPDATE/DELETE ပေါ် Run တာ — Query က အမှန်တကယ် Run သွားတယ်။',
    ],
    exercises: [
      'Orders Table မှာ Row 1 သန်း ထည့်ပြီး Seq Scan နဲ့ Index Scan အချိန် နှိုင်းယှဉ်ပါ။',
      'Composite Index တစ်ခု ဖန်တီးပြီး EXPLAIN Output ပြောင်းလဲမှုကို မှတ်တမ်းတင်ပါ။',
      'Function သုံးထားတဲ့ WHERE ကို Range Predicate ပြင်ပြီး အချိန်နှိုင်းယှဉ်ပါ။',
    ],
    quiz: [
      {
        question: 'B-tree Index ရဲ့ Leftmost Prefix Rule အရ `(customer_id, ordered_at)` Index ကို ဘယ် Query က သုံးနိုင်လဲ?',
        options: ['`WHERE ordered_at > ...` ပဲ', '`WHERE customer_id = 1` ချက်ချင်း', '`WHERE status = "paid"` ပဲ', 'ဘယ် Query မှ မသုံးဘူး'],
        answer: 1,
        explanation: 'Composite B-tree Index ကို ပထမ (Leftmost) Column ပါတဲ့ Predicate နဲ့ စသုံးနိုင်ပါတယ်။ ordered_at ပဲ စစ်ရင် သုံးလို့မရပါဘူး။',
      },
      {
        question: 'EXPLAIN Output မှာ `Seq Scan` ကို မြင်ရပြီး Row များစွာထဲက အနည်းငယ်ကိုပဲ လိုတာဆိုရင် ဘာလုပ်သင့်လဲ?',
        options: ['Table ကို ဖျက်ပါ', 'သက်ဆိုင်တဲ့ Column ပေါ်မှာ Index ထည့်ပြီး ပြန်တိုင်းပါ', 'LIMIT ကို ဖျက်ပါ', 'ORDER BY ထပ်ထည့်ပါ'],
        answer: 1,
        explanation: 'Selective Predicate အတွက် Index ထည့်ခြင်းက Seq Scan ကို Index Scan ပြောင်းနိုင်ပြီး ဖတ်ရတဲ့ Row ကို လျှော့ချပေးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Slow Query Investigation Report',
      brief: 'Row 1 သန်းရှိတဲ့ Orders Table မှာ Query ၃ ခုကို EXPLAIN ANALYZE လုပ်ပြီး Index ထည့်ကာ Before/After Report ရေးပါ။',
      deliverables: ['Seed script', 'Before EXPLAIN output', 'Index DDL', 'After EXPLAIN output', 'အချိန်နှိုင်းယှဉ်ချက်'],
    },
    resourceIds: ['use-index-luke', 'postgres-docs', 'pgexercises', 'mode-sql'],
    completion: ['EXPLAIN Output ကို ဖတ်နိုင်ရမယ်။', 'Index သင့်တော်သလို ဖန်တီးနိုင်ရမယ်။', 'Slow Query ကို သက်သေနဲ့ မြန်အောင်လုပ်နိုင်ရမယ်။'],
    tags: ['sql', 'index', 'explain', 'performance'],
  },
  {
    title: 'Normalization, Transactions/ACID, PostgreSQL vs MySQL, Replication နှင့် Partitioning',
    titleEn: 'Database Design: Normalization, Transactions, ACID, Replication, Partitioning & Analytical Databases',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '95 minutes',
    summary:
      'Database ဒီဇိုင်းဆွဲပုံ၊ Transaction/ACID၊ PostgreSQL နဲ့ MySQL ကွာခြားချက်၊ Replication/Partitioning နဲ့ Analytical Database နဲ့ ဘာကွာလဲ လေ့လာပါမယ်။',
    topics: ['Database Normalization', 'Primary Keys and Foreign Keys', 'Transactions and ACID', 'PostgreSQL vs MySQL', 'Database Replication', 'Partitioning', 'Query Performance', 'Analytical vs OLTP databases', 'Database Design'],
    objectives: [
      '1NF, 2NF, 3NF ကို ဥပမာနဲ့ ရှင်းပြနိုင်မယ်။',
      'Primary Key, Foreign Key, Constraint တွေနဲ့ Data Integrity ကို ထိန်းနိုင်မယ်။',
      'Transaction, ACID နဲ့ Isolation Level တွေကို နားလည်မယ်။',
      'PostgreSQL နဲ့ MySQL ကွာခြားချက်နဲ့ Replication/Partitioning အခြေခံကို ရှင်းပြနိုင်မယ်။',
      'OLTP Database နဲ့ Analytical Database (Columnar/MPP) ကွာခြားချက်ကို ရှင်းပြနိုင်မယ်။',
    ],
    myanmar: [
      'Normalization ဆိုတာ Data ထပ်နေတာ (Redundancy) ကို လျှော့ပြီး Update Anomaly တွေ မဖြစ်အောင် Table ကို ခွဲတာပါ။ 1NF — Column တစ်ခုချင်းမှာ Atomic တန်ဖိုးတစ်ခုပဲ (comma-separated list မထားရ)။ 2NF — 1NF ဖြစ်ပြီး Non-key Column တွေက Composite Primary Key တစ်ခုလုံးပေါ် မမှီဘဲ Key တစ်စိတ်တစ်ပိုင်းပေါ်ပဲ မှီနေတာ မရှိရ။ 3NF — Non-key Column တွေက အခြား Non-key Column ပေါ် မမှီရ (Transitive Dependency မရှိရ)။ OLTP မှာ 3NF ကို ပုံမှန်သုံးပြီး Analytics Warehouse မှာတော့ Query မြန်ဖို့ Denormalize (Star Schema) ကို တမင်လုပ်တယ်။',
      'Transaction ဆိုတာ လုပ်ဆောင်ချက်အစုတစ်ခုကို "အားလုံးအောင်မြင် ဒါမှမဟုတ် အားလုံးပျက်စီး" ဖြစ်စေတဲ့ Unit ပါ။ ACID — Atomicity (အားလုံးဒါမှမဟုတ် ဘာမှမ), Consistency (Constraint မကျိုး), Isolation (တစ်ပြိုင်နက် Transaction တွေ မနှောင့်ယှက်ရ), Durability (COMMIT ပြီးရင် Crash ဖြစ်လည်း မပျောက်)။ PostgreSQL Default Isolation က Read Committed ဖြစ်ပြီး Phantom/Non-repeatable Read လိုမလိုအပ်မူတည်း Repeatable Read / Serializable ကို ရွေးသုံးနိုင်တယ်။',
      'PostgreSQL နဲ့ MySQL ကွာခြားချက် — PostgreSQL က MVCC, rich types (JSONB, arrays, ranges), partial/expression indexes, window functions ကောင်းတယ်။ MySQL က InnoDB engine နဲ့ Read-heavy Web App တွေမှာ အသုံးများပြီး Replication အလွယ်တကူ လုပ်နိုင်တယ်။ Data Engineering အတွက် PostgreSQL ကို အဓိကထားသင်ပါ။ Replication ဆိုတာ Primary DB ရဲ့ Change တွေကို Replica DB တွေဆီ ပို့တာ (Streaming Replication) ဖြစ်ပြီး Read Scaling နဲ့ HA အတွက် သုံးတယ်။ Partitioning က Table ကြီးကို Range/List/Hash အလိုက် အပိုင်းခွဲတာပါ — Partition Pruning ကြောင့် Query လိုတဲ့ Partition ကိုပဲ ဖတ်တယ်။',
      'Analytical Database (Redshift, Snowflake, BigQuery) တွေက OLTP နဲ့ ဒီဇိုင်းကွဲပါတယ်။ Columnar storage, MPP (Massively Parallel Processing), Partition/Sort/Distribution Key, Compression နဲ့ Bulk Load (COPY) ကို သုံးတယ်။ Row တစ်ခုချင်း မြန်မြန် Update လုပ်ဖို့ မဟုတ်ဘဲ Column အနည်းငယ်ကို Row သန်းချီဖတ်ပြီး Aggregate လုပ်ဖို့ ဒီဇိုင်းထုတ်ထားတယ်။ ဒါကြောင့် Application DB ကို Analytics Query တွေ တိုက်ရိုက် Run တာမျိုး မလုပ်ဘဲ Warehouse ကို သီးသန့်ထားတယ်။',
    ],
    definition:
      'Normalization organizes relational tables to eliminate redundancy and update anomalies (1NF atomic values, 2NF no partial dependency on a composite key, 3NF no transitive dependency). Keys and constraints enforce integrity. Transactions group statements with ACID guarantees, tunable via isolation levels. PostgreSQL and MySQL differ in types, indexing features and replication tooling. Replication copies changes to replicas; partitioning splits large tables into manageable pieces. Analytical databases use columnar storage and MPP execution instead of row-oriented OLTP design.',
    why: [
      'Schema ဒီဇိုင်းမကောင်းရင် နောက်ပိုင်း Report မှားတာ၊ Query နှေးတာ၊ Data ထပ်နေတာ ဖြစ်တတ်တယ်။',
      'Transaction/Isolation ကို နားလည်ထားမှ Concurrent Load မှာ Data မပျက်အောင် ကာကွယ်နိုင်တယ်။',
      'OLTP နဲ့ OLAP ကွာခြားချက်ကို သိထားမှ ဘယ် Database ကို ဘယ်အလုပ်အတွက် သုံးမလဲ ဆုံးဖြတ်နိုင်တယ်။',
    ],
    how: [
      'Requirement ကနေ Entity နဲ့ Relationship ကို ဆွဲပါ။',
      '1NF → 2NF → 3NF အဆင့်လိုက် Normalize လုပ်ပါ။',
      'Primary/Foreign Key နဲ့ Constraint တွေ သတ်မှတ်ပါ။',
      'Transaction Boundary နဲ့ Isolation Level ကို ရွေးပါ။',
      'Data ပမာဏနဲ့ Access Pattern အလိုက် Index/Partition/Replica ကို စီစဉ်ပါ။',
      'Analytics အတွက် Warehouse Table ကို Star Schema နဲ့ သီးသန့် တည်ဆောက်ပါ။',
    ],
    realWorld: [
      'Bank ငွေလွှဲမှုမှာ Debit နဲ့ Credit ကို Transaction တစ်ခုတည်းထဲ ထည့်ပြီး Atomicity အာမခံတယ်။',
      'Orders Table ၁ ဘီလျံ Row ကို လအလိုက် Range Partition ခွဲပြီး လက်ရှိလ Data ကိုပဲ Scan လုပ်တယ်။',
    ],
    code: [
      {
        title: 'Transactions, Isolation နှင့် Partitioning ဥပမာ',
        language: 'sql',
        code: `-- Atomic transfer: both rows change or neither does
BEGIN;
UPDATE accounts SET balance = balance - 50000 WHERE account_id = 1 AND balance >= 50000;
UPDATE accounts SET balance = balance + 50000 WHERE account_id = 2;
-- If the first UPDATE affected 0 rows, the application rolls back.
COMMIT;

-- Check affected rows safely with RETURNING
UPDATE accounts SET balance = balance - 50000
WHERE account_id = 1 AND balance >= 50000
RETURNING account_id, balance;

-- Range partitioning by month (PostgreSQL declarative partitioning)
CREATE TABLE orders (
  order_id    bigint NOT NULL,
  customer_id bigint NOT NULL,
  amount      numeric(12,2) NOT NULL,
  ordered_at  timestamptz NOT NULL,
  PRIMARY KEY (order_id, ordered_at)
) PARTITION BY RANGE (ordered_at);

CREATE TABLE orders_2026_01 PARTITION OF orders
  FOR VALUES FROM ('2026-01-01 00:00+00') TO ('2026-02-01 00:00+00');
CREATE TABLE orders_2026_02 PARTITION OF orders
  FOR VALUES FROM ('2026-02-01 00:00+00') TO ('2026-03-01 00:00+00');

-- Planner only scans the January partition for this predicate
EXPLAIN SELECT count(*) FROM orders
WHERE ordered_at >= '2026-01-10 00:00+00' AND ordered_at < '2026-01-11 00:00+00';`,
        note: 'PostgreSQL အရ Partition Key က Primary Key ထဲ ပါရပါတယ်။',
      },
    ],
    comparison: {
      title: 'OLTP PostgreSQL/MySQL နှင့် Analytical Database',
      rows: [
        { aspect: 'Storage', fullstack: 'Row-oriented (InnoDB heap, PostgreSQL heap)။', dataEngineering: 'Column-oriented (Redshift, Snowflake, BigQuery, Parquet)။' },
        { aspect: 'အဓိကအလုပ်', fullstack: 'Point lookup, single-row insert/update, short transactions။', dataEngineering: 'Large scans, joins and aggregates over billions of rows။' },
        { aspect: 'Scale', fullstack: 'Vertical + read replicas, limited sharding။', dataEngineering: 'Shared-nothing MPP clusters, elastic compute။' },
        { aspect: 'Load', fullstack: 'INSERT/UPDATE တစ်ခုချင်း။', dataEngineering: 'Bulk COPY/ELT from S3, micro-batches။' },
        { aspect: 'Schema', fullstack: 'Normalized (3NF)။', dataEngineering: 'Star/snowflake (denormalized) for reads။' },
      ],
    },
    prerequisites: ['Phase 04 Lesson 1–4', 'Basic database design'],
    mistakes: [
      'Analytics အတွက် OLTP DB ကို သုံးပြီး Production ကို နှေးစေတာ။',
      'Transaction Boundary မသတ်မှတ်ဘဲ အလယ်က Fail ဖြစ်ရင် Data မကိုက်ညီတာ။',
      'Partition Key မပါဘဲ Query ရေးပြီး Partition အားလုံး Scan ဖြစ်နေတာ။',
      'Replication က Backup မဟုတ်ဘူးဆိုတာ မသိတာ — Replica ကိုပါ မတော်တဆ Delete ဖြစ်နိုင်တယ်။',
    ],
    exercises: [
      'Denormalized Table တစ်ခုကို 3NF အထိ ခွဲပါ။',
      'Transaction နှစ်ခု ပြိုင်တူ Run ပြီး Isolation Level ကွာခြားချက်ကို စမ်းပါ။',
      'Orders Table ကို လအလိုက် Partition ခွဲပြီး EXPLAIN မှာ Pruning ဖြစ်ကြောင်း စစ်ပါ။',
    ],
    quiz: [
      {
        question: '3NF ရဲ့ အဓိကစည်းမျဉ်းက?',
        options: ['Column တစ်ခုမှာ Atomic တန်ဖိုးတစ်ခုပဲ', 'Non-key column က အခြား non-key column ပေါ် မမှီရ', 'Table တစ်ခုပဲ ရှိရမယ်', 'Primary key မလိုရ'],
        answer: 1,
        explanation: '3NF က Transitive Dependency မရှိရတာဖြစ်ပြီး non-key attribute တွေက အခြား non-key attribute ပေါ် မမှီရပါဘူး။',
      },
      {
        question: 'Analytical Database တွေမှာ Columnar Storage ကို ဘာကြောင့်သုံးလဲ?',
        options: ['Row တစ်ခုချင်း Update မြန်ဖို့', 'Column အနည်းငယ်ကို Scan/Aggregate လုပ်ရတာ မြန်ပြီး Compression ကောင်းလို့', 'Foreign key မလိုလို့', 'ACID မလိုလို့'],
        answer: 1,
        explanation: 'Analytics Query တွေက Column အနည်းငယ်ကိုပဲ ဖတ်တာများလို့ Columnar storage က I/O ကို လျှော့ချပြီး Compression လည်း ကောင်းစေပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Database Design Review',
      brief: 'E-commerce Schema တစ်ခုကို Normalize လုပ်ပြီး Transaction/Index/Partition အကြံပြုချက်ပါတဲ့ Design Document ရေးပါ။',
      deliverables: ['ER diagram (Mermaid)', 'Normalization explanation (1NF–3NF)', 'Transaction + isolation notes', 'Partitioning plan for orders'],
    },
    resourceIds: ['postgres-docs', 'mysql-docs', 'use-index-luke', 'system-design-primer'],
    completion: ['Normalization အဆင့်တွေကို ရှင်းပြနိုင်ရမယ်။', 'ACID နဲ့ Transaction ကို သုံးနိုင်ရမယ်။', 'OLTP နဲ့ OLAP DB ကွာခြားချက် ရှင်းပြနိုင်ရမယ်။'],
    tags: ['sql', 'normalization', 'acid', 'postgresql', 'mysql', 'replication', 'partitioning'],
  },
];
