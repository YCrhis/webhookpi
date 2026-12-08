
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Search,
  ShieldCheck,
  Activity,
  Code2,
  CheckCircle2,
  Webhook,
} from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Webhook Inspector - Test, Debug and Inspect Webhooks",
  description:
    "Simplify webhook development. Create custom webhook endpoints, receive HTTP requests, and inspect headers, payloads, and responses in real time.",

  keywords: [
    "webhook inspector",
    "webhook testing",
    "webhook debugging",
    "webhook listener",
    "HTTP request inspector",
    "API testing tool",
  ],

  openGraph: {
    title: "Webhook Inspector - Test and Debug Webhooks",
    description:
      "Create webhook endpoints and inspect incoming HTTP requests in real time. Simplify your API integration and debugging workflow.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const features = [
  {
    icon: Zap,
    title: "Create endpoints",
    description:
      "Generate unique webhook URLs in seconds and connect them to your favorite services.",
  },
  {
    icon: Search,
    title: "Inspect requests",
    description:
      "Explore HTTP methods, headers, query parameters, and request payloads.",
  },
  {
    icon: Activity,
    title: "Monitor activity",
    description:
      "Keep track of incoming webhook requests and review their delivery details.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    description:
      "Keep your endpoints and request data protected with authentication and validation.",
  },
];

