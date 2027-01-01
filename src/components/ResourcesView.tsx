import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  Download,
  ExternalLink,
  FileCode2,
  FileImage,
  FileText,
  FolderOpen,
  Search,
  X,
} from 'lucide-react';
import { ALL_RESOURCES, BUG_REPORTS } from '../data/resourcesData';
import { CodeBlock } from './CodeBlock';

const FOLDERS = [
  'Tất cả',
  'File_LyThuyet',
  'File_BTTH',
  'Đề thi & Ôn tập',
  'BTT1_DeQuy_QuayLui',
  'BTT3_ChiaDeTri',
  'BTTH4_OnTapTX1',
  'BTTH8_OnTapTX2',
  'OnTap_CuoiKy',
];

export function ResourcesView() {
  const [folder, setFolder] = useState('Tất cả');
  const [query, setQuery] = useState('');
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const filtered = useMemo(() => {
    return ALL_RESOURCES.filter((item) => {
      const matchFolder = folder === 'Tất cả' || item.folder === folder;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q) ||
        item.phase.toLowerCase().includes(q);
      return matchFolder && matchQ;
    });
  }, [folder, query]);

  const examImages = ALL_RESOURCES.filter((r) => r.localImage);

  return (
    <div className="space-y-8">
      {/* Bug Audit Report Section */}
      <section className="space-y-4">
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertOctagon className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
            <div>
              <h2 className="text-lg font-extrabold text-rose-950">
                Báo cáo 5 Lỗi Sai Thực Tế Trong Slide & Code Mẫu Đã Tải
              </h2>
              <p className="mt-1 text-sm text-rose-900/80">
                Khi kiểm tra toàn bộ 51 file gốc từ kho tài liệu HaUI, chúng tôi phát hiện 5 lỗi nghiêm trọng trong slide và code sinh viên (gây lặp vô hạn, tràn mảng hoặc trừ điểm). Hãy đối chiếu bảng bên dưới trước khi ôn thi!
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {BUG_REPORTS.map((bug) => (
            <div
              key={bug.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  {bug.algorithm}
                </h3>
                <span className="rounded-md bg-rose-50 px-2.5 py-1 font-mono text-xs font-semibold text-rose-700">
                  {bug.file}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{bug.whyWrong}</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <CodeBlock
                  title="Code gốc có lỗi (KHÔNG CHÉP)"
                  code={bug.buggyCode}
                  compact
                />
                <CodeBlock
                  title="Bản đã sửa chuẩn (DÙNG ĐỂ THI)"
                  code={bug.fixedCode}
                  compact
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Exam Image Gallery */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Ảnh Đề Thi Thật Tại Phòng Máy HaUI (Lưu trực tiếp trên web)
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {examImages.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() =>
                setLightboxImg({ src: img.localImage!, title: img.name })
              }
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition hover:border-indigo-400 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={img.localImage}
                  alt={img.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <div className="text-sm font-bold text-slate-900">
                  {img.name}
                </div>
                <div className="mt-0.5 text-xs text-indigo-600">
                  Nhấn để phóng to toàn màn hình • {img.phase}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Complete 51-file Vault */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Kho 51 Tài Liệu Gốc (Tổng 5.7 MB)
            </h2>
            <p className="text-xs text-slate-500">
              Tất cả file đã tải về máy tại <code className="rounded bg-slate-100 px-1">d:\UDTT\TaiLieu</code> và gắn link tải trực tiếp từ nguồn gốc.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên file, bài thực hành..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FOLDERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                folder === f
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Tài liệu ({filtered.length}/51)</th>
                  <th className="px-4 py-3">Thư mục</th>
                  <th className="px-4 py-3">Giai đoạn</th>
                  <th className="px-4 py-3">Dung lượng</th>
                  <th className="px-4 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        {item.type === 'CPP' ? (
                          <FileCode2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        ) : item.type === 'JPG' ? (
                          <FileImage className="h-4 w-4 shrink-0 text-amber-600" />
                        ) : (
                          <FileText className="h-4 w-4 shrink-0 text-indigo-600" />
                        )}
                        <span className="font-medium text-slate-900">
                          {item.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {item.folder}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                        {item.phase}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">
                      {item.size}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        {item.localImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxImg({
                                src: item.localImage!,
                                title: item.name,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                          >
                            Xem ảnh
                          </button>
                        )}
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-600 hover:text-white"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Tải
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-2">
              <h3 className="text-sm font-bold text-slate-900">
                {lightboxImg.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="rounded-lg bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
