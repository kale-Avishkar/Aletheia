"use client";

import { useState } from "react";
import { 
  X, 
  Send, 
  Info, 
  Scale, 
  BookOpen, 
  ShieldAlert,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToast } from "./ToastProvider";

export type ArgumentType = "CLAIM" | "EVIDENCE" | "COUNTER" | "REBUTTAL";

interface AddArgumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  parentId?: string;
  debateTitle: string;
}

export default function AddArgumentModal({ isOpen, onClose, parentId, debateTitle }: AddArgumentModalProps) {
  const { showToast } = useToast();
  const [type, setType] = useState<ArgumentType>("CLAIM");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (content.length < 20) {
      showToast("Argument too short. Minimum 20 characters required for logical depth.", "error");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate validation & AI scoring
    setTimeout(() => {
      showToast("Argument successfully integrated into the knowledge graph.", "success");
      setIsSubmitting(false);
      setContent("");
      onClose();
    }, 1500);
  };

  const types = [
    { id: "CLAIM", name: "Claim", icon: Scale, desc: "A statement of position", color: "text-blue-400" },
    { id: "EVIDENCE", name: "Evidence", icon: BookOpen, desc: "Factual data or citations", color: "text-success" },
    { id: "COUNTER", name: "Counter", icon: ShieldAlert, desc: "Opposing reasoning", color: "text-accent" },
    { id: "REBUTTAL", name: "Rebuttal", icon: Sparkles, desc: "Responding to a counter", color: "text-primary" },
  ];

  return (
    <div 
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md px-6 cursor-pointer"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel w-full max-w-xl rounded-[2.5rem] overflow-hidden cursor-default border-white/5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 border-b border-white/5 bg-white/5 flex items-center justify-between">
           <div>
              <h2 className="text-xl font-black tracking-tight">Construct Argument</h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Contributing to: {debateTitle}</p>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-500 hover:text-white" />
           </button>
        </div>

        <div className="p-8 space-y-8">
           {/* Type Selector */}
           <div className="grid grid-cols-4 gap-3">
              {types.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id as ArgumentType)}
                  className={cn(
                    "p-3 rounded-2xl border transition-all flex flex-col items-center gap-2 group",
                    type === t.id 
                      ? cn("bg-white/10 border-white/20", t.color) 
                      : "bg-white/5 border-transparent text-gray-500 hover:border-white/10"
                  )}
                >
                   <t.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", type === t.id && "animate-pulse")} />
                   <span className="text-[10px] font-black uppercase tracking-tighter">{t.name}</span>
                </button>
              ))}
           </div>

           {/* Content Area */}
           <div className="space-y-4">
              <div className="relative">
                 <textarea 
                   placeholder="Formulate your logic... Be precise and respectful."
                   className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 min-h-[200px] text-sm focus:outline-none focus:border-primary/50 transition-all resize-none font-medium leading-relaxed"
                   value={content}
                   onChange={(e) => setContent(e.target.value)}
                 />
                 <div className="absolute bottom-4 right-6 text-[10px] font-bold text-gray-600">
                    {content.length} characters
                 </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                 <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                 <p className="text-[10px] text-gray-400 leading-relaxed font-medium uppercase tracking-tight">
                    AI Content Moderation is active. Logical fallacies will be automatically flagged by the Debate Intelligence Engine.
                 </p>
              </div>
           </div>
        </div>

        <div className="p-8 bg-black/40 border-t border-white/5 flex items-center justify-end">
           <button 
             disabled={isSubmitting || !content}
             onClick={handleSubmit}
             className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-2xl font-black text-sm transition-all shadow-[0_0_20px_rgba(139,92,246,0.2)] flex items-center gap-3 active:scale-95 disabled:opacity-50"
           >
              {isSubmitting ? "Integrating..." : "Submit Logic"}
              <Send className="w-4 h-4" />
           </button>
        </div>
      </motion.div>
    </div>
  );
}
