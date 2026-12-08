import { ApiCallI } from "@/types/ApiCall";
import { DetailCard } from "../atoms/DetailCard";
import { Activity, Calendar, Clock, FileJson, Globe, Hash } from "lucide-react";
import { formatDate } from "@/helpers/formatDate";
import { CopyButton } from "../atoms/CopyButton";

export function OverviewTab({ request }: { request: ApiCallI }) {
  const successful = request.responseStatus >= 200 && request.responseStatus < 400;

  return (
    <div className="space-y-5">
      {/* Response summary */}
      <section>
        <h3 className="mb-3 text-xs font-bold text-foreground">
          Response information
        </h3>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-elevated p-3">
            <p className="mb-2 text-[11px] text-muted">HTTP status</p>
            <span
              className={`inline-flex items-center gap-2 rounded-md border px-2 py-1 text-xs font-bold ${
                successful
                  ? "border-success bg-success-soft text-success"
                  : "border-error bg-error-soft text-error"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {request.responseStatus}
              {successful ? " Success" : " Error"}
            </span>
          </div>

          <DetailCard
            label="Response time"
            value={`${request.responseTime} ms`}
            icon={Clock}
          />

          <DetailCard
            label="Content type"
            value={request.contentType || "Unknown"}
            icon={FileJson}
          />
        </div>
      </section>

      {/* Request information */}
      <section>
        <h3 className="mb-3 text-xs font-bold text-foreground">
          Request information
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailCard
            label="Received at"
            value={formatDate(request.createdAt)}
            icon={Calendar}
          />

          <DetailCard
            label="Request method"
            value={request.method}
            icon={Activity}
          />

          <DetailCard
            label="Request path"
            value={request.path}
            icon={Globe}
          />

          <DetailCard
            label="Request ID"
            value={request._id}
            icon={Hash}
          />
        </div>
      </section>

      {/* Related IDs */}
      <section>
        <h3 className="mb-3 text-xs font-bold text-foreground">
          Related information
        </h3>

        <div className="space-y-2">
          {[
            { label: "Project endpoint ID", value: request.idProjectEndpoint },
            { label: "User ID", value: request.idUser },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface-elevated p-3"
            >
              <div className="min-w-0">
                <p className="mb-1 text-[10px] text-muted">
                  {item.label}
                </p>
                <p className="break-all font-mono text-xs text-foreground">
                  {item.value}
                </p>
              </div>
              <CopyButton value={item.value} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}