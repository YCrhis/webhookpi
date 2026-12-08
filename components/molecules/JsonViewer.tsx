import { FileJson } from "lucide-react";
import { CopyButton } from "../atoms/CopyButton";

export function JsonViewer({
  data,
  emptyMessage,
}: {
  data: unknown;
  emptyMessage: string;
}) {
  const hasData = data !== null && data !== undefined;

  const formatted = hasData
    ? JSON.stringify(data, null, 2)
    : "";

  return (
    <div className="overflow-hidden rounded-xl border border-(--border) bg-[#0b090b]">
      <div className="flex items-center justify-between border-b border-(--border) px-4 py-3">
        <div className="flex items-center gap-2">
          <FileJson size={14} className="text-(--primary)" />
          <span className="text-xs font-semibold text-(--foreground)">
            JSON
          </span>
        </div>

        {hasData && <CopyButton value={formatted} />}
      </div>

      {hasData ? (
        <pre className="max-h-[600px] overflow-auto p-4 font-mono text-xs leading-6 text-(--success)">
          <code>{formatted}</code>
        </pre>
      ) : (
        <p className="p-8 text-center text-xs text-(--muted)">
          {emptyMessage}
        </p>
      )}
    </div>
  );
}