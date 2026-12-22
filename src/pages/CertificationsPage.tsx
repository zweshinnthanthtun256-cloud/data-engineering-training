import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  ListChecks,
  Route,
  ShieldCheck,
  Target,
} from 'lucide-react';
import type { Resource } from '@/types/content';
import {
  certifications,
  certificationRealityCheck,
  recommendedCertificationPath,
} from '@/data/certifications';
import { resourceMap } from '@/data/resources';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import {
  Badge,
  CERT_STATUS_OPTIONS,
  PageHeader,
  ProgressBar,
  RichText,
  SectionCard,
  StatusToggle,
  type Tone,
} from '@/components/ui';
import { ResourceCompactCard } from '@/components/ResourceCard';

const IMPORTANCE_TONE: Record<'High' | 'Medium' | 'Low', Tone> = {
  High: 'emerald',
  Medium: 'amber',
  Low: 'slate',
};

const IMPORTANCE_LABEL: Record<'High' | 'Medium' | 'Low', string> = {
  High: 'အထူးဦးစားပေး',
  Medium: 'အသုံးဝင်သော',
  Low: 'ရွေးချယ်နိုင်သော',
};

const DIFFICULTY_TONE: Record<string, Tone> = {
  'Easy–Medium': 'emerald',
  Medium: 'amber',
  'Medium–High': 'rose',
};

function parseWeight(weight: string): number {
  const value = Number.parseFloat(weight.replace('%', ''));
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
}

