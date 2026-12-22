import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { Lesson } from '@/types/content';
import { useProgressStore } from '@/store/useProgressStore';
import {
  Badge,
  ProgressBar,
  ProgressRing,
  RichText,
  SectionCard,
} from '@/components/ui';
import { cn } from '@/utils/cn';

export function QuizSection({ lesson }: { lesson: Lesson }) {
  const storedScore = useProgressStore((state) => state.quizScores[lesson.id]);
  const setQuizScore = useProgressStore((state) => state.setQuizScore);
  const setLessonStatus = useProgressStore((state) => state.setLessonStatus);
  const lessonStatus = useProgressStore((state) => state.lessonStatus[lesson.id] ?? 'not-started');

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = lesson.quiz.length;
  if (total === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === total;
  const score = lesson.quiz.reduce(
    (sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0),
    0,
  );
  const resultPercent = Math.round((score / total) * 100);
  const passed = resultPercent >= 80;
  const bestPercent =
    storedScore && storedScore.total > 0
      ? Math.round((storedScore.score / storedScore.total) * 100)
      : null;

  const handleSelect = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((previous) => ({ ...previous, [questionIndex]: optionIndex }));
  };

  const handleSubmit = () => {
    if (!allAnswered || submitted) return;
    setSubmitted(true);
    setQuizScore(lesson.id, score, total);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <SectionCard
      id="quiz"
      icon={HelpCircle}
      title={`Quiz — နားလည်မှု စစ်ဆေးရန် (${total} မေးခွန်း)`}
      subtitle="မေးခွန်းအားလုံးကို ဖြေဆိုပြီးမှ အဖြေစစ်ဆေးပါ။ ရမှတ် ၈၀% အထက်ရရှိရင် သင်ခန်းစာကို နားလည်ပြီဟု မှတ်ယူနိုင်ပါသည်။"
      actions={
        bestPercent !== null ? (
          <Badge tone={bestPercent >= 80 ? 'emerald' : 'amber'} icon={Trophy}>
            အကောင်းဆုံး ရမှတ် {storedScore?.score}/{storedScore?.total} ({bestPercent}%)
          </Badge>
        ) : undefined
      }
      tone="violet"
    >
      <div className="space-y-4">
        {lesson.quiz.map((question, questionIndex) => {
          const selectedOption = answers[questionIndex];
          const correct = submitted && selectedOption === question.answer;
          const questionLabelId = `quiz-${lesson.id}-q-${questionIndex}`;
          return (
            <div
              key={question.id ?? questionIndex}
              className="rounded-xl border border-line bg-elevated/40 p-4 sm:p-5"
            >
              <div className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-[11px] font-bold text-violet-600 dark:text-violet-300">
                  {questionIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    id={questionLabelId}
                    className="mm text-sm font-semibold leading-[1.8] text-body"
                  >
                    <RichText text={question.question} />
                  </p>

                  <div className="mt-3 grid gap-2" role="group" aria-labelledby={questionLabelId}>
                    {question.options.map((option, optionIndex) => {
                      const selected = selectedOption === optionIndex;
                      const isCorrect = question.answer === optionIndex;
                      const letter = String.fromCharCode(65 + optionIndex);

                      let optionClass =
                        'border-line bg-panel text-body hover:border-brand-400/60 hover:bg-elevated';
                      let letterClass = 'border-line bg-elevated text-muted';

                      if (!submitted && selected) {
                        optionClass =
                          'border-brand-500/60 bg-brand-500/10 text-body ring-1 ring-brand-500/25';
                        letterClass = 'border-brand-500/40 bg-brand-500/15 text-brand-500 dark:text-brand-200';
                      }
                      if (submitted) {
                        if (isCorrect) {
                          optionClass =
                            'border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200';
                          letterClass =
                            'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200';
                        } else if (selected) {
                          optionClass =
                            'border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200';
                          letterClass =
                            'border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-200';
                        } else {
                          optionClass = 'border-line bg-panel text-muted opacity-70';
                        }
                      }

                      return (
                        <button
                          key={optionIndex}
                          type="button"
                          disabled={submitted}
                          aria-pressed={selected}
                          onClick={() => handleSelect(questionIndex, optionIndex)}
                          className={cn(
                            'flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm leading-relaxed transition disabled:cursor-default',
                            optionClass,
                          )}
                        >
                          <span
                            className={cn(
                              'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold',
                              letterClass,
                            )}
                            aria-hidden
                          >
                            {letter}
                          </span>
                          <span className="min-w-0 flex-1">
                            <RichText text={option} />
                          </span>
                          {submitted && isCorrect && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                          )}
                          {submitted && selected && !isCorrect && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-hidden />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      className={cn(
                        'mt-3 flex gap-2.5 rounded-lg border p-3 text-xs leading-relaxed',
                        correct
                          ? 'border-emerald-500/25 bg-emerald-500/5 text-emerald-800 dark:text-emerald-200/90'
                          : 'border-amber-500/25 bg-amber-500/5 text-amber-900 dark:text-amber-200/90',
                      )}
                    >
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      <p className="mm">
                        <span className="font-bold">ရှင်းလင်းချက် — </span>
                        <RichText text={question.explanation} />
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <div className="mt-5 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span>
                ဖြေဆိုပြီး <span className="font-bold text-body">{answeredCount}</span>/{total}
              </span>
              <span>
                {allAnswered ? 'အဖြေအားလုံး ပြည့်စုံပါပြီ' : `${total - answeredCount} မေးခွန်း ကျန်သေးသည်`}
              </span>
            </div>
            <ProgressBar
              value={(answeredCount / total) * 100}
              tone="violet"
              size="sm"
              className="mt-2"
              ariaLabel="Quiz ဖြေဆိုမှု တိုးတက်မှု"
            />
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="btn-primary shrink-0 px-4 py-2.5"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden />
            အဖြေစစ်ဆေးရန်
          </button>
        </div>
      ) : (
        <div
          className={cn(
            'mt-5 rounded-xl border p-4 sm:p-5',
            passed
              ? 'border-emerald-500/30 bg-emerald-500/5'
              : 'border-amber-500/30 bg-amber-500/5',
          )}
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <ProgressRing
                value={resultPercent}
                size={88}
                stroke={8}
                tone={passed ? 'emerald' : 'amber'}
                ariaLabel="Quiz ရမှတ် ရာခိုင်နှုန်း"
              >
                <div className="text-xl font-extrabold leading-none tracking-tight text-body">
                  {resultPercent}%
                </div>
              </ProgressRing>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-relaxed text-body sm:text-base">
                  {passed
                    ? 'အရမ်းကောင်းပါတယ် — သင်ခန်းစာကို နားလည်ပြီပါပြီ'
                    : 'ထပ်မံလေ့လာပြီး ပြန်စမ်းကြည့်ပါ'}
                </p>
                <p className="mm mt-1 text-sm leading-relaxed text-muted">
                  ရမှတ် {score}/{total} ({resultPercent}%) ·{' '}
                  {passed
                    ? '၈၀% အထက်ရရှိထားသဖြင့် သင်ခန်းစာကို နားလည်ပြီဟု မှတ်နိုင်ပါသည်။'
                    : '၈၀% ရရှိရန် ရှင်းလင်းချက်များနှင့် သင်ခန်းစာအကြောင်းအရာများကို ပြန်လည်ဖတ်ရှုပါ။'}
                </p>
                {bestPercent !== null && (
                  <p className="mt-1.5 text-xs text-muted">
                    အကောင်းဆုံး ရမှတ် — {storedScore?.score}/{storedScore?.total} ({bestPercent}%)
                  </p>
                )}
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button type="button" onClick={handleRetry} className="btn-secondary px-3.5 py-2 text-xs">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                ပြန်ဖြေရန်
              </button>
              {passed && lessonStatus !== 'completed' && (
                <button
                  type="button"
                  onClick={() => setLessonStatus(lesson.id, 'completed')}
                  className="btn-primary px-3.5 py-2 text-xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  ပြီးစီးအဖြစ် သတ်မှတ်ရန်
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
