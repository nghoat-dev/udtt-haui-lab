import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Grid3X3,
  ListOrdered,
  RotateCcw,
  Sparkles,
  TextSearch,
  Timer,
} from 'lucide-react';

type LabId = 'knapsack' | 'string' | 'generation' | 'greedy';

interface VisualizerViewProps {
  initialLab?: string;
}

interface KnapsackItem {
  name: string;
  w: number;
  v: number;
}

const KNAPSACK_PRESETS: Record<
  string,
  { label: string; unitW: string; unitV: string; capacity: number; items: KnapsackItem[] }
> = {
  canruou: {
    label: 'Đề TX2 #1: Can rượu (de1.jpg)',
    unitW: 'Lít',
    unitV: 'Tr.đ',
    capacity: 8,
    items: [
      { name: 'Vang Pháp', w: 2, v: 12 },
      { name: 'Vang Chile', w: 3, v: 9 },
      { name: 'Vang Ý', w: 4, v: 15 },
      { name: 'Rượu Mơ', w: 5, v: 6 },
      { name: 'Chivas 18', w: 1, v: 18 },
      { name: 'Macallan', w: 2, v: 24 },
    ],
  },
  dienthoai: {
    label: 'BTTH 8 Bài 4: Điện thoại',
    unitW: 'KT',
    unitV: 'Tr.đ',
    capacity: 10,
    items: [
      { name: 'iPhone 15', w: 5, v: 28 },
      { name: 'Samsung S24', w: 4, v: 22 },
      { name: 'Xiaomi 14', w: 3, v: 16 },
      { name: 'OPPO Reno', w: 3, v: 11 },
      { name: 'Nokia G22', w: 2, v: 5 },
    ],
  },
  lophp: {
    label: 'Cuối kỳ Bài 2: Lớp học phần (tối ưu HS nữ)',
    unitW: 'HS',
    unitV: 'Nữ',
    capacity: 10,
    items: [
      { name: 'IT6041', w: 6, v: 7 },
      { name: 'IT6082', w: 5, v: 8 },
      { name: 'KT6055', w: 4, v: 10 },
      { name: 'DL4421', w: 4, v: 20 },
      { name: 'TM1234', w: 3, v: 14 },
      { name: 'IT6789', w: 2, v: 6 },
    ],
  },
};

const STRING_PRESETS = [
  {
    label: 'Slide Bài 05 — Ví dụ 1',
    T: 'mothaibabonnamsaubay',
    P: 'namsau',
  },
  {
    label: 'Slide Bài 05 — Thuật toán Z',
    T: 'Ban Viet o Viet Nam',
    P: 'Viet',
  },
  {
    label: 'BTTH 8 Bài 5 — Cấu hình Laptop',
    T: 'CPU 2.5GHz-RAM 16GB-SSD 512GB',
    P: 'RAM 16GB',
  },
];

interface BmhStep {
  alignEnd: number;
  compared: { tIdx: number; pIdx: number; match: boolean }[];
  foundAt?: number;
  shift: number;
  reason: string;
}

