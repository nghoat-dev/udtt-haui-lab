import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Circle,
  Cpu,
  FlaskConical,
  Layers,
} from 'lucide-react';
import { THEORY_CHAPTERS } from '../data/theoryData';
import { TabId, TopicId } from '../types';
import { CodeBlock } from './CodeBlock';

interface TheoryViewProps {
  selectedTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  completedChapters: string[];
  toggleChapter: (topic: TopicId) => void;
  onNavigate: (tab: TabId, targetId?: string) => void;
}

export function TheoryView({
  selectedTopic,
  onSelectTopic,
  completedChapters,
  toggleChapter,
  onNavigate,
}: TheoryViewProps) {
  const chapter =
    THEORY_CHAPTERS.find((c) => c.id === selectedTopic) ?? THEORY_CHAPTERS[0];
  const isDone = completedChapters.includes(chapter.id);

  const visualizerMap: Partial<Record<TopicId, string>> = {
    generation: 'generation',
    greedy: 'greedy',
    dp: 'knapsack',
    string: 'string',
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[270px_1fr]">
      {/* Chapter Selector */}
      <aside className="space-y-2 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              7 Chương Lý thuyết
            </span>
            <span className="text-xs font-semibold text-indigo-600">
              {completedChapters.length}/7
            </span>
          </div>
          <nav className="space-y-1">
            {THEORY_CHAPTERS.map((ch) => {
              const active = ch.id === chapter.id;
              const done = completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectTopic(ch.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    active
                      ? 'bg-indigo-600 font-semibold text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {done ? (
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-emerald-300' : 'text-emerald-600'
                      }`}
                    />
                  ) : (
                    <Circle
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-indigo-200' : 'text-slate-400'
                      }`}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[11px] font-medium ${
                        active ? 'text-indigo-200' : 'text-slate-500'
                      }`}
                    >
                      {ch.number}
                    </div>
                    <div className="truncate">{ch.shortTitle}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                  {chapter.number}
                </span>
                <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  {chapter.examWeight}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600">
                  Nguồn: {chapter.sourceLabel}
                </span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                {chapter.title}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                {chapter.overview}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {visualizerMap[chapter.id] && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('visualizer', visualizerMap[chapter.id])
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  <FlaskConical className="h-4 w-4" />
                  Mở Mô phỏng trực quan
                </button>
              )}
              <button
                type="button"
                onClick={() => toggleChapter(chapter.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isDone
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? 'Đã nắm vững chương này' : 'Đánh dấu đã học xong'}
              </button>
            </div>
          </div>
        </div>

        {/* Core Theory Sections */}
        <div className="space-y-4">
          {chapter.sections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <BookOpen className="h-4.5 w-4.5 text-indigo-600" />
                  {sec.heading}
                </h2>
                {sec.complexity && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    <Cpu className="h-3.5 w-3.5 text-indigo-600" />
                    {sec.complexity}
                  </span>
                )}
              </div>

              {sec.formula && (
                <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-2.5 font-mono text-sm font-semibold text-indigo-950">
                  {sec.formula}
                </div>
              )}

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                {sec.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Verified C++ Templates */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Khung Code C++ Chuẩn Thi HaUI (Đã kiểm tra sạch lỗi)
            </h2>
          </div>
          {chapter.templates.map((tpl) => (
            <CodeBlock
              key={tpl.title}
              title={tpl.title}
              description={tpl.description}
              code={tpl.code}
              warning={tpl.warning}
            />
          ))}
        </div>

        {/* Pitfalls */}
        <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-rose-900">
            <AlertTriangle className="h-4.5 w-4.5 text-rose-600" />
            Lỗi hay gặp cần tránh ở {chapter.number}
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-rose-950/90">
            {chapter.pitfalls.map((p, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-bold text-rose-600">•</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
