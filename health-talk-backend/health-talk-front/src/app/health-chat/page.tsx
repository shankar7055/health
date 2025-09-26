"use client";

import ChatLikeResultBox, { ChatLikeResultData } from "@/components/result/ChatLikeResultBox";

export default function HealthChatPage() {
  const data: ChatLikeResultData = {
    query: "I've had a persistent cough and mild fever for 3 days",
    summary:
      "Your symptoms may be consistent with a viral respiratory infection. Monitor temperature and hydration, and seek medical attention if symptoms worsen or persist.",
    sections: [
      {
        title: "Symptoms",
        type: "symptoms",
        items: [
          "Persistent dry cough",
          "Mild fever (99-101°F / 37.2-38.3°C)",
          "Occasional fatigue",
        ],
      },
      {
        title: "Possible Causes",
        type: "causes",
        items: [
          "Common cold (viral)",
          "Seasonal allergies",
          "Influenza (less likely without body aches)",
        ],
      },
      {
        title: "Recommendations",
        type: "recommendations",
        items: [
          "Stay hydrated and rest adequately",
          "Use OTC cough suppressants as needed",
          "Seek medical care if fever > 102°F or breathing difficulty",
        ],
      },
    ],
  };

  // Mock onSend simulating an assistant reply
  const onSend = async (text: string) => {
    await new Promise((r) => setTimeout(r, 600));
    return `Here is an AI response to: ${text}\n\n- Consider tracking your symptoms daily.\n- If you develop chest pain or shortness of breath, seek care immediately.`;
  };

  const sidebar = {
    title: "Recent",
    items: [
      { id: "1", text: "Chest tightness after exercise" },
      { id: "2", text: "Dizziness and nausea in the morning" },
      { id: "3", text: "Insomnia for two weeks" },
    ],
  } as const;

  return (
    <div className="min-h-screen bg-gray-900 p-3 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <ChatLikeResultBox data={data} sidebar={sidebar} onSend={onSend} />
      </div>
    </div>
  );
}


