import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  FolderTree,
  Layers,
  Library,
  ListOrdered,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import type { Resource } from '@/types/content';
import { getProject, projects } from '@/data/projects';
import { phaseMap } from '@/data/phases';
import { resourceMap } from '@/data/resources';
import { useProgressStore } from '@/store/useProgressStore';
import {
  BackLink,
  Badge,
  CopyButton,
  LevelBadge,
  PROJECT_STATUS_OPTIONS,
  RichText,
  SectionCard,
  StatusBadge,
  StatusToggle,
} from '@/components/ui';
import { MermaidDiagram } from '@/components/MermaidDiagram';
import { CodeBlock } from '@/components/CodeBlock';
import { ResourceCompactCard } from '@/components/ResourceCard';
import { NotFoundPage } from './NotFoundPage';

const SENSITIVE_PROJECT_PATTERN = /bank|financ|payment|kyc|fraud|ledger|transaction/i;

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = getProject(projectId);
  const projectStatus = useProgressStore((state) => state.projectStatus);
  const setProjectStatus = useProgressStore((state) => state.setProjectStatus);

  const resources = useMemo(() => {
    if (!project?.resourceIds) return [];
    return project.resourceIds
      .map((id) => resourceMap[id])
      .filter((resource): resource is Resource => Boolean(resource));
  }, [project]);

  if (!project) return <NotFoundPage />;

  const status = projectStatus[project.id] ?? 'not-started';
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  const projectPhases = project.phaseIds
    .map((id) => phaseMap[id])
    .filter((phase): phase is NonNullable<typeof phase> => Boolean(phase));

  const textBlob = `${project.title} ${project.objective} ${project.businessProblem} ${project.steps.join(' ')}`;
  const financeSensitive = SENSITIVE_PROJECT_PATTERN.test(textBlob);

  return (
    <div className="space-y-6">
      <BackLink to="/projects">Projects အားလုံးသို့ ပြန်သွားရန်</BackLink>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7 lg:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="brand">{project.id.toUpperCase()}</Badge>
            <LevelBadge level={project.level} />
            <Badge tone="slate" icon={Clock}>
              {project.duration}
            </Badge>
            <StatusBadge status={status} kind="project" />
          </div>

          <h1 className="mt-4 max-w-4xl text-2xl font-extrabold leading-[1.55] tracking-tight text-body sm:text-[1.9rem]">
            <RichText text={project.title} />
          </h1>
          <p className="mm mt-4 max-w-3xl text-[15px] leading-[1.9] text-body/90">
            <RichText text={project.objective} />
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-line bg-elevated/60 px-2.5 py-1.5 text-xs font-medium text-body/90"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-4 border-t border-line pt-5 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center">
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                Project လုပ်ဆောင်မှု အခြေအနေ
              </p>
              <StatusToggle
                value={status}
                onChange={(value) => setProjectStatus(project.id, value)}
                options={PROJECT_STATUS_OPTIONS}
                ariaLabel={`${project.title} လုပ်ဆောင်မှု အခြေအနေ`}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              {projectPhases.map((phase) => (
                <Link
                  key={phase.id}
                  to={`/phases/${phase.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-muted transition hover:border-brand-400/50 hover:text-brand-400"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden />
                  Phase {String(phase.number).padStart(2, '0')} · {phase.titleEn}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Synthetic data notice */}
      <div
        className={
          financeSensitive
            ? 'flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/[0.07] p-4'
            : 'flex items-start gap-3 rounded-xl border border-line bg-panel p-4'
        }
      >
        <ShieldCheck
          className={financeSensitive ? 'mt-0.5 h-5 w-5 shrink-0 text-amber-500' : 'mt-0.5 h-5 w-5 shrink-0 text-brand-400'}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-body">
            {financeSensitive
              ? 'ဘဏ္ဍာရေး / ငွေပေးချေမှုဆိုင်ရာ Project — စမ်းသပ်ဒေတာ (Synthetic Data) သာ သုံးပါ'
              : 'ဒေတာအားလုံးသည် စမ်းသပ်ဒေတာ (Synthetic Data) သာ ဖြစ်သည်'}
          </p>
          <p className="mm mt-1 text-xs leading-[1.85] text-muted">
            {financeSensitive
              ? 'ဘဏ်၊ ငွေပေးချေမှု၊ ငွေရေးကြေးရေး သို့မဟုတ် ဖောက်သည်အချက်အလက်များကို လက်တွေ့ဒေတာနှင့် ဘယ်တော့မှ မလုပ်ဆောင်ပါနှင့်။ ဤ Project အတွက် ဒေတာအားလုံးကို ကိုယ်တိုင် Generate လုပ်ထားသော စမ်းသပ်ဒေတာများဖြင့်သာ တည်ဆောက်ပါ။ ဖောက်သည်အမည်၊ မှတ်ပုံတင်နံပါတ်၊ ကတ်နံပါတ် သို့မဟုတ် ငွေစာရင်းအစစ်အမှန် လုံးဝ မထည့်ပါနှင့်။'
              : 'လေ့ကျင့်ခန်းအားလုံးကို စမ်းသပ်ဒေတာ (synthetic data) ဖြင့်သာ လုပ်ဆောင်ပါ။ ကုမ္ပဏီအစစ်၏ ဒေတာ၊ API Key သို့မဟုတ် ဖောက်သည်အချက်အလက်များကို မသုံးပါနှင့်။'}
          </p>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        {/* Main column */}
        <div className="min-w-0 space-y-5 xl:col-span-2">
          <SectionCard icon={Briefcase} title="Business ပြဿနာ" subtitle="ဒီ Project က ဘယ်လိုအလုပ်ခွင်ပြဿနာကို ဖြေရှင်းပေးသလဲ။" tone="amber">
            <p className="mm text-[15px] leading-[1.95] text-body/90">
              <RichText text={project.businessProblem} />
            </p>
          </SectionCard>

          {project.architecture?.mermaid && (
            <SectionCard
              icon={Layers}
              title="Architecture Diagram"
              subtitle="Data စီးဆင်းပုံကို မဆောက်ခင် နားလည်ထားပါ။ Diagram ထဲက Service တစ်ခုချင်းစီရဲ့ တာဝန်ကို ရှင်းပြနိုင်ရမည်။"
              tone="violet"
            >
              <MermaidDiagram
                code={project.architecture.mermaid}
                caption={project.architecture.caption}
                label={`${project.title} — Architecture`}
              />
            </SectionCard>
          )}

          <SectionCard
            icon={ListOrdered}
            title="လုပ်ဆောင်ရမည့် အဆင့်များ"
            subtitle="အဆင့်တိုင်းကို အစဉ်လိုက် လုပ်ဆောင်ပြီး Git Commit ဖြင့် မှတ်တမ်းတင်ပါ။"
            tone="brand"
          >
            <ol className="space-y-3">
              {project.steps.map((step, stepIndex) => (
                <li key={stepIndex} className="flex gap-3.5 rounded-xl border border-line bg-elevated/40 p-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-brand-500/30 bg-brand-500/10 text-xs font-extrabold tabular-nums text-brand-500 dark:text-brand-300">
                    {stepIndex + 1}
                  </span>
                  <p className="mm min-w-0 flex-1 pt-0.5 text-sm leading-[1.9] text-body/90">
                    <RichText text={step} />
                  </p>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard
            icon={FolderTree}
            title="Repo ဖွဲ့စည်းပုံ (Suggested)"
            subtitle="Professional ဆန်သော Repository တည်ဆောက်ပုံကို လိုက်နာပါ။ README တွင် Architecture Diagram နှင့် Run ပုံကို ထည့်ပါ။"
            tone="violet"
          >
            <CodeBlock
              title="Repository Structure"
              language="text"
              code={project.repoStructure}
              maxHeightClass="max-h-[30rem]"
              showLineNumbers={false}
            />
          </SectionCard>

          <SectionCard icon={Target} title="မျှော်မှန်းရလဒ်များ (Expected Output)" tone="emerald">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.expectedOutput.map((output, outputIndex) => (
                <li
                  key={outputIndex}
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-3.5 text-sm leading-[1.85] text-body/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                  <span className="mm min-w-0">
                    <RichText text={output} />
                  </span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard icon={Sparkles} title="ရရှိမည့် စွမ်းရည်များ (Skills Gained)" tone="violet">
            <div className="flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold leading-relaxed text-violet-700 dark:text-violet-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <RichText text={skill} />
                </span>
              ))}
            </div>
          </SectionCard>

          {resources.length > 0 && (
            <SectionCard
              icon={Library}
              title={`အရင်းအမြစ်များ (${resources.length})`}
              subtitle="ဒီ Project ကို လုပ်ဆောင်ရာမှာ အထောက်အကူဖြစ်မည့် Official Documentation နှင့် သင်တန်းများ။"
              tone="brand"
              actions={
                <Link to="/resources" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300">
                  Resource Library
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {resources.map((resource) => (
                  <ResourceCompactCard key={resource.id} resource={resource} />
                ))}
              </div>
            </SectionCard>
          )}
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-5">
          <SectionCard icon={FileText} title="Resume / Portfolio အတွက် ဖော်ပြချက်" tone="brand">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Resume Bullet (English)</p>
            <blockquote className="mt-2 rounded-xl border-l-2 border-brand-400 bg-elevated/60 p-3.5 text-sm leading-relaxed text-body/90">
              {project.resumeDescription}
            </blockquote>
            <CopyButton
              text={project.resumeDescription}
              label="Resume ဖော်ပြချက် ကူးယူရန်"
              copiedLabel="ကူးယူပြီးပါပြီ"
              className="mt-3 w-full justify-center"
            />
            <p className="mm mt-3 text-xs leading-relaxed text-muted">
              ဒီဖော်ပြချက်ကို သင့် Project ရဲ့ တကယ့်ရလဒ်နဲ့ ကိုက်ညီအောင် ပြင်ဆင်ပြီး ကိန်းဂဏန်းများ (ဥပမာ — လုပ်ဆောင်ချိန် လျော့ချနိုင်မှု၊ Data ပမာဏ) ထည့်ပါ။
            </p>
          </SectionCard>

          <SectionCard icon={Code2} title="Project အကျဉ်းချုပ်" tone="slate">
            <dl className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-xs text-muted">အဆင့်</dt>
                <dd>
                  <LevelBadge level={project.level} />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-xs text-muted">ခန့်မှန်းကြာချိန်</dt>
                <dd className="text-xs font-semibold text-body">{project.duration}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-xs text-muted">လုပ်ဆောင်မှု အခြေအနေ</dt>
                <dd>
                  <StatusBadge status={status} kind="project" />
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-xs text-muted">သက်ဆိုင်ရာ Phase</dt>
                <dd className="flex flex-wrap justify-end gap-1.5">
                  {projectPhases.map((phase) => (
                    <Link
                      key={phase.id}
                      to={`/phases/${phase.id}`}
                      className="rounded-md border border-line bg-elevated px-2 py-1 text-[11px] font-semibold text-body transition hover:border-brand-400/50 hover:text-brand-400"
                    >
                      Phase {String(phase.number).padStart(2, '0')}
                    </Link>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">နည်းပညာများ</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-line bg-elevated/70 px-2 py-1 text-[11px] font-medium text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </SectionCard>

          <SectionCard icon={Rocket} title="ပြီးမြောက်အောင် လုပ်ဆောင်ရန်" tone="emerald">
            <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
              {[
                'Repo ကို Public ဖြစ်စေပြီး README တွင် ပြဿနာ၊ Architecture နှင့် Run ပုံကို ရှင်းရှင်းလင်းလင်း ရေးပါ။',
                'Synthetic Data ဖြင့် ပြန်လည် Run နိုင်ကြောင်း သက်သေပြပါ။',
                'Architecture Diagram နှင့် Screenshot / Query Result များ ထည့်ပါ။',
                'Cost နှင့် Cleanup လုပ်ပုံကို အနည်းဆုံး စာပိုဒ်တစ်ပိုဒ် ရေးပါ။',
              ].map((tip, tipIndex) => (
                <li key={tipIndex} className="flex gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                  <span className="mm">{tip}</span>
                </li>
              ))}
            </ul>
            {status !== 'completed' && (
              <button
                type="button"
                onClick={() => setProjectStatus(project.id, 'completed')}
                className="btn-primary mt-4 w-full px-4 py-2.5"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                ပြီးစီးအဖြစ် သတ်မှတ်ရန်
              </button>
            )}
            {status === 'not-started' && (
              <button
                type="button"
                onClick={() => setProjectStatus(project.id, 'in-progress')}
                className="btn-secondary mt-2 w-full px-4 py-2.5"
              >
                <AlertTriangle className="h-4 w-4" aria-hidden />
                စတင်လုပ်ဆောင်နေသည်
              </button>
            )}
          </SectionCard>
        </aside>
      </div>

      {/* Prev / Next */}
      <nav aria-label="ရှေ့နောက် Project" className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link to={`/projects/${previous.id}`} className="card card-hover flex items-start gap-3 p-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                ယခင် Project · {previous.id.toUpperCase()}
              </span>
              <span className="mt-0.5 line-clamp-2 text-sm font-bold leading-relaxed text-body">
                <RichText text={previous.title} />
              </span>
            </span>
          </Link>
        ) : (
          <div className="card flex items-center gap-3 p-4 opacity-60" aria-hidden>
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowLeft className="h-4 w-4" />
            </span>
            <span className="text-xs text-muted">ဒါက ပထမဆုံး Project ဖြစ်သည်</span>
          </div>
        )}
        {next ? (
          <Link
            to={`/projects/${next.id}`}
            className="card card-hover flex items-start justify-end gap-3 p-4 text-right"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                နောက် Project · {next.id.toUpperCase()}
              </span>
              <span className="mt-0.5 line-clamp-2 text-sm font-bold leading-relaxed text-body">
                <RichText text={next.title} />
              </span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        ) : (
          <Link to="/progress" className="card card-hover flex items-start justify-end gap-3 p-4 text-right">
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                နောက်ခြေလှမ်း
              </span>
              <span className="mt-0.5 block text-sm font-bold leading-relaxed text-body">
                Career Readiness ကို စစ်ဆေးပါ
              </span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
