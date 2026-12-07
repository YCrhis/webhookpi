"use client";

import EndpointRequests from "@/components/molecules/EndpointRequests";
import ProjectSidebar from "@/components/molecules/ProjectSidebar";
import { GetCall } from "@/helpers/GetCall";
import { PostCall } from "@/helpers/PostCall";
import { CallsEndpointListI } from "@/types/ApiCall";
import { ProjectI } from "@/types/Project";
import { useEffect, useState } from "react";


export default function EndpointPage() {

  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [projecs, setProjecs] = useState<ProjectI[]>([]);
  const [apiCalls, setApiCalls] = useState<CallsEndpointListI[]>([]);

  const loadProjects = async () => {
    const data = await GetCall({ url: "/endpoint", auth: true });
    setProjecs(data.data)
  };

  const loadApiCalls = async(project: string) => {
    const data = await GetCall({ url: "/weebhook/" + project});
    setApiCalls(data?.data)
  }

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div className="flex min-h-screen gap-5 p-6">
      <ProjectSidebar
        projects={projecs}
        selectedProjectId={selectedProjectId}
        loadApiCalls={loadApiCalls}
        setSelectedProjectId={setSelectedProjectId}
      />
      {/* Left panel */}
      <EndpointRequests selectedProjectId={selectedProjectId} apiCalls={apiCalls}/>

      {/* Right panel - Request inspector */}
      <main
        className="min-w-0 flex-1 rounded-2xl border-2 border-border bg-surface p-6"
      >
        <div
          className="flex h-full min-h-100 flex-col items-center justify-center text-center"
        >
          <p
            className="text-lg font-black
            text-foreground"
          >
            Select a request
          </p>

          <p className="mt-2 text-sm text-muted">
            Choose a request from the list to inspect its details.
          </p>
        </div>
      </main>
    </div>
  );
}
