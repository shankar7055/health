"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bot } from "lucide-react";
import MarkdownMessage from "@/components/chat/MarkdownMessage";
import TypingMarkdown from "./TypingMarkdown";
import CopyButton from "@/components/chat/CopyButton";
import type { HealthResponse } from "@/components/textback/ResultBox";

interface SingleChatResultBoxProps {
	response: HealthResponse;
	isVisible: boolean;
}

function formatAsMarkdown(response: HealthResponse): string {
	// The backend already includes the full response with sources and disclaimer
	// Just return the summary as-is
	return response.summary || "";
}

export default function SingleChatResultBox({ response, isVisible }: SingleChatResultBoxProps) {
	const content = useMemo(() => formatAsMarkdown(response), [response]);
	const timestamp = useMemo(() => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), []);
	const [showTyping, setShowTyping] = useState(true);
	const [isTypingComplete, setIsTypingComplete] = useState(false);
	const containerRef = useRef<HTMLDivElement | null>(null);

	// Simulated typing indicator before rendering content
	useEffect(() => {
		if (!isVisible) return;
		setShowTyping(true);
		setIsTypingComplete(false);
		const t = setTimeout(() => setShowTyping(false), 600); // typing dots duration
		return () => clearTimeout(t);
	}, [isVisible, content]);

	// Smooth scroll into view when content appears
	useEffect(() => {
		if (!isVisible) return;
		const el = containerRef.current;
		if (!el) return;
		el.scrollIntoView({ behavior: "smooth", block: "nearest" });
	}, [isVisible, showTyping, content]);

	const handleTypingComplete = () => {
		setIsTypingComplete(true);
	};

	return (
		<div
			ref={containerRef}
			className={`transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
			role="article"
			aria-live="polite"
		>
			<div className="flex items-start gap-3">
				{/* AI Avatar */}
				<div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
					<Bot className="h-4 w-4" />
				</div>

				{/* Bubble */}
				<div className="relative max-w-[92%] max-h-[60vh] rounded-2xl rounded-bl-sm border border-zinc-800/70 bg-zinc-900/90 px-4 py-3 text-white shadow-lg shadow-black/20 md:max-w-[80%]">
					{/* Timestamp */}
					<div className="absolute right-3 top-2 text-[10px] text-zinc-400">{timestamp}</div>

					{/* Typing dots (optional) */}
					{showTyping ? (
						<div className="flex items-center gap-1 py-1 pl-0.5 pr-6 text-zinc-300">
							<span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "0ms" }} />
							<span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "120ms" }} />
							<span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "240ms" }} />
						</div>
					) : (
						<>
							{/* Progressive typing Markdown content */}
							<div className="text-[15px] leading-7 md:text-sm overflow-y-auto max-h-[50vh] pr-2">
								<TypingMarkdown 
									content={content} 
									speed={25}
									onComplete={handleTypingComplete}
								/>
							</div>

							{/* Actions - only show after typing is complete */}
							{isTypingComplete && (
								<div className="mt-2 flex justify-end">
									<CopyButton text={content} />
								</div>
							)}
						</>
					)}
				</div>
			</div>
		</div>
	);
}
