"use client";

import MarkdownMessage from "./MarkdownMessage";
import CopyButton from "./CopyButton";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 shadow-lg md:max-w-[80%] ${
          isUser
            ? "bg-zinc-800 text-white rounded-br-sm"
            : "bg-zinc-800/80 text-white rounded-bl-sm"
        }`}
      >
        <div className="text-sm leading-7">
          <MarkdownMessage content={content} />
        </div>
        {!isUser && (
          <div className="mt-2 flex justify-end">
            <CopyButton text={content} />
          </div>
        )}
      </div>
    </div>
  );
}


