"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ChatMessage from "@/components/chat/ChatMessage";
import TypingDots from "@/components/chat/TypingDots";
import StickyInput from "@/components/chat/StickyInput";
import { motion } from "framer-motion";
import { Heart, Activity, AlertTriangle, Lightbulb, PanelsTopLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MarkdownMessage from "@/components/chat/MarkdownMessage";

type Role = "user" | "assistant";

export interface ResultSection {
  title: string;
  items: string[];
  type?: "symptoms" | "causes" | "recommendations" | "general";
}

export interface ChatLikeResultData {
  query: string;
  summary: string;
  sections?: ResultSection[];
}

interface ChatLikeResultBoxProps {
  data: ChatLikeResultData;
  sidebar?: { title?: string; items: { id: string; icon?: React.ReactNode; text: string }[] } | null;
  onSend: (text: string) => Promise<string> | string; // returns assistant reply
  isLoading?: boolean;
  className?: string;
}

const iconFor = (type?: ResultSection["type"]) => {
  switch (type) {
    case "symptoms":
      return <Activity className="h-4 w-4" />;
    case "causes":
      return <AlertTriangle className="h-4 w-4" />;
    case "recommendations":
      return <Lightbulb className="h-4 w-4" />;
    default:
      return <Heart className="h-4 w-4" />;
  }
};

export default function ChatLikeResultBox({ data, sidebar, onSend, isLoading: externalLoading, className = "" }: ChatLikeResultBoxProps) {
  const [messages, setMessages] = useState<{ id: string; role: Role; content: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const isLoading = loading || !!externalLoading;

  // Seed with the summary as the first assistant bubble
  const summaryBubble = useMemo(() => {
    const header = `**Result for:** ${data.query}`;
    return `${header}\n\n${data.summary}`;
  }, [data.query, data.summary]);

  useEffect(() => {
    // Initialize messages with the summary at mount
    setMessages([{ id: "summary", role: "assistant", content: summaryBubble }]);
  }, [summaryBubble]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    setMessages((prev) => [...prev, { id, role: "user", content: text }]);
    try {
      setLoading(true);
      const reply = await onSend(text);
      const rid = crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + 1);
      setMessages((prev) => [...prev, { id: rid, role: "assistant", content: reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`grid h-[min(100vh,900px)] grid-cols-12 gap-0 rounded-2xl bg-zinc-950/95 shadow-2xl ring-1 ring-zinc-800/50 ${className}`}>
      {/* Sidebar */}
      {sidebar ? (
        <aside className="col-span-12 md:col-span-3 flex h-full flex-col border-r border-zinc-800/60 bg-zinc-900/60 min-w-[220px] max-w-[300px]">
          {/* Sidebar header with brand */}
          <div className="flex items-center justify-between border-b border-zinc-800/60 px-3 py-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-7 w-7 overflow-hidden rounded-lg ring-1 ring-emerald-400/30">
                <Image src="/next.svg" alt="Brand" fill sizes="28px" className="object-contain" />
              </div>
              <span className="text-sm font-semibold text-zinc-100">HealthTalk</span>
            </Link>
            <PanelsTopLeft className="h-5 w-5 text-emerald-400" />
          </div>

          <div className="custom-scrollbar -mr-2 flex-1 space-y-1 overflow-y-auto p-3 pr-1">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {sidebar.title ?? "History"}
            </div>
            {sidebar.items.map((it) => (
              <div key={it.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-zinc-300 hover:bg-zinc-800/50">
                <span className="text-emerald-400">{it.icon ?? "•"}</span>
                <span className="line-clamp-2">{it.text}</span>
              </div>
            ))}
          </div>
        </aside>
      ) : null}

      {/* Conversation */}
      <section className={`relative flex h-full flex-col ${sidebar ? "col-span-12 md:col-span-9" : "col-span-12"}`}>
        {/* Scroll area */}
        <div ref={scrollRef} className="custom-scrollbar flex-1 space-y-4 overflow-y-auto px-3 pb-36 pt-4 sm:px-6">
          {/* Summary card at top */}
          <div className="flex justify-start">
            <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-zinc-800/80 px-4 py-4 text-white shadow-lg sm:max-w-[80%]">
              <MarkdownMessage content={summaryBubble} />
            </div>
          </div>

          {/* Optional sections */}
          {data.sections?.length ? (
            <div className="mx-auto w-full max-w-3xl rounded-xl border border-zinc-700/50 bg-zinc-800/60 p-4 shadow-lg">
              <div className="space-y-5">
                {data.sections.map((s, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: idx * 0.05 }}>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="rounded-md bg-emerald-500/15 p-1.5 text-emerald-300">{iconFor(s.type)}</span>
                      <h4 className="text-sm font-semibold text-zinc-100">{s.title}</h4>
                    </div>
                    <ul className="space-y-2 pl-2">
                      {s.items.map((it, j) => (
                        <li key={j} className="flex gap-2 text-sm leading-7 text-zinc-200">
                          <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400/80" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                    {idx < (data.sections?.length ?? 0) - 1 && <div className="my-4 h-px w-full bg-zinc-700/50" />}
                  </motion.div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Conversation messages */}
          {messages.map((m) => (
            <ChatMessage key={m.id} role={m.role} content={m.content} />
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-zinc-800/80 px-4 py-3 text-white shadow-lg sm:max-w-[80%]">
                <TypingDots />
              </div>
            </div>
          )}
        </div>

        {/* Sticky input */}
        <div className="pointer-events-none sticky bottom-0 z-10 -mb-2 bg-gradient-to-t from-zinc-950/95 to-transparent px-3 pb-3 pt-8 sm:px-6">
          <div className="pointer-events-auto">
            <StickyInput onSubmit={handleSend} disabled={isLoading} placeholder="Ask anything" theme="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}


