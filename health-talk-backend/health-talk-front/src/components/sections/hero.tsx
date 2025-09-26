"use client";

import { Button } from "@/components/ui/button";
import { Loader2, X } from "lucide-react";
import { useCallback, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { InputBox } from "@/components/result/input-box";
import type { AiResult } from "@/components/result/result-card";
import ResultBox from "@/components/textback/ResultBox";

export default function Hero() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiResult | null>(null);
  const [open, setOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullText = "Personalized health recommendations—just a conversation away.";

  const mapAiToHealthResponse = (ai: AiResult | null) => {
    if (!ai) return null;
    const details = ai.sections.map((sec) => ({
      heading: sec.heading,
      content: sec.items.join("\n")
    }));
    return {
      title: ai.title,
      summary: ai.summary,
      details,
      icon: "heart" as const,
      colorTheme: "green" as const
    };
  };

  // Typing animation effect
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50); // Typing speed

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  // Restart animation after completion
  useEffect(() => {
    if (currentIndex === fullText.length) {
      const restartTimeout = setTimeout(() => {
        setDisplayedText("");
        setCurrentIndex(0);
      }, 3000); // Wait 3 seconds before restarting

      return () => clearTimeout(restartTimeout);
    }
  }, [currentIndex, fullText.length]);

  const submit = useCallback(
    async (v: string) => {
      if (!v.trim()) return;
      const url = `/text-back?prompt=${encodeURIComponent(v.trim())}`;
      router.push(url);
    },
    [router]
  );

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Starry Background */}
      <div className="absolute inset-0">
        {/* Deep blue space background with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800"></div>
        
        {/* Earth curve */}
        <div className="absolute bottom-0 left-0 right-0 h-96">
          <div className="relative w-full h-full overflow-hidden">
            <div className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-[200%] h-96 bg-gradient-to-t from-blue-400 via-blue-500 to-transparent rounded-full opacity-80"></div>
            <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-[220%] h-96 bg-gradient-to-t from-blue-300 via-blue-400 to-transparent rounded-full opacity-60"></div>
            <div className="absolute -bottom-48 left-1/2 transform -translate-x-1/2 w-[240%] h-96 bg-gradient-to-t from-white via-blue-200 to-transparent rounded-full opacity-40"></div>
          </div>
        </div>

        {/* Stars scattered across the deep blue background */}
        <div className="absolute inset-0">
          {Array.from({ length: 60 }).map((_, index) => (
            <div
              key={index}
              className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 70}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 pt-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {displayedText}
            {currentIndex < fullText.length && <span className="animate-pulse">|</span>}
          </h1>

          {/* Input Section */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <textarea
                placeholder="Type your idea and we'll build it together."
                className="w-full h-32 px-6 py-4 bg-gray-800/90 backdrop-blur-md border border-gray-600 rounded-2xl text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    submit(e.currentTarget.value);
                  }
                }}
              />
              <button 
                onClick={() => submit(document.querySelector('textarea')?.value || '')}
                className="absolute bottom-4 right-4 p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors duration-200"
              >
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Gradient overlay at bottom to blend with blue background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-800 to-transparent z-20"></div>
    </section>
  );
}