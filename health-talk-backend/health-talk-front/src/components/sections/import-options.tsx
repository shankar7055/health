"use client";

import { Button } from "@/components/ui/button";
import { Figma, Github } from "lucide-react";

export default function ImportOptions() {
  return (
    <div className="flex items-center gap-3 text-[#a3a3a3]">
      <span className="text-sm">or import from</span>
      <Button variant="ghost" className="inline-flex items-center gap-2 h-9 px-3 border border-[#333] text-[#a3a3a3] bg-transparent hover:text-white hover:bg-white/5 rounded-md">
        <Figma className="h-4 w-4" />
        Figma
      </Button>
      <Button variant="ghost" className="inline-flex items-center gap-2 h-9 px-3 border border-[#333] text-[#a3a3a3] bg-transparent hover:text-white hover:bg-white/5 rounded-md">
        <Github className="h-4 w-4" />
        GitHub
      </Button>
    </div>
  );
}