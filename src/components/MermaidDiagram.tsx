import { useEffect, useId, useState } from 'react';
import { AlertTriangle, Network } from 'lucide-react';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';

interface MermaidState {
  loading: boolean;
  svg?: string;
  error?: string;
}

let renderCounter = 0;
let renderQueue: Promise<unknown> = Promise.resolve();

function enqueueRender<T>(task: () => Promise<T>): Promise<T> {
  const next = renderQueue.then(task, task);
  renderQueue = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

/**
 * Renders a Mermaid diagram from the roadmap content.
 * Mermaid is loaded lazily so it never blocks the initial page render, and
 * renders are queued because Mermaid's global config is shared.
 */
export function MermaidDiagram({
  code,
  caption,
  className,
  label = 'Architecture Diagram',
}: {
  code: string;
  caption?: string;
  className?: string;
  label?: string;
}) {
  const theme = useProgressStore((state) => state.theme);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [state, setState] = useState<MermaidState>({ loading: true });

  useEffect(() => {
    let active = true;
    setState({ loading: true });

    const run = async () => {
      const mermaid = (await import('mermaid')).default;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: theme === 'dark' ? 'dark' : 'default',
        fontFamily: 'Inter, "Noto Sans Myanmar", sans-serif',
        themeVariables:
          theme === 'dark'
            ? {
                background: '#0d1421',
                primaryColor: '#10263d',
                primaryTextColor: '#e2e8f0',
                primaryBorderColor: '#2b6b93',
                lineColor: '#5d7c99',
                secondaryColor: '#18233a',
                tertiaryColor: '#111b2c',
                fontSize: '14px',
              }
            : {
                background: '#ffffff',
                primaryColor: '#e0f2fe',
                primaryTextColor: '#0f172a',
                primaryBorderColor: '#38bdf8',
                lineColor: '#64748b',
                secondaryColor: '#f1f5f9',
                tertiaryColor: '#f8fafc',
                fontSize: '14px',
              },
      });
      await mermaid.parse(code);
      const renderId = `cloudpath-mmd-${reactId}-${(renderCounter += 1)}`;
      try {
        const { svg } = await mermaid.render(renderId, code);
        return svg;
      } catch (error) {
        // Mermaid can leave a temporary error node behind when rendering fails.
        document.getElementById(`d${renderId}`)?.remove();
        throw error;
      }
    };

    enqueueRender(run)
      .then((svg) => {
        if (active) setState({ loading: false, svg });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            loading: false,
            error: error instanceof Error ? error.message : 'Diagram ကို မပြသနိုင်ပါ။',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [code, theme, reactId]);

  return (
    <figure className={cn('overflow-hidden rounded-xl border border-line bg-elevated/40', className)}>
      <div className="flex items-center gap-2 border-b border-line bg-panel/80 px-4 py-2.5">
        <Network className="h-3.5 w-3.5 text-brand-400" aria-hidden />
        <figcaption className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          {label}
        </figcaption>
      </div>

      <div className="mermaid-host overflow-x-auto bg-[radial-gradient(circle_at_1px_1px,rgb(var(--c-line)/0.55)_1px,transparent_0)] [background-size:20px_20px] p-4 sm:p-6">
        {state.loading && (
          <div className="flex min-h-[180px] flex-col items-center justify-center gap-3" role="status">
            <div className="h-2 w-40 animate-pulse rounded-full bg-line" />
            <div className="h-16 w-64 max-w-full animate-pulse rounded-xl bg-line/70" />
            <span className="text-xs text-muted">Architecture ပုံကို ပြင်ဆင်နေသည်…</span>
          </div>
        )}

        {!state.loading && state.svg && (
          <div className="flex min-w-0 justify-center" dangerouslySetInnerHTML={{ __html: state.svg }} />
        )}

        {!state.loading && state.error && (
          <div className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-amber-500/40 bg-amber-500/5 p-4 text-center">
            <AlertTriangle className="h-5 w-5 text-amber-500" aria-hidden />
            <p className="text-sm font-semibold text-body">Diagram ကို မပြသနိုင်ပါ</p>
            <p className="mm max-w-md text-xs leading-relaxed text-muted">
              စာမျက်နှာကို Refresh လုပ်ပြီး ထပ်စမ်းကြည့်ပါ။ ပြဿနာဆက်ရှိနေပါက အောက်က Mermaid Code ကို
              mermaid.live တွင် ကြည့်ရှုနိုင်ပါသည်။
            </p>
            <details className="mt-1 w-full max-w-lg text-left">
              <summary className="cursor-pointer text-xs font-semibold text-brand-400">Mermaid Code ကြည့်ရန်</summary>
              <pre className="mt-2 max-h-56 overflow-auto rounded-lg bg-panel p-3 font-mono text-[11px] text-muted">
                {code}
              </pre>
            </details>
          </div>
        )}
      </div>

      {caption && (
        <div className="border-t border-line bg-panel/60 px-4 py-2.5">
          <p className="mm text-xs leading-relaxed text-muted">{caption}</p>
        </div>
      )}
    </figure>
  );
}
