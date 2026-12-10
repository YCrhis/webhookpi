"use client";

import AppSidebar from "@/components/molecules/AppSidebar";
import { useUserStore } from "@/providers/UserProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const { _id, isHydrated } = useUserStore((state) => state);

  useEffect(() => {
    if (!isHydrated) return;

    if (!_id) {
      router.replace("/login");
    }
  }, [_id, isHydrated, router]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppSidebar />

      <main className="min-h-screen pl-19">{children}</main>
    </div>
  );
}
