import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy"
      className="rounded-md p-1.5 text-(--muted) transition hover:bg-(--surface-hover) hover:text-(--primary)"
    >
      {copied ? (
        <Check size={14} className="text-(--success)" />
      ) : (
        <Copy size={14} />
      )}
    </button>
  );
}