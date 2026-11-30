"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Webhook, ArrowRight, Sparkles } from "lucide-react";
import PixelPet from "@/components/molecules/AppPet";

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [endpointName, setEndpointName] = useState("");

  async function handleCreateEndpoint() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/project-endpoint", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "My first endpoint",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not create endpoint");
      }

      const endpointId = data.endpoint?._id ?? data._id;

      if (!endpointId) {
        throw new Error("Endpoint created, but its ID was not returned");
      }

      router.push(`/endpoints/${endpointId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Background pixel decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-[12%] top-[18%] h-2 w-2 bg-primary opacity-30" />
        <div className="absolute right-[15%] top-[24%] h-3 w-3 bg-primary opacity-20" />
        <div className="absolute left-[22%] bottom-[20%] h-2 w-2 bg-primary opacity-20" />
        <div className="absolute right-[20%] bottom-[18%] h-2 w-2 bg-primary opacity-30" />
      </div>

      {/* Main content */}
      <main className="relative flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-2xl text-center">
          {/* Mascot */}
          <div className="relative mx-auto mb-8 flex w-fit items-center justify-center">
            <div className="absolute h-48 w-48 rounded-full bg-primary-soft blur-3xl opacity-70" />

            <div className="relative animate-[float_3s_ease-in-out_infinite]">
              <PixelPet />
            </div>

            <div className="absolute -right-4 top-4 rotate-12 rounded-lg border-2 border-border-strong bg-surface-elevated p-2 text-primary shadow-[3px_3px_0_var(--primary)]">
              <Webhook size={20} />
            </div>
          </div>

          {/* Label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-bold text-muted">
              Your little webhook playground
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-6xl">
            Webhook
            <span className="text-primary"> Inspector</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
            Catch requests, explore their payloads, and see what happens behind
            the scenes.
            <br />
            Your tiny companion is ready to help!
          </p>
          
          {/* CTA */}
          <div className="mt-9 flex flex-col items-center gap-4">
            {!showCreateForm ? (
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(true);
                  setError("");
                }}
                className="group inline-flex min-h-14 items-center
        justify-center gap-3 rounded-xl
        border-2 border-(--primary)
        bg-(--primary) px-7
        text-sm font-black
        text-(--primary-foreground)
        shadow-[4px_4px_0_var(--primary-soft)]
        transition-all
        hover:-translate-y-0.5
        hover:bg-(--primary-hover)
        active:translate-y-0
        active:shadow-none"
              >
                <Webhook size={20} />
                Create my first endpoint
                <ArrowRight
                  size={18}
                  className="transition-transform
          group-hover:translate-x-1"
                />
              </button>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleCreateEndpoint();
                }}
                className="w-full max-w-md animate-in fade-in
        slide-in-from-bottom-2 duration-300"
              >
                <div
                  className="rounded-2xl border-2
        border-(--border-strong)
        bg-(--surface) p-5
        shadow-[4px_4px_0_var(--primary-soft)]"
                >
                  {/* Form header */}
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center
            justify-center rounded-xl
            border border-(--border)
            bg-(--primary-soft)
            text-(--primary)"
                    >
                      <Webhook size={20} />
                    </div>

                    <div className="text-left">
                      <h2
                        className="text-sm font-black
              text-(--foreground)"
                      >
                        Create your endpoint
                      </h2>

                      <p className="mt-1 text-xs text-(--muted)">
                        Give your little webhook a name!
                      </p>
                    </div>
                  </div>

                  {/* Name input */}
                  <label
                    htmlFor="endpointName"
                    className="mb-2 block text-left
            text-xs font-bold text-(--muted)"
                  >
                    Endpoint name
                  </label>

                  <input
                    id="endpointName"
                    type="text"
                    value={endpointName}
                    onChange={(event) => {
                      setEndpointName(event.target.value);
                      setError("");
                    }}
                    placeholder="e.g. My payment webhook"
                    maxLength={80}
                    autoFocus
                    required
                    disabled={loading}
                    className="h-12 w-full rounded-xl
            border-2 border-(--border)
            bg-(--background) px-4
            text-sm text-(--foreground)
            placeholder:text-(--muted-foreground)
            outline-none transition-colors
            focus:border-(--primary)
            disabled:opacity-60"
                  />

                  {error && (
                    <p
                      className="mt-2 text-left text-xs
            font-medium text-(--error)"
                    >
                      {error}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setShowCreateForm(false);
                        setEndpointName("");
                        setError("");
                      }}
                      className="h-11 flex-1 rounded-xl
              border-2 border-(--border)
              bg-(--surface-elevated)
              text-xs font-bold
              text-(--muted)
              transition-colors
              hover:border-(--border-strong)
              hover:text-(--foreground)
              disabled:opacity-60"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading || !endpointName.trim()}
                      className="h-11 flex-1 rounded-xl
              border-2 border-(--primary)
              bg-(--primary)
              text-xs font-black
              text-(--primary-foreground)
              shadow-[3px_3px_0_var(--primary-soft)]
              transition-all
              hover:bg-(--primary-hover)
              active:translate-y-0.5
              active:shadow-none
              disabled:cursor-not-allowed
              disabled:opacity-50"
                    >
                      {loading ? "Creating..." : "Create endpoint"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Helper card */}
          <div className="mx-auto mt-12 max-w-md rounded-2xl border-2 border-border bg-surface p-5 text-left">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-primary">
                <Webhook size={20} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-foreground">
                  How does it work?
                </h2>

                <p className="mt-2 text-xs leading-6 text-muted">
                  Create a unique URL, send a request from your app or service,
                  and watch your webhook come to life.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Made with a little bit of pixel magic
            <span className="ml-1 text-primary">♥</span>
          </p>
        </div>
      </main>
    </div>
  );
}
