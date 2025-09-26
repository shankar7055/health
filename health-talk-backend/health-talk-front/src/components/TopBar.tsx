"use client";

import Image from "next/image";
import Link from "next/link";
import { PanelsTopLeft } from "lucide-react";

interface TopBarProps {
  logoSrc?: string;
  homeHref?: string;
  onToggleSidebar?: () => void;
}

export default function TopBar({ logoSrc = "/next.svg", homeHref = "/", onToggleSidebar }: TopBarProps) {
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/60 px-3 py-2 backdrop-blur-md shadow-lg">
          <Link href={homeHref} className="flex items-center gap-2">
            <div className="relative h-7 w-7 overflow-hidden rounded-lg ring-1 ring-emerald-400/30">
              <Image src={logoSrc} alt="Brand" fill sizes="28px" className="object-contain" />
            </div>
            <span className="text-sm font-semibold text-zinc-100">HealthTalk</span>
          </Link>

          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 shadow hover:bg-white/10 hover:text-white"
            title="Toggle sidebar"
          >
            <PanelsTopLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}