function computeBmhSteps(T: string, P: string): { steps: BmhStep[]; totalCmp: number } {
  const n = T.length;
  const m = P.length;
  if (m === 0 || m > n) return { steps: [], totalCmp: 0 };

  const lastPos = (c: string) => {
    for (let i = m - 2; i >= 0; i--) if (P[i] === c) return i;
    return -1;
  };

  const steps: BmhStep[] = [];
  let totalCmp = 0;
  let i = m - 1;
  while (i < n && steps.length < 40) {
    let k = i;
    let j = m - 1;
    const compared: { tIdx: number; pIdx: number; match: boolean }[] = [];
    while (j >= 0) {
      totalCmp++;
      const match = T[k] === P[j];
      compared.push({ tIdx: k, pIdx: j, match });
      if (!match) break;
      k--;
      j--;
    }
    if (j < 0) {
      steps.push({
        alignEnd: i,
        compared,
        foundAt: k + 1,
        shift: m,
        reason: `KHỚP TOÀN BỘ mẫu P tại chỉ số ${k + 1}! Dịch khung +${m} để tiếp tục tìm.`,
      });
      i += m;
    } else {
      const endChar = T[i];
      const pos = lastPos(endChar);
      const shift = pos < 0 ? m : m - pos - 1;
      steps.push({
        alignEnd: i,
        compared,
        shift,
        reason:
          pos < 0
            ? `Lệch tại T[${k}]='${T[k]}' ≠ P[${j}]='${P[j]}'. Ký tự cuối khung T[${i}]='${endChar}' KHÔNG có trong P[0..${m - 2}] ⇒ nhảy +${m}.`
            : `Lệch tại T[${k}]='${T[k]}' ≠ P[${j}]='${P[j]}'. Ký tự cuối khung T[${i}]='${endChar}' xuất hiện ở P[${pos}] ⇒ nhảy m - pos - 1 = ${m} - ${pos} - 1 = +${shift}.`,
      });
      i += shift;
    }
  }
  return { steps, totalCmp };
}

function computeZArray(T: string, P: string) {
  const s = `${P}$${T}`;
  const n = s.length;
  const z = new Array<number>(n).fill(0);
  z[0] = -1;
  let l = 0;
  let r = 0;
  for (let i = 1; i < n; i++) {
    if (i > r) {
      l = r = i;
      while (r < n && s[r - l] === s[r]) r++;
      z[i] = r - l;
      r--;
    } else if (z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      l = i;
      while (r < n && s[r - l] === s[r]) r++;
      z[i] = r - l;
      r--;
    }
  }
  const matches: number[] = [];
  for (let i = P.length + 1; i < n; i++) {
    if (z[i] === P.length) matches.push(i - P.length - 1);
  }
  return { s, z, matches };
}

function generateConfigs(mode: 'binary' | 'comb' | 'perm', n: number, k: number) {
  const list: { config: number[]; note: string }[] = [];
  if (mode === 'binary') {
    const x = new Array(n).fill(0);
    while (true) {
      const snap = [...x];
      let i = n - 1;
      while (i >= 0 && x[i] === 1) i--;
      if (i < 0) {
        list.push({ config: snap, note: 'Cấu hình cuối cùng (toàn số 1).' });
        break;
      }
      list.push({
        config: snap,
        note: `Tìm từ cuối gặp số 0 tại vị trí ${i + 1} → đổi thành 1, đặt các bit sau bằng 0.`,
      });
      x[i] = 1;
      for (let j = i + 1; j < n; j++) x[j] = 0;
    }
  } else if (mode === 'comb') {
    const kk = Math.min(k, n);
    const x = Array.from({ length: kk }, (_, idx) => idx + 1);
    while (true) {
      const snap = [...x];
      let i = kk - 1;
      while (i >= 0 && x[i] === n - kk + i + 1) i--;
      if (i < 0) {
        list.push({ config: snap, note: 'Cấu hình cuối cùng (mọi phần tử đạt cận trên n - k + i).' });
        break;
      }
      list.push({
        config: snap,
        note: `x[${i + 1}] = ${x[i]} chưa đạt cận trên ${n - kk + i + 1} → tăng lên ${x[i] + 1}, gán phần sau bằng cận dưới.`,
      });
      x[i]++;
      for (let j = i + 1; j < kk; j++) x[j] = x[j - 1] + 1;
    }
  } else {
    const x = Array.from({ length: n }, (_, idx) => idx + 1);
    while (true) {
      const snap = [...x];
      let i = n - 2;
      while (i >= 0 && x[i] > x[i + 1]) i--;
      if (i < 0) {
        list.push({ config: snap, note: 'Cấu hình cuối cùng (giảm dần toàn dãy).' });
        break;
      }
      let p = n - 1;
      while (x[p] < x[i]) p--;
      list.push({
        config: snap,
        note: `Tìm x[${i + 1}]=${x[i]} < x[${i + 2}]=${x[i + 1]} → đổi chỗ với x[${p + 1}]=${x[p]}, rồi lật ngược đoạn cuối.`,
      });
      [x[i], x[p]] = [x[p], x[i]];
      let l = i + 1;
      let r = n - 1;
      while (l < r) {
        [x[l], x[r]] = [x[r], x[l]];
        l++;
        r--;
      }
    }
  }
  return list;
}

