"use client";

import { ChevronRight, Webhook, Inbox } from "lucide-react";
import EmptyProjectAlert from "./EmptyProjectAlert";
import { CallsEndpointListI, HttpMethod } from "@/types/ApiCall";

const methodStyles: Record<HttpMethod, string> = {
  GET: "border-(--info) bg-(--info-soft) text-(--info)",
  POST: "border-(--success) bg-(--success-soft) text-(--success)",
  PUT: "border-(--warning) bg-(--warning-soft) text-(--warning)",
  PATCH: "border-(--primary) bg-(--primary-soft) text-(--primary)",
  DELETE: "border-(--error) bg-(--error-soft) text-(--error)",
  OPTIONS: "border-(--border-strong) bg-(--surface-hover) text-(--muted)",
  HEAD: "border-(--border-strong) bg-(--surface-hover) text-(--muted)",
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date(date))
    .replace(" at ", " · ");
}

type EndpointRequestsProps = {
  selectedRequestId?: string;
  selectedProjectId?: string;
  apiCalls?: CallsEndpointListI[];
  loadApiDetail: (id:string, web:string)=> void;
};

export default function EndpointRequests({
  selectedRequestId,
  selectedProjectId,
  loadApiDetail,
  apiCalls = []
}: EndpointRequestsProps) {

  return (
    <section className="flex w-full max-w-85 max-h-[calc(100vh-48px)] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-border bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-border p-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center
            justify-center rounded-xl
            border border-border-strong
            bg-primary-soft text-primary"
          >
            <Webhook size={19} />
          </div>

          <div>
            <h2
              className="text-sm font-black
              text-foreground"
            >
              Incoming requests
            </h2>
            <p className="mt-1 text-xs text-muted">Your webhook activity</p>
          </div>
        </div>

        <span className="rounded-lg border-2 border-primary bg-primary-soft px-2.5 py-1.5 text-xs font-black text-primary">
          {apiCalls.length}
        </span>
      </div>
      {selectedProjectId === "" && <EmptyProjectAlert/>}
      {/* Request list */}
      {selectedProjectId !== "" && (
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
          {apiCalls.length > 0 ? (
            apiCalls.map((request) => {
              const selected = selectedRequestId === request._id;

              return (
                <button
                  key={request._id}
                  type="button"
                  onClick={() =>loadApiDetail(request?.idProjectEndpoint, request?._id)}
                  className={`group w-full rounded-xl border-2 p-3 text-left transition-all duration-150
                  ${
                    selected
                      ? "border-primary bg-primary-soft shadow-[3px_3px_0_var(--primary)]"
                      : "border-border bg-surface-elevated hover:border-border-strong hover:bg-surface-hover"
                  }`}
                >
                  {/* Method + arrow */}
                  <div
                    className="flex items-center
                  justify-between"
                  >
                    <span
                      className={`rounded-md border px-2 py-1 text-[10px] font-black tracking-wider
                      ${methodStyles[request.method]}`}
                    >
                      {request.method}
                    </span>

                    <ChevronRight
                      size={16}
                      className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                    />
                  </div>

                  {/* URL */}
                  <p
                    className="mt-3 truncate text-xs font-bold text-foreground"
                    title={request.path}
                  >
                    {request.path}
                  </p>

                  {/* Date */}
                  <p
                    className="mt-2 text-[11px]
                  text-muted"
                  >
                    {formatDate(request.createdAt)}
                  </p>
                </button>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-elevated text-muted">
                <Inbox size={24} />
              </div>

              <p className="text-sm font-bold text-foreground">
                No requests yet!
              </p>

              <p className="max-w-50 text-xs leading-5 text-muted">
                Waiting for your first webhook request.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
