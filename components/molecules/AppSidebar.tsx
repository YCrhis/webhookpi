
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Webhook,
  History,
  Settings,
  PanelLeftOpen,
  PanelLeftClose,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    label: "Home",
    href: "/in/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My endpoints",
    href: "/in/endpoints",
    icon: Webhook,
  },
  {
    label: "Request history",
    href: "/in/history",
    icon: History,
  },
  {
    label: "Settings",
    href: "/in/settings",
    icon: Settings,
  },
];

function PixelMascot() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="1" width="8" height="2" fill="var(--primary)" />
      <rect x="2" y="3" width="12" height="2" fill="var(--primary)" />
      <rect x="1" y="5" width="14" height="7" fill="var(--primary)" />
      <rect x="3" y="12" width="10" height="2" fill="var(--primary)" />
      <rect x="5" y="14" width="2" height="1" fill="var(--primary)" />
      <rect x="9" y="14" width="2" height="1" fill="var(--primary)" />

      <rect x="4" y="6" width="2" height="2" fill="var(--primary-foreground)" />
      <rect x="10" y="6" width="2" height="2" fill="var(--primary-foreground)" />
      <rect x="7" y="9" width="2" height="1" fill="var(--primary-foreground)" />
    </svg>
  );
}

export default function AppSidebar() {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Backdrop for mobile */}
      {expanded && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r-2 border-border bg-surface shadow-[4px_0_0_var(--background)] transition-[width] duration-300 ease-in-out
          ${expanded ? "w-64" : "w-19"}
          ${expanded ? "max-md:w-64" : "max-md:w-19"}`}
      >
        {/* Brand */}
        <div
          className={`flex h-19 shrink-0 items-center
            border-b-2 border-border
            ${expanded ? "justify-between px-4" : "justify-center"}`}
        >
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
            aria-label="Webhook Inspector home"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-primary bg-primary-soft shadow-[3px_3px_0_var(--primary)]"
            >
              <PixelMascot />
            </div>

            {expanded && (
              <div className="min-w-0">
                <p className="whitespace-nowrap text-sm font-black tracking-tight text-foreground">
                  Webhook
                </p>
                <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                  Inspector
                </p>
              </div>
            )}
          </Link>

          {expanded && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse navigation"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface-hover hover:text-primary"
            >
              <PanelLeftClose size={18} />
            </button>
          )}
        </div>

        {/* Expand button */}
        {!expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand navigation"
            title="Expand navigation"
            className="mx-auto mt-4 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors hover:border-primary hover:bg-primary-soft hover:text-primary"
          >
            <PanelLeftOpen size={18} />
          </button>
        )}

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-2 p-3 pt-5">
          {expanded && (
            <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
              Navigation
            </p>
          )}

          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={!expanded ? item.label : undefined}
                className={`group relative flex h-12 shrink-0
                  items-center gap-3 rounded-xl
                  border-2 transition-all duration-150
                  ${
                    expanded
                      ? "px-3"
                      : "justify-center"
                  }
                  ${
                    active
                      ? "border-primary bg-primary-soft text-primary shadow-[3px_3px_0_var(--primary)]"
                      : "border-transparent text-muted hover:border-border-strong hover:bg-surface-hover hover:text-foreground"
                  }`}
              >
                <Icon
                  size={20}
                  strokeWidth={2.5}
                  className="shrink-0"
                />

                {expanded && (
                  <>
                    <span className="flex-1 whitespace-nowrap
                      text-sm font-bold">
                      {item.label}
                    </span>

                    {active && (
                      <ChevronRight
                        size={16}
                        className="shrink-0"
                      />
                    )}
                  </>
                )}

                {!expanded && (
                  <span className="pointer-events-none absolute left-17 z-50 hidden whitespace-nowrap rounded-lg border-2 border-border-strong bg-surface-elevated px-3 py-2 text-xs font-bold text-foreground shadow-[3px_3px_0_var(--primary)] group-hover:block"
                  >
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Cute pixel footer */}
        <div className="border-t-2 border-border p-3">
          <div
            className={`flex items-center gap-3 rounded-xl border border-border bg-surface-elevated p-2
              ${expanded ? "" : "justify-center"}`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft"
            >
              <span className="text-lg">👾</span>
            </div>

            {expanded && (
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-foreground">
                  Happy debugging!
                </p>
                <p className="text-[10px] text-muted">
                  Catch every request
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
