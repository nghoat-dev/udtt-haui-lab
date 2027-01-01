import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { PRACTICE_PROBLEMS } from '../data/practiceData';
import { PracticeProblem, TopicId } from '../types';
import { CodeBlock } from './CodeBlock';

interface PracticeViewProps {
  initialProblemId?: string;
  completedProblems: string[];
  toggleProblem: (id: string) => void;
}

const TOPIC_LABELS: Record<TopicId | 'all', string> = {
  all: 'Tất cả',
  foundation: 'Cơ bản & Sắp xếp',
  generation: 'Phương pháp Sinh',
  'recursion-backtrack': 'Đệ quy & Quay lui',
  'divide-conquer': 'Chia để trị',
  greedy: 'Tham lam',
  dp: 'Quy hoạch động',
  string: 'Xử lý xâu',
};

interface LintIssue {
  level: 'error' | 'warn' | 'ok';
  message: string;
}

function lintHauiCode(code: string, problem: PracticeProblem): LintIssue[] {
  const issues: LintIssue[] = [];
  if (problem.checkRules.requireDivideConquerStrictBase) {
    if (/if\s*\(\s*[a-zA-Z_]\w*\s*>=\s*[a-zA-Z_]\w*\s*\)/.test(code)) {
      issues.push({
        level: 'error',
        message: 'Phát hiện điều kiện l >= r trong Chia để trị — HaUI yêu cầu dùng đúng if (l == r) để tránh bị trừ 0.5đ!',
      });
    } else if (/if\s*\(\s*[a-zA-Z_]\w*\s*==\s*[a-zA-Z_]\w*\s*\)/.test(code)) {
      issues.push({ level: 'ok', message: 'Đạt chuẩn điều kiện dừng Chia để trị (l == r).' });
    } else {
      issues.push({
        level: 'warn',
        message: 'Chưa thấy nhánh dừng if (l == r) trong hàm Chia để trị.',
      });
    }
  }

  if (problem.checkRules.forbidCin) {
    if (/\bcin\s*>>/.test(code)) {
      issues.push({
        level: 'error',
        message: 'Phát hiện cin >> — Đề yêu cầu khởi tạo sẵn dữ liệu, KHÔNG nhập từ bàn phím!',
      });
    } else {
      issues.push({ level: 'ok', message: 'Không dùng cin (đúng yêu cầu khởi tạo sẵn).' });
    }
  }

  if (problem.checkRules.requireRealisticNames) {
    if (/"(SP0?\d|MT0?\d|Hang\d|Ten\d)"/i.test(code)) {
      issues.push({
        level: 'warn',
        message: 'Phát hiện tên dữ liệu mẫu qua loa (SP01, MT01...) — nên đổi sang tên thực tế để tránh bị trừ 0.5đ.',
      });
    } else {
      issues.push({ level: 'ok', message: 'Dữ liệu khởi tạo có tính thực tiễn.' });
    }
  }

  if (problem.checkRules.requireDoubleField) {
    if (/\bdouble\b/.test(code)) {
      issues.push({ level: 'ok', message: 'Có sử dụng kiểu double trong struct/tính toán.' });
    } else {
      issues.push({
        level: 'warn',
        message: 'Chưa thấy kiểu double — đề TX1 HaUI thường yêu cầu ít nhất 1 trường double trong struct.',
      });
    }
  }

  if (/z\s*\[\s*i\s*-\s*1\s*\]/.test(code)) {
    issues.push({
      level: 'error',
      message: 'Phát hiện lỗi kinh điển z[i - 1] (số 1) trong Thuật toán Z — phải sửa thành z[i - l] (chữ l)!',
    });
  }

  return issues;
}

