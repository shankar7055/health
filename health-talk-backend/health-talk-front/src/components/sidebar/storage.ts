export type SavedCheck = {
  id: string;
  prompt: string;
  createdAt: number;
  archived?: boolean;
};

const STORAGE_KEY = "health_checks";

export function loadChecks(): SavedCheck[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedCheck[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((c) => !c.archived)
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function loadArchived(): SavedCheck[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedCheck[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((c) => !!c.archived)
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function saveCheck(prompt: string) {
  if (typeof window === "undefined") return;
  const list = loadChecks();
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const item: SavedCheck = { id, prompt, createdAt: Date.now() };
  // Re-read raw to avoid filtered load during write
  const raw = (() => {
    try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
  })() as SavedCheck[];
  const next = [item, ...raw].slice(0, 200);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function clearChecks() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

function writeChecks(next: SavedCheck[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

function readAll(): SavedCheck[] {
  try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
}

export function deleteCheck(id: string) {
  if (typeof window === "undefined") return;
  const all = readAll();
  writeChecks(all.filter((c) => c.id !== id));
}

export function renameCheck(id: string, prompt: string) {
  if (typeof window === "undefined") return;
  const all = readAll();
  writeChecks(all.map((c) => (c.id === id ? { ...c, prompt } : c)));
}

export function archiveCheck(id: string) {
  if (typeof window === "undefined") return;
  const all = readAll();
  writeChecks(all.map((c) => (c.id === id ? { ...c, archived: true } : c)));
}


