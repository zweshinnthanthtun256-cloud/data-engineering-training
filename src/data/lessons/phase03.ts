import type { LessonSeed } from '@/types/content';

export const phase03Lessons: LessonSeed[] = [
  {
    title: 'Python အခြေခံ — Variables, Data Types နှင့် Collections (PHP/Laravel နှင့် နှိုင်းယှဉ်)',
    titleEn: 'Python Fundamentals: Variables, Data Types & Collections (for PHP Developers)',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '80 minutes',
    summary:
      'Python ရဲ့ Syntax, Data Type, List/Tuple/Set/Dict နဲ့ Condition/Loop တွေကို သင်ပြီး PHP Array/Laravel Collection နဲ့ နှိုင်းယှဉ်ပါမယ်။',
    topics: ['Python Fundamentals', 'Variables and Data Types', 'Lists, Tuples, Sets and Dictionaries', 'Conditions and Loops'],
    objectives: [
      'Python ရဲ့ Variable, Type နဲ့ Dynamic Typing ကို နားလည်မယ်။',
      'List, Tuple, Set, Dict ကို သင့်တော်တဲ့အခြေအနေမှာ ရွေးသုံးနိုင်မယ်။',
      'if/elif/else နဲ့ for/while Loop ကို ရေးနိုင်မယ်။',
      'PHP Array / Laravel Collection နဲ့ Python Collection ကို နှိုင်းယှဉ်နိုင်မယ်။',
    ],
    myanmar: [
      'Python က PHP ထက် Syntax ပိုတိုပြီး Indentation (Space ၄ ခု) နဲ့ Block ကို ခွဲပါတယ်။ `{}` နဲ့ Semicolon `;` မလိုပါဘူး။ Variable ကို Type ကြေညာစရာမလိုဘဲ `price = 25000` လို့ ရေးရပါတယ်။ PHP ထဲက `$` သင်္ကေတလည်း မပါတော့ပါဘူး။ String ကို `f"Order {order_id} total {total:,.0f} MMK"` လို f-string နဲ့ ရေးနိုင်ပါတယ်။',
      'Data Type တွေက — `int` (ကိန်းပြည့်), `float` (ဒသမ), `str` (စာသား), `bool` (True/False), `None` (PHP ရဲ့ null)။ Collection တွေက — `list` (အစဉ်လိုက်၊ ပြင်နိုင်တဲ့ Array — PHP indexed array နဲ့ တူတယ်)၊ `tuple` (ပြင်လို့မရတဲ့ list — Config နဲ့ Function Return အတွက်)၊ `set` (ထပ်တူမရှိတဲ့ တန်ဖိုးများ — Duplicate ဖျက်ဖို့)၊ `dict` (key-value — PHP associative array / Laravel Collection ရဲ့ key-value နဲ့ တူတယ်)။',
      'Loop နဲ့ Condition က PHP နဲ့ အလားတူပါတယ် — `for item in items:`, `if total > 100: ... elif ...: else: ...`။ Python မှာ Loop အတွင်း item ကို ပြင်လို့မရတဲ့အတွက် `new_list = [x * 2 for x in nums]` လို List Comprehension ကို သုံးပါတယ်။ ဒါက Laravel Collection ရဲ့ `->map(fn ($x) => $x * 2)` နဲ့ တူတယ်။ `filter`, `sum`, `sorted`, `enumerate`, `zip` တွေကို သိထားရင် Data Processing Code တွေ ပိုရှင်းလာပါမယ်။',
    ],
    definition:
      'Python is a dynamically typed, interpreted language whose syntax relies on indentation for blocks. Core scalar types include int, float, str, bool and None; built-in collections include list (mutable ordered sequence), tuple (immutable ordered sequence), set (mutable unordered unique values) and dict (mutable key-value mapping). Control flow uses if/elif/else and loop constructs for/while with optional else clauses.',
    why: [
      'List/Dict ကို ကျွမ်းကျင်ရင် JSON API Data နဲ့ CSV Row တွေကို သဘာဝကျကျ ကိုင်တွယ်နိုင်ပါတယ်။',
      'Python Collection အသုံးပြုပုံက pandas, PySpark API တွေအတွက် အခြေခံဖြစ်ပါတယ်။',
      'PHP/Laravel အတွေ့အကြုံရှိလို့ Collection Concept တွေကို အသစ်ပြန်မသင်ရတော့ဘဲ Syntax ကိုပဲ ပြောင်းယူရမှာပါ။',
    ],
    how: [
      '`python --version` နဲ့ Python 3.11+ ရှိကြောင်း စစ်ပါ။',
      '`python` Interactive Shell သို့မဟုတ် VS Code/Jupyter နဲ့ စမ်းပါ။',
      'Value နဲ့ Type ကို `type()` နဲ့ စစ်ပါ။',
      'Collection တစ်ခုချင်းစီရဲ့ Operation (append, add, update, get) ကို စမ်းပါ။',
      'List Comprehension, `enumerate`, `zip` နဲ့ Data ကို Transform လုပ်ပါ။',
    ],
    realWorld: [
      'Order CSV ကို `csv.DictReader` နဲ့ ဖတ်ရင် Row တစ်ခုချင်းစီက dict ဖြစ်လာတယ် — key နဲ့ တိုက်ရိုက် ရှာနိုင်တယ်။',
      'API Response က JSON Array ကို list of dicts အဖြစ် ပြောင်းပြီး Duplicate customer_id ကို set နဲ့ ဖျက်တယ်။',
    ],
    code: [
      {
        title: 'PHP/Laravel နှင့် Python Collection အသုံးပြုပုံ နှိုင်းယှဉ်',
        language: 'python',
        code: `# PHP:  $prices = [12000, 45000, 9000];  $total = array_sum($prices);
prices = [12000, 45000, 9000]
total = sum(prices)

# Laravel: collect($orders)->where('status', 'paid')->pluck('amount')->sum();
orders = [
    {"id": 1, "status": "paid", "amount": 12000},
    {"id": 2, "status": "pending", "amount": 45000},
    {"id": 3, "status": "paid", "amount": 9000},
]
paid_total = sum(o["amount"] for o in orders if o["status"] == "paid")

# Laravel: collect($orders)->pluck('amount')
amounts = [o["amount"] for o in orders]

# Laravel: collect($orders)->groupBy('status')
from collections import defaultdict
by_status = defaultdict(list)
for o in orders:
    by_status[o["status"]].append(o["amount"])

# set: unique statuses; dict: lookup table
statuses = {o["status"] for o in orders}
amount_by_id = {o["id"]: o["amount"] for o in orders}

# Loop with index (Laravel foreach ($items as $i => $item))
for i, item in enumerate(prices, start=1):
    print(f"row {i}: {item:,} MMK")

print(total, paid_total, amounts, dict(by_status), statuses, amount_by_id)`,
        note: '`{...}` တစ်ခုတည်းနဲ့ Dict/Set ဖန်တီးနိုင်ပြီး `[]` က List / Comprehension ဖြစ်ပါတယ်။',
      },
    ],
    comparison: {
      title: 'PHP/Laravel နှင့် Python Syntax',
      rows: [
        { aspect: 'Array/Collection', fullstack: '`$arr = [1, 2]`, `collect($arr)`။', dataEngineering: '`nums = [1, 2]`, `sum(nums)`။' },
        { aspect: 'Associative Array', fullstack: '`$map = ["a" => 1]`။', dataEngineering: '`mapping = {"a": 1}`။' },
        { aspect: 'Null', fullstack: '`null`။', dataEngineering: '`None`။' },
        { aspect: 'String Interpolation', fullstack: '`"Total $total"`။', dataEngineering: '`f"Total {total}"`။' },
        { aspect: 'Block', fullstack: '`{ ... }`။', dataEngineering: 'Indentation ၄ space။' },
      ],
    },
    prerequisites: ['PHP programming experience', 'Basic terminal usage'],
    mistakes: [
      'List ကို ပြင်ဆင်နေတုန်း Loop ထဲမှာ ဖျက်တာ၊ ဒါက index မှားနိုင်ပါတယ်။',
      'Mutable Default Argument (`def f(items=[])`) သုံးတာ — ခေါ်တိုင်း အတူတူ list ကို မျှဝေသွားတယ်။',
      '`=` နဲ့ `==` ရောတာ၊ Indentation မမှန်တာ။',
    ],
    exercises: [
      'Orders CSV ကို dict list အဖြစ် ဖတ်ပြီး paid_total နဲ့ status အလိုက် စုစုပေါင်း တွက်ပါ။',
      'List ထဲက Duplicate ကို set နဲ့ ဖျက်ပါ။',
      'List Comprehension နဲ့ 1–100 ထဲက 3 နဲ့ စားလို့ရတဲ့ ကိန်းတွေကို ရှာပါ။',
    ],
    quiz: [
      {
        question: 'Python မှာ ပြင်လို့မရတဲ့ (immutable) Collection က ဘယ်ဟာလဲ?',
        options: ['list', 'dict', 'tuple', 'set'],
        answer: 2,
        explanation: 'tuple ကို ဖန်တီးပြီးနောက် ပြင်လို့မရပါဘူး။ list, dict, set တို့က mutable ဖြစ်ပါတယ်။',
      },
      {
        question: 'Laravel `collect($orders)->where("status", "paid")->sum("amount")` နဲ့ တူတဲ့ Python က ဘယ်ဟာလဲ?',
        options: ['`sum(o["amount"] for o in orders if o["status"] == "paid")`', '`orders["paid"].sum()`', '`sum(orders["amount"])`', '`paid(orders)`'],
        answer: 0,
        explanation: 'Generator expression နဲ့ condition စစ်ပြီး sum လုပ်တာက Laravel ရဲ့ where+sum နဲ့ တူပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Laravel Collection → Python Rewrite',
      brief: 'သင့်ရဲ့ Laravel Project တစ်ခုက Collection Chain ၁ ခုကို Python နဲ့ ပြန်ရေးပါ။',
      deliverables: ['မူလ PHP/Laravel Code', 'Python ဗားရှင်း', 'Output တူကြောင်း နှိုင်းယှဉ်ချက်'],
    },
    resourceIds: ['python-tutorial', 'automate-boring-stuff', 'fcc-data-analysis-python'],
    completion: ['Collection ၄ မျိုးကို ဘယ်အချိန်သုံးမလဲ သိရမယ်။', 'Loop/Condition ရေးနိုင်ရမယ်။', 'PHP နဲ့ ကွာခြားချက်ကို ရှင်းပြနိုင်ရမယ်။'],
    tags: ['python', 'collections', 'php', 'basics'],
  },
  {
    title: 'Functions, OOP, Modules, Packages နှင့် Virtual Environments',
    titleEn: 'Functions, OOP, Modules, Packages & Virtual Environments',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '85 minutes',
    summary:
      'Python Function/OOP ကို Laravel Service Class, Namespace, Composer တို့နဲ့ နှိုင်းယှဉ်ပြီး Virtual Environment ဖြင့် Project ကို အထီးကျန်အောင် စီမံပါမယ်။',
    topics: ['Functions', 'Object-Oriented Programming', 'Modules and Packages', 'Virtual Environments', 'Python Project Structure'],
    objectives: [
      'Default, Keyword, *args/**kwargs ပါတဲ့ Function ရေးနိုင်မယ်။',
      'Class, Object, Inheritance, Method ကို Laravel Service/Model နဲ့ နှိုင်းယှဉ်နိုင်မယ်။',
      'Module နဲ့ Package ဖွဲ့စည်းပုံကို နားလည်မယ်။',
      'venv ဖန်တီးပြီး requirements.txt နဲ့ Dependency စီမံနိုင်မယ်။',
    ],
    myanmar: [
      'Function က `def transform(rows, limit=100, *, dry_run=False):` လို့ ရေးပါတယ်။ `return` မရှိရင် `None` ပြန်တယ်။ Type Hint ကို `def clean(rows: list[dict]) -> list[dict]:` လို့ ထည့်နိုင်ပါတယ်။ — PHP 8 Type Hint နဲ့ တူပါတယ်။ `*args` က positional arguments အများကြီးကို tuple အဖြစ် ယူတယ်၊ `**kwargs` က keyword arguments တွေကို dict အဖြစ် ယူတယ်။',
      'Class ကို `class OrderTransformer:` လို့ သတ်မှတ်ပြီး `def __init__(self, ...):` က Constructor ပါ (Laravel ရဲ့ `__construct` နဲ့ တူတယ်)။ `self` က `$this` နဲ့ တူတယ်။ Inheritance က `class TaxableOrder(Order):`၊ Method Override လုပ်နိုင်တယ်။ Data Engineering မှာ Class တွေကို Pipeline Component (Reader, Transformer, Writer) ခွဲရာမှာ သုံးပြီး အလွန်အကျွံ Inheritance မလုပ်ဘဲ Composition (အခြား Object ကို ထည့်သုံးခြင်း) ကို ပိုအားပေးပါတယ်။',
      'PHP Namespace နဲ့ တူတာက Python Module/Package ပါ။ File တစ်ခုက Module တစ်ခုဖြစ်ပြီး Folder တစ်ခုက Package ဖြစ်တယ် (အတွင်းမှာ `__init__.py` ထည့်ပါ)။ `from pipelines.transform import clean_orders` လို့ Import လုပ်ပါတယ်။ Composer ရဲ့ `vendor/` + `composer.json` နဲ့ တူတာက Virtual Environment (`.venv/`) + `requirements.txt` (သို့) `pyproject.toml` ပါ။',
    ],
    definition:
      'Functions encapsulate reusable logic and support positional, keyword, default and variadic arguments. Classes define objects with state and behaviour, with __init__ as constructor and self as the instance reference. Modules are Python files; packages are directories of modules. Virtual environments isolate project dependencies so different projects do not conflict, and requirements.txt or pyproject.toml records them for reproducibility.',
    why: [
      'Function နဲ့ Class ခွဲရေးတာက Pipeline Component တွေကို Test လုပ်ရလွယ်စေပါတယ်။',
      'Virtual Environment မသုံးရင် Project တစ်ခုနဲ့တစ်ခု Package Version ထိပ်တိုက်တွေ့နိုင်ပါတယ်။',
      'Module Structure က Codebase ကြီးလာတဲ့အခါ Maintainability ကို ဆုံးဖြတ်ပေးပါတယ်။',
    ],
    how: [
      '`python -m venv .venv` နဲ့ Environment ဖန်တီးပါ။',
      'Windows: `.venv\\Scripts\\activate`၊ Linux/macOS: `source .venv/bin/activate`။',
      '`pip install pandas requests` ပြီး `pip freeze > requirements.txt`။',
      '`src/` သို့မဟုတ် Package Folder အောက်မှာ Module တွေ ခွဲပါ။',
      '`if __name__ == "__main__":` ထဲမှာ Script Entry Point ထားပါ။',
    ],
    realWorld: [
      'Reader → Transformer → Writer Class သုံးခုကို Interface တူတူနဲ့ ခွဲပြီး Test/Replace လုပ်ရလွယ်အောင် လုပ်တယ်။',
      'Airflow DAG File က `from pipelines.orders import build_orders_dag` လို Package ကနေ Import လုပ်တယ်။',
    ],
    code: [
      {
        title: 'Class နှင့် Virtual Environment အသုံးပြုပုံ',
        language: 'python',
        code: `from dataclasses import dataclass
from datetime import date

@dataclass
class Order:
    order_id: int
    amount: float
    status: str
    order_date: date

class OrderTransformer:
    """Keeps only paid orders with a positive amount."""

    def __init__(self, min_amount: float = 0.0):
        self.min_amount = min_amount

    def transform(self, orders: list[Order]) -> list[Order]:
        return [
            o for o in orders
            if o.status == "paid" and o.amount > self.min_amount
        ]

    def total(self, orders: list[Order]) -> float:
        return sum(o.amount for o in orders)

if __name__ == "__main__":
    sample = [
        Order(1, 12000, "paid", date(2026, 1, 10)),
        Order(2, 45000, "pending", date(2026, 1, 10)),
        Order(3, 9000, "paid", date(2026, 1, 11)),
    ]
    t = OrderTransformer(min_amount=10_000)
    cleaned = t.transform(sample)
    print(cleaned, t.total(cleaned))`,
        note: '`@dataclass` က PHP 8 Constructor Property Promotion / Laravel DTO နဲ့ တူပါတယ်။',
      },
      {
        title: 'venv နှင့် requirements',
        language: 'bash',
        code: `python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate
python -m pip install --upgrade pip
pip install pandas requests python-dotenv
pip freeze > requirements.txt
python -c "import pandas; print(pandas.__version__)"`,
      },
    ],
    comparison: {
      title: 'Laravel နှင့် Python Project ဖွဲ့စည်းပုံ',
      rows: [
        { aspect: 'Dependency', fullstack: '`composer.json` + `vendor/`။', dataEngineering: '`requirements.txt` / `pyproject.toml` + `.venv/`။' },
        { aspect: 'Namespace', fullstack: '`namespace App\\Services;`။', dataEngineering: 'Package Folder + `__init__.py` + `import`။' },
        { aspect: 'Service Class', fullstack: '`class OrderService {}`။', dataEngineering: '`class OrderTransformer:`။' },
        { aspect: 'Entry Point', fullstack: 'Artisan Command (`php artisan sync`)。', dataEngineering: '`python -m pipelines.sync` / DAG။' },
      ],
    },
    prerequisites: ['Phase 03 Lesson 1', 'PHP OOP / Laravel Service basics'],
    mistakes: [
      'Global Python မှာ Package တွေ install လုပ်တာ — Project conflict ဖြစ်တယ်။',
      '`.venv/` ကို Git ထဲ commit တာ။',
      'Class အလွန်အကျွံ Inheritance လုပ်ပြီး Code ဖတ်ရခက်တာ။',
    ],
    exercises: [
      'venv ဖန်တီးပြီး pandas install လုပ်ပါ။',
      'CSV Reader Class နဲ့ Cleaner Class ခွဲရေးပါ။',
      'Package Folder ဖန်တီးပြီး `__init__.py` ကနေ Function Import လုပ်ပါ။',
    ],
    quiz: [
      {
        question: 'Composer ၏ `vendor/` နှင့် `composer.json` တို့ကို Python မှာ ဘာနဲ့ နှိုင်းယှဉ်နိုင်သလဲ?',
        options: ['`.venv/` နှင့် `requirements.txt`', '`__init__.py`', '`if __name__ == "__main__"`', '`self`'],
        answer: 0,
        explanation: 'venv က dependency သီးသန့် သိမ်းပြီး requirements.txt က version စာရင်းကို မှတ်ထားပါတယ်။',
      },
      {
        question: 'Python Class ရဲ့ Constructor က ဘယ်လိုရေးသလဲ?',
        options: ['`function __construct()`', '`def __init__(self, ...)`', '`def constructor()`', '`class init:`'],
        answer: 1,
        explanation: '`def __init__(self, ...):` က Python ရဲ့ constructor method ဖြစ်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Modular CSV Cleaner Package',
      brief: 'Reader, Transformer, Writer ကို Class ၃ ခုခွဲပြီး Package တစ်ခုအဖြစ် ဖွဲ့စည်းကာ requirements.txt နဲ့ venv ပါ ထည့်ပါ။',
      deliverables: ['Package folder structure', '3 classes with type hints', 'requirements.txt', 'Run output'],
    },
    resourceIds: ['python-tutorial', 'python-venv', 'automate-boring-stuff'],
    completion: ['Function/Class ရေးနိုင်ရမယ်။', 'Module/Package ခွဲနိုင်ရမယ်။', 'venv နဲ့ Dependency စီမံနိုင်ရမယ်။'],
    tags: ['python', 'oop', 'venv', 'modules'],
  },
  {
    title: 'Exceptions, Files, CSV/JSON နှင့် Logging',
    titleEn: 'Exception Handling, File Handling, CSV/JSON Processing & Logging',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '85 minutes',
    summary:
      'Pipeline တွေ မကျိုးအောင် Exception ကိုင်တွယ်နည်း၊ File/CSV/JSON ဖတ်ရေးနည်းနဲ့ Logging မှတ်တမ်းတင်နည်းကို လေ့လာပါမယ်။',
    topics: ['Exception Handling', 'File Handling', 'CSV and JSON Processing', 'Logging'],
    objectives: [
      'Exception ကို ဖမ်းပြီး အဓိပ္ပာယ်ရှိတဲ့ Error Message ထုတ်နိုင်မယ်။',
      'File ကို Context Manager (`with`) နဲ့ ဖတ်/ရေးနိုင်မယ်။',
      'CSV နဲ့ JSON ကို ဖတ်ပြီး ပြန်ရေးနိုင်မယ်။',
      'print အစား logging Module နဲ့ Level အလိုက် မှတ်တမ်းတင်နိုင်မယ်။',
    ],
    myanmar: [
      'Exception ဆိုတာ Program Run နေစဉ် ဖြစ်လာတဲ့ မမျှော်လင့်တဲ့ အခြေအနေပါ — File မရှိတာ (`FileNotFoundError`), JSON မမှန်တာ (`json.JSONDecodeError`), Network ပြတ်တာ (`requests.RequestException`)။ PHP ရဲ့ `try/catch` နဲ့ တူတာက `try/except/finally` ပါ။ ကျယ်ပြန့်တဲ့ `except Exception` ကို အရာအားလုံးအတွက် မသုံးသင့်ဘဲ ကိုယ်မျှော်လင့်တဲ့ Exception ကို ဖမ်းပြီး Log မှတ်ပါ။',
      'File ဖတ်တဲ့အခါ `with open(path, mode="r", encoding="utf-8") as f:` ကို သုံးပါ — Block ပြီးရင် File ကို အလိုအလျောက် ပိတ်ပေးပါတယ်။ CSV ကို Standard Library `csv.DictReader` / `csv.DictWriter` နဲ့ ဖတ်ရေးနိုင်ပါတယ်။ JSON ကို `json.load(f)` နဲ့ ဖတ်ပြီး `json.dump(obj, f, ensure_ascii=False, indent=2)` နဲ့ ရေးပါ။ Data Engineer အတွက် CSV/JSON ဟာ နေ့စဉ် ကိုင်တွယ်ရတဲ့ Format တွေပါ။',
      'Logging က print ထက် ပိုကောင်းပါတယ်။ `logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")` နဲ့ Timestamp၊ Level၊ Module Name ပါ မှတ်တမ်းတင်နိုင်ပါတယ်။ Level တွေက DEBUG < INFO < WARNING < ERROR < CRITICAL။ Pipeline ထဲမှာ အရေးကြီးတဲ့ Event (start, rows read, rows written, failed record) ကို INFO/WARNING/ERROR ခွဲပြီး မှတ်ပါ။',
    ],
    definition:
      'Exceptions represent runtime errors and are handled with try/except/else/finally blocks; raising domain-specific errors with clear messages makes pipelines easier to debug. Context managers (with) guarantee resources are closed. CSV and JSON are text-based interchange formats with standard library support. The logging module records timestamped, levelled and structured messages for observability instead of ad-hoc print statements.',
    why: [
      'Data Pipeline မှာ File တစ်ခုမမှန်၊ API တစ်ခု Fail ဖြစ်တာက ပုံမှန်ပါ — ကိုင်တွယ်နိုင်မှ Pipeline မရပ်ပါ။',
      'Log မရှိရင် Production မှာ ဘာဖြစ်နေလဲ ရှာမတွေ့နိုင်ပါဘူး။',
      'CSV/JSON ကို ကျွမ်းကျင်ရင် API Ingestion နဲ့ File-based ETL ကို လွယ်လွယ် လုပ်နိုင်ပါတယ်။',
    ],
    how: [
      'File Path ကို `pathlib.Path` နဲ့ ကိုင်တွယ်ပါ။',
      '`with open(...)` နဲ့ ဖတ်/ရေးပါ။',
      'CSV ကို DictReader/Writer၊ JSON ကို json module သုံးပါ။',
      'ဖြစ်နိုင်တဲ့ Error တွေကို try/except နဲ့ ဖမ်းပြီး Log မှတ်ပါ။',
      'Pipeline Function ရဲ့ အစနဲ့ အဆုံးမှာ Summary Log (rows read/written/failed) ထုတ်ပါ။',
    ],
    realWorld: [
      'ညတိုင်း S3 ကနေ CSV ဆွဲပြီး JSON Report ထုတ်တဲ့ Pipeline က row-level error ကို Log မှာ မှတ်ပြီး ကျန်တဲ့ row တွေကို ဆက်လုပ်တယ်။',
      'API Ingestion မှာ 429/500 response ရင် Warning Log မှတ်ပြီး Backoff Retry လုပ်တယ်။',
    ],
    code: [
      {
        title: 'CSV ကို JSON အဖြစ် ပြောင်းပြီး Bad Row များကို Log မှတ်ခြင်း',
        language: 'python',
        code: `import csv, json, logging
from pathlib import Path

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s %(message)s",
)
log = logging.getLogger("orders.ingest")

src = Path("data/orders.csv")
dst = Path("data/orders.json")

good, bad = [], 0

try:
    with src.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            try:
                item = {
                    "order_id": int(row["order_id"]),
                    "amount": float(row["amount"]),
                    "currency": row["currency"] or "MMK",
                }
                if item["amount"] < 0:
                    raise ValueError("negative amount")
                good.append(item)
            except (TypeError, ValueError, KeyError) as exc:
                bad += 1
                log.warning("skipping row %s: %s", row, exc)
except FileNotFoundError:
    log.error("input file not found: %s", src)
    raise SystemExit(1)

dst.write_text(json.dumps(good, ensure_ascii=False, indent=2), encoding="utf-8")
log.info("done: read=%d written=%d failed=%d", len(good) + bad, len(good), bad)`,
        note: 'Row တစ်ခုမှားတာက Pipeline တစ်ခုလုံးကို မရပ်စေဘဲ Log မှတ်ပြီး ဆက်လုပ်နိုင်ပါတယ်။',
      },
    ],
    comparison: {
      title: 'Laravel နှင့် Python Error/Logging',
      rows: [
        { aspect: 'Error', fullstack: '`try { } catch (\\Throwable $e) { report($e); }`။', dataEngineering: '`try/except` + `log.exception(...)`။' },
        { aspect: 'Log', fullstack: '`Log::info("...")` / Monolog။', dataEngineering: '`logging.getLogger(__name__)`။' },
        { aspect: 'File', fullstack: '`Storage::disk("s3")->get()`။', dataEngineering: '`pathlib` + `open` (Local), boto3 (S3)။' },
      ],
    },
    prerequisites: ['Phase 03 Lesson 1–2'],
    mistakes: [
      '`except:` ကို ဘာမှမလုပ်ဘဲ ဖမ်းတာ — Error တွေ ပျောက်သွားပြီး Data တိတ်တဆိတ် မှားနေတတ်တယ်။',
      'File ကို ဖွင့်ပြီး `close()` မခေါ်တာ — `with` သုံးပါ။',
      'Secret/Personal Data ကို Log ထဲ ထည့်တာ။',
    ],
    exercises: [
      'CSV ဖိုင်တစ်ခုကို ဖတ်ပြီး မှားနေတဲ့ row တွေကို Log မှတ်ကာ သန့်ရှင်းတဲ့ row တွေကို JSON ထုတ်ပါ။',
      'JSON ဖိုင်တစ်ခု မရှိရင် `FileNotFoundError` ကို ဖမ်းပြီး သင့်တော်တဲ့ Message ထုတ်ပါ။',
      'Log Level ၅ ခုကို စမ်းပြီး Output ကွာခြားချက် ကြည့်ပါ။',
    ],
    quiz: [
      {
        question: 'File ဖွင့်ပိတ်ကို အာမခံဖို့ ဘယ်ဟာကို သုံးသင့်လဲ?',
        options: ['`open()` ကို ထားပြီး မပိတ်တာ', '`with open(...) as f:`', '`try: open()` ပဲ', '`print(open())`'],
        answer: 1,
        explanation: 'Context manager က Block ပြီးတာနဲ့ Error ဖြစ်သည်ဖြစ်စေ File ကို ပိတ်ပေးပါတယ်။',
      },
      {
        question: 'Production Pipeline မှာ `print()` အစား Logging သုံးရတဲ့ အဓိကအကြောင်းက?',
        options: ['print က နှေးလို့', 'Timestamp, Level, Module အလိုက် စစ်ထုတ်နိုင်ပြီး Output ကို သိမ်း/ပို့နိုင်လို့', 'print က Python မှာ မရှိလို့', 'Logging က ပိုတိုလို့'],
        answer: 1,
        explanation: 'Logging က Timestamp/Level/Module ပါ မှတ်တမ်းတင်ပြီး File/CloudWatch စတဲ့ နေရာဆီ ပို့နိုင်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Resilient CSV → JSON Converter',
      brief: 'Bad Row တွေကို Log မှတ်ပြီး သန့်ရှင်းတဲ့ Data ကို JSON အဖြစ် ထုတ်ပေးတဲ့ Script တစ်ခု ရေးပါ။',
      deliverables: ['Script', 'Sample bad rows log', 'Clean JSON output', 'Summary counts'],
    },
    resourceIds: ['python-tutorial', 'automate-boring-stuff', 'python-venv'],
    completion: ['Exception ကို သင့်တော်စွာ ကိုင်တွယ်နိုင်ရမယ်။', 'CSV/JSON ဖတ်ရေးနိုင်ရမယ်။', 'Logging ကို Level ခွဲသုံးနိုင်ရမယ်။'],
    tags: ['python', 'exceptions', 'csv', 'json', 'logging'],
  },
  {
    title: 'REST API မှ Data ရယူခြင်း — Requests, pandas နှင့် NumPy',
    titleEn: 'Working with APIs: Requests, pandas & NumPy for Data Engineering',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '95 minutes',
    summary:
      'requests နဲ့ API Data ဆွဲခြင်း၊ pandas DataFrame နဲ့ သန့်ရှင်း/ပေါင်း/အုပ်စုဖွဲ့ခြင်းနဲ့ NumPy Array အခြေခံကို လေ့လာပါမယ်။',
    topics: ['Working with APIs', 'Requests Library', 'Pandas', 'NumPy Fundamentals'],
    objectives: [
      'requests နဲ့ GET/POST ခေါ်ပြီး JSON Response ကို ကိုင်တွယ်နိုင်မယ်။',
      'Timeout, Retry, Pagination နဲ့ API Key ကို မှန်ကန်စွာ သုံးနိုင်မယ်။',
      'pandas DataFrame ဖန်တီး၊ ရွေး၊ သန့်ရှင်း၊ ပေါင်း၊ Group လုပ်နိုင်မယ်။',
      'NumPy Array နဲ့ Vectorized Operation ကို နားလည်မယ်။',
    ],
    myanmar: [
      'REST API က HTTP နဲ့ Data ပေးတဲ့ Service ပါ။ Python မှာ `requests.get(url, timeout=10)` နဲ့ ခေါ်ပြီး `resp.raise_for_status()` နဲ့ Status Code ကို စစ်ပါတယ်။ `resp.json()` က JSON ကို Python dict/list အဖြစ် ပြောင်းပေးတယ်။ API Key ကို Code ထဲ မရေးဘဲ Environment Variable (`os.environ["API_KEY"]`) သို့မဟုတ် Secrets Manager မှာ ထားပါ။',
      'API ခေါ်တဲ့အခါ အမှားများတဲ့ နေရာတွေက — Timeout မထားတာ၊ 429/5xx ကို Retry မလုပ်တာ၊ အတင်းအကြပ် Retry လုပ်တာ၊ Pagination (`next` cursor / page) ကို မလိုက်တာ။ Production Script တွေမှာ Timeout + Exponential Backoff Retry + Cursor Loop + Rate-limit Respect ထည့်ပါ။ `requests.Session()` က Connection ကို ပြန်သုံးပေးတယ်။',
      'pandas က Table Data ကို DataFrame နဲ့ ကိုင်တွယ်တဲ့ Library ပါ — Laravel Collection ရဲ့ ပိုကြီးပြီး SQL နဲ့တူတဲ့ ဗားရှင်းလို့ မြင်နိုင်ပါတယ်။ `pd.read_csv`, `pd.read_json`, `pd.json_normalize(api_data)` နဲ့ ဖတ်ပြီး `drop_duplicates()`, `fillna()`, `astype()`, `merge()`, `groupby().agg()`, `to_sql()` တွေ သုံးပါတယ်။ NumPy က Numerical Array (`ndarray`) ကို Vectorized Operation နဲ့ မြန်မြန် တွက်ချက်ပေးတဲ့အတွက် pandas ရဲ့ အောက်ခံအလွှာပါ။ pandas DataFrame ကို `to_numpy()` နဲ့ NumPy Array အဖြစ် ရနိုင်ပါတယ်။',
    ],
    definition:
      'REST APIs expose resources over HTTP using methods, status codes and JSON payloads. The requests library performs HTTP calls in Python; robust clients set timeouts, handle non-2xx status codes, paginate and retry transient errors with exponential backoff. pandas provides the DataFrame, a labelled two-dimensional table supporting filtering, missing-value handling, joins, group-by aggregation and I/O. NumPy provides the n-dimensional array and vectorized operations that underpin pandas and scientific computing.',
    why: [
      'သင့်ရဲ့ Full-Stack အတွေ့အကြုံက API ကို သိပြီးသားဖြစ်လို့ Python နဲ့ Data အဖြစ် ဆွဲယူတာက ချက်ချင်း လုပ်နိုင်တဲ့ အပိုင်းပါ။',
      'pandas က CSV/Excel/Parquet/API Data တွေကို သန့်ရှင်းဖို့ အသုံးအများဆုံး Tool ပါ။',
      'NumPy နားလည်ထားရင် Performance နဲ့ Spark ML အခြေခံကို လွယ်လွယ် ဆက်လေ့လာနိုင်ပါတယ်။',
    ],
    how: [
      'API Endpoint, Auth, Pagination, Rate Limit ကို Documentation မှာ ဖတ်ပါ။',
      '`requests.Session` + `timeout` + Retry Adapter ဖြင့် Data ဆွဲပါ။',
      'Response ကို `pd.json_normalize()` နဲ့ DataFrame ဖန်တီးပါ။',
      'pandas နဲ့ Clean, Type Cast, Merge, Groupby လုပ်ပါ။',
      'Result ကို CSV/Parquet/PostgreSQL သို့ ရေးပါ။',
    ],
    realWorld: [
      'E-commerce ကို Facebook Ads API / Stripe API ကနေ နေ့စဉ် Campaign Performance ဆွဲပြီး Warehouse ထဲ ထည့်တယ်။',
      'GitHub API ကနေ Repo Metrics ဆွဲပြီး pandas နဲ့ Trend Report ထုတ်တယ်။',
    ],
    code: [
      {
        title: 'Pagination + Retry ပါတဲ့ API Ingestion နှင့် pandas Transform',
        language: 'python',
        code: `import os, time
import requests
import pandas as pd
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

session = requests.Session()
session.headers.update({"Authorization": f"Bearer {os.environ['API_KEY']}"})
retry = Retry(total=4, backoff_factor=0.5, status_forcelist=[429, 500, 502, 503, 504])
session.mount("https://", HTTPAdapter(max_retries=retry))

rows, url = [], "https://api.example.com/v1/orders?page=1&limit=100"
while url:
    resp = session.get(url, timeout=(3.05, 15))
    resp.raise_for_status()
    payload = resp.json()
    rows.extend(payload["data"])
    url = payload.get("next")            # None on the last page
    time.sleep(0.2)                      # be polite to the API

df = pd.json_normalize(rows)
df["amount"] = pd.to_numeric(df["amount"], errors="coerce").fillna(0)
df["created_at"] = pd.to_datetime(df["created_at"], utc=True)
df = df.drop_duplicates(subset=["id"])

summary = (
    df.assign(day=df["created_at"].dt.date)
      .groupby(["day", "currency"], as_index=False)
      .agg(orders=("id", "count"), revenue=("amount", "sum"))
      .sort_values(["day", "currency"])
)

print(summary.head())
summary.to_csv("out/daily_orders.csv", index=False)

# NumPy interop: vectorized math on the amounts
import numpy as np
amounts = df["amount"].to_numpy()
taxed = np.round(amounts * 1.05, 2)
print(amounts.shape, taxed.mean())`,
        note: 'API Data ကို pandas DataFrame အဖြစ် ပြောင်းပြီးမှ SQL/File/DB ဆီ ပို့ခြင်းက Data Pipeline ရဲ့ သာမန်ပုံစံပါ။',
      },
    ],
    comparison: {
      title: 'Laravel HTTP Client နှင့် Python requests',
      rows: [
        { aspect: 'GET', fullstack: '`Http::get($url)`။', dataEngineering: '`requests.get(url, timeout=10)`။' },
        { aspect: 'JSON', fullstack: '`$response->json()`။', dataEngineering: '`resp.json()` / `pd.json_normalize()`။' },
        { aspect: 'Retry', fullstack: '`Http::retry(3, 100)->get()`။', dataEngineering: '`Retry` Adapter သို့မဟုတ် tenacity။' },
        { aspect: 'Transform', fullstack: '`collect($data)->map(...)`။', dataEngineering: '`df.assign(...)`, `groupby().agg()`။' },
      ],
    },
    prerequisites: ['Phase 03 Lesson 1–3', 'HTTP basics (Phase 02)'],
    mistakes: [
      'Timeout မထားတာ — API မဖြေရင် Script က အကြာကြီး စောင့်နေတယ်။',
      'API Key ကို Code/Git ထဲ ထည့်တာ။',
      'Pagination ကို မလိုက်ဘဲ ပထမ Page ကိုပဲ ယူတာ။',
      '`errors="coerce"` မသုံးဘဲ Numeric Column ကို အတင်းပြောင်းတာ — Pipeline ကျိုးတယ်။',
    ],
    exercises: [
      'Public API တစ်ခုကနေ Data ဆွဲပြီး CSV သို့ သိမ်းပါ။',
      'pandas နဲ့ Duplicate ဖျက်၊ Null ဖြည့်၊ Groupby လုပ်ပါ။',
      'NumPy Array နဲ့ Normalize (min-max) တွက်ပါ။',
    ],
    quiz: [
      {
        question: 'API Pagination ကို ဘယ်လိုကိုင်တွယ်သင့်လဲ?',
        options: ['ပထမ Page ကိုပဲ ယူတာ', '`next` cursor/`page` ကို Loop နဲ့ ကုန်တဲ့အထိ လိုက်တာ', 'Page အားလုံးကို တစ်ပြိုင်နက် ခေါ်တာ', 'Pagination မလိုဘူး'],
        answer: 1,
        explanation: 'Response ထဲက next/page indicator ကို သုံးပြီး နောက်ဆုံး Page အထိ Loop လုပ်ရပါတယ်။',
      },
      {
        question: 'pandas မှာ Laravel `collect($rows)->groupBy("status")->sum("amount")` နဲ့ အနီးစပ်ဆုံးက?',
        options: ['`df.groupby("status")["amount"].sum()`', '`df.sort_values("status")`', '`df.drop_duplicates()`', '`df.fillna(0)`'],
        answer: 0,
        explanation: 'groupby("status")["amount"].sum() က status အလိုက် amount စုစုပေါင်းကို ထုတ်ပေးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Public API → Clean DataFrame → CSV',
      brief: 'Public API တစ်ခုကနေ Data ဆွဲပြီး pandas နဲ့ သန့်ရှင်းကာ Summary CSV ထုတ်ပါ။',
      deliverables: ['Ingestion script with timeout/retry', 'Cleaning steps', 'Summary CSV', 'README'],
    },
    resourceIds: ['requests-docs', 'pandas-docs', 'numpy-docs', 'kaggle-pandas', 'fcc-data-analysis-python'],
    completion: ['API ကို ကောင်းစွာ ခေါ်နိုင်ရမယ်။', 'pandas Transform လုပ်နိုင်ရမယ်။', 'NumPy Array အခြေခံ သိရမယ်။'],
    tags: ['python', 'api', 'requests', 'pandas', 'numpy'],
  },
  {
    title: 'Testing (pytest), PostgreSQL Connection, Logging နှင့် Automation',
    titleEn: 'Project Structure, pytest, Database Connections & Python Automation',
    level: 'Intermediate',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Project ကို စနစ်တကျ ဖွဲ့စည်းခြင်း၊ pytest နဲ့ Test ရေးခြင်း၊ PostgreSQL ချိတ်ဆက်ခြင်းနဲ့ Cron/Lambda နဲ့ Automation လုပ်ခြင်းကို လေ့လာပါမယ်။',
    topics: ['Unit Testing with Pytest', 'Database Connections', 'Python Automation', 'Python Project Structure', 'Logging'],
    objectives: [
      'Project Structure (src, tests, config) ကို စနစ်တကျ ဖွဲ့စည်းနိုင်မယ်။',
      'pytest နဲ့ Function/Transform ကို Test ရေးနိုင်မယ်။',
      'psycopg2/SQLAlchemy နဲ့ PostgreSQL ကို ချိတ်ဆက်၍ Parameterized Query ရေးနိုင်မယ်။',
      'Automation Job တစ်ခုကို Cron/Schedule နဲ့ Run နိုင်မယ်။',
    ],
    myanmar: [
      'Project ကို `src/pipeline/` (Code), `tests/` (Test), `config/` (Config), `.env` (Secret — Git မထည့်)၊ `requirements.txt` ဆိုပြီး ခွဲပါ။ Code ထဲမှာ DB Password ကို hard-code မလုပ်ဘဲ `python-dotenv` သို့မဟုတ် Environment Variable ကနေ ဖတ်ပါ။ Production မှာ AWS Secrets Manager ကနေ ဖတ်တာ ပိုကောင်းပါတယ်။',
      'Test က Data Pipeline အတွက် မဖြစ်မနေ လိုပါတယ်။ ဘာကြောင့်လဲဆိုတော့ Transform Logic မှားရင် Data တွေ တိတ်တဆိတ် မှားသွားပြီး Dashboard/Report အားလုံး မှားသွားနိုင်လို့ပါ။ pytest နဲ့ Function တစ်ခုချင်းစီအတွက် Input → Expected Output ကို စမ်းပါ။ `@pytest.mark.parametrize` နဲ့ Case များစွာ စမ်းနိုင်တယ်။ Test ကို `pytest -q` နဲ့ Run ပါ။',
      'PostgreSQL ကို Python ကနေ `psycopg2` သို့မဟုတ် SQLAlchemy နဲ့ ချိတ်ပါ။ SQL ထဲ Value ကို String Format နဲ့ မထည့်ဘဲ Parameterized Query (`cur.execute("... WHERE id = %s", (order_id,))`) သုံးပါ — SQL Injection ကာကွယ်ဖို့ပါ။ Load လုပ်တဲ့အခါ `execute_values` သို့မဟုတ် `to_sql`/`COPY` နဲ့ Batch လုပ်ပါ။ Automation ကို Local မှာ Cron/Task Scheduler၊ Cloud မှာ Lambda + EventBridge သို့မဟုတ် Airflow နဲ့ လုပ်ပါ။',
    ],
    definition:
      'A maintainable Python data project separates importable source code, tests, configuration and secrets. pytest discovers test functions and fixtures, supports parametrization and reports failures clearly. Database access uses a driver (psycopg2) or SQLAlchemy engine with parameterized statements and managed transactions. Automation schedules scripts (cron, EventBridge, Airflow) and makes them observable through structured logs.',
    why: [
      'Test မရှိတဲ့ Pipeline ကို ပြင်ရဲတဲ့ သတ္တိမရှိနိုင်ပါဘူး — Test က ပြောင်းလဲမှုကို စိတ်ချစေတယ်။',
      'Parameterized Query မသုံးရင် SQL Injection ဖြစ်နိုင်ပါတယ်။',
      'Automation က Data ကို အချိန်မှန် ရောက်စေပြီး လူက ကိုယ်တိုင် Run စရာ မလိုတော့ပါဘူး။',
    ],
    how: [
      'Project Folder ဖွဲ့စည်းပါ (src, tests, config)။',
      'Config ကို `.env` / Environment Variable ကနေ ဖတ်ပါ။',
      'Transform Function ကို pytest နဲ့ Test ပါ။',
      'PostgreSQL ကို Engine/Connection နဲ့ ချိတ်ပြီး Parameterized Query/Batch Load လုပ်ပါ။',
      'Schedule (cron/EventBridge) နဲ့ Runပြီး Log/Metric ထည့်ပါ။',
    ],
    realWorld: [
      'CSV → PostgreSQL Pipeline ကို GitHub Actions CI မှာ pytest run ပြီး EventBridge နဲ့ နေ့စဉ် Run တယ်။',
      'Transform Logic ပြောင်းတိုင်း Test ကောင်းနေကြောင်း CI က အာမခံတယ်။',
    ],
    code: [
      {
        title: 'pytest Test နှင့် PostgreSQL Batch Load',
        language: 'python',
        code: `# tests/test_transform.py
import pytest
from pipeline.transform import clean_orders

@pytest.mark.parametrize(
    "raw, expected",
    [
        ([{"id": 1, "amount": "100", "status": "paid"}], [{"id": 1, "amount": 100.0, "status": "paid"}]),
        ([{"id": 2, "amount": None, "status": "paid"}], []),
        ([{"id": 3, "amount": "50", "status": "refunded"}], []),
    ],
)
def test_clean_orders(raw, expected):
    assert clean_orders(raw) == expected

# pipeline/load.py
import os
import psycopg2
from psycopg2.extras import execute_values

def load_orders(rows: list[tuple]) -> int:
    conn = psycopg2.connect(os.environ["DATABASE_URL"])
    try:
        with conn, conn.cursor() as cur:
            execute_values(
                cur,
                "INSERT INTO stg_orders (order_id, amount, status) VALUES %s "
                "ON CONFLICT (order_id) DO UPDATE SET amount = EXCLUDED.amount, status = EXCLUDED.status",
                rows,
                page_size=1000,
            )
        return len(rows)
    finally:
        conn.close()`,
        note: '`ON CONFLICT ... DO UPDATE` (Upsert) က Pipeline ကို ထပ်ခါတလဲလဲ Run လို့ရအောင် (Idempotent) လုပ်ပေးတယ်။',
      },
      {
        title: 'Project Structure',
        language: 'text',
        code: `orders-pipeline/
├─ src/pipeline/
│  ├─ __init__.py
│  ├─ extract.py       # read CSV/API
│  ├─ transform.py     # clean + validate (pure functions)
│  ├─ load.py          # PostgreSQL upsert
│  └─ config.py        # env-based settings
├─ tests/
│  ├─ test_transform.py
│  └─ conftest.py
├─ data/
│  └─ sample_orders.csv
├─ .env.example        # committed; real .env is ignored
├─ .gitignore
├─ requirements.txt
└─ README.md`,
      },
    ],
    comparison: {
      title: 'Laravel Testing/DB နှင့် Python',
      rows: [
        { aspect: 'Test', fullstack: 'PHPUnit / Pest။', dataEngineering: 'pytest + fixtures + parametrize။' },
        { aspect: 'DB Access', fullstack: 'Eloquent / Query Builder။', dataEngineering: 'psycopg2 / SQLAlchemy Core။' },
        { aspect: 'Migration', fullstack: '`php artisan migrate`။', dataEngineering: 'SQL files / Alembic / dbt models။' },
        { aspect: 'Schedule', fullstack: 'Laravel Scheduler။', dataEngineering: 'cron / EventBridge / Airflow။' },
      ],
    },
    prerequisites: ['Phase 03 Lesson 1–4', 'Phase 04 SQL basics helpful', 'PostgreSQL running in Docker recommended'],
    mistakes: [
      'DB Password ကို Code ထဲ ထည့်တာ။',
      'SQL ကို f-string နဲ့ ဆက်တာ — SQL Injection ဖြစ်နိုင်တယ်။',
      'Test မရေးဘဲ Pipeline ကို Production မှာ ပြောင်းလဲတာ။',
      'Row တစ်ခုချင်း INSERT လုပ်တာ — နှေးတယ်၊ Batch/COPY သုံးပါ။',
    ],
    exercises: [
      'Transform Function တစ်ခုအတွက် pytest Test ၅ ခု ရေးပါ။',
      '`DATABASE_URL` ကနေ PostgreSQL ချိတ်ပြီး Upsert လုပ်ပါ။',
      '`.env.example` နဲ့ `.gitignore` ကို ဖန်တီးပါ။',
    ],
    quiz: [
      {
        question: 'SQL Injection ကာကွယ်ဖို့ ဘယ်လိုရေးသင့်လဲ?',
        options: ['f-string နဲ့ SQL ဆက်တာ', 'Parameterized Query (`%s` + tuple) သုံးတာ', '`str.replace` လုပ်တာ', 'SQL ကို Log မှာ ထည့်တာ'],
        answer: 1,
        explanation: 'Driver က Value ကို သီးသန့် Bind ပေးတဲ့ Parameterized Query က SQL Injection ကို ကာကွယ်ပေးပါတယ်။',
      },
      {
        question: 'Pipeline ကို ထပ်ခါတလဲလဲ Run လို့ ရအောင် ဘယ်လို Load လုပ်သင့်လဲ?',
        options: ['INSERT ပဲ လုပ်တာ', 'Upsert (`ON CONFLICT DO UPDATE`) သို့မဟုတ် Delete+Insert ကို Transaction ထဲ', 'Table ကို ဖျက်ပြီး ပြန်မဆောက်တာ', 'Load မလုပ်ဘဲ ထားတာ'],
        answer: 1,
        explanation: 'Idempotent Load က Retry/Rerun လုပ်တိုင်း ရလဒ်တူအောင် Upsert သို့မဟုတ် Transactional Replace ကို သုံးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Tested CSV → PostgreSQL Ingestion Job',
      brief: 'pytest နဲ့ Test ထားတဲ့ Transform နဲ့ PostgreSQL Upsert Load ပါတဲ့ Job တစ်ခုကို ဖန်တီးပြီး Schedule လုပ်ပါ။',
      deliverables: ['Project structure', 'pytest results (all pass)', 'PostgreSQL upsert run', 'Cron/EventBridge schedule သို့မဟုတ် Run instructions'],
    },
    resourceIds: ['pytest-docs', 'sqlalchemy-docs', 'postgres-docs', 'python-venv', 'python-tutorial'],
    completion: ['pytest ရေးပြီး Run နိုင်ရမယ်။', 'PostgreSQL ကို လုံခြုံစွာ ချိတ်နိုင်ရမယ်။', 'Idempotent Load ရေးနိုင်ရမယ်။'],
    tags: ['python', 'pytest', 'postgresql', 'automation'],
  },
];
