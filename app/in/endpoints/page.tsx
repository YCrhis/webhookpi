import EndpointRequests from "@/components/molecules/EndpointRequests";

export default function EndpointPage() {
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
