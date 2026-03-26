'use client';

import { useStore } from '@/store/useStore';
import { Sparkles, X } from 'lucide-react';

export default function AnalyzeButton() {
  const { isAnalyzing, analysisResult, startAnalysis, clearAnalysis } = useStore();

  return (
    <div>
      <button
        onClick={startAnalysis}
        disabled={isAnalyzing}
        className="glow-btn w-full flex items-center justify-center gap-2 px-4 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isAnalyzing ? (
          <>
            <div className="spinner" />
            <span>Analyzing...</span>
          </>
        ) : (
          <>
            <Sparkles size={16} />
            <span>Analyze My Spend</span>
          </>
        )}
      </button>

      {analysisResult && (
        <div className="mt-3 p-4 rounded-xl bg-[rgba(108,92,231,0.08)] border border-[rgba(108,92,231,0.2)] animate-slide-up relative">
          <button
            onClick={clearAnalysis}
            className="absolute top-2 right-2 text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
          <div className="flex items-start gap-2">
            <Sparkles size={14} className="text-accent mt-0.5 shrink-0" />
            <p className="text-sm leading-relaxed pr-4">{analysisResult}</p>
          </div>
          <p className="text-[10px] text-muted mt-2 text-right">
            Powered by Fintrik AI Coach
          </p>
        </div>
      )}
    </div>
  );
}
