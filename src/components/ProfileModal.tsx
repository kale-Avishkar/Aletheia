"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Lock, 
  Camera, 
  X, 
  ArrowRight, 
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { useToast } from "./ToastProvider";

export default function ProfileModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    avatar: null as string | null,
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAvatarPreview(base64String);
        setFormData({ ...formData, avatar: base64String });
        showToast("Identity visual integrated.", "success");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleComplete = () => {
    // Persist to local storage for the working model
    localStorage.setItem("aletheia_user", JSON.stringify(formData));
    const message = mode === "signup"
      ? "Profile architectural synthesis complete! Welcome to Aletheia."
      : "Identity confirmed! Welcome back to Aletheia.";
    showToast(message, "success");
    onClose();
    setStep(1);
    setMode("signup");
  };

  return (
    <div
      className="fixed inset-0 z-[101] flex items-center justify-center bg-black/90 backdrop-blur-xl px-6 cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel w-full max-w-lg rounded-[3rem] overflow-hidden border-primary/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/5 relative h-24">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-primary/20 rounded-2xl shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                <Sparkles className="text-primary w-5 h-5" />
             </div>
             <div>
                <h2 className="text-2xl font-black tracking-tighter uppercase text-white">Aletheia</h2>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">
                  {mode === "signup" ? "Construct Identity Matrix" : "Confirm Identity"}
                </p>
             </div>
          </div>
          
          <button onClick={onClose} className="p-2.5 hover:bg-white/10 rounded-full transition-all text-gray-500 hover:text-white group">
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Tab Toggle Row (NEW UX) */}
        <div className="px-10 pt-8">
           <div className="relative flex bg-white/5 p-1 rounded-2xl border border-white/10 w-full mb-8">
              {/* Sliding Background */}
              <motion.div 
                animate={{ x: mode === "signup" ? 0 : "100%" }}
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-primary rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] z-0"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button 
                onClick={() => { setMode("signup"); setStep(1); }}
                className={cn(
                  "flex-1 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all relative z-10",
                  mode === "signup" ? "text-white" : "text-gray-500 hover:text-white"
                )}
              >
                Sign Up Matrix
              </button>
              <button 
                onClick={() => { setMode("login"); setStep(1); }}
                className={cn(
                  "flex-1 py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all relative z-10",
                  mode === "login" ? "text-white" : "text-gray-500 hover:text-white"
                )}
              >
                Sign In Protocol
              </button>
           </div>
        </div>

        {/* Content */}
        <div className="px-10 pb-10">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key={mode + "-step1"}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {mode === "signup" && (
                  <div className="flex flex-col items-center mb-8">
                     <div className="relative group">
                        <div className="w-28 h-28 rounded-full bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center relative cursor-pointer hover:border-primary/50 transition-all overflow-hidden bg-black/40">
                           {avatarPreview ? (
                              <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
                           ) : (
                              <Camera className="w-8 h-8 text-gray-600 group-hover:text-primary transition-colors" />
                           )}
                           <input
                             type="file"
                             accept="image/*"
                             onChange={handleAvatarChange}
                             className="absolute inset-0 opacity-0 cursor-pointer z-10"
                           />
                           <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        {avatarPreview && (
                           <div className="absolute -bottom-2 right-0 bg-primary p-2 rounded-xl text-white shadow-lg">
                              <CheckCircle2 className="w-4 h-4" />
                           </div>
                        )}
                     </div>
                     <p className="text-[10px] font-black text-gray-500 mt-4 uppercase tracking-[0.2em]">Upload Identity Graphic</p>
                  </div>
                )}

                <div className="space-y-4">
                   {mode === "signup" && (
                     <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          placeholder="Unique Username"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-all font-medium"
                          value={formData.username}
                          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                     </div>
                   )}
                   <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-all font-medium"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                   </div>
                   {mode === "login" && (
                      <div className="relative group">
                         <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                         <input
                           type="password"
                           placeholder="Secure Password"
                           className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-all font-medium"
                           value={formData.password}
                           onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                         />
                      </div>
                   )}
                </div>
              </motion.div>
            ) : step === 2 && mode === "signup" ? (
              <motion.div
                key="p-step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                   <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input
                        type="password"
                        placeholder="Secure Password"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-all font-medium"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      />
                   </div>
                   <p className="text-[10px] text-gray-500 px-2 italic font-medium">
                     By constructing an identity, you align with the Aletheia Protocol for structural truth and cognitive merit.
                   </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="p-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-success/30">
                   <CheckCircle2 className="w-10 h-10 text-success" />
                </div>
                <h3 className="text-2xl font-black">Identity Confirmed</h3>
                <p className="text-gray-400 text-sm max-w-[250px] mx-auto italic">
                   Integration successful. Your cognitive profile is now active on the Aletheia graph.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-8 bg-black/40 border-t border-white/5 flex items-center justify-between">
          <div className="flex gap-1">
             {(mode === "signup" ? [1, 2, 3] : [1, 2]).map((i) => (
               <div key={i} className={cn(
                 "h-1 rounded-full transition-all",
                 step === i ? "w-4 bg-primary" : "w-1 bg-white/10"
               )} />
             ))}
          </div>
          <button
            disabled={
               mode === "signup"
               ? (step === 1 ? (!formData.username || !formData.email) : step === 2 ? !formData.password : false)
               : (step === 1 ? (!formData.email || !formData.password) : false)
            }
            onClick={() => {
               if (mode === "signup") {
                  step < 3 ? setStep(step + 1) : handleComplete();
               } else {
                  step < 2 ? setStep(step + 1) : handleComplete();
               }
            }}
            className="bg-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-3 hover:scale-[1.05] active:scale-[0.95] transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(139,92,246,0.3)]"
          >
            { (mode === "signup" ? step === 3 : step === 2) ? "Enter Platform" : "Continue"}
            { (mode === "signup" ? step < 3 : step < 2) && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
