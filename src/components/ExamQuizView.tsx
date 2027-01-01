import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileImage,
  GraduationCap,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MOCK_EXAMS, QUIZ_QUESTIONS } from '../data/examQuizData';
import { CodeBlock } from './CodeBlock';

interface ExamQuizViewProps {
  initialExamId?: string;
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (questionId: string, optionIdx: number) => void;
  onResetQuiz: () => void;
}

export function ExamQuizView({
  initialExamId,
  quizAnswers,
  onAnswerQuiz,
  onResetQuiz,
}: ExamQuizViewProps) {
  const [mode, setMode] = useState<'quiz' | 'exam'>(
    initialExamId ? 'exam' : 'quiz'
  );

  // Mock exam state
  const [selectedExamId, setSelectedExamId] = useState<string>(
    initialExamId && MOCK_EXAMS.some((e) => e.id === initialExamId)
      ? initialExamId
      : MOCK_EXAMS[0].id
  );
  const exam =
    MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? MOCK_EXAMS[0];

  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [running, setRunning] = useState(false);
  const [checkedRubric, setCheckedRubric] = useState<string[]>([]);
  const [showSolution, setShowSolution] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [examCode, setExamCode] = useState(exam.starterCode);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const switchExam = (id: string) => {
    const next = MOCK_EXAMS.find((e) => e.id === id) ?? MOCK_EXAMS[0];
    setSelectedExamId(next.id);
    setSecondsLeft(next.durationMinutes * 60);
    setRunning(false);
    setCheckedRubric([]);
    setShowSolution(false);
    setShowImage(false);
    setExamCode(next.starterCode);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const estimatedScore = Math.max(
    0,
    Math.min(
      10,
      exam.rubric.reduce(
        (sum, r) => (checkedRubric.includes(r.id) ? sum + r.points : sum),
        0
      )
    )
  );

  const quizCorrect = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAnswered = Object.keys(quizAnswers).length;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === 'quiz'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            Trắc nghiệm lý thuyết ({QUIZ_QUESTIONS.length} câu)
          </button>
          <button
            type="button"
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === 'exam'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Phòng thi thử bấm giờ ({MOCK_EXAMS.length} đề thật & mẫu)
          </button>
        </div>

        {mode === 'quiz' && (
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-800">
              Đúng: {quizCorrect}/{QUIZ_QUESTIONS.length} (Đã làm {quizAnswered})
            </span>
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          </div>
        )}
      </div>

      {/* MODE 1: QUIZ */}
      {mode === 'quiz' && (
        <div className="space-y-4">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 font-mono text-xs font-bold text-indigo-700">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                      {q.question}
                    </h3>

                    {q.codeSnippet && (
                      <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-100">
                        <code>{q.codeSnippet}</code>
                      </pre>
                    )}

                    <div className="grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oi) => {
                        const isPicked = chosen === oi;
                        const isRight = oi === q.correctIndex;
                        let style =
                          'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
                        if (answered) {
                          if (isRight) {
                            style =
                              'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900';
                          } else if (isPicked && !isRight) {
                            style =
                              'border-rose-400 bg-rose-50 font-semibold text-rose-900';
                          } else {
                            style =
                              'border-slate-200 bg-white text-slate-400 opacity-75';
                          }
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => onAnswerQuiz(q.id, oi)}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${style}`}
                          >
                            <span>
                              <strong className="mr-1.5 font-mono">
                                {String.fromCharCode(65 + oi)}.
                              </strong>
                              {opt}
                            </span>
                            {answered && isRight && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                            )}
                            {answered && isPicked && !isRight && (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div
                        className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          chosen === q.correctIndex
                            ? 'bg-emerald-50 text-emerald-900'
                            : 'bg-amber-50 text-amber-950'
                        }`}
                      >
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 2: TIMED MOCK EXAM */}
      {mode === 'exam' && (
        <div className="space-y-5">
          {/* Exam Selector */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {MOCK_EXAMS.map((e) => {
              const active = e.id === exam.id;
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => switchExam(e.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {e.type}
                    </span>
                    <span
                      className={`text-[11px] ${
                        active ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {e.durationMinutes}p
                    </span>
                  </div>
                  <div className="mt-1.5 line-clamp-2 text-xs font-bold">
                    {e.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Exam Header + Timer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                    Đề {exam.type}
                  </span>
                  <span className="text-xs text-slate-500">{exam.source}</span>
                </div>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  {exam.title}
                </h2>
              </div>

              {/* Timer controls */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2">
                <Clock
                  className={`h-4.5 w-4.5 ${
                    secondsLeft < 300 ? 'text-rose-600' : 'text-indigo-600'
                  }`}
                />
                <span className="font-mono text-lg font-extrabold text-slate-900">
                  {formatTime(secondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setRunning((v) => !v)}
                  className="ml-1 rounded-lg bg-indigo-600 p-1.5 text-white hover:bg-indigo-700"
                  title={running ? 'Tạm dừng' : 'Bắt đầu tính giờ'}
                >
                  {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(exam.durationMinutes * 60);
                  }}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100"
                  title="Đặt lại đồng hồ"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {exam.context}
            </p>

            {exam.imageUrl && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowImage((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                >
                  <FileImage className="h-4 w-4" />
                  {showImage ? 'Ẩn ảnh chụp đề thi thật' : 'Xem ảnh chụp đề thi thật tại phòng máy'}
                </button>
                {showImage && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2">
                    <img
                      src={exam.imageUrl}
                      alt={exam.title}
                      className="mx-auto max-h-[520px] rounded-lg object-contain"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {exam.parts.map((part) => (
                <div
                  key={part.heading}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {part.heading}
                    </h3>
                    <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-800">
                      {part.points}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                    {part.items.map((it, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-indigo-600">•</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Code Pad + Self-Grading Rubric */}
          <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
              <div className="border-b border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200">
                Bài làm C++ của bạn
              </div>
              <textarea
                value={examCode}
                onChange={(e) => setExamCode(e.target.value)}
                spellCheck={false}
                rows={18}
                className="w-full resize-y bg-slate-950 p-4 font-mono text-[13px] leading-relaxed text-slate-100 outline-none"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <Award className="h-4.5 w-4.5 text-indigo-600" />
                  Tự chấm theo Ba-rem HaUI
                </span>
                <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-mono text-sm font-extrabold text-white">
                  {estimatedScore.toFixed(1)} / 10
                </span>
              </div>

              <div className="space-y-2">
                {exam.rubric.map((item) => {
                  const checked = checkedRubric.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-xs transition ${
                        item.isPenalty
                          ? checked
                            ? 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-rose-200/70 bg-rose-50/30 text-rose-900'
                          : checked
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedRubric((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((x) => x !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
                      />
                      <span className="flex-1 leading-relaxed">{item.label}</span>
                      <span className="shrink-0 font-mono font-bold">
                        {item.points > 0 ? `+${item.points}` : item.points}
                      </span>
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowSolution((v) => !v)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                {showSolution ? (
                  <>
                    <EyeOff className="h-4 w-4" />
                    Ẩn bài giải tham khảo
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Xem bài giải chuẩn Full 10đ
                  </>
                )}
              </button>
            </div>
          </div>

          {showSolution && (
            <CodeBlock
              title={`Bài giải chuẩn — ${exam.title}`}
              code={exam.solutionCode}
            />
          )}
        </div>
      )}
    </div>
  );
}
