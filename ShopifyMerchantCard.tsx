import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

export const TypingIndicator: React.FC<{ message?: string }> = () => {
  const [stage, setStage] = useState(0);
  const stages = [
    "Analyzing user intent...",
    "Orchestrating live APIs...",
    "Fetching real-time market data..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-start space-x-3 mb-6 w-full" id="aura-typing-indicator-container">
      <div className="w-8 h-8 rounded bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 animate-pulse" id="aura-avatar-typing">
        <Sparkles className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
      </div>
      <div className="flex flex-col space-y-1.5 max-w-[85%] w-full" id="aura-typing-bubble">
        <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider font-mono">CURATE AI</span>
        <div className="px-5 py-4 rounded-2xl rounded-tl-none bg-slate-900 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col space-y-2.5 w-full">
          {/* Minimal Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent -translate-x-full animate-shimmer" style={{ animationDuration: '2s' }} />
          
          <div className="flex items-center space-x-3 z-10">
            {/* Professional minimalist spinner */}
            <div className="relative flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
            </div>
            
            {/* Dynamic Stage Text */}
            <span className="text-sm font-medium text-zinc-100 transition-all duration-300">
              {stages[stage]}
            </span>
          </div>

          {/* Sleek, professional multi-stage status indicators */}
          <div className="flex items-center space-x-2 pt-1 z-10">
            {stages.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === stage 
                    ? "w-8 bg-purple-500" 
                    : idx < stage 
                    ? "w-3 bg-emerald-500" 
                    : "w-3 bg-slate-800"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SidebarSkeleton: React.FC = () => {
  return (
    <div className="space-y-3" id="sidebar-skeleton-loader">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="p-3.5 rounded-xl border border-slate-900 bg-slate-900/30 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-2/3 animate-pulse"></div>
          <div className="h-3 bg-slate-800/60 rounded w-1/2 animate-pulse"></div>
        </div>
      ))}
    </div>
  );
};

export const InventorySkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="inventory-skeleton">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 space-y-3">
          <div className="flex justify-between items-start">
            <div className="h-5 bg-slate-800 rounded w-1/2 animate-pulse"></div>
            <div className="h-4 bg-slate-800 rounded w-1/4 animate-pulse"></div>
          </div>
          <div className="h-10 bg-slate-800/50 rounded w-full animate-pulse"></div>
          <div className="space-y-1">
            <div className="h-3 bg-slate-800/40 rounded w-3/4 animate-pulse"></div>
            <div className="h-3 bg-slate-800/40 rounded w-2/3 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const LiveIndicator: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider" id="db-live-indicator">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span>Live DB Connected</span>
    </div>
  );
};
