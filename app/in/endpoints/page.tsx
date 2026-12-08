"use client";

import EndpointRequests from "@/components/molecules/EndpointRequests";
import ProjectSidebar from "@/components/molecules/ProjectSidebar";
import RequestInspector from "@/components/molecules/RequestInspector";
import { GetCall } from "@/helpers/GetCall";
import { PostCall } from "@/helpers/PostCall";
import { ApiCallI, CallsEndpointListI } from "@/types/ApiCall";
import { ProjectI } from "@/types/Project";
import { useEffect, useState } from "react";

export default function EndpointPage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [projecs, setProjecs] = useState<ProjectI[]>([]);
  const [apiCalls, setApiCalls] = useState<CallsEndpointListI[]>([]);
  const [selectCall, setSelectCall] = useState<ApiCallI | null>(null);

  const loadProjects = async () => {
    const data = await GetCall({ url: "/endpoint", auth: true });
    setProjecs(data.data);
  };

  const loadApiCalls = async (project: string) => {
    const data = await GetCall({ url: "/weebhook/" + project });
    setApiCalls(data?.data);
  };

  const loadApiDetail = async (idProject: string, idWebHook: string) => {
    const data = await GetCall({ url: `/weebhook/detail/${idProject}/${idWebHook}` });
    setSelectCall(data.data[0]);
    console.log(data);
  };

  console.log(selectCall, ' selectCall')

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
      <EndpointRequests
        selectedProjectId={selectedProjectId}
        apiCalls={apiCalls}
        loadApiDetail={loadApiDetail}
      />

      {/* Right panel - Request inspector */}
      <main className="min-w-0 flex-1 rounded-2xl border-2 border-border bg-surface p-6">
        <div className="flex h-full min-h-100 flex-col items-center justify-center text-center">
          {selectCall !== null && (
            <RequestInspector request={selectCall} />
          )}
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
