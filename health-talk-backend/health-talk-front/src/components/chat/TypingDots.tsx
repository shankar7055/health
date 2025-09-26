"use client";

export default function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]"></span>
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]"></span>
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400"></span>
    </div>
  );
}


