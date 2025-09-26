import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = (await req.json()) as { prompt?: string };

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Simulated backend formatting similar to an AI builder response
    const idea = prompt.trim();

    const result = {
      title: `Plan for: ${idea}`,
      summary:
        "Here is a concise plan generated from your idea. You can iterate further by refining the prompt.",
      sections: [
        {
          heading: "Features",
          items: [
            "Responsive UI with dark theme",
            "Primary CTA flow to collect user intent",
            "Import hooks for Figma/GitHub (stub)",
          ],
        },
        {
          heading: "Tech Stack",
          items: [
            "Next.js 15 (App Router)",
            "TypeScript + Tailwind + shadcn/ui",
            "API Routes for server logic",
          ],
        },
        {
          heading: "Next Steps",
          items: [
            "Scaffold pages and navigation",
            "Integrate real backend or LLM",
            "Connect deployments and analytics",
          ],
        },
      ],
    };

    // Simulate small latency
    await new Promise((r) => setTimeout(r, 400));

    return NextResponse.json({ ok: true, data: result });
  } catch (e) {
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 }
    );
  }
}