const DEFAULT_JOBS = [
  { id: 'HT1', name: 'Kỹ năng mềm', start: 8, end: 10.5 },
  { id: 'HT2', name: 'Viết CV chuẩn IT', start: 8.5, end: 9.5 },
  { id: 'HT3', name: 'AI & Thuật toán', start: 9.5, end: 11.5 },
  { id: 'HT4', name: 'Lập trình Web', start: 10, end: 11 },
  { id: 'HT5', name: 'An toàn thông tin', start: 11, end: 13 },
  { id: 'HT6', name: 'Phỏng vấn doanh nghiệp', start: 12.5, end: 14 },
  { id: 'HT7', name: 'Khởi nghiệp số', start: 13.5, end: 15 },
];

export function VisualizerView({ initialLab }: VisualizerViewProps) {
  const validLab = (val?: string): LabId =>
    val === 'string' || val === 'generation' || val === 'greedy' ? val : 'knapsack';

  const [lab, setLab] = useState<LabId>(validLab(initialLab));

  // Knapsack state
  const [presetKey, setPresetKey] = useState<string>('canruou');
  const preset = KNAPSACK_PRESETS[presetKey];
  const [capacity, setCapacity] = useState<number>(preset.capacity);
  const [activeCell, setActiveCell] = useState<{ i: number; j: number } | null>(null);
  const [showTrace, setShowTrace] = useState<boolean>(true);

  const knapsackResult = useMemo(() => {
    const items = preset.items;
    const n = items.length;
    const S = capacity;
    const F: number[][] = Array.from({ length: n + 1 }, () => new Array(S + 1).fill(0));
    for (let i = 1; i <= n; i++) {
      for (let j = 0; j <= S; j++) {
        F[i][j] = F[i - 1][j];
        if (items[i - 1].w <= j) {
          const take = F[i - 1][j - items[i - 1].w] + items[i - 1].v;
          if (take > F[i][j]) F[i][j] = take;
        }
      }
    }
    const traceCells = new Set<string>();
    const chosenIndices: number[] = [];
    let i = n;
    let j = S;
    while (i > 0) {
      traceCells.add(`${i}-${j}`);
      if (F[i][j] !== F[i - 1][j]) {
        chosenIndices.push(i - 1);
        j -= items[i - 1].w;
      }
      i--;
    }
    traceCells.add(`0-${j}`);
    return { F, traceCells, chosenIndices: chosenIndices.reverse(), maxVal: F[n][S] };
  }, [preset, capacity]);

  // String state
  const [textT, setTextT] = useState(STRING_PRESETS[0].T);
  const [patternP, setPatternP] = useState(STRING_PRESETS[0].P);
  const [bmhIdx, setBmhIdx] = useState(0);

  const bmhData = useMemo(() => computeBmhSteps(textT, patternP), [textT, patternP]);
  const zData = useMemo(() => computeZArray(textT, patternP), [textT, patternP]);
  const safeBmhIdx = Math.min(bmhIdx, Math.max(0, bmhData.steps.length - 1));
  const currentBmh = bmhData.steps[safeBmhIdx];

  // Generation state
  const [genMode, setGenMode] = useState<'binary' | 'comb' | 'perm'>('comb');
  const [genN, setGenN] = useState(5);
  const [genK, setGenK] = useState(3);
  const [genIdx, setGenIdx] = useState(0);
  const genConfigs = useMemo(() => generateConfigs(genMode, genN, genK), [genMode, genN, genK]);
  const safeGenIdx = Math.min(genIdx, Math.max(0, genConfigs.length - 1));

  // Greedy Interval Scheduling state
  const [sortBy, setSortBy] = useState<'end' | 'start'>('end');
  const greedySchedule = useMemo(() => {
    const sorted = [...DEFAULT_JOBS].sort((a, b) =>
      sortBy === 'end' ? a.end - b.end : a.start - b.start
    );
    const chosenIds = new Set<string>();
    let lastEnd = -Infinity;
    for (const job of sorted) {
      if (job.start >= lastEnd) {
        chosenIds.add(job.id);
        lastEnd = job.end;
      }
    }
    return { sorted, chosenIds };
  }, [sortBy]);

  return (
    <div className="space-y-6">
      {/* Lab Switcher */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            id: 'knapsack' as LabId,
            icon: Grid3X3,
            title: 'QHĐ: Cái túi 0/1',
            sub: 'Bảng phương án & Truy vết',
          },
          {
            id: 'string' as LabId,
            icon: TextSearch,
            title: 'Xâu: BMH & Z-Algo',
            sub: 'Bước nhảy & Mảng Z',
          },
          {
            id: 'generation' as LabId,
            icon: ListOrdered,
            title: 'Phương pháp Sinh',
            sub: 'Nhị phân, Tổ hợp, Hoán vị',
          },
          {
            id: 'greedy' as LabId,
            icon: Timer,
            title: 'Tham lam: Xếp lịch',
            sub: 'So sánh tiêu chí sắp xếp',
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = lab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLab(item.id)}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  active ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold">{item.title}</div>
                <div className={`text-xs ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {item.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* LAB 1: KNAPSACK 0/1 */}
      {lab === 'knapsack' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Mô phỏng Bảng Phương Án & Truy Vết — Cái Túi 0/1
              </h2>
              <p className="text-xs text-slate-500">
                Nhấp vào bất kỳ ô <code className="rounded bg-slate-100 px-1">F[i][j]</code> nào để xem công thức truy hồi tính ra ô đó.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(KNAPSACK_PRESETS).map(([k, p]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setPresetKey(k);
                    setCapacity(p.capacity);
                    setActiveCell(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    presetKey === k
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-slate-700">
                Sức chứa túi S = <span className="text-indigo-700">{capacity}</span> ({preset.unitW})
              </label>
              <input
                type="range"
                min={3}
                max={12}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="accent-indigo-600"
              />
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={showTrace}
                onChange={(e) => setShowTrace(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-600"
              />
              Tô màu đường Truy vết ngược (xanh lá)
            </label>

            <div className="ml-auto flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              Giá trị tối ưu F[{preset.items.length}][{capacity}] = {knapsackResult.maxVal} {preset.unitV}
            </div>
          </div>

          {/* Formula inspection banner */}
          {activeCell && activeCell.i > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs text-indigo-950">
              {(() => {
                const { i, j } = activeCell;
                const it = preset.items[i - 1];
                const skip = knapsackResult.F[i - 1][j];
                const canTake = it.w <= j;
                const take = canTake ? knapsackResult.F[i - 1][j - it.w] + it.v : -1;
                return (
                  <div className="space-y-1 font-mono">
                    <div className="font-sans text-sm font-bold text-indigo-900">
                      Giải thích ô F[{i}][{j}] — Xét món #{i} ({it.name}: w={it.w}, v={it.v}) với sức chứa j={j}:
                    </div>
                    <div>• Không chọn món {i}: F[{i - 1}][{j}] = {skip}</div>
                    <div>
                      • Chọn món {i}:{' '}
                      {canTake
                        ? `F[${i - 1}][${j} - ${it.w}] + ${it.v} = F[${i - 1}][${j - it.w}] + ${it.v} = ${knapsackResult.F[i - 1][j - it.w]} + ${it.v} = ${take}`
                        : `Không đủ chỗ vì w=${it.w} > j=${j}`}
                    </div>
                    <div className="font-bold text-emerald-800">
                      ⇒ F[{i}][{j}] = {knapsackResult.F[i][j]} ({canTake && take > skip ? 'CHỌN món này' : 'KHÔNG chọn món này'})
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* DP Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-center font-mono text-xs">
              <thead>
                <tr className="bg-slate-900 text-slate-100">
                  <th className="border border-slate-700 px-3 py-2 text-left font-sans">
                    i \ j (0..{capacity})
                  </th>
                  {Array.from({ length: capacity + 1 }, (_, j) => (
                    <th key={j} className="border border-slate-700 px-2.5 py-2">
                      {j}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {knapsackResult.F.map((row, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 bg-slate-50 px-3 py-2 text-left font-sans font-semibold text-slate-800">
                      {i === 0
                        ? '0 (Cơ sở)'
                        : `${i}. ${preset.items[i - 1].name} (w=${preset.items[i - 1].w}, v=${preset.items[i - 1].v})`}
                    </td>
                    {row.map((val, j) => {
                      const isTrace = showTrace && knapsackResult.traceCells.has(`${i}-${j}`);
                      const isSelected = activeCell?.i === i && activeCell?.j === j;
                      const pickedHere =
                        isTrace && i > 0 && knapsackResult.F[i][j] !== knapsackResult.F[i - 1][j];
                      return (
                        <td
                          key={j}
                          onClick={() => setActiveCell({ i, j })}
                          className={`cursor-pointer border border-slate-200 px-2.5 py-2 transition ${
                            isSelected
                              ? 'bg-indigo-600 font-bold text-white ring-2 ring-indigo-300'
                              : pickedHere
                              ? 'bg-emerald-500 font-bold text-white'
                              : isTrace
                              ? 'bg-emerald-100 font-semibold text-emerald-900'
                              : 'hover:bg-indigo-50'
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Backtracking Result */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Kết quả Truy vết ngược (Các đối tượng được chọn):
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {knapsackResult.chosenIndices.map((idx) => {
                const it = preset.items[idx];
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 shadow-2xs ring-1 ring-emerald-200"
                  >
                    #{idx + 1} {it.name} — {it.w} {preset.unitW} | {it.v} {preset.unitV}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: STRING ALGORITHMS (BMH & Z) */}
      {lab === 'string' && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Mô phỏng Boyer-Moore-Horspool (BMH) & Thuật toán Z
              </h2>
              <p className="text-xs text-slate-500">
                Nhập bất kỳ chuỗi T và mẫu P nào hoặc chọn ví dụ từ Slide Bài 05 & BTTH 8.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STRING_PRESETS.map((sp) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => {
                    setTextT(sp.T);
                    setPatternP(sp.P);
                    setBmhIdx(0);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-700">Xâu văn bản T:</label>
              <input
                type="text"
                value={textT}
                onChange={(e) => {
                  setTextT(e.target.value);
                  setBmhIdx(0);
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">Xâu mẫu cần tìm P:</label>
              <input
                type="text"
                value={patternP}
                onChange={(e) => {
                  setPatternP(e.target.value);
                  setBmhIdx(0);
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* BMH Stepper */}
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-indigo-600" />
                <span className="text-sm font-bold text-slate-900">
                  1. Bước chạy Boyer-Moore-Horspool (Bước {bmhData.steps.length ? safeBmhIdx + 1 : 0}/{bmhData.steps.length})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="mr-2 rounded bg-indigo-100 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800">
                  Tổng phép so sánh: {bmhData.totalCmp}
                </span>
                <button
                  type="button"
                  aria-label="Bước BMH trước"
                  disabled={safeBmhIdx <= 0}
                  onClick={() => setBmhIdx((v) => Math.max(0, v - 1))}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Bước BMH tiếp theo"
                  disabled={safeBmhIdx >= bmhData.steps.length - 1}
                  onClick={() => setBmhIdx((v) => Math.min(bmhData.steps.length - 1, v + 1))}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Đặt lại mô phỏng BMH"
                  onClick={() => setBmhIdx(0)}
                  className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {currentBmh ? (
              <div className="space-y-3 overflow-x-auto">
                <div className="inline-flex flex-col gap-1.5 font-mono text-xs">
                  {/* Index row */}
                  <div className="flex gap-1">
                    {textT.split('').map((_, idx) => (
                      <div key={idx} className="w-7 text-center text-[10px] text-slate-400">
                        {idx}
                      </div>
                    ))}
                  </div>
                  {/* Text T row */}
                  <div className="flex gap-1">
                    {textT.split('').map((ch, idx) => {
                      const cmp = currentBmh.compared.find((c) => c.tIdx === idx);
                      const isEnd = idx === currentBmh.alignEnd;
                      return (
                        <div
                          key={idx}
                          className={`flex h-8 w-7 items-center justify-center rounded border font-bold ${
                            cmp
                              ? cmp.match
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : 'border-rose-500 bg-rose-500 text-white'
                              : isEnd
                              ? 'border-amber-400 bg-amber-100 text-amber-900'
                              : 'border-slate-300 bg-white text-slate-800'
                          }`}
                        >
                          {ch === ' ' ? '␣' : ch}
                        </div>
                      );
                    })}
                  </div>
                  {/* Aligned Pattern P row */}
                  <div className="flex gap-1">
                    {textT.split('').map((_, idx) => {
                      const start = currentBmh.alignEnd - patternP.length + 1;
                      const pIdx = idx - start;
                      if (pIdx < 0 || pIdx >= patternP.length) {
                        return <div key={idx} className="h-8 w-7" />;
                      }
                      const cmp = currentBmh.compared.find((c) => c.pIdx === pIdx);
                      return (
                        <div
                          key={idx}
                          className={`flex h-8 w-7 items-center justify-center rounded border font-bold ${
                            cmp
                              ? cmp.match
                                ? 'border-emerald-500 bg-emerald-100 text-emerald-900'
                                : 'border-rose-500 bg-rose-100 text-rose-900'
                              : 'border-indigo-300 bg-indigo-50 text-indigo-900'
                          }`}
                        >
                          {patternP[pIdx] === ' ' ? '␣' : patternP[pIdx]}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 text-xs font-medium text-slate-800 ring-1 ring-slate-200">
                  {currentBmh.reason}
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                Nhập mẫu P ngắn hơn hoặc bằng độ dài T để chạy mô phỏng.
              </div>
            )}
          </div>

          {/* Z-Algo Table */}
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-900">
                2. Mảng Z của xâu ghép S = P + &quot;$&quot; + T
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                Số lần khớp: {zData.matches.length}{' '}
                {zData.matches.length > 0 && `(vị trí trên T: ${zData.matches.join(', ')})`}
              </span>
            </div>
            <div className="overflow-x-auto pb-1">
              <div className="inline-flex gap-1 font-mono text-xs">
                {zData.s.split('').map((ch, idx) => {
                  const isMatch = idx > patternP.length && zData.z[idx] === patternP.length;
                  const isSep = idx === patternP.length;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <span className="text-[10px] text-slate-400">{idx}</span>
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded border font-bold ${
                          isSep
                            ? 'border-amber-400 bg-amber-100 text-amber-900'
                            : idx < patternP.length
                            ? 'border-indigo-300 bg-indigo-50 text-indigo-900'
                            : 'border-slate-300 bg-white text-slate-800'
                        }`}
                      >
                        {ch === ' ' ? '␣' : ch}
                      </div>
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded font-bold ${
                          isMatch
                            ? 'bg-emerald-600 text-white'
                            : zData.z[idx] > 0
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-200/70 text-slate-600'
                        }`}
                      >
                        {zData.z[idx]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: GENERATION */}
      {lab === 'generation' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Mô phỏng Phương pháp Sinh (Thứ tự từ điển)
              </h2>
              <p className="text-xs text-slate-500">
                Quan sát từng bước chuyển cấu hình kế tiếp (Slide Bài 02 p01).
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'binary' as const, label: 'Dãy nhị phân' },
                { id: 'comb' as const, label: 'Tổ hợp C(n, k)' },
                { id: 'perm' as const, label: 'Hoán vị n!' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setGenMode(m.id);
                    setGenN(m.id === 'perm' ? 4 : m.id === 'binary' ? 4 : 5);
                    setGenK(3);
                    setGenIdx(0);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    genMode === m.id
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span>n = {genN}</span>
              <input
                type="range"
                min={3}
                max={genMode === 'perm' ? 4 : 6}
                value={genN}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setGenN(val);
                  if (genK > val) setGenK(val);
                  setGenIdx(0);
                }}
                className="accent-indigo-600"
              />
            </div>
            {genMode === 'comb' && (
              <div className="flex items-center gap-2 text-xs font-bold">
                <span>k = {genK}</span>
                <input
                  type="range"
                  min={1}
                  max={genN}
                  value={genK}
                  onChange={(e) => {
                    setGenK(Number(e.target.value));
                    setGenIdx(0);
                  }}
                  className="accent-indigo-600"
                />
              </div>
            )}
            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">
                Cấu hình {safeGenIdx + 1} / {genConfigs.length}
              </span>
              <button
                type="button"
                disabled={safeGenIdx <= 0}
                onClick={() => setGenIdx((v) => Math.max(0, v - 1))}
                className="rounded-lg border border-slate-300 bg-white p-1.5 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={safeGenIdx >= genConfigs.length - 1}
                onClick={() => setGenIdx((v) => Math.min(genConfigs.length - 1, v + 1))}
                className="rounded-lg border border-slate-300 bg-white p-1.5 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {genConfigs[safeGenIdx] && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6">
                {genConfigs[safeGenIdx].config.map((num, i) => (
                  <div
                    key={i}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 font-mono text-xl font-extrabold text-white shadow-sm"
                  >
                    {num}
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-slate-800">
                <strong>Bước sinh kế tiếp:</strong> {genConfigs[safeGenIdx].note}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {genConfigs.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setGenIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                      idx === safeGenIdx
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    {c.config.join('')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LAB 4: GREEDY INTERVAL SCHEDULING */}
      {lab === 'greedy' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Mô phỏng Tham lam — Xếp lịch Hội thảo (BTTH 8 Bài 8)
              </h2>
              <p className="text-xs text-slate-500">
                So sánh trực quan vì sao sắp xếp tăng dần theo <strong>thời gian kết thúc f[i]</strong> chọn được nhiều hội thảo hơn sắp theo thời gian bắt đầu!
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setSortBy('end')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  sortBy === 'end' ? 'bg-emerald-600 text-white' : 'text-slate-600'
                }`}
              >
                Chuẩn: Sắp theo kết thúc f[i] (Tối ưu)
              </button>
              <button
                type="button"
                onClick={() => setSortBy('start')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  sortBy === 'start' ? 'bg-rose-600 text-white' : 'text-slate-600'
                }`}
              >
                Bẫy: Sắp theo bắt đầu s[i]
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600">Khung giờ: 8:00 — 15:00</span>
              <span
                className={`rounded-full px-3 py-1 ${
                  sortBy === 'end'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                Chọn được {greedySchedule.chosenIds.size} / {DEFAULT_JOBS.length} hội thảo
              </span>
            </div>

            <div className="space-y-2.5">
              {greedySchedule.sorted.map((job) => {
                const picked = greedySchedule.chosenIds.has(job.id);
                const leftPct = ((job.start - 8) / 7) * 100;
                const widthPct = ((job.end - job.start) / 7) * 100;
                return (
                  <div key={job.id} className="grid grid-cols-[170px_1fr] items-center gap-3">
                    <div className="truncate text-xs">
                      <span className="font-bold text-slate-900">{job.name}</span>
                      <div className="font-mono text-[11px] text-slate-500">
                        {job.start}h – {job.end}h
                      </div>
                    </div>
                    <div className="relative h-8 rounded-lg bg-slate-200/70">
                      <div
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                        className={`absolute top-1 bottom-1 flex items-center justify-center rounded-md px-2 text-[11px] font-bold text-white shadow-xs transition-all ${
                          picked ? 'bg-emerald-600' : 'bg-slate-400/80 line-through'
                        }`}
                      >
                        {job.id} {picked ? '✓' : '✕'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