export function PracticeView({
  initialProblemId,
  completedProblems,
  toggleProblem,
}: PracticeViewProps) {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialProblemId && PRACTICE_PROBLEMS.some((p) => p.id === initialProblemId)
      ? initialProblemId
      : PRACTICE_PROBLEMS[0].id
  );
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [lintResults, setLintResults] = useState<LintIssue[] | null>(null);

  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('udtt_code_drafts_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const filtered = useMemo(
    () =>
      PRACTICE_PROBLEMS.filter(
        (p) => topicFilter === 'all' || p.topic === topicFilter
      ),
    [topicFilter]
  );

  const problem =
    PRACTICE_PROBLEMS.find((p) => p.id === selectedId) ?? PRACTICE_PROBLEMS[0];
  const currentCode = drafts[problem.id] ?? problem.starterCode;
  const isDone = completedProblems.includes(problem.id);

  const updateDraft = (val: string) => {
    const next = { ...drafts, [problem.id]: val };
    setDrafts(next);
    try {
      localStorage.setItem('udtt_code_drafts_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const selectProblem = (id: string) => {
    setSelectedId(id);
    setShowHints(false);
    setShowSolution(false);
    setLintResults(null);
  };

  return (
    <div className="space-y-4">
      {/* Topic filter chips */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(TOPIC_LABELS) as (TopicId | 'all')[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopicFilter(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              topicFilter === t
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {TOPIC_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[310px_1fr]">
        {/* Problem List */}
        <aside className="space-y-2">
          {filtered.map((p) => {
            const active = p.id === problem.id;
            const done = completedProblems.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectProblem(p.id)}
                className={`w-full rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-indigo-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-indigo-700">
                    {p.code}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.examTag && (
                      <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                        {p.examTag}
                      </span>
                    )}
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  {p.title}
                </div>
                <div className="mt-1 text-[11px] text-slate-500">{p.source}</div>
              </button>
            );
          })}
        </aside>

        {/* Workspace */}
        <div className="min-w-0 space-y-5">
          {/* Problem Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700">
                    {problem.code}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {problem.difficulty}
                  </span>
                  <span className="text-xs text-slate-500">{problem.source}</span>
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-slate-900">
                  {problem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggleProblem(problem.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isDone
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? 'Đã hoàn thành' : 'Đánh dấu đã làm'}
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {problem.statement}
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Yêu cầu bắt buộc:
              </div>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                {problem.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-indigo-600">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hint Accordion */}
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
              >
                <Lightbulb className="h-4 w-4" />
                {showHints ? 'Ẩn gợi ý thuật toán' : 'Xem gợi ý thuật toán'}
              </button>
              {showHints && (
                <ul className="mt-2 space-y-1.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                  {problem.hints.map((h, i) => (
                    <li key={i}>
                      <strong>Gợi ý {i + 1}:</strong> {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Interactive C++ Editor + HaUI Linter */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Code2 className="h-4 w-4 text-emerald-400" />
                Trình soạn thảo C++ tự luyện (Tự động lưu nháp)
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateDraft(problem.starterCode)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Đặt lại khung
                </button>
                <button
                  type="button"
                  onClick={() => setLintResults(lintHauiCode(currentCode, problem))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Quét quy chuẩn HaUI
                </button>
              </div>
            </div>
            <textarea
              value={currentCode}
              onChange={(e) => updateDraft(e.target.value)}
              spellCheck={false}
              rows={15}
              className="w-full resize-y bg-slate-950 p-4 font-mono text-[13px] leading-relaxed text-slate-100 outline-none"
            />
          </div>

          {/* Lint Output */}
          {lintResults && (
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Kết quả Quét Quy Chuẩn Chấm Điểm HaUI:
              </h4>
              {lintResults.length === 0 ? (
                <div className="text-sm font-medium text-emerald-700">
                  Không phát hiện vi phạm quy chuẩn nào!
                </div>
              ) : (
                <div className="space-y-1.5">
                  {lintResults.map((res, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
                        res.level === 'error'
                          ? 'bg-rose-50 text-rose-800'
                          : res.level === 'warn'
                          ? 'bg-amber-50 text-amber-900'
                          : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {res.level === 'ok' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span>{res.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Reference Solution Toggle */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100"
            >
              {showSolution ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  Ẩn lời giải C++ mẫu chuẩn
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  Xem lời giải C++ mẫu chuẩn (Đã sửa lỗi)
                </>
              )}
            </button>

            {showSolution && (
              <CodeBlock
                title={`Lời giải chuẩn — ${problem.title}`}
                description={problem.solutionNote}
                code={problem.solutionCode}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
