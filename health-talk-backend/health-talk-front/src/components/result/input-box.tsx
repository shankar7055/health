"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Send, Loader2 } from "lucide-react";
import { useState } from "react";

interface InputBoxProps {
  placeholder?: string;
  onSubmit: (value: string) => Promise<void> | void;
  isLoading?: boolean;
}

export const InputBox = ({
  placeholder = "Type your idea and we'll build it together.",
  onSubmit,
  isLoading,
}: InputBoxProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = async () => {
    const v = value.trim();
    if (!v || isLoading) return;
    await onSubmit(v);
  };

  return (
    <div className="mx-auto mt-10 max-w-[600px] rounded-lg border border-emerald-900/40 bg-emerald-900/10 p-5 text-left shadow-[0_0_40px_rgba(16,185,129,0.12)]">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          className="shrink-0 h-10 w-10 p-0 border border-emerald-900/40 text-emerald-200 bg-transparent hover:bg-emerald-900/20 rounded-md"
          type="button"
        >
          <Plus className="h-5 w-5" />
        </Button>
        <Input
          placeholder={placeholder}
          className="flex-1 h-12 bg-emerald-900/20 border-emerald-900/40 text-emerald-50 placeholder:text-emerald-200/60 rounded-md px-4"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <Button
          className="shrink-0 h-12 px-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-semibold rounded-md transition-transform hover:-translate-y-0.5"
          onClick={handleSubmit}
          type="button"
          disabled={!!isLoading}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5" />
          )}
          <span className="sr-only">Send</span>
        </Button>
      </div>
    </div>
  );
};

export default InputBox;