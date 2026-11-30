import AppSidebar from "@/components/molecules/AppSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-(--background) text-(--foreground)">
      <AppSidebar />

      <main className="min-h-screen pl-[76px]">
        {children}
      </main>
    </div>
  );
}