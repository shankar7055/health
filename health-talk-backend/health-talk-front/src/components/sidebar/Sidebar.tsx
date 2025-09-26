"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, ClipboardList, PanelsTopLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { loadChecks, type SavedCheck, deleteCheck, renameCheck, archiveCheck, clearChecks, loadArchived } from "./storage";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  onSelectPrompt: (prompt: string) => void;
  onNewCheck: () => void;
}

export default function Sidebar({ open, onToggle, onSelectPrompt, onNewCheck }: SidebarProps) {
  const [items, setItems] = useState<SavedCheck[]>([]);
  const [archived, setArchived] = useState<SavedCheck[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [archivedOpen, setArchivedOpen] = useState(false);

  useEffect(() => {
    setItems(loadChecks());
    setArchived(loadArchived());
    const onStorage = (e: StorageEvent) => {
      if (e.key === "health_checks") {
        setItems(loadChecks());
        setArchived(loadArchived());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const list = useMemo(() => items, [items]);
  const archivedList = useMemo(() => archived, [archived]);

  const copyShare = async (prompt: string, id: string) => {
    const link = `${location.origin}/text-back?prompt=${encodeURIComponent(prompt)}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(id);
      setTimeout(() => setCopiedId((v) => (v === id ? null : v)), 1500);
    } catch {}
  };

  return (
    <>
      {!open && (
        <button
          aria-label="Open sidebar"
          onClick={onToggle}
          className="fixed top-3 left-3 z-40 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/80 text-zinc-300 shadow hover:bg-zinc-800 hover:text-white"
        >
          <PanelsTopLeft className="h-5 w-5" />
        </button>
      )}
      {/* Sidebar panel */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-72 transform bg-zinc-950/95 backdrop-blur-md ring-1 ring-white/10
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="h-full flex flex-col text-zinc-100">
          {/* Sidebar header with brand */}
          <div className="flex items-center justify-between border-b border-zinc-800/60 px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-7 w-7 overflow-hidden rounded-lg ring-1 ring-emerald-400/30">
                <Image src="/next.svg" alt="Brand" fill sizes="28px" className="object-contain" />
              </div>
              <span className="text-sm font-semibold text-zinc-100">HealthTalk</span>
            </Link>
            <button
              onClick={onToggle}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
              title="Close sidebar"
            >
              <PanelsTopLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="px-4 pt-3 pb-2 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Recent</h2>
            <button
              onClick={onNewCheck}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/90 px-2 py-1 text-xs font-medium text-emerald-950 hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" /> New Check
            </button>
          </div>

          <div className="mt-1 flex-1 overflow-y-auto px-2">
            {list.length === 0 ? (
              <div className="text-xs text-zinc-500">No previous checks yet.</div>
            ) : (
              <ul className="space-y-1">
                {list.map((it) => (
                  <li key={it.id}>
                    <button
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-zinc-200 hover:bg-white/5"
                      onClick={() => onSelectPrompt(it.prompt)}
                      title={it.prompt}
                    >
                      <ClipboardList className="h-4 w-4 text-emerald-400" />
                      <span className="truncate text-sm">
                        {it.prompt.length > 30 ? `${it.prompt.slice(0, 30)}…` : it.prompt}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="px-4">
            <button
              onClick={onNewCheck}
              className="mt-3 w-full rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-700"
            >
              Start New Check
            </button>
          </div>

          {/* Archived Section */}
          <div className="mt-4 px-2">
            <button
              onClick={() => setArchivedOpen((v) => !v)}
              className="mb-2 inline-flex w-full items-center justify-between rounded-md bg-zinc-800/60 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-zinc-300 hover:bg-zinc-800"
            >
              <span>Archived</span>
            </button>
            <div className={`rounded-lg bg-zinc-800/40 p-2 transition-all ${archivedOpen ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
              {archivedList.length === 0 ? (
                <div className="text-xs text-zinc-500">No archived prompts.</div>
              ) : (
                <ul className="space-y-1">
                  {archivedList.map((it) => (
                    <li key={it.id}>
                      <button
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-zinc-300 hover:bg-white/5"
                        onClick={() => onSelectPrompt(it.prompt)}
                        title={it.prompt}
                      >
                        <ClipboardList className="h-4 w-4 text-zinc-400" />
                        <span className="truncate text-sm">
                          {it.prompt.length > 30 ? `${it.prompt.slice(0, 30)}…` : it.prompt}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </aside>

    </>
  );
}


