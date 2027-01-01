import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  FileWarning,
  Flame,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { HAUI_EXAM_RULES, ROADMAP_PHASES } from '../data/roadmapData';
import { PRACTICE_PROBLEMS } from '../data/practiceData';
import { THEORY_CHAPTERS } from '../data/theoryData';
import { TabId } from '../types';

interface RoadmapViewProps {
  completedTasks: string[];
  toggleTask: (taskId: string) => void;
  completedChapters: string[];
  completedProblems: string[];
  quizScore: { correct: number; total: number };
  onNavigate: (tab: TabId, targetId?: string) => void;
}

export function RoadmapView({
  completedTasks,
  toggleTask,
  completedChapters,
  completedProblems,
  quizScore,
  onNavigate,
}: RoadmapViewProps) {
  const [pace, setPace] = useState<'standard' | 'sprint'>('standard');

  const totalTasks = ROADMAP_PHASES.reduce((acc, p) => acc + p.tasks.length, 0);
  const doneCount = completedTasks.length;
  const pct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Tổng hợp 51 tài liệu chuẩn HaUI • Đã rà soát & sửa lỗi code mẫu
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Lộ Trình Chinh Phục Ứng Dụng Thuật Toán (UDTT)
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Học trọn vẹn từ nền tảng độ phức tạp, Sinh – Đệ quy – Quay lui – Chia để trị đến Tham lam, Quy hoạch động Cái túi 0/1 và Xử lý xâu (BMH, Thuật toán Z). Thực hành trực tiếp theo đề thi thật TX1, TX2 & Cuối kỳ.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('theory', 'foundation')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-950 shadow-sm transition hover:bg-indigo-50"
              >
                <BookOpen className="h-4 w-4" />
                Bắt đầu học Lý thuyết
              </button>
              <button
                type="button"
                onClick={() => onNavigate('visualizer', 'knapsack')}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500/30"
              >
                <Target className="h-4 w-4" />
                Mô phỏng Cái túi & BMH/Z
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam', 'exam-tx2-canruou')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/30"
              >
                <GraduationCap className="h-4 w-4" />
                Vào Phòng thi thử
              </button>
            </div>
          </div>

          {/* Progress Ring Card */}
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md lg:w-72">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                Tiến độ lộ trình
              </span>
              <span className="text-2xl font-extrabold text-emerald-300">
                {pct}%
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-900/60 p-2">
                <div className="text-base font-bold text-white">
                  {completedChapters.length}/{THEORY_CHAPTERS.length}
                </div>
                <div className="text-[11px] text-slate-300">Chương LT</div>
              </div>
              <div className="rounded-lg bg-slate-900/60 p-2">
                <div className="text-base font-bold text-white">
                  {completedProblems.length}/{PRACTICE_PROBLEMS.length}
                </div>
                <div className="text-[11px] text-slate-300">Bài Lab</div>
              </div>
              <div className="rounded-lg bg-slate-900/60 p-2">
                <div className="text-base font-bold text-white">
                  {quizScore.correct}/{quizScore.total}
                </div>
                <div className="text-[11px] text-slate-300">Quiz đúng</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Structure Matrix */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
              KIỂM TRA TX1
            </span>
            <span className="text-xs font-medium text-slate-500">45–60 phút</span>
          </div>
          <h3 className="mt-2.5 text-sm font-bold text-slate-900">
            Đệ quy + Chia để trị + Sinh/Quay lui
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Thao tác trên mảng <code className="rounded bg-slate-100 px-1">struct</code> khởi tạo sẵn 5–10 phần tử thực tiễn (Máy in, Chuyến bay, Công việc). Bắt buộc dừng <code className="rounded bg-slate-100 px-1">l == r</code>.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700">
              KIỂM TRA TX2
            </span>
            <span className="text-xs font-medium text-slate-500">60 phút</span>
          </div>
          <h3 className="mt-2.5 text-sm font-bold text-slate-900">
            Tham lam + QHĐ Cái túi 0/1 hoặc BMH/Z
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Câu 1: Tham lam mua nhiều nhất / vừa hết tiền. Câu 2: QHĐ Cái túi (<strong>in bảng phương án</strong> + truy vết) hoặc BMH/Thuật toán Z lọc từ khóa.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              THI CUỐI KỲ
            </span>
            <span className="text-xs font-medium text-slate-500">2đ + 8đ</span>
          </div>
          <h3 className="mt-2.5 text-sm font-bold text-slate-900">
            Câu 1 (2đ: ĐQ/CĐT) + Câu 2 (8đ: TL + QHĐ/Xâu)
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Câu 1 trên mảng n ≥ 10 số; Câu 2 kết hợp Tham lam với Cái túi 0/1, BMH, Thuật toán Z hoặc LCS trên gói hàng / lớp học phần / sản phẩm.
          </p>
        </div>
      </section>

      {/* Pace Switcher + Phases */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Lộ trình 6 Giai đoạn (Từ Lý thuyết đến Thực hành)
            </h2>
            <p className="text-xs text-slate-500">
              Tích hoàn thành từng mục để tự động lưu tiến độ trên trình duyệt.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setPace('standard')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pace === 'standard'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Nhịp chuẩn 6 tuần
            </button>
            <button
              type="button"
              onClick={() => setPace('sprint')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pace === 'sprint'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Ôn cấp tốc 14 ngày
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {ROADMAP_PHASES.map((phase) => {
            const phaseDone = phase.tasks.filter((t) =>
              completedTasks.includes(t.id)
            ).length;
            const isComplete = phaseDone === phase.tasks.length;

            return (
              <div
                key={phase.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs transition ${
                  isComplete
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200 hover:border-indigo-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                        isComplete
                          ? 'bg-emerald-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {phase.order}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                          {pace === 'standard'
                            ? phase.standardDuration
                            : phase.sprintDuration}
                        </span>
                        {phase.examBadge && (
                          <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-700">
                            Cột mốc {phase.examBadge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {phase.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {phase.summary}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                    {phaseDone}/{phase.tasks.length} xong
                  </span>
                </div>

                {/* Source chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {phase.sourceFiles.map((sf) => (
                    <span
                      key={sf}
                      className="rounded-md bg-indigo-50/70 px-2 py-0.5 font-mono text-[11px] text-indigo-800"
                    >
                      {sf}
                    </span>
                  ))}
                </div>

                {/* Tasks */}
                <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/60">
                  {phase.tasks.map((task) => {
                    const checked = completedTasks.includes(task.id);
                    return (
                      <div
                        key={task.id}
                        className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          className="flex flex-1 items-center gap-2.5 text-left"
                        >
                          {checked ? (
                            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                          ) : (
                            <Circle className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                          )}
                          <span
                            className={`text-sm ${
                              checked
                                ? 'text-slate-400 line-through'
                                : 'font-medium text-slate-800'
                            }`}
                          >
                            {task.label}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(task.targetTab, task.targetId)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs ring-1 ring-slate-200 transition hover:bg-indigo-50"
                        >
                          Mở ngay
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HaUI Grading Trap Rules */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <h2 className="text-base font-bold text-amber-950">
              5 Quy chuẩn chấm điểm HaUI bắt buộc nhớ để tránh bị trừ điểm oan
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
          >
            <FileWarning className="h-3.5 w-3.5" />
            Xem báo cáo 5 lỗi trong code mẫu
          </button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {HAUI_EXAM_RULES.map((item) => (
            <div
              key={item.rule}
              className="rounded-xl border border-amber-200/80 bg-white p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <Code2 className="h-4 w-4 shrink-0 text-amber-600" />
                <span className="rounded bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                  {item.penalty}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-slate-900">
                {item.rule}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
