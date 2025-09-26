"use client";

import { useMemo } from "react";

interface MarkdownMessageProps {
  content: string;
}

// Very light markdown renderer for bold/italic/links/code blocks/lists without extra deps
export default function MarkdownMessage({ content }: MarkdownMessageProps) {
  const html = useMemo(() => {
    let text = content ?? "";
    // Escape basic HTML
    text = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // Code blocks ```
    text = text.replace(/```([\s\S]*?)```/g, (_m, p1) => `<pre class="rounded-lg bg-zinc-900 text-zinc-100 p-3 overflow-x-auto"><code>${p1.replace(/\n/g, "<br/>")}</code></pre>`);
    // Inline code `code`
    text = text.replace(/`([^`]+)`/g, (_m, p1) => `<code class="rounded bg-zinc-800 text-zinc-100 px-1 py-0.5">${p1}</code>`);
    // Bold **text**
    text = text.replace(/\*\*([^*]+)\*\*/g, (_m, p1) => `<strong>${p1}</strong>`);
    // Italic *text*
    text = text.replace(/\*([^*]+)\*/g, (_m, p1) => `<em>${p1}</em>`);
    // Links [text](url)
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, url) => `<a href="${url}" class="text-emerald-600 hover:underline" target="_blank" rel="noopener noreferrer">${t}</a>`);
    // Lists
    text = text.replace(/^(\d+\.\s.+)$/gm, (m) => `<ol class="list-decimal pl-5 my-2"><li>${m.replace(/^\d+\.\s/, "")}</li></ol>`);
    text = text.replace(/^[-*]\s(.+)$/gm, (_m, p1) => `<ul class="list-disc pl-5 my-2"><li>${p1}</li></ul>`);
    // Paragraphs
    text = text
      .split(/\n{2,}/)
      .map((p) => (p.trim().startsWith("<pre") ? p : `<p class="my-2 leading-7">${p}</p>`))
      .join("");
    return text;
  }, [content]);

  return (
    <div className="prose prose-invert max-w-none prose-p:my-2 prose-code:px-1 prose-code:py-0.5" dangerouslySetInnerHTML={{ __html: html }} />
  );
}


