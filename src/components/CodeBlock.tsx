import { useState } from 'react';
import { Check, Copy, AlertTriangle } from 'lucide-react';

interface CodeBlockProps {
  title?: string;
  description?: string;
  code: string;
  warning?: string;
  compact?: boolean;
}

export function CodeBlock({
  title,
  description,
  code,
  warning,
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm">
      {(title || description) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
          <div>
            {title && (
              <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-slate-400">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Chép C++</span>
              </>
            )}
          </button>
        </div>
      )}
      {!title && !description && (
        <div className="flex justify-end border-b border-slate-800 bg-slate-900/70 px-3 py-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs text-slate-300 hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Chép</span>
              </>
            )}
          </button>
        </div>
      )}

      {warning && (
        <div className="flex items-start gap-2 border-b border-amber-500/30 bg-amber-950/60 px-4 py-2 text-xs text-amber-200">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>{warning}</span>
        </div>
      )}

      <pre
        className={`overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-100 ${
          compact ? 'p-3' : 'p-4'
        }`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
