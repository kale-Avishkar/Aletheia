"use client";

import { 
  User, 
  Trophy, 
  Target, 
  Users, 
  History, 
  BadgeCheck, 
  ArrowUpRight,
  TrendingUp,
  Brain,
  Shield,
  Scale,
  Zap,
  Activity,
  Award
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const stats = [
  { label: "Logic Score", value: "2,480", change: "+12%", icon: Brain, color: "text-primary", bg: "bg-primary/5" },
  { label: "Evidence Strength", value: "94.2%", change: "+2%", icon: Shield, color: "text-success", bg: "bg-success/5" },
  { label: "Influence Rank", value: "#142", change: "Top 2%", icon: Users, color: "text-blue-400", bg: "bg-blue-400/5" },
  { label: "Win Rate", value: "72%", change: "+5%", icon: Target, color: "text-accent", bg: "bg-accent/5" },
];

const activity = [
  { id: 1, type: "REBUTTAL", topic: "Universal Basic Income", impact: "+12 Logic", time: "2h ago", icon: Scale },
  { id: 2, type: "EVIDENCE", topic: "Mars Colonization", impact: "+45 Cred", time: "5h ago", icon: Shield },
  { id: 3, type: "CLAIM", topic: "Quantum Computing", impact: "+0.5 Bias Score", time: "1d ago", icon: Zap },
];

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 selection:bg-primary/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Profile Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-10 rounded-[3rem] text-center relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent opacity-50" />
            
            <div className="relative inline-block mb-8">
              <div className="w-40 h-40 rounded-full border-4 border-white/5 p-2 bg-black/40 shadow-2xl overflow-hidden">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-primary/40 to-accent/40 flex items-center justify-center relative overflow-hidden group">
                   <User className="w-20 h-20 text-white/50 group-hover:scale-110 transition-transform duration-700" />
                </div>
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute bottom-2 right-2 bg-success text-white p-2.5 rounded-2xl border-4 border-background shadow-lg"
              >
                 <BadgeCheck className="w-6 h-6" />
              </motion.div>
            </div>

            <h2 className="text-3xl font-black tracking-tighter uppercase italic">Logos Intelligence</h2>
            <p className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mt-2">Principal Architect / Level 42</p>
            <p className="text-gray-500 text-sm mt-4 leading-relaxed px-4 italic font-medium">
              "Analyzing cognitive patterns and structural logic since the inception of the Logos Intelligence Graph."
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5 shadow-inner">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Debates</p>
                  <p className="text-2xl font-black">142</p>
               </div>
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5 shadow-inner">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Influence</p>
                  <p className="text-2xl font-black">8.4k</p>
               </div>
            </div>
            
            <button className="w-full mt-8 bg-white/5 border border-white/10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 group shadow-lg">
               Modify Identity Matrix
               <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
            </button>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="glass-panel p-8 rounded-[2.5rem]"
          >
             <h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3 mb-8 text-gray-500">
                <Award className="w-4 h-4 text-primary" />
                Elite Achievements
             </h3>
             <div className="space-y-4">
                {[
                  { name: "Logic Titan", desc: "Maintained 95%+ structural integrity", color: "text-yellow-500", icon: Brain },
                  { name: "Truth Bearer", desc: "Top 1% accuracy in source verification", color: "text-blue-400", icon: Shield },
                  { name: "First Mover", desc: "First to refute the LLM Scaling Law", color: "text-accent", icon: Zap },
                ].map((ach, i) => (
                  <div key={i} className="flex items-center gap-5 p-4 rounded-2xl bg-white/[0.03] border border-white/5 group hover:border-white/10 transition-all">
                     <div className={cn("p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-all", ach.color)}>
                        <ach.icon className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="font-bold text-sm tracking-tight">{ach.name}</p>
                        <p className="text-[10px] text-gray-500 font-medium">{ach.desc}</p>
                     </div>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>

        {/* Analytics Main */}
        <div className="lg:col-span-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {stats.map((s, i) => (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
                 key={s.label} 
                 className="glass-panel p-8 rounded-[2.5rem] relative group overflow-hidden"
               >
                  <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                     <s.icon className="w-24 h-24" />
                  </div>
                  <div className="flex justify-between items-start mb-6">
                     <div className={cn("p-4 rounded-2xl", s.bg, s.color)}>
                        <s.icon className="w-6 h-6" />
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{s.label}</p>
                        <p className="text-4xl font-black tracking-tighter">{s.value}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                     <TrendingUp className="w-3.5 h-3.5 text-success" />
                     <span className="text-[11px] font-black text-success uppercase tracking-widest">{s.change} vs Last Session</span>
                  </div>
               </motion.div>
             ))}
          </div>

          {/* Graph Simulation / Activity */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-10 rounded-[3rem]"
          >
             <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-8">
                <div>
                   <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-4">
                      <Activity className="w-6 h-6 text-primary" />
                      Intelligence Stream
                   </h3>
                   <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2 ml-10">Live Argument Integrity Log</p>
                </div>
                <button className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/5">Export Graph</button>
             </div>
             
             <div className="space-y-6">
                {activity.map((item) => (
                  <div key={item.id} className="group p-6 rounded-[2rem] hover:bg-white/5 transition-all border border-transparent hover:border-white/10 flex items-center gap-8 relative overflow-hidden">
                     <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-all duration-500">
                        <item.icon className="w-6 h-6 group-hover:text-primary transition-colors duration-500" />
                     </div>
                     <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                           <span className={cn(
                             "text-[9px] font-black px-2 py-0.5 rounded border tracking-widest",
                             item.type === "REBUTTAL" ? "text-primary border-primary/20 bg-primary/5" :
                             item.type === "EVIDENCE" ? "text-success border-success/20 bg-success/5" : 
                             "text-accent border-accent/20 bg-accent/5"
                           )}>
                             {item.type}
                           </span>
                           <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{item.time}</span>
                        </div>
                        <h4 className="font-extrabold text-lg tracking-tight group-hover:text-primary transition-colors">Constructed in "{item.topic}"</h4>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-2">
                           Merit Impact: <span className="text-white">{item.impact}</span>
                        </p>
                     </div>
                     <Link href={`/debate/${item.id}`} className="p-2 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                        <ArrowUpRight className="w-5 h-5" />
                     </Link>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
