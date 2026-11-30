
"use client";

import {
  ChevronRight,
  Webhook,
  Inbox,
} from "lucide-react";

type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "OPTIONS"
  | "HEAD";

type EndpointRequest = {
  id: string;
  method: HttpMethod;
  url: string;
  createdAt: string;
};

const dummyRequests: EndpointRequest[] = [
  {
    id: "1",
    method: "POST",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T15:42:00",
  },
  {
    id: "2",
    method: "GET",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T15:38:00",
  },
  {
    id: "3",
    method: "PUT",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T15:21:00",
  },
  {
    id: "4",
    method: "DELETE",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T14:54:00",
  },
  {
    id: "5",
    method: "PATCH",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T14:30:00",
  },
  {
    id: "6",
    method: "POST",
    url: "/api/webhook/orders",
    createdAt: "2026-11-30T13:15:00",
  },
  {
    id: "7",
    method: "GET",
    url: "/api/webhook/orders",
    createdAt: "2026-11-30T12:40:00",
  },
  {
    id: "8",
    method: "OPTIONS",
    url: "/api/webhook/payment",
    createdAt: "2026-11-30T11:20:00",
  },
];

const methodStyles: Record<HttpMethod, string> = {
  GET: "border-(--info) bg-(--info-soft) text-(--info)",
  POST: "border-(--success) bg-(--success-soft) text-(--success)",
  PUT: "border-(--warning) bg-(--warning-soft) text-(--warning)",
  PATCH: "border-(--primary) bg-(--primary-soft) text-(--primary)",
  DELETE: "border-(--error) bg-(--error-soft) text-(--error)",
  OPTIONS:
    "border-(--border-strong) bg-(--surface-hover) text-(--muted)",
  HEAD:
    "border-(--border-strong) bg-(--surface-hover) text-(--muted)",
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date)).replace(" at ", " · ");
}

type EndpointRequestsProps = {
  onSelectRequest?: (request: EndpointRequest) => void;
  selectedRequestId?: string;
};

export default function EndpointRequests({
  onSelectRequest,
  selectedRequestId,
}: EndpointRequestsProps) {
  return (
    <section className="flex w-full max-w-[340px] max-h-[calc(100vh-48px)]
  shrink-0 flex-col overflow-hidden rounded-2xl
  border-2 border-(--border) bg-(--surface)"
>
      {/* Header */}
      <div className="flex items-center justify-between
        gap-2 border-b-2 border-(--border) p-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center
            justify-center rounded-xl
            border border-(--border-strong)
            bg-(--primary-soft) text-(--primary)"
          >
            <Webhook size={19} />
          </div>

          <div>
            <h2 className="text-sm font-black
              text-(--foreground)">
              Incoming requests
            </h2>
            <p className="mt-1 text-xs text-(--muted)">
              Your webhook activity
            </p>
          </div>
        </div>

        <span className="rounded-lg border-2
          border-(--primary) bg-(--primary-soft)
          px-2.5 py-1.5 text-xs font-black
          text-(--primary)"
        >
          {dummyRequests.length}
        </span>
      </div>

      {/* Request list */}
      <div className="flex min-h-0 flex-1 flex-col gap-2
  overflow-y-auto p-3"
      >
        {dummyRequests.length > 0 ? (
          dummyRequests.map((request) => {
            const selected =
              selectedRequestId === request.id;

            return (
              <button
                key={request.id}
                type="button"
                onClick={() => onSelectRequest?.(request)}
                className={`group w-full rounded-xl
                  border-2 p-3 text-left
                  transition-all duration-150
                  ${
                    selected
                      ? "border-(--primary) bg-(--primary-soft) shadow-[3px_3px_0_var(--primary)]"
                      : "border-(--border) bg-(--surface-elevated) hover:border-(--border-strong) hover:bg-(--surface-hover)"
                  }`}
              >
                {/* Method + arrow */}
                <div className="flex items-center
                  justify-between"
                >
                  <span
                    className={`rounded-md border px-2
                      py-1 text-[10px] font-black
                      tracking-wider
                      ${methodStyles[request.method]}`}
                  >
                    {request.method}
                  </span>

                  <ChevronRight
                    size={16}
                    className="text-(--muted-foreground)
                      transition-transform
                      group-hover:translate-x-1
                      group-hover:text-(--primary)"
                  />
                </div>

                {/* URL */}
                <p className="mt-3 truncate text-xs
                  font-bold text-(--foreground)"
                  title={request.url}
                >
                  {request.url}
                </p>

                {/* Date */}
                <p className="mt-2 text-[11px]
                  text-(--muted)"
                >
                  {formatDate(request.createdAt)}
                </p>
              </button>
            );
          })
        ) : (
          <div className="flex flex-col items-center
            justify-center gap-3 py-12 text-center"
          >
            <div className="flex h-12 w-12 items-center
              justify-center rounded-xl
              bg-(--surface-elevated)
              text-(--muted)"
            >
              <Inbox size={24} />
            </div>

            <p className="text-sm font-bold
              text-(--foreground)">
              No requests yet!
            </p>

            <p className="max-w-[200px] text-xs
              leading-5 text-(--muted)">
              Waiting for your first webhook request.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
