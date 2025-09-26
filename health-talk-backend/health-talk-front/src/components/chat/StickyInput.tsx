"use client";

import { useState } from "react";
import { Send, Mic, Square } from "lucide-react";

interface StickyInputProps {
  onSubmit: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  theme?: "light" | "dark";
}

export default function StickyInput({ 
  onSubmit, 
  disabled = false, 
  placeholder = "Ask anything",
  theme = "dark"
}: StickyInputProps) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleSubmit = () => {
    const message = input.trim();
    if (!message || disabled) return;
    onSubmit(message);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Add voice recording logic here
  };

  const isDark = theme === "dark";
  const containerClasses = isDark 
    ? "bg-zinc-800/90 border-zinc-700/50 text-white shadow-2xl" 
    : "bg-white/95 border-gray-200 text-gray-900 shadow-2xl";
  
  const inputClasses = isDark
    ? "bg-transparent text-white placeholder-zinc-400"
    : "bg-transparent text-gray-900 placeholder-gray-500";
  
  const buttonClasses = isDark
    ? "bg-zinc-700 hover:bg-zinc-600 text-zinc-300 hover:text-white"
    : "bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-800";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className={`mx-auto max-w-4xl rounded-3xl border backdrop-blur-sm ${containerClasses}`}>
        <div className="flex items-center gap-2 p-3">
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={disabled}
              rows={1}
              className={`w-full resize-none rounded-3xl px-4 py-3 text-sm leading-6 outline-none transition-all focus:ring-0 ${inputClasses}`}
              style={{
                minHeight: "44px",
                maxHeight: "120px",
                height: "auto",
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = "auto";
                target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
              }}
            />
          </div>
          
          {/* Voice recording button */}
          <button
            onClick={toggleRecording}
            disabled={disabled}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${buttonClasses}`}
            title={isRecording ? "Stop recording" : "Start recording"}
          >
            {isRecording ? (
              <Square className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>

          {/* Send button */}
          <button
            onClick={handleSubmit}
            disabled={disabled || !input.trim()}
            className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${buttonClasses}`}
            title="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
