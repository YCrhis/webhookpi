'use client'

import EndpointRequests from "@/components/molecules/EndpointRequests";
import { GetCall } from "@/helpers/GetCall";
import { useEffect, useState } from "react";

export default function EndpointPage() {

  const [projecs, setProjecs] = useState([]);

  const loadProjects = async() => {
    const data = await GetCall({url: "/endpoint", auth: true})
    console.log(data)
  }

  useEffect(()=>{
    loadProjects();
  },[])

  return (
    <div className="flex min-h-screen gap-5 p-6">
      {/* Left panel */}
      <EndpointRequests />

      {/* Right panel - Request inspector */}
      <main className="min-w-0 flex-1 rounded-2xl
        border-2 border-(--border)
        bg-(--surface) p-6"
      >
        <div className="flex h-full min-h-[400px]
          flex-col items-center justify-center
          text-center"
        >
          <p className="text-lg font-black
            text-(--foreground)">
            Select a request
          </p>

          <p className="mt-2 text-sm text-(--muted)">
            Choose a request from the list to
            inspect its details.
          </p>
        </div>
      </main>
    </div>
  );
}
