"use client";

import { useState } from "react";
import { 
  Plus, 
  X, 
  Sparkles, 
  Settings2, 
  Users, 
  Clock, 
  Globe,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { useToast } from "./ToastProvider";

export default function CreateDebateModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mode: "OPEN",
    context: ""
  });

  if (!isOpen) return null;

  const handleLaunch = () => {
    setIsSubmitting(true);
    // Simulate construction
    setTimeout(() => {
       showToast("Debate stream initialized. Knowledge nodes expanded.", "success");
       setIsSubmitting(false);
       onClose();
       setStep(1);
    }, 2000);
  };

  const debateModes = [
    { id: "OPEN", name: "Open Discussion", icon: Globe, desc: "Anyone can join and contribute claims." },
    { id: "PRO_CON", name: "Pro vs Con", icon: Settings2, desc: "Strict binary argument structure." },
    { id: "PANEL", name: "Expert Panel", icon: Users, desc: "Invite-only moderated expert debate." },
    { id: "AI_VS_H", name: "Human vs AI", icon: Sparkles, desc: "Challenge a customized AI persona." },
  ];

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-6 cursor-pointer"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel w-full max-w-2xl rounded-[2.5rem] overflow-hidden cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Launch New Debate</h2>
            <p className="text-sm text-gray-500 mt-1">Step {step} of 2: {step === 1 ? "Define Topic" : "Configure Rules"}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Debate Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Is remote work better for innovation?"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-all text-lg font-medium"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Description & Context</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide background information, key definitions, or initial claims..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-all text-sm resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {debateModes.map((mode) => (
                  <button 
                    key={mode.id}
                    onClick={() => setFormData({ ...formData, mode: mode.id })}
                    className={cn(
                      "flex flex-col p-4 rounded-3xl border transition-all text-left group",
                      formData.mode === mode.id ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(139,92,246,0.3)]" : "bg-white/5 border-white/5 hover:border-white/20"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-xl mb-3",
                      formData.mode === mode.id ? "bg-primary text-white" : "bg-white/5 text-gray-400"
                    )}>
                      <mode.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm mb-1">{mode.name}</span>
                    <span className="text-[10px] text-gray-500 leading-normal">{mode.desc}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-8 bg-black/40 border-t border-white/5 flex items-center justify-between">
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Back
            </button>
          )}
          <div className="flex-1" />
          <button
            onClick={() => step < 3 ? setStep(step + 1) : handleLaunch()}
            disabled={isSubmitting}
            className="bg-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-3 hover:scale-[1.05] active:scale-[0.95] transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50"
          >
            {isSubmitting ? "Constructing..." : step === 3 ? "Launch Stream" : "Next Phase"}
            {!isSubmitting && step < 3 && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
