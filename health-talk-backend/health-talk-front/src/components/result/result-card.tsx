"use client";

import { motion } from "framer-motion";
import { slideInUp, useTypewriter } from "./animation";

export type AiSection = { heading: string; items: string[] };
export type AiResult = { title: string; summary: string; sections: AiSection[] };

interface ResultCardProps {
  result: AiResult;
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const typedSummary = useTypewriter(result.summary, 14);

  return (
    <motion.div
      variants={slideInUp}
      initial="hidden"
      animate="show"
      className="rounded-lg border border-emerald-900/40 bg-emerald-900/10 p-5 text-left shadow-[0_0_40px_rgba(16,185,129,0.12)]"
    >
      <h3 className="text-xl font-semibold text-emerald-200">{result.title}</h3>
      <p className="mt-2 text-sm text-emerald-100/80 min-h-[1.5rem]">{typedSummary}</p>

      <div className="mt-4 space-y-4">
        {result.sections.map((sec, i) => (
          <motion.div key={i} variants={slideInUp} initial="hidden" animate="show">
            <h4 className="text-base font-medium text-emerald-100/90">{sec.heading}</h4>
            <ul className="mt-2 list-disc pl-5 text-sm text-emerald-50/90 space-y-1">
              {sec.items.map((item, j) => (
                <motion.li
                  key={j}
                  variants={slideInUp}
                  initial="hidden"
                  animate="show"
                  transition={{ delay: (i * 0.08) + (j * 0.05) }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ResultCard;