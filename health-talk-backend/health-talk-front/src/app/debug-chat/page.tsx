"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PanelsTopLeft } from "lucide-react";

export default function DebugChatPage() {
  const [messages, setMessages] = useState([
    { id: "1", role: "user", content: "Hello" },
    { id: "2", role: "assistant", content: "Hi there! How can I help you today?" }
  ]);

  const sidebar = {
    title: "Recent",
    items: [
      { id: "1", text: "Chest tightness after exercise" },
      { id: "2", text: "Dizziness and nausea in the morning" },
      { id: "3", text: "Insomnia for two weeks" },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-white mb-4">Debug Chat - Sidebar Test</h1>
        
        <div className="grid h-[600px] grid-cols-12 gap-0 rounded-2xl bg-gray-800 border border-gray-700">
          {/* Sidebar */}
          <aside className="col-span-3 flex flex-col border-r border-gray-700 bg-gray-800">
            {/* Sidebar header with brand */}
            <div className="flex items-center justify-between border-b border-gray-700 px-3 py-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="relative h-7 w-7 overflow-hidden rounded-lg ring-1 ring-blue-400/30">
                  <Image src="/next.svg" alt="Brand" fill sizes="28px" className="object-contain" />
                </div>
                <span className="text-sm font-semibold text-gray-100">HealthTalk</span>
              </Link>
              <PanelsTopLeft className="h-5 w-5 text-blue-400" />
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto p-3">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {sidebar.title}
              </div>
              {sidebar.items.map((it) => (
                <div key={it.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-300 hover:bg-gray-700">
                  <span className="text-blue-400">•</span>
                  <span className="line-clamp-2">{it.text}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* Main content */}
          <section className="col-span-9 flex flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    m.role === "user" 
                      ? "bg-gray-700 text-white rounded-br-sm" 
                      : "bg-gray-700/80 text-white rounded-bl-sm"
                  }`}>
                    <div className="text-sm">{m.content}</div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Input area */}
            <div className="border-t border-gray-700 p-4">
              <div className="flex items-center gap-2 rounded-2xl border border-gray-600 bg-gray-800 px-4 py-3">
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                />
                <button className="rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm text-white transition-colors">
                  Send
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
