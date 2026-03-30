"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useEffect } from "react";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: (id: string) => void;
}

export default function Toast({ id, message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-success" />,
    error: <AlertCircle className="w-5 h-5 text-accent" />,
    info: <Info className="w-5 h-5 text-primary" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.9 }}
      className="glass-panel p-4 rounded-2xl flex items-center gap-4 border-white/10 shadow-2xl min-w-[300px] pointer-events-auto"
    >
      <div className="shrink-0">{icons[type]}</div>
      <p className="text-sm font-medium text-gray-200 flex-1">{message}</p>
      <button onClick={() => onClose(id)} className="p-1 hover:bg-white/5 rounded-full transition-colors">
        <X className="w-4 h-4 text-gray-500 hover:text-white" />
      </button>
    </motion.div>
  );
}
