import { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  Compass,
  FlaskConical,
  FolderArchive,
  GraduationCap,
  Menu,
  Terminal,
  X,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from './data/examQuizData';
import { RoadmapView } from './components/RoadmapView';
import { TheoryView } from './components/TheoryView';
import { VisualizerView } from './components/VisualizerView';
import { PracticeView } from './components/PracticeView';
import { ExamQuizView } from './components/ExamQuizView';
import { ResourcesView } from './components/ResourcesView';
import { TabId, TopicId } from './types';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Compass }[] = [
  { id: 'roadmap', label: 'Lộ trình học', icon: Compass },
  { id: 'theory', label: 'Lý thuyết (7 chương)', icon: BookOpen },
  { id: 'visualizer', label: 'Mô phỏng trực quan', icon: FlaskConical },
  { id: 'practice', label: 'Thực hành Lab C++', icon: Code2 },
  { id: 'exam', label: 'Trắc nghiệm & Thi thử', icon: GraduationCap },
  { id: 'resources', label: 'Kho 51 Tài liệu & Lỗi', icon: FolderArchive },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('roadmap');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedTopic, setSelectedTopic] = useState<TopicId>('foundation');
  const [visualizerTarget, setVisualizerTarget] = useState<string>('knapsack');
  const [practiceTarget, setPracticeTarget] = useState<string | undefined>();
  const [examTarget, setExamTarget] = useState<string | undefined>();

  const [completedTasks, setCompletedTasks] = useState<string[]>(() =>
    loadJson('udtt_tasks_v1', [])
  );
  const [completedChapters, setCompletedChapters] = useState<string[]>(() =>
    loadJson('udtt_chapters_v1', [])
  );
  const [completedProblems, setCompletedProblems] = useState<string[]>(() =>
    loadJson('udtt_problems_v1', [])
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() =>
    loadJson('udtt_quiz_v1', {})
  );

  useEffect(() => {
    try {
      localStorage.setItem('udtt_tasks_v1', JSON.stringify(completedTasks));
      localStorage.setItem('udtt_chapters_v1', JSON.stringify(completedChapters));
      localStorage.setItem('udtt_problems_v1', JSON.stringify(completedProblems));
      localStorage.setItem('udtt_quiz_v1', JSON.stringify(quizAnswers));
    } catch {
      // ignore storage quota
    }
  }, [completedTasks, completedChapters, completedProblems, quizAnswers]);

  const toggleItem = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNavigate = (tab: TabId, targetId?: string) => {
    if (tab === 'theory' && targetId) setSelectedTopic(targetId as TopicId);
    if (tab === 'visualizer' && targetId) setVisualizerTarget(targetId);
    if (tab === 'practice') setPracticeTarget(targetId);
    if (tab === 'exam') setExamTarget(targetId);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quizCorrect = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleNavigate('roadmap')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900">
                UDTT HaUI Lab
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Ứng dụng Thuật toán • Lý thuyết → Thực hành
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Mở menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {activeTab === 'roadmap' && (
          <RoadmapView
            completedTasks={completedTasks}
            toggleTask={(id) => toggleItem(setCompletedTasks, id)}
            completedChapters={completedChapters}
            completedProblems={completedProblems}
            quizScore={{ correct: quizCorrect, total: QUIZ_QUESTIONS.length }}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryView
            selectedTopic={selectedTopic}
            onSelectTopic={setSelectedTopic}
            completedChapters={completedChapters}
            toggleChapter={(id) => toggleItem(setCompletedChapters, id)}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'visualizer' && (
          <VisualizerView key={visualizerTarget} initialLab={visualizerTarget} />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            key={practiceTarget ?? 'default'}
            initialProblemId={practiceTarget}
            completedProblems={completedProblems}
            toggleProblem={(id) => toggleItem(setCompletedProblems, id)}
          />
        )}

        {activeTab === 'exam' && (
          <ExamQuizView
            key={examTarget ?? 'default'}
            initialExamId={examTarget}
            quizAnswers={quizAnswers}
            onAnswerQuiz={(qId, optIdx) =>
              setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }))
            }
            onResetQuiz={() => setQuizAnswers({})}
          />
        )}

        {activeTab === 'resources' && <ResourcesView />}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          <strong>UDTT HaUI Lab</strong> — Hệ thống ôn luyện Ứng dụng Thuật toán dựa trên 51 tài liệu học phần (Slide Bài 01–05, BTTH 1–8, Đề TX1/TX2/Cuối kỳ). Tiến độ học được lưu tự động trên trình duyệt của bạn.
        </div>
      </footer>
    </div>
  );
}
