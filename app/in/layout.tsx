
"use client";

import AppSidebar from "@/components/molecules/AppSidebar";
import EndpointRequests from "@/components/molecules/EndpointRequests";
import ProjectSidebar from "@/components/molecules/ProjectSidebar";
import { ProjectI } from "@/types/Project";
import { useState } from "react";

const projects: ProjectI[] = [
  { _id: "project-1", name: "Payment API" },
  { _id: "project-2", name: "Orders API" },
  { _id: "project-3", name: "Users API" },
];

export default function DashboardPage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    projects[0]?._id ?? null
  );

  return (
    <main className="flex h-screen gap-4 overflow-hidden p-4 pl-[76px]">
      <AppSidebar/>
      {/* Project selector */}
      <ProjectSidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
      />

      {/* Requests for selected project */}
      <EndpointRequests
        key={selectedProjectId}
      />

      {/* Request inspector */}
      <section className="flex min-w-0 flex-1 items-center justify-center rounded-2xl border-2 border-(--border) bg-(--surface)">
        <div className="text-center">
          <h2 className="text-sm font-bold text-(--foreground)">
            Select a request
          </h2>
          <p className="mt-2 text-xs text-(--muted)">
            Choose a request from the list to inspect its details.
          </p>
        </div>
      </section>
    </main>
  );
}
