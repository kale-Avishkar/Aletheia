"use client";

import { useState } from "react";
import { 
  Sparkles, 
  ArrowRight, 
  RefreshCcw, 
  ShieldAlert, 
  MessageSquarePlus,
  Brain
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AIDevilsAdvocate() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedArgument, setGeneratedArgument] = useState<string | null>(null);

  const generateArgument = () => {
    setIsGenerating(true);
    // Mock simulation
    setTimeout(() => {
      setGeneratedArgument(
        "While exponential scaling has historically held, biological brains operate at significantly higher energy efficiency and sparse connectivity that current transformers cannot yet replicate without a fundamental architectural shift toward neuromorphic computing."
      );
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border-accent/20 bg-accent/5 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
         <ShieldAlert className="w-24 h-24 text-accent" />
      </div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-accent/20 rounded-xl text-accent">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
           <h4 className="font-bold text-accent">AI Devil's Advocate</h4>
           <p className="text-[10px] text-accent/60 font-medium">STIMULATING CRITICAL THINKING</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!generatedArgument && !isGenerating ? (
          <motion.div 
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <p className="text-sm text-gray-400">
              Stuck in an echo chamber? Let the AI generate a high-quality counter-argument to the current leading claim.
            </p>
            <button 
              onClick={generateArgument}
              className="w-full py-3 rounded-2xl bg-accent text-white font-bold hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" />
              Generate Counter-Claim
            </button>
          </motion.div>
        ) : isGenerating ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-8 text-center space-y-4"
          >
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
               <Brain className="w-10 h-10 text-accent/40 mx-auto" />
            </motion.div>
            <p className="text-sm font-medium text-accent animate-pulse">Analyzing logic gaps...</p>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="bg-white/5 border border-accent/20 rounded-2xl p-4">
               <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-3 h-3 text-accent" />
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Constructed Argument</span>
               </div>
               <p className="text-sm text-gray-200 leading-relaxed">
                 "{generatedArgument}"
               </p>
            </div>
            <div className="flex gap-2">
               <button className="flex-1 py-2 text-xs font-bold rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                  Rewrite
               </button>
               <button className="flex-1 py-2 text-xs font-bold rounded-xl bg-accent/20 text-accent hover:bg-accent/30 transition-all flex items-center justify-center gap-2">
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  Post as @AI_Advocate
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
