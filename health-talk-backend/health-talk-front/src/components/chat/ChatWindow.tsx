"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import ChatMessage from "./ChatMessage";
import TypingDots from "./TypingDots";

export type Message = { id: string; role: "user" | "assistant"; content: string };

interface ChatWindowProps {
  firstAssistant?: ReactNode; // Custom first assistant bubble (e.g., ResultBox)
  onSend: (prompt: string) => void;
  isLoading?: boolean;
  showInput?: boolean; // when false, do not render internal input (use StickyInput externally)
}

export default function ChatWindow({ firstAssistant, onSend, isLoading, showInput = false }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = () => {
    const v = input.trim();
    if (!v || isLoading) return;
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    setMessages((prev) => [...prev, { id, role: "user", content: v }]);
    onSend(v);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col">
      <div ref={containerRef} className="flex-1 overflow-y-auto space-y-4 pb-28">
        {firstAssistant && (
          <div className="flex justify-start">
            <div className="max-w-[90%] md:max-w-[80%] rounded-2xl rounded-bl-sm bg-black/60 p-0 text-white shadow-sm">
              {firstAssistant}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <ChatMessage key={m.id} role={m.role} content={m.content} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-black/60 px-4 py-3 text-white shadow-sm md:max-w-[80%]">
              <TypingDots />
            </div>
          </div>
        )}
      </div>
      {showInput && (
        <div className="flex-shrink-0 mt-4">
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/20 bg-black/80 px-4 py-3 shadow-2xl backdrop-blur">
            <div className="flex items-end gap-2">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Describe symptoms or ask a health question..."
                className="min-h-[44px] max-h-40 flex-1 resize-none bg-transparent text-white placeholder-zinc-400 outline-none"
              />
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="inline-flex h-10 items-center rounded-2xl bg-emerald-500 px-4 text-sm font-semibold text-emerald-950 shadow hover:bg-emerald-400 disabled:opacity-60"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


