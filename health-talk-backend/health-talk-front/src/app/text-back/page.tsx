"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ResultBox, { type HealthResponse } from "@/components/textback/ResultBox";
import ChatResultBox from "@/components/textback/ChatResultBox";
import SingleChatResultBox from "@/components/textback/SingleChatResultBox";
import type { AiResult } from "@/components/result/result-card";
import { Loader2 } from "lucide-react";
import Sidebar from "@/components/sidebar/Sidebar";
import { saveCheck } from "@/components/sidebar/storage";
import { useRouter } from "next/navigation";
import ChatWindow from "@/components/chat/ChatWindow";
import StickyInput from "@/components/chat/StickyInput";

function mapAiToHealthResponse(ai: AiResult): HealthResponse {
  return {
    title: ai.title,
    summary: ai.summary,
    details: ai.sections.map((s) => ({ heading: s.heading, content: s.items.join("\n") })),
    icon: "heart",
    colorTheme: "green",
  };
}

export default function TextBackPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<HealthResponse | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") ?? "";
  const router = useRouter();

  useEffect(() => {
    let ignore = false;
    const run = async () => {
      if (!prompt) {
        setError("No prompt provided.");
        return;
      }
      console.log('Starting API call for prompt:', prompt);
      setLoading(true);
      setError(null);
      setResponse(null);
      try {
        const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
        const res = await fetch(`${backendBase}/api/chatbot/test`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
        });
        const data = await res.json();
        console.log('Backend response:', data);
        
        if (!res.ok) {
          console.error('Backend error:', data);
          throw new Error(data?.message || data?.error || "Failed to generate");
        }
        
        // Your backend returns: { success: true, response: "text from Gemini + sources" }
        if (data.success && data.response) {
          console.log('Received Gemini response:', data.response);
          
          // Create a simple HealthResponse structure
          const healthResponse: HealthResponse = {
            title: `Mental Health Analysis: ${prompt}`,
            summary: data.response, // This now includes sources and disclaimer from backend
            details: [],
            icon: "heart" as const,
            colorTheme: "green" as const
          };
          
          if (!ignore) {
            setResponse(healthResponse);
            saveCheck(prompt);
          }
        } else {
          console.error('Invalid response structure:', data);
          throw new Error("Invalid response from backend");
        }
      } catch (e: any) {
        if (!ignore) setError(e?.message || "Network error");
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    run();
    return () => {
      ignore = true;
    };
  }, [prompt]); // Only run when prompt changes

  const handleSelectPrompt = (p: string) => {
    const url = `/text-back?prompt=${encodeURIComponent(p)}`;
    router.push(url);
  };

  const handleNewCheck = () => {
    router.push("/");
  };

  return (
    <div className="min-h-dvh w-full bg-black text-white">
      <div className="flex w-full">
        <Sidebar
          open={sidebarOpen}
          onToggle={() => setSidebarOpen((v) => !v)}
          onSelectPrompt={handleSelectPrompt}
          onNewCheck={handleNewCheck}
        />

        <main className="flex-1 md:ml-64 h-screen flex flex-col">
          <div className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto pt-12 px-4">
            {loading && (
              <div className="rounded-lg border border-white/10 bg-black/60 p-5 text-left text-white">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Generating…</span>
                </div>
              </div>
            )}
            {!loading && error && (
              <div className="text-sm text-red-400">{error}</div>
            )}
            <div className="rounded-xl bg-black p-4 text-white shadow">
              <ChatWindow
                firstAssistant={response ? (
                  <SingleChatResultBox response={response} isVisible={!!response} />
                ) : null}
                isLoading={loading}
                showInput={false}
                onSend={(msg) => {
                  const url = `/text-back?prompt=${encodeURIComponent(msg)}`;
                  router.push(url);
                }}
              />
            </div>
          </div>
          <StickyInput
            onSubmit={(msg) => {
              const url = `/text-back?prompt=${encodeURIComponent(msg)}`;
              router.push(url);
            }}
            disabled={loading}
            theme="dark"
          />
        </main>
      </div>
    </div>
  );
}