export function CertificationsPage() {
  const certStatus = useProgressStore((state) => state.certStatus);
  const setCertStatus = useProgressStore((state) => state.setCertStatus);

  const passedCount = certifications.filter((cert) => certStatus[cert.id] === 'passed').length;
  const studyingCount = certifications.filter((cert) => certStatus[cert.id] === 'studying').length;

  const prepResourcesByCert = useMemo(() => {
    const map: Record<string, Resource[]> = {};
    for (const cert of certifications) {
      map[cert.id] = cert.prepResourceIds
        .map((id) => resourceMap[id])
        .filter((resource): resource is Resource => Boolean(resource));
    }
    return map;
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AWS CERTIFICATION ROADMAP"
        title="AWS Certifications — ဘယ်ဟာ ယူသင့်လဲ၊ ဘယ်အချိန်မှာ?"
        description="AWS Certification များသည် သင့်ရဲ့ လက်တွေ့ Project များနှင့် ထုတ်လုပ်ရေးအတွေ့အကြုံကို အတည်ပြုပေးတဲ့ အထောက်အထားဖြစ်ပြီး အစားထိုးမပေးနိုင်ပါ။ ဤစာမျက်နှာတွင် သက်ဆိုင်ရာ Certification ၅ ခု၏ Exam အကြောင်းအရာ၊ အလေးချိန်၊ ပြင်ဆင်ရမည့် အရင်းအမြစ်များနှင့် ဤလမ်းကြောင်းအတွက် ဦးစားပေးအဆင့်ကို ဖော်ပြထားသည်။"
        actions={
          <>
            <Link to="/projects" className="btn-secondary px-4 py-2.5">
              Projects များဖြင့် လေ့ကျင့်ရန်
            </Link>
            <Link to="/timeline" className="btn-primary px-4 py-2.5">
              ၃ နှစ်တာ အစီအစဉ်ကြည့်ရန်
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      {/* Summary strip */}
      <section aria-label="Certification အကျဉ်းချုပ်" className="grid gap-3 sm:grid-cols-3">
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-400">
            <Award className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">သက်ဆိုင်ရာ Certifications</p>
            <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-body">{certifications.length} ခု</p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">အောင်မြင်ပြီး</p>
            <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-body">
              {passedCount}
              <span className="text-base font-semibold text-muted">/{certifications.length}</span>
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-500">
            <BookOpen className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">လေ့လာနေဆဲ</p>
            <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-body">{studyingCount} ခု</p>
          </div>
        </div>
      </section>

      {/* Recommended path */}
      <SectionCard
        icon={Route}
        title="အကြံပြုထားသော Certification လမ်းကြောင်း"
        subtitle="အရင်ဆုံး လက်တွေ့ Project များ တည်ဆောက်ပါ။ ထို့နောက် သင့်ရဲ့ ရည်မှန်းချက်နှင့် အကိုက်ညီဆုံး Credential ကို ရွေးချယ်ပါ။"
        tone="brand"
      >
        <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {recommendedCertificationPath.map((step, index) => (
            <li
              key={step.step}
              className="relative flex h-full flex-col rounded-xl border border-line bg-elevated/40 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-brand-500/30 bg-brand-500/10 text-xs font-extrabold tabular-nums text-brand-500 dark:text-brand-300">
                  {index + 1}
                </span>
                <Badge tone={index === 2 ? 'emerald' : 'slate'}>{index === 2 ? 'အဓိကဦးစားပေး' : step.step}</Badge>
              </div>
              <h3 className="mt-3 text-sm font-bold leading-relaxed text-body">{step.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </SectionCard>

      {/* Cert cards */}
      <section aria-label="Certification အသေးစိတ်များ" className="space-y-5">
        {certifications.map((cert) => {
          const status = certStatus[cert.id] ?? 'not-started';
          const prepResources = prepResourcesByCert[cert.id] ?? [];
          const isPriority = cert.importanceForCDE === 'High';
          return (
            <article
              key={cert.id}
              id={cert.id}
              className={cn(
                'card scroll-mt-24 overflow-hidden',
                isPriority && 'border-emerald-500/40 ring-1 ring-emerald-500/15',
              )}
            >
              {/* Card header */}
              <div className="relative overflow-hidden border-b border-line bg-elevated/40 p-5 sm:p-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl"
                />
                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge tone="brand">#{cert.order}</Badge>
                      <Badge tone="slate">{cert.code}</Badge>
                      <Badge tone={cert.level === 'Associate' ? 'violet' : 'sky'}>{cert.level}</Badge>
                      <Badge tone={DIFFICULTY_TONE[cert.difficulty] ?? 'slate'}>Difficulty · {cert.difficulty}</Badge>
                      <Badge tone={IMPORTANCE_TONE[cert.importanceForCDE]} icon={Target}>
                        ဤလမ်းကြောင်းအတွက် — {IMPORTANCE_LABEL[cert.importanceForCDE]}
                      </Badge>
                    </div>
                    <h2 className="mt-3 text-xl font-extrabold leading-[1.5] tracking-tight text-body sm:text-2xl">
                      <RichText text={cert.name} />
                    </h2>
                    <p className="mm mt-3 max-w-3xl text-sm leading-[1.85] text-body/90">
                      <span className="font-bold text-body">သက်သေပြပေးသည်မှာ — </span>
                      <RichText text={cert.proves} />
                    </p>
                  </div>

                  <div className="w-full shrink-0 lg:w-[300px]">
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                      သင့်ရဲ့ Exam အခြေအနေ
                    </p>
                    <StatusToggle
                      value={status}
                      onChange={(value) => setCertStatus(cert.id, value)}
                      options={CERT_STATUS_OPTIONS}
                      ariaLabel={`${cert.name} အောင်မြင်မှု အခြေအနေ`}
                    />
                    <p className="mm mt-2 text-[11px] leading-relaxed text-muted">
                      {status === 'passed'
                        ? 'အောင်မြင်ပြီးပါပြီ။ သက်တမ်းကုန်ဆုံးရက် နီးလာမှသာ Renew လုပ်ရန် သတိရပါ။'
                        : status === 'studying'
                          ? 'လေ့လာနေဆဲ။ Exam မတိုင်ခင် လက်တွေ့ Lab များကို အရင်ပြီးအောင် လုပ်ပါ။'
                          : 'မစသေးပါ။ အောက်က အကြံပြုချက်များကို ဖတ်ပြီး သင့်အချိန်ဇယားနဲ့ ကိုက်ညီမှသာ စာရင်းသွင်းပါ။'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Importance / timing notes */}
              <div className="grid gap-4 border-b border-line p-5 sm:p-6 lg:grid-cols-2">
                <div
                  className={cn(
                    'rounded-xl border p-4',
                    isPriority
                      ? 'border-emerald-500/30 bg-emerald-500/[0.05]'
                      : 'border-line bg-elevated/40',
                  )}
                >
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    <Info className={cn('h-3.5 w-3.5', isPriority ? 'text-emerald-500' : 'text-brand-400')} aria-hidden />
                    ဤလမ်းကြောင်းအတွက် အရေးပါပုံ
                  </h3>
                  <p className="mm mt-2 text-sm leading-[1.85] text-body/90">
                    <RichText text={cert.importanceNote} />
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-elevated/40 p-4">
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    <CalendarClock className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                    အကြံပြုထားသော အချိန်နှင့် ရှေ့နောက်စီစဉ်မှု
                  </h3>
                  <p className="mm mt-2 text-sm leading-[1.85] text-body/90">
                    <span className="font-semibold text-body">အချိန် — </span>
                    <RichText text={cert.recommendedTiming} />
                  </p>
                  <p className="mm mt-2 border-t border-line pt-2 text-[13px] leading-[1.85] text-muted">
                    <span className="font-semibold text-body">စီစဉ်ပုံ — </span>
                    <RichText text={cert.orderNote} />
                  </p>
                </div>
              </div>

              {/* Exam facts */}
              <div className="grid gap-4 border-b border-line p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    <FileText className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                    Exam အချက်အလက်များ
                  </h3>
                  <dl className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {[
                      { icon: Clock, label: 'ကြာချိန်', value: cert.duration },
                      { icon: ListChecks, label: 'မေးခွန်း', value: cert.questions },
                      { icon: DollarSign, label: 'Exam ကုန်ကျစရိတ်', value: cert.costUsd },
                      { icon: BadgeCheck, label: 'သက်တမ်း', value: cert.validity },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="rounded-lg border border-line bg-elevated/40 p-3">
                          <dt className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                            <Icon className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-[13px] font-semibold leading-relaxed text-body">{item.value}</dd>
                        </div>
                      );
                    })}
                  </dl>
                  <div className="mt-3 rounded-lg border border-line bg-elevated/40 p-3">
                    <p className="text-[11px] font-semibold text-muted">ကြိုတင်လိုအပ်ချက် (Prerequisites)</p>
                    <p className="mm mt-1 text-[13px] leading-[1.8] text-body/90">
                      <RichText text={cert.prerequisites} />
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                    Exam အကြောင်းအရာနှင့် အလေးချိန်
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {cert.examTopics.map((topic) => {
                      const weight = parseWeight(topic.weight);
                      return (
                        <li key={topic.name}>
                          <div className="flex items-center justify-between gap-3 text-[13px]">
                            <span className="font-medium leading-snug text-body/90">{topic.name}</span>
                            <span className="shrink-0 text-xs font-bold tabular-nums text-muted">{topic.weight}</span>
                          </div>
                          <ProgressBar
                            value={weight}
                            tone={isPriority ? 'emerald' : 'brand'}
                            size="sm"
                            className="mt-1.5"
                            ariaLabel={`${topic.name} အလေးချိန် ${topic.weight}`}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Prep resources + links */}
              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      <GraduationCap className="h-4 w-4 text-brand-400" aria-hidden />
                      ပြင်ဆင်ရန် အရင်းအမြစ်များ ({prepResources.length})
                    </h3>
                    <p className="mm mt-1 text-xs text-muted">
                      Free နှင့် Official အရင်းအမြစ်များကို ဦးစားပေးထားသည်။ Exam Fee သက်သက်သာ ကုန်ကျမည်ဖြစ်သည်။
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <a
                      href={cert.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-3.5 py-2 text-xs"
                    >
                      Official Page
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                    <a
                      href={cert.examGuideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-3.5 py-2 text-xs"
                    >
                      Exam Guide (PDF)
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </div>

                {prepResources.length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {prepResources.map((resource) => (
                      <ResourceCompactCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Reality check */}
      <SectionCard
        icon={AlertTriangle}
        title="သတိထားရမည့် အချက်များ — Certification အကြောင်း လက်တွေ့အမြင်"
        subtitle="Certification သည် အလုပ်ရဖို့ အာမခံချက် မဟုတ်ပါ။ အောက်ပါအချက်များကို နားလည်ထားပြီး ဆုံးဖြတ်ပါ။"
        tone="amber"
      >
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-4 sm:p-5">
          <ul className="space-y-3">
            {certificationRealityCheck.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm leading-[1.85] text-body/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-amber-500/30 bg-amber-500/10 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  {index + 1}
                </span>
                <span className="mm min-w-0">
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mm mt-4 text-xs leading-relaxed text-muted">
          Exam စျေးနှုန်း၊ မေးခွန်းအရေအတွက်နှင့် အကြောင်းအရာ အလေးချိန်များသည် AWS မှ အခါအားလျော်စွာ ပြောင်းလဲနိုင်သဖြင့်
          စာရင်းသွင်းမည့်အခါ Official Page နှင့် Exam Guide ကို ပြန်လည်စစ်ဆေးပါ။
        </p>
      </SectionCard>
    </div>
  );
}
