"use client";

import UISecretKey from "@/components/atoms/UISecretKey";
import EndpointRequests from "@/components/molecules/EndpointRequests";
import ProjectSidebar from "@/components/molecules/ProjectSidebar";
import RequestInspector from "@/components/molecules/RequestInspector";
import { GetCall } from "@/helpers/GetCall";
import { ApiCallI, CallsEndpointListI } from "@/types/ApiCall";
import { GenericList } from "@/types/Generic";
import { ProjectI } from "@/types/Project";
import { useEffect, useState } from "react";

export default function EndpointPage() {

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [projecs, setProjecs] = useState<ProjectI[]>([]);
  const [apiCalls, setApiCalls] = useState<CallsEndpointListI[]>([]);
  const [selectCall, setSelectCall] = useState<ApiCallI | null>(null);
  const [selectedSecret, setSelectedSecret] = useState("")
  const [extraSecrets, setExtraSecrets] = useState<GenericList[]>([]);

  const loadProjects = async () => {
    const data = await GetCall({ url: "/endpoint", auth: true });
    setProjecs(data.data);
  };

  const loadApiCalls = async (project: string) => {
    const data = await GetCall({ url: "/weebhook/" + project });
    setApiCalls(data?.data);
    setSelectCall(null);
  };

  const loadApiDetail = async (idProject: string, idWebHook: string) => {
    const data = await GetCall({
      url: `/weebhook/detail/${idProject}/${idWebHook}`,
    });
    setSelectCall(data.data[0]);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div className="flex min-h-screen gap-5 p-6">
      <ProjectSidebar
        projects={projecs}
        selectedProjectId={selectedProjectId}
        loadApiCalls={loadApiCalls}
        setSelectedSecret={setSelectedSecret}
        setSelectedProjectId={setSelectedProjectId}
        setExtraSecrets={setExtraSecrets}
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
          {selectedSecret !== "" ? (
            <UISecretKey secret={selectedSecret} restHeaders={extraSecrets}/>
          ) : (
            <>
              <p className="text-lg font-black text-foreground">
                Select a request
              </p>

              <p className="mt-2 text-sm text-muted">
                Choose a request from the list to inspect its details.
              </p>
            </>
          )}
          {selectCall !== null && <RequestInspector request={selectCall} />}
        </div>
      </main>
    </div>
  );
}
