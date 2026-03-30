"use client";

import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Flame, 
  Scale, 
  TrendingUp, 
  Sparkles, 
  MessageSquare, 
  Search, 
  Plus,
  Compass,
  User as UserIcon,
  Zap
} from "lucide-react";
import Link from "next/link";
import CreateDebateModal from "@/components/CreateDebateModal";
import ProfileModal from "@/components/ProfileModal";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const trendingDebates = [
  {
    id: "1",
    title: "AGI (Artificial General Intelligence) will be achieved before 2030",
    participants: 12450,
    tags: ["Technology", "AI"],
    proPercentage: 62,
    status: "🔥 Hot",
  },
  {
    id: "2",
    title: "Universal Basic Income is environmentally sustainable",
    participants: 8301,
    tags: ["Economics", "Environment"],
    proPercentage: 45,
    status: "⚖️ Balanced",
  },
  {
    id: "3",
    title: "Space colonization should prioritize Mars over the Moon",
    participants: 5120,
    tags: ["Space", "Future"],
    proPercentage: 78,
    status: "📈 Trending",
  },
];

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  // Prevention of hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen pb-20 selection:bg-primary/30">
      <AnimatePresence>
        {isCreateModalOpen && (
          <CreateDebateModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
        )}
        {isProfileModalOpen && (
          <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-x-0 border-t-0 rounded-none bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2.5 bg-primary/20 rounded-2xl group-hover:bg-primary/30 transition-all border border-primary/20 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
               <span className="text-primary font-black text-xl tracking-tighter">A</span>
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Aletheia</span>
          </Link>

          <div className="hidden lg:flex flex-1 max-w-xl mx-12">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search arguments or debates..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-white/[0.07] transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <div className="absolute top-full left-0 w-full mt-2 glass-panel rounded-2xl p-2 border border-white/10 overflow-hidden z-[100] shadow-2xl">
                   <div className="p-2 text-[10px] font-bold text-gray-500 uppercase">Suggested Topics</div>
                   <div className="p-2 hover:bg-white/5 rounded-xl cursor-default text-sm">Searching for "{searchQuery}" in Knowledge Graph...</div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-gray-400 mr-4">
               <Link href="/" className="hover:text-white transition-colors">Feed</Link>
               <Link href="/profile" className="hover:text-white transition-colors">Elite-Rank</Link>
            </div>
            
            <button 
              onClick={() => setIsProfileModalOpen(true)}
              className="px-6 py-2.5 rounded-2xl text-[13px] font-bold border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2"
            >
              <UserIcon className="w-4 h-4" />
              Sign Up
            </button>

            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-primary text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] px-6 py-2.5 rounded-2xl text-[13px] font-bold flex items-center gap-2 hover:scale-[1.05] transition-all"
            >
              <Plus className="w-4 h-4" />
              New Debate
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-black tracking-widest uppercase mb-12 shadow-2xl backdrop-blur-xl"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-white">Aletheia: Structural Truth Protocol</span>
          </motion.div>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-8 uppercase"
          >
            Decoding <br />
            <span className="text-gradient">Reality</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed mb-12"
          >
            "In an era of synthetic noise, Aletheia is the protocol for structural reasoning.
            We map the geometry of arguments where structural integrity is the only measure of truth."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:scale-[1.05] active:scale-[0.95]"
            >
              Construct Identity Matrix
            </button>
            <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all backdrop-blur-xl hover:border-white/20">
              Query the Oracle
            </button>
          </motion.div>
        </div>

        {/* Floating Logic Nodes (Visual WOW) */}
        <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden pointer-events-none opacity-20">
           {[...Array(6)].map((_, i) => (
             <motion.div
               key={i}
               animate={{
                 y: [0, -40, 0],
                 x: [0, 20, 0],
                 rotate: [0, 10, 0]
               }}
               transition={{
                 duration: 5 + i,
                 repeat: Infinity,
                 ease: "easeInOut"
               }}
               className={cn(
                 "absolute p-6 rounded-[2rem] border border-white/10 glass-panel",
                 i === 0 && "top-[20%] left-[10%]",
                 i === 1 && "top-[40%] right-[5%]",
                 i === 2 && "bottom-[10%] left-[20%]",
                 i === 3 && "bottom-[30%] right-[15%]",
                 i === 4 && "top-[70%] left-[5%]",
                 i === 5 && "top-[10%] right-[25%]"
               )}
             >
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                   <Zap className="text-primary w-6 h-6" />
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Trending Feed */}
        <div className="mt-20 pb-40">
          <div className="flex items-center justify-between mb-12">
            <div>
               <h2 className="text-4xl font-black flex items-center gap-4 tracking-tighter uppercase italic">
                 <TrendingUp className="text-primary w-8 h-8" />
                 Trending Streams
               </h2>
               <p className="text-gray-500 text-sm mt-2 ml-12">Real-time engagement across the knowledge graph</p>
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-all bg-primary/10 px-4 py-2 rounded-xl border border-primary/20">View Intelligence Graph</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingDebates.map((debate, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={debate.id}
              >
                <Link href={`/debate/${debate.id}`} className="block h-full">
                  <div className="glass-panel p-8 rounded-[2.5rem] h-full hover:border-primary/30 transition-all duration-500 cursor-pointer group flex flex-col justify-between hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]">
                    <div>
                      <div className="flex items-center gap-2 mb-6">
                        {debate.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-bold px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400 tracking-wider">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-2xl font-black leading-tight mb-6 group-hover:text-primary transition-colors tracking-tight">
                        {debate.title}
                      </h3>
                    </div>

                    <div className="mt-auto pt-8 border-t border-white/5 border-dashed">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-bold text-gray-500 flex items-center gap-2 uppercase tracking-widest">
                          <MessageSquare className="w-3.5 h-3.5" /> {debate.participants.toLocaleString()} active
                        </span>
                        <span className="text-xs font-black text-primary">{debate.status}</span>
                      </div>

                      {/* Pro/Con Bar */}
                      <div className="relative h-1.5 rounded-full overflow-hidden bg-accent/20 w-full flex">
                        <div
                          className="bg-success h-full transition-all duration-1000 shadow-[0_0_10px_rgb(16,185,129)]"
                          style={{ width: `${debate.proPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] mt-4 font-black uppercase tracking-widest">
                        <span className="text-success">{debate.proPercentage}% Pro</span>
                        <span className="text-accent">{100 - debate.proPercentage}% Con</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
