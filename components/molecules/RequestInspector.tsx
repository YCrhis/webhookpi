
"use client";

import { useState } from "react";
import {
  FileJson,
  Hash,
  Info,
  Server,
} from "lucide-react";
import { ApiCallI } from "@/types/ApiCall";
import { JsonViewer } from "./JsonViewer";
import { HeadersTab } from "./HeadersTab";
import { OverviewTab } from "./OverviewTab";
import { formatDate } from "@/helpers/formatDate";
import UISecretKey from "../atoms/UISecretKey";

type RequestInspectorProps = {
  request: ApiCallI | null;
};

type InspectorTab = "overview" | "headers" | "body" | "raw";

const tabs: { id: InspectorTab; label: string; icon: typeof Info }[] = [
  { id: "overview", label: "Overview", icon: Info },
  { id: "headers", label: "Headers", icon: Server },
  { id: "body", label: "Body", icon: FileJson },
  { id: "raw", label: "Raw", icon: Hash },
];


const getMethodStyle = (method: string) => {
  const styles: Record<string, string> = {
    GET: "text-(--info) bg-(--info-soft) border-(--info)",
    POST: "text-(--success) bg-(--success-soft) border-(--success)",
    PUT: "text-(--warning) bg-(--warning-soft) border-(--warning)",
    PATCH: "text-(--primary) bg-(--primary-soft) border-(--primary)",
    DELETE: "text-(--error) bg-(--error-soft) border-(--error)",
  };

  return styles[method.toUpperCase()] ??
    "text-(--muted) bg-(--surface-elevated) border-(--border-strong)";
};


export default function RequestInspector({
  request,
}: RequestInspectorProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>("overview");

  if (!request) {
    return (
      <section className="flex min-w-0 flex-1 items-center justify-center rounded-2xl border-2 border-border bg-surface">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-border-strong bg-surface-elevated">
            <FileJson size={25} className="text-muted" />
          </div>
          <h2 className="text-sm font-bold text-foreground">
            Select a request
          </h2>
          <p className="mt-2 text-xs text-muted">
            Choose a request from the list to inspect its details.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
      {/* Inspector header */}
      <header className="shrink-0 border-b border-border p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                Request inspector
              </span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span className="text-[11px] text-muted">
                {formatDate(request.createdAt)}
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`shrink-0 rounded-md border px-2 py-1 text-[11px] font-bold ${getMethodStyle(request.method)}`}
              >
                {request.method}
              </span>

              <h2 className="truncate font-mono text-sm font-semibold text-foreground">
                {request.path}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-3 py-2">
            <span
              className={`h-2 w-2 rounded-full ${
                request.responseStatus >= 200 && request.responseStatus < 400
                  ? "bg-success"
                  : "bg-error"
              }`}
            />
            <span className="text-xs font-bold text-foreground">
              {request.responseStatus}
            </span>
            <span className="text-[10px] text-muted">
              {request.responseTime} ms
            </span>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-border px-3 pt-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition ${
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <Icon size={14} />
              {tab.label}
              {tab.id === "headers" && (
                <span className="rounded bg-surface-elevated px-1.5 py-0.5 text-[10px]">
                  {Object.keys(request.headers ?? {}).length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Tab content */}
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
        {activeTab === "overview" && (
          <OverviewTab request={request} />
        )}

        {activeTab === "headers" && (
          <HeadersTab headers={request.headers ?? {}} />
        )}

        {activeTab === "body" && (
          <JsonViewer
            data={request.body}
            emptyMessage="This request doesn't contain a body."
          />
        )}

        {activeTab === "raw" && (
          <JsonViewer
            data={request}
            emptyMessage="No request data available."
          />
        )}
      </div>
    </section>
  );
}
