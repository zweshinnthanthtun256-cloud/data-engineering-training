import { useEffect, useRef, useState } from 'react';
import { Highlight, themes, type Language } from 'prism-react-renderer';
import { Check, Code2, Copy } from 'lucide-react';
import { Prism } from '@/lib/prism';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import { RichText } from '@/components/ui';

const LANGUAGE_ALIASES: Record<string, string> = {
  py: 'python',
  python3: 'python',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  yml: 'yaml',
  tf: 'hcl',
  terraform: 'hcl',
  dockerfile: 'docker',
  docker: 'docker',
  postgres: 'sql',
  postgresql: 'sql',
  psql: 'sql',
  md: 'markdown',
  ts: 'typescript',
  js: 'javascript',
  txt: 'plain',
  text: 'plain',
  plaintext: 'plain',
};

const LANGUAGE_LABELS: Record<string, string> = {
  python: 'Python',
  bash: 'Bash',
  sql: 'SQL',
  yaml: 'YAML',
  json: 'JSON',
  hcl: 'HCL / Terraform',
  docker: 'Dockerfile',
  markdown: 'Markdown',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  plain: 'Text',
};

function resolveLanguage(language: string): { prism: string; label: string } {
  const raw = (language || 'text').trim().toLowerCase();
  const candidate = LANGUAGE_ALIASES[raw] ?? raw;
  if (Prism.languages[candidate]) {
    return { prism: candidate, label: LANGUAGE_LABELS[candidate] ?? language.toUpperCase() };
  }
  return { prism: 'plain', label: LANGUAGE_LABELS.plain };
}

export interface CodeBlockProps {
  title?: string;
  language: string;
  code: string;
  note?: string;
  className?: string;
  maxHeightClass?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({
  title,
  language,
  code,
  note,
  className,
  maxHeightClass = 'max-h-[34rem]',
  showLineNumbers = true,
}: CodeBlockProps) {
  const appTheme = useProgressStore((state) => state.theme);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const { prism, label } = resolveLanguage(language);
  const trimmed = code.replace(/\s+$/, '');

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(trimmed);
      ok = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = trimmed;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      area.remove();
    }
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const prismTheme = appTheme === 'dark' ? themes.oneDark : themes.oneLight;

  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-panel shadow-card', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-elevated/70 px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Code2 className="h-4 w-4 shrink-0 text-brand-400" aria-hidden />
          <span className="truncate text-xs font-semibold text-body">
            {title ? <RichText text={title} /> : 'Code Example'}
          </span>
          <span className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            {label}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'ကုဒ်ကို ကူးယူပြီးပါပြီ' : 'ကုဒ်ကို ကူးယူရန်'}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-[11px] font-semibold transition',
            copied
              ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : 'text-muted hover:border-brand-400/50 hover:text-body',
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
          {copied ? 'ကူးယူပြီး' : 'ကူးယူရန်'}
        </button>
      </div>

      <div className={cn('overflow-auto bg-slate-50 dark:bg-[#080e1a]', maxHeightClass)}>
        <Highlight prism={Prism} theme={prismTheme} code={trimmed} language={prism as Language}>
          {({ className: preClass, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={cn(preClass, 'code-block min-w-max font-mono')}
              style={{ ...style, background: 'transparent', backgroundColor: 'transparent' }}
            >
              {tokens.map((line, lineIndex) => {
                const { key: _lineKey, ...lineProps } = getLineProps({ line });
                const isEmpty = line.length === 0 || (line.length === 1 && line[0].content === '');
                return (
                  <div key={lineIndex} {...lineProps} className="table-row">
                    {showLineNumbers && (
                      <span
                        aria-hidden
                        className="table-cell select-none pr-4 text-right align-top text-[11px] tabular-nums text-slate-400/70 dark:text-slate-600"
                      >
                        {lineIndex + 1}
                      </span>
                    )}
                    <span className="table-cell whitespace-pre align-top">
                      {isEmpty
                        ? '\u200b'
                        : line.map((token, tokenIndex) => {
                            const { key: _tokenKey, ...tokenProps } = getTokenProps({ token });
                            return <span key={tokenIndex} {...tokenProps} />;
                          })}
                    </span>
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
      </div>

      {note && (
        <p className="mm border-t border-line bg-elevated/50 px-4 py-2.5 text-xs leading-relaxed text-muted">
          <RichText text={note} />
        </p>
      )}
    </div>
  );
}
