"use client";

import React, { useState, useEffect } from "react";
import { MoreHorizontal, Heart, Shield, AlertTriangle } from "lucide-react";
import ProgressiveText from "./ProgressiveText";

export interface HealthDetail {
  heading: string;
  content: string;
}

export interface HealthResponse {
  title: string;
  summary: string;
  details: HealthDetail[];
  icon: "heart" | "shield" | "warning";
  colorTheme: "blue" | "green" | "amber";
}

interface ResultBoxProps {
  response: HealthResponse;
  isVisible: boolean;
}

const ResultBox: React.FC<ResultBoxProps> = ({ response, isVisible }) => {
  const [showTitle, setShowTitle] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const titleTimer = setTimeout(() => setShowTitle(true), 300);
      const summaryTimer = setTimeout(() => setShowSummary(true), 800);
      const detailsTimer = setTimeout(() => setShowDetails(true), 1500);

      return () => {
        clearTimeout(titleTimer);
        clearTimeout(summaryTimer);
        clearTimeout(detailsTimer);
      };
    } else {
      setShowTitle(false);
      setShowSummary(false);
      setShowDetails(false);
    }
  }, [isVisible]);

  const getIcon = () => {
    switch (response.icon) {
      case "heart":
        return <Heart className="w-5 h-5" />;
      case "shield":
        return <Shield className="w-5 h-5" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  const getColorClasses = () => {
    switch (response.colorTheme) {
      case "blue":
        return {
          icon: "text-blue-400",
          accent: "border-l-blue-400",
          heading: "text-blue-300",
        };
      case "green":
        return {
          icon: "text-green-400",
          accent: "border-l-green-400",
          heading: "text-green-300",
        };
      case "amber":
        return {
          icon: "text-amber-400",
          accent: "border-l-amber-400",
          heading: "text-amber-300",
        };
      default:
        return {
          icon: "text-blue-400",
          accent: "border-l-blue-400",
          heading: "text-blue-300",
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div
      className={`
      transition-all duration-500 ease-out
      ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
    `}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-black text-xs font-bold">b</span>
          </div>
          <span className="text-white font-medium">bolt</span>
        </div>
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      </div>

      <div className="text-white space-y-6">
        {/* Title with Icon */}
        <div
          className={`
          flex items-center space-x-3 transition-all duration-500 ease-out
          ${showTitle ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
        `}
        >
          <div className={`${colors.icon}`}>{getIcon()}</div>
          {showTitle && (
            <h2 className="text-xl font-semibold">
              <ProgressiveText text={response.title} delay={30} />
            </h2>
          )}
        </div>

        {/* Summary */}
        <div
          className={`
          transition-all duration-500 ease-out delay-300
          ${showSummary ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
        `}
        >
          {showSummary && (
            <div className={`border-l-4 ${colors.accent} pl-4 py-2 bg-gray-800/30 rounded-r-lg`}>
              <p className="text-gray-300 leading-relaxed">
                <ProgressiveText text={response.summary} delay={25} />
              </p>
            </div>
          )}
        </div>

        {/* Details */}
        <div
          className={`
          space-y-4 transition-all duration-500 ease-out delay-700
          ${showDetails ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
        `}
        >
          {showDetails &&
            response.details.map((detail, index) => (
              <div
                key={index}
                className={`
                transition-all duration-500 ease-out
                ${showDetails ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
              `}
                style={{ transitionDelay: `${800 + index * 200}ms` }}
              >
                <h3 className={`text-lg font-semibold mb-2 ${colors.heading}`}>
                  <ProgressiveText text={detail.heading} delay={40} />
                </h3>
                <div className="text-gray-300 leading-relaxed pl-4">
                  <ProgressiveText text={detail.content} delay={20} />
                </div>
              </div>
            ))}
        </div>

        {/* The Plan Section */}
        <div
          className={`
          pt-4 transition-all duration-500 ease-out delay-1000
          ${showDetails ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
        `}
        >
          {showDetails && (
            <>
              <h3 className="text-lg font-semibold mb-3">
                <ProgressiveText text="The Plan" delay={50} />
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start space-x-3">
                  <span className="text-white font-semibold">1.</span>
                  <div>
                    <span className="font-semibold">Follow the recommendations</span>:
                    <span className="ml-1">
                      <ProgressiveText text="Implement the suggested health practices consistently." delay={15} />
                    </span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-white font-semibold">2.</span>
                  <div>
                    <span className="font-semibold">Monitor your progress</span>:
                    <span className="ml-1">
                      <ProgressiveText text="Keep track of how you feel and any changes." delay={15} />
                    </span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-white font-semibold">3.</span>
                  <div>
                    <span className="font-semibold">Consult a professional</span>:
                    <span className="ml-1">
                      <ProgressiveText text="If symptoms persist, seek medical advice." delay={15} />
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultBox;


