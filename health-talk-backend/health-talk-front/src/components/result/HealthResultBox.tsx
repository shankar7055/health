"use client";

import { motion } from "framer-motion";
import { 
  Stethoscope, 
  AlertTriangle, 
  Lightbulb, 
  Heart, 
  Activity,
  ChevronRight,
  Copy,
  Check
} from "lucide-react";
import { useState } from "react";
import { HealthResult, HealthResultBoxProps } from "@/types/health";

const iconMap = {
  symptoms: <Activity className="w-5 h-5" />,
  causes: <AlertTriangle className="w-5 h-5" />,
  recommendations: <Lightbulb className="w-5 h-5" />,
  general: <Heart className="w-5 h-5" />,
};

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.4, 
      ease: "easeOut",
      staggerChildren: 0.1
    }
  }
};

export const HealthResultBox = ({ result, className = "" }: HealthResultBoxProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = `${result.query}\n\n${result.summary}\n\n${result.sections.map(section => 
      `${section.title}:\n${Array.isArray(section.content) ? section.content.join('\n') : section.content}`
    ).join('\n\n')}`;
    
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatContent = (content: string | string[]) => {
    if (Array.isArray(content)) {
      return content;
    }
    return content.split('\n').filter(line => line.trim());
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`
        relative w-full max-w-4xl mx-auto
        bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900
        border border-gray-700/50
        rounded-xl shadow-2xl
        overflow-hidden
        transition-all duration-300 hover:shadow-3xl hover:border-gray-600/60
        ${className}
      `}
    >
      {/* Header */}
      <motion.div 
        variants={sectionVariants}
        className="relative bg-gradient-to-r from-emerald-900/30 to-teal-900/30 border-b border-gray-700/50 p-6"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <Stethoscope className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                Result for: {result.query}
              </h2>
              {result.timestamp && (
                <p className="text-sm text-gray-400 mt-1">
                  {result.timestamp.toLocaleString()}
                </p>
              )}
            </div>
          </div>
          
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 hover:bg-gray-600/50 
                     text-gray-300 hover:text-white rounded-lg transition-all duration-200
                     border border-gray-600/50 hover:border-gray-500/50"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span className="text-sm">Copy</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div 
        variants={sectionVariants}
        className="p-6 border-b border-gray-700/30"
      >
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/30">
          <h3 className="text-lg font-semibold text-emerald-300 mb-3 flex items-center">
            <Heart className="w-5 h-5 mr-2" />
            Summary
          </h3>
          <p className="text-gray-100 leading-relaxed text-base">
            {result.summary}
          </p>
          {result.confidence && (
            <div className="mt-3 flex items-center space-x-2">
              <div className="text-sm text-gray-400">Confidence:</div>
              <div className="flex-1 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${result.confidence}%` }}
                />
              </div>
              <span className="text-sm text-emerald-400 font-medium">
                {result.confidence}%
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Sections */}
      <motion.div 
        variants={sectionVariants}
        className="p-6 space-y-6"
      >
        {result.sections.map((section, index) => (
          <motion.div
            key={index}
            variants={sectionVariants}
            className="bg-gray-800/30 rounded-lg p-5 border border-gray-700/20 hover:border-gray-600/40 
                     transition-all duration-200 hover:bg-gray-800/40"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                {section.icon || iconMap[section.type || 'general']}
              </div>
              <h4 className="text-lg font-semibold text-white">
                {section.title}
              </h4>
            </div>
            
            <div className="ml-12">
              {Array.isArray(section.content) ? (
                <ul className="space-y-2">
                  {section.content.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      variants={sectionVariants}
                      className="flex items-start space-x-3 text-gray-200 leading-relaxed"
                    >
                      <ChevronRight className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                      <span className="text-base">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="text-gray-200 leading-relaxed text-base">
                  {formatContent(section.content).map((line, lineIndex) => (
                    <motion.p
                      key={lineIndex}
                      variants={sectionVariants}
                      className="mb-2 last:mb-0"
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div 
        variants={sectionVariants}
        className="bg-gray-900/50 border-t border-gray-700/30 px-6 py-4"
      >
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span>Health AI Analysis</span>
          </div>
          <div className="text-xs">
            Powered by AI • Always consult healthcare professionals
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HealthResultBox;
