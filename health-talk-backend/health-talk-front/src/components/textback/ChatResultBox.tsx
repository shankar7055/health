"use client";

import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Shield, 
  AlertTriangle, 
  User, 
  Bot, 
  Bed, 
  Droplets, 
  Pill, 
  Activity,
  Clock,
  CheckCircle,
  MessageCircle
} from "lucide-react";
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

interface ChatResultBoxProps {
  response: HealthResponse;
  isVisible: boolean;
}

interface ChatBubbleProps {
  isUser: boolean;
  children: React.ReactNode;
  delay?: number;
  icon?: React.ReactNode;
  className?: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ 
  isUser, 
  children, 
  delay = 0, 
  icon,
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`
        flex ${isUser ? 'justify-end' : 'justify-start'} mb-4
        transition-all duration-500 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
    >
      <div
        className={`
          max-w-[80%] rounded-2xl px-4 py-3 shadow-lg
          ${isUser 
            ? 'bg-blue-600 text-white rounded-br-md' 
            : 'bg-gray-800 text-white rounded-bl-md border border-gray-700'
          }
          ${className}
        `}
      >
        <div className="flex items-start space-x-2">
          {!isUser && icon && (
            <div className="flex-shrink-0 mt-1">
              {icon}
            </div>
          )}
          <div className="flex-1">
            {children}
          </div>
          {isUser && icon && (
            <div className="flex-shrink-0 mt-1">
              {icon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ChatResultBox: React.FC<ChatResultBoxProps> = ({ response, isVisible }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showBubbles, setShowBubbles] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setShowBubbles(true), 300);
      return () => clearTimeout(timer);
    } else {
      setShowBubbles(false);
      setCurrentStep(0);
    }
  }, [isVisible]);

  const getHealthIcon = (heading: string) => {
    const headingLower = heading.toLowerCase();
    if (headingLower.includes('rest') || headingLower.includes('sleep')) return <Bed className="w-4 h-4 text-blue-400" />;
    if (headingLower.includes('water') || headingLower.includes('hydrat')) return <Droplets className="w-4 h-4 text-blue-400" />;
    if (headingLower.includes('medic') || headingLower.includes('pill')) return <Pill className="w-4 h-4 text-green-400" />;
    if (headingLower.includes('exercise') || headingLower.includes('activity')) return <Activity className="w-4 h-4 text-orange-400" />;
    if (headingLower.includes('time') || headingLower.includes('wait')) return <Clock className="w-4 h-4 text-purple-400" />;
    if (headingLower.includes('check') || headingLower.includes('monitor')) return <CheckCircle className="w-4 h-4 text-green-400" />;
    return <Heart className="w-4 h-4 text-red-400" />;
  };

  const getEmoji = (heading: string) => {
    const headingLower = heading.toLowerCase();
    if (headingLower.includes('rest') || headingLower.includes('sleep')) return '😴';
    if (headingLower.includes('water') || headingLower.includes('hydrat')) return '💧';
    if (headingLower.includes('medic') || headingLower.includes('pill')) return '💊';
    if (headingLower.includes('exercise') || headingLower.includes('activity')) return '🏃‍♂️';
    if (headingLower.includes('time') || headingLower.includes('wait')) return '⏰';
    if (headingLower.includes('check') || headingLower.includes('monitor')) return '✅';
    return '💡';
  };

  const parseHealthAdvice = (text: string) => {
    // Split by common separators and clean up
    const lines = text
      .split(/[.!?]\s*(?=[A-Z])|[\n\r]+/)
      .map(line => line.trim())
      .filter(line => line.length > 10)
      .slice(0, 6); // Limit to 6 pieces of advice

    return lines;
  };

  const adviceLines = parseHealthAdvice(response.summary);

  return (
    <div
      className={`
        transition-all duration-500 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
    >
      <div className="space-y-2">
        {/* User's question */}
        <ChatBubble 
          isUser={true} 
          delay={500}
          icon={<User className="w-4 h-4" />}
        >
          <div className="font-medium">
            <ProgressiveText text={response.title} delay={30} />
          </div>
        </ChatBubble>

        {/* Bot's initial response */}
        <ChatBubble 
          isUser={false} 
          delay={800}
          icon={<Bot className="w-4 h-4 text-blue-400" />}
        >
          <div className="text-sm">
            <ProgressiveText text="I understand your concern. Let me provide you with some personalized health advice:" delay={25} />
          </div>
        </ChatBubble>

        {/* Health advice bubbles */}
        {showBubbles && adviceLines.map((advice, index) => {
          const delay = 1200 + (index * 400);
          const isImportant = advice.toLowerCase().includes('important') || 
                             advice.toLowerCase().includes('urgent') ||
                             advice.toLowerCase().includes('immediately');
          
          return (
            <ChatBubble 
              key={index}
              isUser={false} 
              delay={delay}
              icon={getHealthIcon(advice)}
              className={isImportant ? 'border-l-4 border-l-red-400' : ''}
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getEmoji(advice)}</span>
                  <span className="font-semibold text-sm">
                    {advice.split(':')[0] || advice.split('.')[0]}
                  </span>
                </div>
                <div className="text-sm text-gray-300">
                  <ProgressiveText text={advice} delay={20} />
                </div>
              </div>
            </ChatBubble>
          );
        })}

        {/* Additional details as separate bubbles */}
        {showBubbles && response.details.map((detail, index) => {
          const delay = 1200 + (adviceLines.length * 400) + (index * 300);
          return (
            <ChatBubble 
              key={`detail-${index}`}
              isUser={false} 
              delay={delay}
              icon={getHealthIcon(detail.heading)}
            >
              <div className="space-y-1">
                <div className="font-semibold text-sm text-blue-300">
                  <ProgressiveText text={detail.heading} delay={30} />
                </div>
                <div className="text-sm text-gray-300">
                  <ProgressiveText text={detail.content} delay={20} />
                </div>
              </div>
            </ChatBubble>
          );
        })}

        {/* Friendly closing */}
        <ChatBubble 
          isUser={false} 
          delay={1200 + (adviceLines.length * 400) + (response.details.length * 300) + 500}
          icon={<MessageCircle className="w-4 h-4 text-green-400" />}
        >
          <div className="text-sm">
            <ProgressiveText 
              text="Remember, I'm here to help! If your symptoms persist or worsen, please consult with a healthcare professional. Take care! 💙" 
              delay={25} 
            />
          </div>
        </ChatBubble>
      </div>
    </div>
  );
};

export default ChatResultBox;
