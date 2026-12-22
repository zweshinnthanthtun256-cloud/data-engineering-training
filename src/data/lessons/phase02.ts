import type { LessonSeed } from '@/types/content';

export const phase02Lessons: LessonSeed[] = [
  {
    title: 'Linux File System, Permissions, Users နှင့် Groups',
    titleEn: 'Linux File System, Permissions, Users & Groups',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '75 minutes',
    summary:
      'Linux File System ဖွဲ့စည်းပုံ၊ Permission သင်္ကေတတွေ၊ User/Group စီမံခန့်ခွဲမှုနဲ့ Cloud Server ပေါ်မှာ လုံခြုံစွာ အလုပ်လုပ်ပုံကို လေ့လာပါမယ်။',
    topics: ['Linux Fundamentals', 'Linux File System', 'Linux Permissions', 'Users and Groups'],
    objectives: [
      'Linux File System ရဲ့ အဓိက Directory တွေရဲ့ တာဝန်ကို ရှင်းပြနိုင်မယ်။',
      'rwx permission နဲ့ numeric mode (755, 644) ကို ဖတ်ပြီး ပြင်နိုင်မယ်။',
      'User နဲ့ Group ဖန်တီး၊ ပြင်ဆင်၊ ဖျက်နိုင်မယ်။',
      'Cloud Server ပေါ်မှာ File Permission မှားယွင်းမှုကြောင့် ဖြစ်တဲ့ ပြဿနာကို ရှာနိုင်မယ်။',
    ],
    myanmar: [
      'Linux မှာ "အရာအားလုံးဟာ File" လို့ ပြောလေ့ရှိပါတယ်။ Directory, Device, Process တွေတောင် File အနေနဲ့ ကိုယ်စားပြုပါတယ်။ အဓိက Directory တွေက — `/` (root), `/home` (user home), `/etc` (config), `/var` (logs, variable data), `/tmp` (temporary), `/opt` (optional software), `/usr` (system binaries)။ Data Engineer အနေနဲ့ Log ရှာတဲ့အခါ `/var/log`၊ Config ကြည့်တဲ့အခါ `/etc`၊ Script တွေ ထားတဲ့အခါ `/opt` သို့မဟုတ် `/home` ကို သုံးပါတယ်။',
      'Permission ကို `ls -l` နဲ့ ကြည့်ရင် `-rw-r--r--` လို မြင်ရပါတယ်။ ပထမစာလုံးက File အမျိုးအစား (d = directory, - = file)၊ ပြီးရင် သုံးစုခွဲထားပါတယ် — Owner (user), Group, Others။ တစ်ခုချင်းစီမှာ r (read=4), w (write=2), x (execute=1) ရှိပါတယ်။ `chmod 755 script.sh` ဆိုတာ Owner ကို rwx (7), Group ကို r-x (5), Others ကို r-x (5) ပေးတာပါ။ `chown user:group file` နဲ့ Owner ကို ပြောင်းနိုင်ပါတယ်။',
      'User နဲ့ Group က Permission ကို စီမံဖို့ အသုံးပြုပါတယ်။ `useradd`, `usermod`, `userdel`, `groupadd`, `groups`, `id` စတဲ့ Command တွေ ရှိပါတယ်။ `sudo` က Root Permission နဲ့ Command တစ်ခုကို Run ဖို့ ခွင့်ပြုပါတယ်။ Cloud မှာ SSH Key နဲ့ Login လုပ်တဲ့အခါ User ရဲ့ `~/.ssh/authorized_keys` နဲ့ Permission (700 for .ssh, 600 for authorized_keys) မှန်ဖို့ အလွန်အရေးကြီးပါတယ်။ Permission မှားရင် SSH Login မဝင်နိုင်တာမျိုး ဖြစ်တတ်ပါတယ်။',
    ],
    definition:
      'Linux organizes everything under a single hierarchical filesystem rooted at /. Files and directories carry owner, group and other permission bits (read, write, execute) expressed as symbolic (rwx) or octal (755) notation. Users and groups are used to grant least-privilege access, and sudo provides controlled privilege escalation. Correct ownership and permissions are critical for services, SSH access and secrets.',
    why: [
      'Pipeline Script နဲ့ Config File တွေကို ဘယ်သူ ဖတ်/ရေးခွင့်ရှိမလဲ ထိန်းချုပ်ဖို့ လိုပါတယ်။',
      'Permission မှားတာက "Permission denied" Error တွေရဲ့ အဓိကအကြောင်းရင်းပါ။',
      'Cloud Server မှာ SSH Key Permission မှန်မှ Login ဝင်နိုင်ပါတယ်။',
    ],
    how: [
      '`pwd`, `ls -la`, `cd`, `find` နဲ့ File System ကို လှည့်ကြည့်ပါ။',
      '`chmod` နဲ့ Permission ပြင်ပြီး `ls -l` နဲ့ ပြန်စစ်ပါ။',
      '`chown` နဲ့ Owner/Group ပြောင်းပါ။',
      '`useradd`/`groupadd` နဲ့ User အသစ်ဖန်တီးပြီး Group ထဲ ထည့်ပါ။',
      'Service တစ်ခုအတွက် သီးသန့် User ဖန်တီးပြီး လိုအပ်တဲ့ File တွေကိုပဲ ခွင့်ပြုပါ။',
    ],
    realWorld: [
      'Airflow Container မှာ DAG File တွေကို airflow user က ဖတ်နိုင်ဖို့ permission သတ်မှတ်တယ်။',
      'EC2 ပေါ်က Data Pipeline Script ကို ec2-user ပိုင်ဆိုင်ပြီး cron က run နိုင်အောင် execute bit ပေးတယ်။',
    ],
    code: [
      {
        title: 'Linux Permission နှင့် User Management အခြေခံ Command များ',
        language: 'bash',
        code: `# Where am I and what is here?
pwd
ls -la /var/log

# Inspect permissions
ls -l pipeline.py
# -rw-r--r-- 1 de_user de_group 1024 Jan 10 09:00 pipeline.py

# Make a script executable for the owner only
chmod 700 pipeline.py
# rwx------

# Shared read-only config for a team group
chmod 640 config.yaml
chgrp data_team config.yaml

# Create a service user (no login shell)
sudo useradd --system --no-create-home --shell /usr/sbin/nologin etl_svc

# Check identity and groups
id
groups de_user`,
        note: 'Data Pipeline မှာ Secret ပါတဲ့ File ကို 600/640 ထက် ပိုခွင့်မပေးပါနဲ့။',
      },
    ],
    comparison: {
      title: 'Laravel Deployment နှင့် Linux Server Administration',
      rows: [
        { aspect: 'File Ownership', fullstack: '`storage/` နဲ့ `bootstrap/cache` ကို web server user ပိုင်ဆိုင်အောင် လုပ်တယ်။', dataEngineering: 'Pipeline Script, Config, Secret File တွေကို service user နဲ့ ခွဲထားတယ်။' },
        { aspect: 'Permission', fullstack: '775/664 လောက် သုံးတတ်တယ်။', dataEngineering: 'Secret အတွက် 600၊ Script အတွက် 700/750 ကို ဦးစားပေးတယ်။' },
      ],
    },
    prerequisites: ['Terminal အခြေခံ (cd, ls, cat)', 'Docker Desktop သို့မဟုတ် Ubuntu VM (optional)'],
    mistakes: [
      'အလွယ်တကူ `chmod 777` ပေးတာ — လုံခြုံရေးအတွက် အလွန်အန္တရာယ်များပါတယ်။',
      'SSH Key File ကို 644 ထားတာ — SSH က ငြင်းပယ်နိုင်ပါတယ်။',
      'Root User နဲ့ Pipeline တွေ Run တာ — ပြဿနာတစ်ခုဖြစ်ရင် စနစ်တစ်ခုလုံး ထိခိုက်နိုင်ပါတယ်။',
    ],
    exercises: [
      '`/var/log` ထဲက File ၅ ခုရဲ့ Permission ကို ဖတ်ပြီး ဘာကိုဆိုလိုလဲ ရေးပါ။',
      'Script တစ်ခု ဖန်တီးပြီး 700 နဲ့ 755 ကွာခြားချက်ကို စမ်းသပ်ပါ။',
      'User အသစ်တစ်ခု ဖန်တီးပြီး Group တစ်ခုထဲ ထည့်ပါ။',
    ],
    quiz: [
      {
        question: '`chmod 640 file` ဆိုတာ ဘယ်လို Permission လဲ?',
        options: ['Owner rw-, Group r--, Others ---', 'Owner rwx, Group r-x, Others ---', 'Owner rw-, Group rw-, Others r--', 'Owner r--, Group rw-, Others ---'],
        answer: 0,
        explanation: '6 = rw- (4+2), 4 = r--, 0 = --- ဖြစ်ပါတယ်။',
      },
      {
        question: 'SSH Private Key File အတွက် သင့်တော်တဲ့ Permission က ဘယ်ဟာလဲ?',
        options: ['777', '755', '644', '600'],
        answer: 3,
        explanation: 'Private key ကို owner ပဲ ဖတ်နိုင်တဲ့ 600 ထားရပါတယ်။ SSH က ပိုကျယ်တဲ့ permission ကို ငြင်းပယ်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Secure ETL Service User Setup',
      brief: 'Pipeline တစ်ခု Run ဖို့ service user တစ်ခု၊ သီးသန့် directory တစ်ခု၊ log file နဲ့ config file တွေအတွက် permission သတ်မှတ်ပါ။',
      deliverables: ['Setup script (bash)', 'Permission ဇယား (file → mode → reason)', 'စမ်းသပ်ပြီး ရလဒ် screenshot/log'],
    },
    resourceIds: ['linux-journey', 'linux-command-line', 'missing-semester'],
    completion: ['Permission သင်္ကေတကို ဖတ်နိုင်ရမယ်။', 'User/Group ဖန်တီးနိုင်ရမယ်။', '777 မသုံးဘဲ လုံခြုံတဲ့ Permission သတ်မှတ်နိုင်ရမယ်။'],
    tags: ['linux', 'permissions', 'users', 'security'],
  },
  {
    title: 'Shell Scripting, Processes နှင့် Environment Variables',
    titleEn: 'Shell Scripting, Bash, Processes & Environment Variables',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '80 minutes',
    summary:
      'Bash Script ရေးနည်း၊ Process စီမံခန့်ခွဲနည်း၊ Environment Variable နဲ့ Cron အသုံးပြုပုံကို လေ့လာပါမယ်။',
    topics: ['Shell Scripting', 'Bash', 'Process Management', 'Environment Variables', 'Basic automation with cron'],
    objectives: [
      'Variable, loop, condition ပါတဲ့ Bash Script ရေးနိုင်မယ်။',
      'Exit code နဲ့ Error Handling ကို နားလည်မယ်။',
      'Process တွေကို ကြည့်ပြီး စီမံနိုင်မယ် (ps, top, kill)။',
      'Environment Variable ကို သတ်မှတ်၊ ဖတ်၊ လုံခြုံစွာ သိမ်းနိုင်မယ်။',
    ],
    myanmar: [
      'Bash Script ဆိုတာ Linux Command တွေကို File တစ်ခုထဲ စီရေးပြီး အလိုအလျောက် Run နိုင်တဲ့ နည်းပါ။ Data Engineer အနေနဲ့ နေ့စဉ် File ကူးတာ၊ CSV စစ်တာ၊ Backup လုပ်တာ၊ Log ရှင်းတာတွေကို Bash နဲ့ လုပ်နိုင်ပါတယ်။ Python နဲ့ လုပ်နိုင်ပေမယ့် System-level အလုပ်တွေအတွက် Bash က ပိုသင့်တော်ပါတယ်။',
      'Script တစ်ခုရဲ့ အခြေခံပုံစံက `#!/usr/bin/env bash` နဲ့ စပြီး `set -euo pipefail` ထည့်တာ ကောင်းပါတယ်။ `set -e` က Command Fail ရင် ရပ်ခိုင်းတယ်၊ `set -u` က မသတ်မှတ်ထားတဲ့ Variable ကို သုံးရင် Error ပေးတယ်၊ `pipefail` က Pipe ထဲက Command တစ်ခု Fail ရင် သိနိုင်စေတယ်။ Variable ကို `NAME="value"` နဲ့ သတ်မှတ်ပြီး `"$NAME"` လို quote လုပ်ပြီး သုံးသင့်ပါတယ်။ `for`, `while`, `if`, `case` တွေ ရှိပါတယ်။',
      'Process ဆိုတာ Run နေတဲ့ Program တစ်ခုပါ။ `ps aux` နဲ့ Process အားလုံးကို ကြည့်နိုင်ပြီး `top`/`htop` နဲ့ CPU/RAM အသုံးပြုမှုကို ကြည့်နိုင်ပါတယ်။ `kill PID` နဲ့ Process ကို ရပ်နိုင်ပါတယ်။ `nohup` သို့မဟုတ် `systemd` နဲ့ Long-running Process တွေကို စီမံပါတယ်။ Environment Variable က Process ရဲ့ အပြင်မှာ သတ်မှတ်ထားတဲ့ တန်ဖိုးတွေပါ — `export DB_HOST=...`။ Secret တွေကို `.env` File ထဲ ထားပြီး Git ထဲ မထည့်ရပါဘူး။',
    ],
    definition:
      'A shell script is a text file of commands executed by a shell such as Bash. Good scripts declare variables, quote expansions, check exit codes, enable strict mode (set -euo pipefail) and handle errors. Processes are running program instances managed with ps, top, kill and service managers. Environment variables inject configuration and secrets into processes without hard-coding them in source code.',
    why: [
      'Cron နဲ့ အလိုအလျောက် Run တဲ့ Pipeline တွေမှာ Bash ကို မဖြစ်မနေ သုံးရပါတယ်။',
      'Process နဲ့ Log ကို မသိရင် Pipeline ဘာကြောင့် ရပ်သွားလဲ ရှာမတွေ့နိုင်ပါဘူး။',
      'Secret ကို Code ထဲ hard-code လုပ်တာဟာ လုံခြုံရေး အကြီးအကျယ် ချို့ယွင်းမှုပါ။',
    ],
    how: [
      'Script ကို `#!/usr/bin/env bash` နဲ့ စပါ။',
      '`set -euo pipefail` ထည့်ပါ။',
      'Input ကို Argument သို့မဟုတ် Environment Variable နဲ့ ယူပါ။',
      'Command တစ်ခုချင်းစီရဲ့ Exit Code ကို စစ်ပါ။',
      'Cron/Systemd/Airflow နဲ့ Schedule လုပ်ပြီး Log ကို သိမ်းပါ။',
    ],
    realWorld: [
      'S3 ကနေ နေ့စဉ် File ကို Download လုပ်ပြီး PostgreSQL ထဲ load လုပ်တဲ့ script ကို cron နဲ့ run တယ်။',
      'Airflow ရဲ့ BashOperator နဲ့ legacy script တွေကို DAG ထဲ ထည့်တယ်။',
    ],
    code: [
      {
        title: 'CSV File ကို Archive လုပ်ပြီး ရှင်းလင်းတဲ့ Bash Script',
        language: 'bash',
        code: `#!/usr/bin/env bash
set -euo pipefail

DATA_DIR="\${DATA_DIR:-/data/incoming}"
ARCHIVE_DIR="\${ARCHIVE_DIR:-/data/archive}"
LOG_FILE="\${LOG_FILE:-/var/log/ingest.log}"

log() { echo "[$(date -u +%FT%TZ)] $*" >> "$LOG_FILE"; }

mkdir -p "$ARCHIVE_DIR"

shopt -s nullglob
for file in "$DATA_DIR"/*.csv; do
  base="$(basename "$file")"
  if gzip -t "$file" 2>/dev/null; then
    log "skip already compressed: $base"
    continue
  fi
  gzip -c "$file" > "$ARCHIVE_DIR/$base.gz"
  rm -f "$file"
  log "archived $base -> $ARCHIVE_DIR/$base.gz"
done

log "run complete"`,
        note: '`${VAR:-default}` က Variable မသတ်မှတ်ရင် default ကို သုံးပါတယ်။ Script ကို `chmod 700` ပေးပါ။',
      },
    ],
    comparison: {
      title: 'PHP Artisan Command နှင့် Bash Script',
      rows: [
        { aspect: 'အသုံးချမှု', fullstack: '`php artisan schedule:run` နဲ့ Application Task။', dataEngineering: '`cron`/systemd နဲ့ System-level Ingestion/Cleanup။' },
        { aspect: 'Error Handling', fullstack: 'Exception + try/catch။', dataEngineering: 'Exit code + `set -e` + explicit logging။' },
      ],
    },
    prerequisites: ['Linux File System & Permissions', 'Terminal အခြေခံ'],
    mistakes: [
      'Variable ကို quote မလုပ်တာ — Space ပါတဲ့ File name မှာ Script ကျိုးတယ်။',
      '`rm -rf $DIR/` လို အန္တရာယ်ရှိတဲ့ Command ကို စစ်မထားဘဲ ရေးတာ။',
      'Secret ကို Script ထဲ တိုက်ရိုက်ရေးတာ။',
    ],
    exercises: [
      'Directory ထဲက `.log` File တွေကို ရက်အလိုက် Archive လုပ်တဲ့ Script ရေးပါ။',
      '`ps aux | grep` နဲ့ Process ရှာပြီး `kill` လုပ်ပါ။',
      '`.env` File ကနေ Variable တွေ ဖတ်ပြီး Script မှာ သုံးပါ။',
    ],
    quiz: [
      {
        question: '`set -e` က ဘာလုပ်ပေးပါသလဲ?',
        options: ['Command Fail ဖြစ်ရင် Script ရပ်တယ်', 'Log ရေးတယ်', 'Variable ဖျက်တယ်', 'Network ချိတ်တယ်'],
        answer: 0,
        explanation: '`set -e` က nonzero exit code ရတာနဲ့ script ကို ချက်ချင်း ရပ်စေပါတယ်။',
      },
      {
        question: 'Environment Variable ကို ဘယ်လို သတ်မှတ်ပါသလဲ?',
        options: ['`export NAME=value`', '`NAME := value`', '`var NAME value`', '`set NAME(value)`'],
        answer: 0,
        explanation: 'Bash မှာ `export NAME=value` နဲ့ child process တွေဆီ ပို့နိုင်ပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Daily Log Archiver',
      brief: 'နေ့စဉ် Log File တွေကို Compress၊ Archive လုပ်ပြီး ရက်အလိုက် ရှင်းလင်းတဲ့ Script တစ်ခု ရေးပါ။',
      deliverables: ['bash script', 'cron entry', 'log output နမူနာ', 'Error ဖြစ်ရင် ဘယ်လိုသိနိုင်မလဲ ရှင်းလင်းချက်'],
    },
    resourceIds: ['bash-manual', 'linux-command-line', 'missing-semester', 'automate-boring-stuff'],
    completion: ['Bash Script ရေးပြီး Run နိုင်ရမယ်။', 'Exit code နဲ့ Error Handling ကို သိရမယ်။', 'Environment Variable ကို လုံခြုံစွာ သုံးနိုင်ရမယ်။'],
    tags: ['bash', 'shell', 'process', 'env', 'automation'],
  },
  {
    title: 'Networking အခြေခံ — IP, DNS, HTTP/HTTPS, TCP/IP, Ports နှင့် Firewalls',
    titleEn: 'Networking Fundamentals: IP, DNS, HTTP/HTTPS, TCP/IP, Ports & Firewalls',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Browser/App ကနေ Server ဆီ Request တစ်ခု ဘယ်လိုသွားလဲ၊ DNS၊ TCP/IP၊ Port၊ Firewall နဲ့ HTTPS တို့ရဲ့ တာဝန်ကို လေ့လာပါမယ်။',
    topics: ['Networking Fundamentals', 'IP Address', 'DNS', 'HTTP/HTTPS', 'TCP/IP', 'Ports and Firewalls'],
    objectives: [
      'IP Address, Subnet, Port ဆိုတာ ဘာလဲ ရှင်းပြနိုင်မယ်။',
      'DNS Resolution ရဲ့ အဆင့်တွေကို ဖော်ပြနိုင်မယ်။',
      'HTTP Request/Response နဲ့ Status Code တွေကို ဖတ်နိုင်မယ်။',
      'Firewall/Security Group ကြောင့် ချိတ်ဆက်မရတဲ့ ပြဿနာကို ရှာနိုင်မယ်။',
    ],
    myanmar: [
      'Network ပေါ်မှာ Device တစ်ခုချင်းစီကို IP Address နဲ့ ခွဲခြားပါတယ်။ IPv4 က `192.168.1.10` လို ပုံစံဖြစ်ပြီး Public IP က Internet ပေါ်မှာ မြင်ရတဲ့ Address၊ Private IP က ကိုယ့် Network အတွင်းမှာပဲ သုံးတဲ့ Address ပါ။ AWS VPC မှာ `10.0.0.0/16` လို CIDR Block နဲ့ Network ကို သတ်မှတ်ပြီး Subnet တွေ ခွဲပါတယ်။ Port က Service တစ်ခုချင်းစီရဲ့ တံခါးနံပါတ်ပါ — HTTP 80၊ HTTPS 443၊ SSH 22၊ PostgreSQL 5432၊ MySQL 3306။',
      'DNS (Domain Name System) က လူဖတ်လို့ရတဲ့ Name ကို IP Address အဖြစ် ပြောင်းပေးတဲ့ စနစ်ပါ။ `api.example.com` ရိုက်လိုက်ရင် Resolver က Root → TLD (.com) → Authoritative Name Server ဆီ မေးပြီး IP ကို ပြန်ရပါတယ်။ ပြီးရင် Browser က အဲဒီ IP ရဲ့ Port 443 ဆီ TCP Connection ဖွင့်ပြီး TLS Handshake လုပ်ကာ HTTP Request ပို့ပါတယ်။',
      'HTTP က Request/Response Protocol ပါ။ Method (GET, POST, PUT, DELETE)၊ Path၊ Header၊ Body ပါတယ်။ Status Code က 2xx အောင်မြင်တယ်၊ 3xx Redirect၊ 4xx Client Error (401/403/404)၊ 5xx Server Error။ HTTPS က HTTP ကို TLS နဲ့ ကာကွယ်ထားတာပါ — Data ကို Encrypt လုပ်ပြီး Server ရဲ့ Identity ကို Certificate နဲ့ စစ်ပါတယ်။',
      'Firewall/Security Group က ဘယ် IP ကနေ ဘယ် Port ကို ဝင်ခွင့်ပြုမလဲ သတ်မှတ်ပါတယ်။ AWS Security Group က Stateful ဖြစ်တဲ့အတွက် Inbound ခွင့်ပြုထားရင် Response က အလိုအလျောက် ပြန်ထွက်နိုင်ပါတယ်။ Data Pipeline မှာ RDS ကို Lambda/Glue ကနေ ချိတ်တဲ့အခါ Security Group နဲ့ Subnet Routing မှန်ဖို့ အလွန်အရေးကြီးပါတယ်။',
    ],
    definition:
      'Networking connects clients and servers through IP addressing, routing, transport protocols and name resolution. DNS maps names to IPs; TCP provides reliable ordered delivery; UDP provides low-latency unreliable delivery; HTTP/HTTPS define application-level request/response semantics over TLS. Ports identify services, and firewalls/security groups enforce which traffic is allowed.',
    why: [
      'Pipeline ချိတ်ဆက်မရတဲ့ Error အများစုက DNS၊ Port၊ Security Group သို့မဟုတ် Route Table ကြောင့် ဖြစ်ပါတယ်။',
      'API Ingestion လုပ်တဲ့အခါ HTTP Status Code နဲ့ Retry/Timeout ကို နားလည်ဖို့ လိုပါတယ်။',
      'VPC နဲ့ Security Group ကို နားမလည်ရင် AWS Data Service တွေ ချိတ်ဆက်လို့ မရနိုင်ပါဘူး။',
    ],
    how: [
      'Name ကို IP အဖြစ် ပြောင်းပါ (DNS)။',
      'TCP Connection ဖွင့်ပါ (IP + Port)။',
      'HTTPS ဆိုရင် TLS Handshake လုပ်ပါ။',
      'HTTP Request ပို့ပြီး Status Code နဲ့ Response ကို ဖတ်ပါ။',
      'Firewall/Security Group နဲ့ Route Table ကို စစ်ပါ။',
    ],
    realWorld: [
      'Glue Job က RDS ကို ချိတ်တဲ့အခါ RDS Security Group မှာ Glue ရဲ့ Subnet CIDR/Port 5432 ကို ခွင့်ပြုရပါတယ်။',
      'API က 429 (Too Many Requests) ပြန်ရင် Exponential Backoff နဲ့ Retry လုပ်ရပါတယ်။',
    ],
    architecture: {
      caption: 'Browser မှ Server ဆီ Request သွားတဲ့ လမ်းကြောင်း',
      mermaid: `sequenceDiagram
  participant U as User
  participant R as DNS Resolver
  participant S as Server
  U->>R: api.example.com?
  R-->>U: 203.0.113.10
  U->>S: TCP connect :443
  S-->>U: TLS handshake
  U->>S: GET /v1/orders
  S-->>U: 200 OK + JSON`,
    },
    code: [
      {
        title: 'Network ကို Command Line နဲ့ စစ်ဆေးခြင်း',
        language: 'bash',
        code: `# DNS resolution
dig api.example.com +short
nslookup api.example.com

# Is the port reachable?
nc -zv api.example.com 443

# Full HTTP exchange (headers + status)
curl -i https://api.example.com/v1/orders

# Measure connection timing
curl -o /dev/null -s -w "dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s total=%{time_total}s\\n" https://api.example.com/v1/orders

# Local listening ports
ss -tulpn`,
        note: 'Pipeline Debug လုပ်တဲ့အခါ DNS → TCP → TLS → HTTP အဆင့်လိုက် စစ်ခြင်းက အမြန်ဆုံးနည်းပါတယ်။',
      },
    ],
    comparison: {
      title: 'Laravel API Debug နှင့် Data Pipeline Network Debug',
      rows: [
        { aspect: 'ပြဿနာ', fullstack: 'Browser က API ကို မခေါ်နိုင်။', dataEngineering: 'Glue/Lambda က RDS/S3 ကို မချိတ်နိုင်။' },
        { aspect: 'စစ်ဆေးမှု', fullstack: 'Network tab, CORS, 401/500။', dataEngineering: 'DNS, Subnet, Route Table, Security Group, IAM Endpoint။' },
      ],
    },
    prerequisites: ['Linux command line basics', 'HTTP အခြေခံ (browser dev tools ဖတ်ဖူးခြင်း)'],
    mistakes: [
      'Security Group မှာ `0.0.0.0/0` ကို SSH/Database Port အတွက် ဖွင့်ထားတာ။',
      'Timeout မသတ်မှတ်ဘဲ API ခေါ်တာ — Pipeline က အကြာကြီး စောင့်နေတတ်တယ်။',
      '429/5xx ကို Retry မလုပ်တာ သို့မဟုတ် အတင်းအကြပ် Retry လုပ်တာ။',
    ],
    exercises: [
      '`dig` နဲ့ Domain တစ်ခုရဲ့ IP ကို ရှာပါ။',
      '`curl -i` နဲ့ API တစ်ခုခေါ်ပြီး Status Code နဲ့ Header တွေ ဖတ်ပါ။',
      'PostgreSQL Port 5432 ကို Local မှာ ဖွင့်ထားလား `ss -tulpn` နဲ့ စစ်ပါ။',
    ],
    quiz: [
      {
        question: 'DNS က ဘာလုပ်ပေးပါသလဲ?',
        options: ['Data ကို Encrypt လုပ်တယ်', 'Domain Name ကို IP Address အဖြစ် ပြောင်းတယ်', 'Port ကို ပိတ်တယ်', 'File ကို သိမ်းတယ်'],
        answer: 1,
        explanation: 'DNS က လူဖတ်လို့ရတဲ့ name ကို IP address အဖြစ် ပြောင်းပေးပါတယ်။',
      },
      {
        question: 'HTTP 403 က ဘာကို ဆိုလိုပါသလဲ?',
        options: ['Server Error', 'Not Found', 'Forbidden — Permission မရှိ', 'Redirect'],
        answer: 2,
        explanation: '403 Forbidden က Authentication ရှိပေမယ့် Authorization/Permission မရှိတာကို ဆိုလိုပါတယ်။',
      },
    ],
    miniProject: {
      title: 'API Connectivity Diagnostic Report',
      brief: 'Public API တစ်ခုကို DNS ကနေ HTTP အထိ အဆင့်လိုက် စစ်ဆေးပြီး Report တစ်ခု ရေးပါ။',
      deliverables: ['dig/nc/curl output', 'အဆင့်တစ်ခုချင်းစီရဲ့ ရလဒ်', 'Failure တစ်ခုဖြစ်ရင် ဘယ်လိုရှာမလဲ checklist'],
    },
    resourceIds: ['cloudflare-learning', 'mdn-http', 'linux-journey', 'missing-semester'],
    completion: ['DNS → TCP → HTTP လမ်းကြောင်းကို ရှင်းပြနိုင်ရမယ်။', 'Port/Firewall ပြဿနာကို ရှာနိုင်ရမယ်။', 'HTTP Status Code တွေကို ဖတ်နိုင်ရမယ်။'],
    tags: ['networking', 'dns', 'http', 'tcp', 'firewall'],
  },
  {
    title: 'SSH နှင့် Secure Remote Access',
    titleEn: 'SSH & Secure Remote Access',
    level: 'Beginner',
    priority: 'Important',
    duration: '50 minutes',
    summary:
      'SSH Key Authentication၊ Config File၊ Port Forwarding နဲ့ Cloud Server ကို လုံခြုံစွာ ချိတ်ဆက်ပုံကို လေ့လာပါမယ်။',
    topics: ['SSH', 'Key-based authentication', 'SSH config', 'Port forwarding', 'Bastion hosts'],
    objectives: [
      'SSH Key Pair ဖန်တီးပြီး Password မလိုဘဲ Login ဝင်နိုင်မယ်။',
      '`~/.ssh/config` နဲ့ Host အများကြီးကို စီမံနိုင်မယ်။',
      'Local/Remote Port Forwarding ကို အသုံးချနိုင်မယ်။',
      'SSH ကို လုံခြုံအောင် ပြင်ဆင်နိုင်မယ် (disable password, restrict user)။',
    ],
    myanmar: [
      'SSH (Secure Shell) က Remote Server တစ်ခုကို Encrypt လုပ်ထားတဲ့ Channel ကနေ ချိတ်ဆက်ပြီး Command Run ဖို့ ခွင့်ပြုတဲ့ Protocol ပါ။ Password နဲ့လည်း ဝင်နိုင်ပေမယ့် Production မှာ SSH Key ကို သုံးတာ ပိုလုံခြုံပါတယ်။ Key Pair မှာ Private Key (ကိုယ့်ဆီမှာ သိမ်း၊ ဘယ်သူ့ကိုမှ မပေး) နဲ့ Public Key (Server ရဲ့ `~/.ssh/authorized_keys` ထဲ ထည့်) ရှိပါတယ်။',
      '`ssh-keygen -t ed25519 -C "you@example.com"` နဲ့ Key ဖန်တီးပါ။ `ssh-copy-id user@server` နဲ့ Public Key ကို Server ဆီ ကူးထည့်နိုင်ပါတယ်။ `~/.ssh/config` မှာ Host အမည်တွေ သတ်မှတ်ထားရင် `ssh prod-db` လို အတိုချုံး ခေါ်နိုင်ပါတယ်။',
      'Port Forwarding က Local Machine ရဲ့ Port တစ်ခုကို Remote Server ရဲ့ Port တစ်ခုဆီ ချိတ်ပေးတာပါ။ ဥပမာ Private Subnet ထဲက RDS (5432) ကို Local ကနေ ချိတ်ချင်ရင် Bastion Host ကတစ်ဆင့် `ssh -L 5432:db.internal:5432 bastion` လို လုပ်နိုင်ပါတယ်။ ဒါက Local မှာ `localhost:5432` ကို ချိတ်လိုက်ရင် RDS ဆီ ရောက်သွားစေပါတယ်။',
    ],
    definition:
      'SSH is a cryptographic network protocol for secure remote login and command execution. Public-key authentication uses a key pair: the public key is stored on the server and the private key remains with the client. SSH config files define reusable host aliases, identities and forwarding rules. Local port forwarding tunnels a local port to a remote address through the SSH connection, which is commonly used to reach private databases via a bastion host.',
    why: [
      'EC2, Bastion, Git, GitHub တို့အားလုံး SSH Key ကို သုံးပါတယ်။',
      'Private Subnet ထဲက Database ကို လုံခြုံစွာ ချိတ်ဖို့ Port Forwarding လိုပါတယ်။',
      'Password Login ဖွင့်ထားတာက Brute-force Attack ရဲ့ အဓိကပစ်မှတ်ပါ။',
    ],
    how: [
      '`ssh-keygen` နဲ့ Key Pair ဖန်တီးပါ။',
      'Public Key ကို Server ရဲ့ `authorized_keys` ထဲ ထည့်ပါ။',
      'Private Key Permission ကို 600 ထားပါ။',
      '`~/.ssh/config` မှာ Host alias သတ်မှတ်ပါ။',
      'Password Login ပိတ်ပြီး Security Group ကို ကိုယ့် IP ပဲ ခွင့်ပြုပါ။',
    ],
    realWorld: [
      'Data Engineer က EC2 ပေါ်က Airflow Server ကို SSH နဲ့ ဝင်ပြီး Log စစ်တယ်။',
      'Bastion Host ကနေ Private RDS ကို Port Forward လုပ်ပြီး DBeaver နဲ့ ချိတ်တယ်။',
    ],
    code: [
      {
        title: 'SSH Key, Config နှင့် Tunnel နမူနာ',
        language: 'bash',
        code: `# 1) Create an ed25519 key pair
ssh-keygen -t ed25519 -C "data-engineer@example.com"

# 2) Copy the public key to the server
ssh-copy-id -i ~/.ssh/id_ed25519.pub ubuntu@203.0.113.10

# 3) ~/.ssh/config
# Host prod-bastion
#   HostName 203.0.113.10
#   User ubuntu
#   IdentityFile ~/.ssh/id_ed25519
#   ServerAliveInterval 60
#
# Host prod-db
#   HostName 10.0.20.15
#   User dbadmin
#   ProxyJump prod-bastion

ssh prod-bastion

# 4) Tunnel local 5432 -> private RDS 5432 via bastion
ssh -N -L 5432:private-db.abc123.ap-southeast-1.rds.amazonaws.com:5432 prod-bastion`,
        note: '`-N` က remote command မ run ဘဲ tunnel ပဲ ဖွင့်ထားပါတယ်။ Tunnel ကို မလိုအပ်တဲ့အခါ ပိတ်ပါ။',
      },
    ],
    comparison: {
      title: 'Application Server SSH နှင့် Data Platform Access',
      rows: [
        { aspect: 'အသုံးပြုသူ', fullstack: 'Deploy လုပ်ဖို့ Server ဝင်တယ်။', dataEngineering: 'Pipeline Log, Airflow, Database Tunnel အတွက် ဝင်တယ်။' },
        { aspect: 'လုံခြုံရေး', fullstack: 'Password + sudo။', dataEngineering: 'Key-only, Bastion, Session Manager, least privilege။' },
      ],
    },
    prerequisites: ['Linux permissions (600/700)', 'Networking: IP, port, DNS'],
    mistakes: [
      'Private Key ကို Git ထဲ commit တာ သို့မဟုတ် လူတွေဆီ မျှဝေတာ။',
      'Security Group SSH Port ကို `0.0.0.0/0` ဖွင့်ထားတာ။',
      'Bastion Host ကို Public မှာ ထားပြီး MFA/Monitoring မလုပ်တာ။',
    ],
    exercises: [
      'SSH Key Pair ဖန်တီးပြီး Local Docker Container တစ်ခုဆီ copy လုပ်ပါ။',
      '`~/.ssh/config` မှာ Host alias ၂ ခု သတ်မှတ်ပါ။',
      'Local PostgreSQL ကို Port Forward လုပ်ပြီး ချိတ်ပါ။',
    ],
    quiz: [
      {
        question: 'SSH မှာ Server ဆီ ထည့်ရတဲ့ Key က ဘယ်ဟာလဲ?',
        options: ['Private Key', 'Public Key', 'Password', 'Certificate မလိုဘူး'],
        answer: 1,
        explanation: 'Public Key ကို server ရဲ့ authorized_keys ထဲ ထည့်ပြီး Private Key ကို client ဆီမှာ သိမ်းပါတယ်။',
      },
      {
        question: '`ssh -L 5432:db:5432 bastion` က ဘာလုပ်ပေးပါသလဲ?',
        options: ['Database ကို ဖျက်တယ်', 'Local port 5432 ကို bastion ကတစ်ဆင့် db:5432 ဆီ ချိတ်တယ်', 'Server ကို restart လုပ်တယ်', 'Key ဖန်တီးတယ်'],
        answer: 1,
        explanation: 'ဒါက local port forwarding ဖြစ်ပြီး localhost:5432 ကို private database ဆီ tunnel လုပ်ပေးပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Secure Database Access Setup',
      brief: 'Docker နဲ့ Private Network ဖန်တီးပြီး Bastion Container ကတစ်ဆင့် PostgreSQL ကို SSH Tunnel နဲ့ ချိတ်ပါ။',
      deliverables: ['docker-compose.yml', 'SSH config', 'ချိတ်ဆက်မှု အောင်မြင်ကြောင်း သက်သေ', 'လုံခြုံရေး မှတ်စု'],
    },
    resourceIds: ['openssh-manual', 'missing-semester', 'linux-journey'],
    completion: ['Key-based SSH Login ဝင်နိုင်ရမယ်။', 'SSH config ရေးနိုင်ရမယ်။', 'Port Forwarding ကို ရှင်းပြနိုင်ရမယ်။'],
    tags: ['ssh', 'security', 'remote', 'tunnel'],
  },
  {
    title: 'Git, GitHub, Branching/Merging နှင့် CI/CD အခြေခံ',
    titleEn: 'Git, GitHub, Branching, Merging & CI/CD Basics',
    level: 'Beginner',
    priority: 'Must Learn',
    duration: '90 minutes',
    summary:
      'Git Branching Model၊ Merge/Rebase၊ Pull Request နဲ့ CI/CD ရဲ့ အခြေခံကို Data Project တစ်ခုမှာ ဘယ်လိုသုံးမလဲ လေ့လာပါမယ်။',
    topics: ['Git and GitHub', 'Branching and Merging', 'Pull Requests', 'Merge vs Rebase', 'Basic CI/CD'],
    objectives: [
      'Feature Branch Workflow ကို အသုံးပြုနိုင်မယ်။',
      'Merge နဲ့ Rebase ကွာခြားချက်နဲ့ ဘယ်အချိန်သုံးမလဲ သိမယ်။',
      'Conflict ကို ဖြေရှင်းနိုင်မယ်။',
      'GitHub Actions နဲ့ Test/Lint Run တဲ့ CI Workflow ရေးနိုင်မယ်။',
    ],
    myanmar: [
      'Git က Code ရဲ့ သမိုင်းကြောင်းကို သိမ်းထားတဲ့ Version Control System ပါ။ Commit တစ်ခုချင်းစီမှာ Snapshot တစ်ခု ရှိပြီး ဘယ်သူ၊ ဘယ်အချိန်၊ ဘာပြောင်းလဲလဲ မှတ်တမ်းတင်ထားပါတယ်။ GitHub က Git Repository တွေကို Host လုပ်ပြီး Pull Request, Review, Issues, Actions စတဲ့ Collaboration Feature တွေ ပေးပါတယ်။',
      'Branch ဆိုတာ တစ်ခုတည်းသော Codebase ကနေ အလုပ်တစ်ခုအတွက် သီးသန့် လမ်းကြောင်းခွဲတာပါ။ `main` ကို stable ထားပြီး `feature/add-glue-job` လို Branch မှာ အလုပ်လုပ်ပြီး Pull Request နဲ့ ပြန်ပေါင်းပါတယ်။ Merge က History ကို မူလအတိုင်း ထားပြီး Merge Commit တစ်ခု ထည့်တယ်။ Rebase က ကိုယ့် Commit တွေကို နောက်ဆုံး main ပေါ်မှာ ပြန်တင်ပြီး Linear History ဖြစ်စေတယ်။ Shared Branch ပေါ်မှာ Rebase လုပ်တာ ရှောင်ပါ။',
      'Data Project မှာ Code တင်မကဘဲ SQL Model, DAG, Terraform, Config တွေကိုပါ Git ထဲ ထည့်ပါတယ်။ Secret နဲ့ Data File ကြီးတွေကို မထည့်ရပါဘူး — `.gitignore` သုံးပါ။ CI/CD ဆိုတာ Code တင်တိုင်း အလိုအလျောက် Test/Lint/Build/Deploy လုပ်တဲ့ လုပ်ငန်းစဉ်ပါ။ GitHub Actions မှာ `.github/workflows/ci.yml` ဖန်တီးပြီး Pull Request တင်တိုင်း pytest နဲ့ lint run နိုင်ပါတယ်။',
    ],
    definition:
      'Git is a distributed version control system that stores snapshots of a project as commits. Branches isolate work; merges combine histories with a merge commit, while rebases replay commits onto a new base to keep history linear. GitHub hosts repositories and adds pull requests, code review and Actions-based CI/CD. CI/CD automates testing, building and deployment so changes are validated consistently before reaching production.',
    why: [
      'Data Pipeline, SQL, IaC အားလုံးကို Review လုပ်နိုင်ဖို့ Version Control လိုပါတယ်။',
      'CI က Test မအောင်မြင်တဲ့ Code ကို Main Branch ထဲ မဝင်အောင် ကာကွယ်ပေးပါတယ်။',
      'Interview မှာ Branching Strategy နဲ့ Conflict Resolution မေးတတ်ပါတယ်။',
    ],
    how: [
      'Repo ကို clone လုပ်ပြီး feature branch ဖန်တီးပါ။',
      'Small commit နဲ့ အလုပ်လုပ်ပါ။',
      'Pull Request တင်ပြီး Review ရယူပါ။',
      'Conflict ရှိရင် ဖြေရှင်းပြီး Test ပြန် run ပါ။',
      'Merge ပြီးနောက် Branch ကို ရှင်းပါ။',
    ],
    realWorld: [
      'Data Team က dbt Model ကို PR နဲ့ တင်ပြီး CI မှာ `dbt test` run တယ်။',
      'Terraform Change ကို Plan Output နဲ့ Review လုပ်ပြီးမှ Apply လုပ်တယ်။',
    ],
    code: [
      {
        title: 'Feature Branch Workflow နှင့် GitHub Actions CI',
        language: 'bash',
        code: `git switch -c feature/orders-pipeline
# ... edit files ...
git add pipelines/orders.py tests/test_orders.py
git commit -m "feat: add orders ingestion pipeline"
git push -u origin feature/orders-pipeline

# Keep your branch up to date (rebase before PR)
git fetch origin
git rebase origin/main

# After review, merge on GitHub, then clean up
git switch main
git pull --ff-only
git branch -d feature/orders-pipeline`,
        note: 'Commit message ကို `feat:`, `fix:`, `docs:` စတဲ့ ပုံစံနဲ့ ရေးရင် History ဖတ်ရလွယ်ပါတယ်။',
      },
      {
        title: '.github/workflows/ci.yml — Pull Request တိုင်း Test နှင့် Lint',
        language: 'yaml',
        code: `name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: ruff check .
      - run: pytest -q`,
        note: 'CI က Test အောင်မြင်မှ Merge ခွင့်ပြုတဲ့ Branch Protection Rule ကို GitHub မှာ သတ်မှတ်ပါ။',
      },
    ],
    comparison: {
      title: 'Application Repo နှင့် Data Repo',
      rows: [
        { aspect: 'Git ထဲ ထည့်တာ', fullstack: 'PHP/JS Code, migrations။', dataEngineering: 'Python, SQL, dbt, DAG, Terraform, tests။' },
        { aspect: 'CI Checks', fullstack: 'Unit test, build, lint။', dataEngineering: 'pytest, SQL lint, dbt test, terraform validate။' },
        { aspect: 'Deploy', fullstack: 'App server/container။', dataEngineering: 'Airflow sync, Glue job update, IaC apply။' },
      ],
    },
    prerequisites: ['Git အခြေခံ (add/commit/push)', 'GitHub account'],
    mistakes: [
      '`main` ပေါ်မှာ တိုက်ရိုက် အလုပ်လုပ်တာ။',
      'Secret နဲ့ `.env` ကို commit တာ။',
      'Data File ကြီးတွေကို Git LFS မသုံးဘဲ ထည့်တာ။',
      'Shared branch ကို force-push တာ။',
    ],
    exercises: [
      'Feature branch ဖန်တီးပြီး Conflict တစ်ခု ဖြေရှင်းပါ။',
      'GitHub Actions Workflow တစ်ခု ရေးပြီး PR ပေါ်မှာ Run ပါ။',
      '`.gitignore` မှာ Python, venv, .env, data/ ထည့်ပါ။',
    ],
    quiz: [
      {
        question: 'Merge နဲ့ Rebase ရဲ့ အဓိက ကွာခြားချက်က ဘာလဲ?',
        options: ['Merge က History ကို ဖျက်တယ်', 'Rebase က commit တွေကို base အသစ်ပေါ် ပြန်တင်ပြီး linear history ဖြစ်တယ်', 'နှစ်ခုလုံး အတူတူပဲ', 'Rebase က remote ကို မသုံးဘူး'],
        answer: 1,
        explanation: 'Rebase က ကိုယ့် commit တွေကို အခြား base ပေါ် ပြန်တင်တာဖြစ်ပြီး history ကို linear ဖြစ်စေပါတယ်။',
      },
      {
        question: 'CI/CD ရဲ့ အဓိကအကျိုးကျေးဇူးက ဘာလဲ?',
        options: ['Code ပိုရှည်လာတယ်', 'Test/Deploy ကို အလိုအလျောက် လုပ်ပြီး မှားယွင်းမှုကို စောစီးစွာ သိနိုင်တယ်', 'Git မလိုအပ်တော့ဘူး', 'Server မလိုအပ်တော့ဘူး'],
        answer: 1,
        explanation: 'CI/CD က change တိုင်းကို အလိုအလျောက် စစ်ဆေး/Deploy လုပ်ပြီး မှားယွင်းမှုကို စောစောသိနိုင်စေပါတယ်။',
      },
    ],
    miniProject: {
      title: 'Data Repo with CI',
      brief: 'Python Data Pipeline Repo တစ်ခု ဖန်တီးပြီး Feature Branch၊ Pull Request နဲ့ GitHub Actions CI ကို သတ်မှတ်ပါ။',
      deliverables: ['Repo structure', 'Feature branch + PR', 'CI workflow file', 'PR ပေါ်မှာ Test အောင်မြင်တဲ့ screenshot'],
    },
    resourceIds: ['git-book', 'learn-git-branching', 'github-skills', 'github-actions-docs', 'missing-semester'],
    completion: ['Branch/PR workflow ကို သုံးနိုင်ရမယ်။', 'Conflict ဖြေရှင်းနိုင်ရမယ်။', 'CI Workflow တစ်ခု ရေးနိုင်ရမယ်။'],
    tags: ['git', 'github', 'ci-cd', 'branching'],
  },
];
