"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Folder } from "lucide-react";
import { ProjectI } from "@/types/Project";
import { GenericList } from "@/types/Generic";

type ProjectSidebarProps = {
  projects: ProjectI[];
  selectedProjectId: string | null;
  loadApiCalls: (projectId: string) => void;
  setSelectedProjectId: (id: string) => void;
  setSelectedSecret: (secret: string) => void;
  setExtraSecrets: React.Dispatch<React.SetStateAction<GenericList[]>>;
};

export default function ProjectSidebar({
  projects,
  selectedProjectId,
  loadApiCalls,
  setSelectedProjectId,
  setSelectedSecret,
  setExtraSecrets,
}: ProjectSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const selectProject = ({
    endpointId,
    _id,
    webhookSecret,
    provider,
  }: {
    endpointId: string;
    _id: string;
    webhookSecret: string;
    provider: string;
  }) => {
    setExtraSecrets([]);
    setSelectedProjectId(_id);
    loadApiCalls(_id);
    setSelectedSecret(endpointId);
    if (provider === "custom") {
      setExtraSecrets([
        {
          name: "Webhook Secret",
          value: webhookSecret,
        },
      ]);
    }
  };

  console.log(projects, " p ");

  return (
    <aside
      className={`flex h-[calc(100vh-32px)] shrink-0 flex-col rounded-2xl border-2 border-border bg-surface transition-all duration-300
        ${isExpanded ? "w-55" : "w-17"}
      `}
    >
      {/* Header */}
      <div className="flex h-17 items-center justify-between border-b border-border px-3">
        {isExpanded && (
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-foreground">Projects</h2>
            <p className="text-[11px] text-muted">Select a workspace</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-label={isExpanded ? "Collapse projects" : "Expand projects"}
          title={isExpanded ? "Collapse projects" : "Expand projects"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-primary hover:bg-primary-soft hover:text-primary"
        >
          {isExpanded ? <ChevronLeft size={17} /> : <ChevronRight size={17} />}
        </button>
      </div>

      {/* Project list */}
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2">
        {projects.map((project) => {
          const isSelected = selectedProjectId === project._id;

          return (
            <button
              key={project.endpointId}
              type="button"
              onClick={() =>
                selectProject({
                  _id: project._id,
                  endpointId: project.endpointId,
                  webhookSecret: project.webhookSecret,
                  provider: project.provider,
                })
              }
              title={!isExpanded ? project.name : undefined}
              className={`group flex min-h-11 items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition-all
                ${
                  isSelected
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-transparent text-muted hover:border-border hover:bg-surface-hover hover:text-foreground"
                }
                ${isExpanded ? "w-full" : "justify-center"}
              `}
            >
              {/* Project icon */}
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold uppercase
                  ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-strong bg-surface-elevated text-foreground"
                  }
                `}
              >
                {project.name.charAt(0)}
              </span>

              {isExpanded && (
                <span className="min-w-0 flex-1 truncate text-xs font-semibold">
                  {project.name}
                </span>
              )}

              {isExpanded && isSelected && (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              )}
            </button>
          );
        })}

        {projects.length === 0 && isExpanded && (
          <p className="px-2 py-4 text-center text-xs text-muted">
            No projects yet
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-2">
        <div
          className={`
            flex items-center gap-2 rounded-lg bg-surface-elevated
            p-2 text-muted
            ${isExpanded ? "" : "justify-center"}
          `}
        >
          <Folder size={16} />
          {isExpanded && <span className="text-[11px]">Your workspaces</span>}
        </div>
      </div>
    </aside>
  );
}
