"use client";

import { HealthResultBox } from "./HealthResultBox";
import { HealthResult } from "@/types/health";

// Example usage component
export const HealthResultBoxDemo = () => {
  const sampleResult: HealthResult = {
    query: "I've been experiencing chest pain and shortness of breath",
    summary: "Based on your symptoms, this could indicate several potential conditions ranging from anxiety to more serious cardiovascular issues. It's important to seek immediate medical attention if symptoms are severe or worsening.",
    timestamp: new Date(),
    confidence: 87,
    sections: [
      {
        title: "Symptoms",
        content: [
          "Chest pain or discomfort",
          "Shortness of breath",
          "Possible anxiety or panic",
          "Fatigue or weakness"
        ],
        type: "symptoms"
      },
      {
        title: "Possible Causes",
        content: [
          "Anxiety or panic disorder",
          "Acid reflux or GERD",
          "Muscle strain or injury",
          "Cardiovascular conditions (requires immediate evaluation)",
          "Respiratory issues"
        ],
        type: "causes"
      },
      {
        title: "Immediate Recommendations",
        content: [
          "Seek emergency medical care if pain is severe, crushing, or radiates to arm/jaw",
          "Call emergency services if experiencing difficulty breathing",
          "Try relaxation techniques if anxiety-related",
          "Avoid strenuous activity until evaluated",
          "Keep a symptom diary with timing and triggers"
        ],
        type: "recommendations"
      },
      {
        title: "Next Steps",
        content: "Schedule an appointment with your primary care physician within 24-48 hours. If symptoms worsen or you experience additional concerning symptoms, seek immediate medical attention. Consider bringing a family member or friend to your appointment for support.",
        type: "general"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-950 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Health AI Dashboard - Result Box Demo
        </h1>
        
        <HealthResultBox result={sampleResult} />
        
        <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Usage Example</h2>
          <pre className="text-sm text-gray-300 overflow-x-auto">
{`import { HealthResultBox, HealthResult } from "./HealthResultBox";

const result: HealthResult = {
  query: "Your health query here",
  summary: "AI-generated summary...",
  sections: [
    {
      title: "Section Title",
      content: ["Item 1", "Item 2"],
      type: "symptoms" // or "causes", "recommendations", "general"
    }
  ]
};

<HealthResultBox result={result} />`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default HealthResultBoxDemo;
