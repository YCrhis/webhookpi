
"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  ShieldAlert,
} from "lucide-react";

type UISecretKeyProps = {
  secret: string;
  label?: string;
  className?: string;
};

export default function UISecretKey({
  secret,
  label = "Your secret key",
  className = "",
}: UISecretKeyProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`w-full text-left rounded-2xl border border-border bg-surface p-4 ${className}`}
    >
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary bg-primary-soft">
          <KeyRound size={18} className="text-primary" />
        </div>

        <div>
          <h3 className="text-sm font-bold text-foreground">
            {label}
          </h3>
          <p className="text-[11px] text-muted">
            Your private webhook authentication key
          </p>
        </div>
      </div>

      {/* Secret value */}
      <div className="flex min-w-0 items-center gap-2 rounded-xl border border-border-strong bg-background p-2">
        <code className="min-w-0 flex-1 truncate px-2 font-mono text-xs text-foreground">
          {isVisible ? secret : "•".repeat(Math.min(secret.length, 32))}
        </code>

        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          title={isVisible ? "Hide secret key" : "Show secret key"}
          aria-label={isVisible ? "Hide secret key" : "Show secret key"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-surface-hover hover:text-primary"
        >
          {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!secret}
          title="Copy secret key"
          className={`
            flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-3
            text-xs font-semibold transition
            ${
              copied
                ? "bg-success-soft text-success"
                : "bg-primary text-primary-foreground hover:bg-primary-hover"
            }
            disabled:cursor-not-allowed disabled:opacity-50
          `}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {/* Security message */}
      <div className="mt-4 flex gap-3 rounded-xl border border-warning bg-warning-soft p-3">
        <ShieldAlert
          size={17}
          className="mt-0.5 shrink-0 text-warning"
        />

        <div>
          <p className="text-xs font-bold text-warning">
            This is your secret key
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-muted">
            Keep this key private and never share it with anyone.
            It is used to verify the authenticity of incoming webhook
            requests. Anyone with access to this key may be able to
            impersonate your webhook sender.
          </p>
        </div>
      </div>
    </div>
  );
}
