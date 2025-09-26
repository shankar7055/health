"use client";

import React, { useEffect, useState } from "react";
import MarkdownMessage from "@/components/chat/MarkdownMessage";

interface TypingMarkdownProps {
  content: string;
  speed?: number; // milliseconds per character
  onComplete?: () => void;
}

export default function TypingMarkdown({ content, speed = 30, onComplete }: TypingMarkdownProps) {
  const [displayedContent, setDisplayedContent] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!content) return;

    setDisplayedContent("");
    setIsComplete(false);
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < content.length) {
        setDisplayedContent(content.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [content, speed, onComplete]);

  return (
    <div className="relative">
      <MarkdownMessage content={displayedContent} />
      {!isComplete && (
        <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-white" />
      )}
    </div>
  );
}
