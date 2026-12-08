import { Info } from "lucide-react";

export function DetailCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Info;
}) {
  return (
    <div className="rounded-xl border border-(--border) bg-(--surface-elevated) p-3">
      <div className="mb-2 flex items-center gap-2 text-(--muted)">
        <Icon size={14} />
        <span className="text-[11px]">{label}</span>
      </div>
      <p className="break-all text-sm font-semibold text-(--foreground)">
        {value}
      </p>
    </div>
  );
}