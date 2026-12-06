
import { FolderOpen, MousePointerClick } from "lucide-react";

export default function EmptyProjectAlert() {
  return (
    <div className="flex h-full min-h-70 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border-strong bg-surface px-5 py-8 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary bg-primary-soft">
        <FolderOpen size={25} className="text-primary" />
      </div>

      <h3 className="text-sm font-bold text-foreground">
        No project selected
      </h3>

      <p className="mt-2 max-w-55 text-xs leading-relaxed text-muted">
        Select a project from the sidebar to see its incoming webhook requests.
      </p>

      <div className="mt-5 flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-3 py-2">
        <MousePointerClick size={14} className="text-primary" />
        <span className="text-[11px] text-muted">
          Choose a project to get started
        </span>
      </div>
    </div>
  );
}