const methods = [
  { method: "POST", path: "/api/webhook", time: "Just now", color: "text-green-400 bg-green-400/10" },
  { method: "GET", path: "/api/webhook", time: "2 min ago", color: "text-blue-400 bg-blue-400/10" },
  { method: "PUT", path: "/api/webhook", time: "5 min ago", color: "text-yellow-400 bg-yellow-400/10" },
  { method: "POST", path: "/api/webhook", time: "8 min ago", color: "text-green-400 bg-green-400/10" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b090b] text-[#f5f2f5]">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#f28b36]/[0.07] blur-[120px]" />
        <div className="absolute right-0 top-[35%] h-80 w-80 rounded-full bg-orange-500/[0.04] blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-[#2b252b]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f28b36]/30 bg-[#3a2417] text-[#f28b36]">
              <Webhook size={23} />
            </div>

            <span className="text-lg font-bold tracking-tight">
              Webhook<span className="text-[#f28b36]">Inspector</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#c5bec7] transition hover:bg-[#211c21] hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-[#f28b36] px-5 py-2.5 text-sm font-semibold text-[#0b090b] transition hover:bg-[#ff9d4d]"
            >
              Get started
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">

        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#f28b36]/25 bg-[#3a2417]/40 px-4 py-2 text-sm text-[#f28b36]">
            <Zap size={15} />
            Your webhook debugging companion
          </div>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Understand your
            <span className="block text-[#f28b36]">
              webhooks.
            </span>
            Every request.
            <span className="block text-[#969099]">
              Every detail.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#969099] sm:text-lg">
            Create custom webhook endpoints, receive HTTP requests,
            and inspect headers, payloads, and responses in one simple
            workspace. Debug integrations without the guesswork.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/register"
              className="group flex items-center gap-3 rounded-xl bg-[#f28b36] px-6 py-3.5 font-semibold text-[#0b090b] shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#ff9d4d]"
            >
              Create free account
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-[#3a323a] px-6 py-3.5 font-semibold text-[#f5f2f5] transition hover:border-[#f28b36]/50 hover:bg-[#211c21]"
            >
              Sign in
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm text-[#969099]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#f28b36]" />
              Real-time inspection
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#f28b36]" />
              Simple integration
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#f28b36]" />
              Developer friendly
            </div>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="relative">
          <div className="absolute inset-10 rounded-full bg-[#f28b36]/10 blur-[90px]" />

          <div className="relative overflow-hidden rounded-2xl border border-[#3a323a] bg-[#121013] shadow-2xl shadow-black/50">

            {/* Window header */}
            <div className="flex items-center justify-between border-b border-[#2b252b] px-5 py-4">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>

              <span className="text-xs text-[#969099]">
                Webhook Inspector
              </span>

              <div className="h-2 w-2 rounded-full bg-green-400" />
            </div>

            {/* Preview content */}
            <div className="p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#969099]">Endpoint</p>
                  <h3 className="mt-1 font-semibold">My first webhook</h3>
                </div>

                <span className="rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs text-green-400">
                  Active
                </span>
              </div>

              <div className="mb-5 rounded-xl border border-[#2b252b] bg-[#0b090b] p-3">
                <div className="flex items-center justify-between gap-2">
                  <code className="truncate text-xs text-[#c5bec7]">
                    https://api.example.com/webhook/abc123
                  </code>
                  <Code2 size={16} className="shrink-0 text-[#f28b36]" />
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold">Recent requests</span>
                <span className="text-xs text-[#969099]">4 requests</span>
              </div>

              <div className="space-y-2">
                {methods.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#2b252b] bg-[#1b171b] p-3 transition hover:border-[#f28b36]/30"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className={`rounded-md px-2 py-1 text-[10px] font-bold ${item.color}`}>
                        {item.method}
                      </span>
                      <span className="truncate text-xs text-[#c5bec7]">
                        {item.path}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[10px] text-[#969099]">
                        {item.time}
                      </span>
                      <CheckCircle2 size={14} className="text-green-400" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Payload preview */}
              <div className="mt-6 overflow-hidden rounded-xl border border-[#2b252b] bg-[#0b090b]">
                <div className="flex items-center gap-5 border-b border-[#2b252b] px-4 py-3 text-xs">
                  <span className="text-[#f28b36]">Payload</span>
                  <span className="text-[#969099]">Headers</span>
                  <span className="text-[#969099]">Response</span>
                </div>

                <pre className="overflow-x-auto p-4 text-xs leading-6">
                  <code>
                    <span className="text-[#969099]">{"{"}</span>{"\n"}
                    {"  "}<span className="text-[#f28b36]">"event"</span>
                    <span className="text-[#969099]">: </span>
                    <span className="text-green-400">"user.created"</span>
                    <span className="text-[#969099]">,</span>{"\n"}
                    {"  "}<span className="text-[#f28b36]">"userId"</span>
                    <span className="text-[#969099]">: </span>
                    <span className="text-green-400">"12345"</span>
                    {"\n"}
                    <span className="text-[#969099]">{"}"}</span>
                  </code>
                </pre>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
                <CheckCircle2 size={15} />
                Request received successfully · 200 OK
              </div>
            </div>
          </div>

          {/* Floating notification */}
          <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-[#3a323a] bg-[#1b171b] p-4 shadow-xl sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3a2417] text-[#f28b36]">
              <Activity size={19} />
            </div>
            <div>
              <p className="text-sm font-semibold">Request captured!</p>
              <p className="text-xs text-[#969099]">Your endpoint is listening</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 border-t border-[#2b252b] bg-[#121013]/50 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold text-[#f28b36]">
              BUILT FOR DEVELOPERS
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to
              <span className="text-[#f28b36]"> inspect webhooks.</span>
            </h2>

            <p className="mt-4 leading-7 text-[#969099]">
              Spend less time debugging integrations and more time
              building great applications.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-[#2b252b] bg-[#121013] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#f28b36]/40 hover:bg-[#1b171b]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#f28b36]/20 bg-[#3a2417] text-[#f28b36] transition group-hover:bg-[#f28b36] group-hover:text-[#0b090b]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mb-3 font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-[#969099]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold text-[#f28b36]">
              SIMPLE WORKFLOW
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              From endpoint creation
              <span className="text-[#f28b36]"> to request inspection.</span>
            </h2>

            <p className="mt-5 leading-7 text-[#969099]">
              Get your webhook URL, connect your application or service,
              and start inspecting incoming requests from a single place.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                number: "01",
                title: "Create your endpoint",
                description: "Generate a unique URL for your webhook integration.",
              },
              {
                number: "02",
                title: "Send a request",
                description: "Connect GitHub, Stripe, or your own application.",
              },
              {
                number: "03",
                title: "Inspect the details",
                description: "Review the method, headers, payload, and response.",
              },
            ].map((step) => (
              <div key={step.number} className="flex gap-5 rounded-xl border border-[#2b252b] bg-[#121013] p-5">
                <span className="font-mono text-lg font-bold text-[#f28b36]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#969099]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pet / CTA */}
      <section className="relative z-10 px-6 pb-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl border border-[#f28b36]/20 bg-gradient-to-br from-[#211810] via-[#171216] to-[#121013] p-8 sm:p-12 lg:flex-row">

          <div className="flex flex-col items-center gap-5 sm:flex-row">
            {/* Temporary pet mascot */}
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-3xl border border-[#f28b36]/20 bg-[#0b090b]/60 text-7xl shadow-inner shadow-orange-500/10">
              🐶
            </div>

            <div className="text-center sm:text-left">
              <span className="text-sm font-semibold text-[#f28b36]">
                YOUR NEW DEBUGGING COMPANION
              </span>

              <h2 className="mt-2 text-3xl font-bold">
                Ready to get started?
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#969099]">
                Give your webhooks a place to call home.
                Create your account and start inspecting requests today.
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#f28b36] px-6 py-3.5 font-semibold text-[#0b090b] transition hover:bg-[#ff9d4d]"
            >
              Register now
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/login"
              className="flex items-center justify-center rounded-xl border border-[#3a323a] px-6 py-3.5 font-semibold transition hover:border-[#f28b36]/50 hover:bg-[#211c21]"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2b252b] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-[#969099] sm:flex-row">
          <Link href="/" className="flex items-center gap-2 font-semibold text-[#f5f2f5]">
            <Webhook size={19} className="text-[#f28b36]" />
            Webhook Inspector
          </Link>

          <p>
            Built for developers. Made for better debugging.
          </p>

          <div className="flex gap-5">
            <Link href="/login" className="transition hover:text-[#f28b36]">
              Login
            </Link>
            <Link href="/register" className="transition hover:text-[#f28b36]">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
