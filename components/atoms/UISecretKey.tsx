
"use client";

import { useState } from "react";
import { Eye, EyeOff, Copy, Check, KeyRound } from "lucide-react";

export type SecretItem = {
  name: string;
  value: string;
};

type UISecretKeyProps = {
  secret?: string;
  restHeaders?: SecretItem[];
  label?: string;
  className?: string;
};

export default function UISecretKey({
  secret,
  restHeaders = [],
  label = "Webhook secret",
  className = "",
}: UISecretKeyProps) {
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({});
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const toggleVisibility = (id: string) => {
    setVisibleItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyValue = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedItem(id);

      setTimeout(() => {
        setCopiedItem((current) => current === id ? null : current);
      }, 2000);
    } catch (error) {
      console.error("Could not copy value:", error);
    }
  };

  const renderSecretItem = (
    id: string,
    name: string,
    value: string,
    title?: string
  ) => {
    const isVisible = !!visibleItems[id];
    const isCopied = copiedItem === id;

    return (
      <div
        key={id}
        className="flex text-left items-center gap-3 rounded-xl border border-border bg-background p-3"
      >
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-xs font-semibold text-muted">
            {name}
          </p>

          <p className="break-all font-mono text-sm text-foreground">
            {isVisible ? value : "•".repeat(Math.min(value.length, 32))}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => toggleVisibility(id)}
            title={isVisible ? "Hide value" : "Show value"}
            className="rounded-lg p-2 text-muted transition hover:bg-surface-hover hover:text-foreground"
          >
            {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>

          <button
            type="button"
            onClick={() => copyValue(value, id)}
            title="Copy value"
            className="rounded-lg p-2 text-muted transition hover:bg-surface-hover hover:text-primary"
          >
            {isCopied ? (
              <Check size={16} className="text-success" />
            ) : (
              <Copy size={16} />
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      className={`rounded-2xl border-2 border-border w-full bg-surface p-5 ${className}`}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-primary-soft p-2.5 text-primary">
          <KeyRound size={19} />
        </div>

        <div>
          <h3 className="font-semibold text-foreground">
            {label}
          </h3>
          <p className="text-xs text-muted">
            Keep your credentials private and secure.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {secret !== undefined &&
          renderSecretItem("secret", "Secret key", secret)}

        {restHeaders.map((header, index) =>
          renderSecretItem(
            `header-${index}`,
            header.name,
            header.value
          )
        )}
      </div>

      <div className="mt-4 flex gap-2 rounded-xl border border-(--warning)/20 bg-warning-soft p-3">
        <span className="text-warning">⚠</span>
        <p className="text-xs leading-relaxed text-muted">
          These values may contain sensitive information. Keep them private
          and only share them with trusted services.
        </p>
      </div>
    </section>
  );
}
