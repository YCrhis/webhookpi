import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "../atoms/CopyButton";

const isSensitiveHeader = (key: string) =>
  /authorization|token|secret|signature|cookie|api-key|api_key/i.test(key);

export function HeadersTab({ headers }: { headers: Record<string, string> }) {
  const [showSensitive, setShowSensitive] = useState(false);
  const entries = Object.entries(headers ?? {});

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-bold text-(--foreground)">
            Request headers
          </h3>
          <p className="mt-1 text-[11px] text-(--muted)">
            {entries.length} headers received
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSensitive((prev) => !prev)}
          className="flex items-center gap-2 rounded-lg border border-(--border) bg-(--surface-elevated) px-3 py-2 text-[11px] text-(--muted) transition hover:border-(--primary) hover:text-(--primary)"
        >
          {showSensitive ? <EyeOff size={14} /> : <Eye size={14} />}
          {showSensitive ? "Hide sensitive values" : "Reveal sensitive values"}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-(--border)">
        {entries.map(([key, value], index) => {
          const sensitive = isSensitiveHeader(key);
          const hidden = sensitive && !showSensitive;

          return (
            <div
              key={key}
              className={`flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between ${
                index !== entries.length - 1 ? "border-b border-(--border)" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="break-all text-xs font-semibold text-(--primary)">
                    {key}
                  </span>
                  {sensitive && (
                    <Lock size={11} className="shrink-0 text-(--warning)" />
                  )}
                </div>

                <p className="break-all font-mono text-[11px] text-(--muted)">
                  {hidden ? "••••••••••••••••••••" : value}
                </p>
              </div>

              {!hidden && <CopyButton value={value} />}
            </div>
          );
        })}

        {entries.length === 0 && (
          <p className="p-6 text-center text-xs text-(--muted)">
            No headers available
          </p>
        )}
      </div>
    </div>
  );
}