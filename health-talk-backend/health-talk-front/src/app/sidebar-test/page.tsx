"use client";

import { useState } from "react";

export default function SidebarTestPage() {
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="min-h-screen bg-zinc-950 p-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex gap-4">
          <button 
            onClick={() => setShowSidebar(!showSidebar)}
            className="rounded bg-emerald-500 px-4 py-2 text-white"
          >
            Toggle Sidebar
          </button>
          <span className="text-white">Sidebar: {showSidebar ? "Visible" : "Hidden"}</span>
        </div>
        
        <div className="grid h-96 grid-cols-12 gap-4 rounded-2xl bg-zinc-900 p-4">
          {showSidebar && (
            <aside className="col-span-3 flex flex-col border-r border-zinc-700 bg-zinc-800">
              <div className="border-b border-zinc-700 p-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-emerald-500"></div>
                  <span className="text-white">HealthTalk</span>
                </div>
              </div>
              <div className="flex-1 p-3">
                <div className="text-xs text-zinc-400 mb-2">RECENT</div>
                <div className="space-y-1">
                  <div className="text-sm text-zinc-300">Chat 1</div>
                  <div className="text-sm text-zinc-300">Chat 2</div>
                  <div className="text-sm text-zinc-300">Chat 3</div>
                </div>
              </div>
            </aside>
          )}
          
          <main className={`flex flex-col ${showSidebar ? 'col-span-9' : 'col-span-12'}`}>
            <div className="flex-1 bg-zinc-800 p-4 rounded">
              <h2 className="text-white mb-4">Main Content Area</h2>
              <p className="text-zinc-300">This is the main content area. The sidebar should be visible on the left.</p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
