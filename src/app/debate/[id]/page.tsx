"use client";

import { useState } from "react";
import { 
  ArrowLeft, 
  MessageSquare, 
  ShieldCheck, 
  Zap, 
  Scale, 
  ChevronRight, 
  ChevronDown,
  Plus,
  ThumbsUp,
  AlertCircle,
  BrainCircuit,
  CornerDownRight,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import AIDevilsAdvocate from "@/components/AIDevilsAdvocate";
import AddArgumentModal from "@/components/AddArgumentModal";

// Mock Argument Data
const mockDebate = {
  id: "1",
  title: "AGI (Artificial General Intelligence) will be achieved before 2030",
  description: "Debating the timeline, technical hurdles, and societal implications of AGI development within the next decade.",
  arguments: [
    {
      id: "a1",
      type: "CLAIM",
      content: "Exponential growth in compute and data will naturally lead to AGI through scale.",
      author: "TechOptimist",
      score: 1250,
      credibility: 0.92,
      children: [
        {
          id: "a1-1",
          type: "EVIDENCE",
          content: "Scaling laws for large language models show consistent performance gains with parameter count and training data.",
          author: "DataScientist_42",
          score: 850,
          credibility: 0.98,
          children: []
        },
        {
          id: "a1-2",
          type: "COUNTER",
          content: "Current architectures lack true symbolic reasoning and causal understanding, which scale alone cannot fix.",
          author: "CognitiveSci",
          score: 1100,
          credibility: 0.89,
          children: [
            {
              id: "a1-2-1",
              type: "REBUTTAL",
              content: "Multimodal models are starting to exhibit emergent world-modeling capabilities equivalent to causal reasoning.",
              author: "AIRes_Global",
              score: 420,
              credibility: 0.85,
              children: []
            }
          ]
        }
      ]
    }
  ]
};

const ArgumentNode = ({ node, depth = 0, onReply }: { node: any; depth?: number; onReply: (id: string, type: any) => void }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const typeColors = {
    CLAIM: "text-blue-400 border-blue-400/30 bg-blue-400/5",
    EVIDENCE: "text-success border-success/30 bg-success/5",
    COUNTER: "text-accent border-accent/30 bg-accent/5",
    REBUTTAL: "text-primary border-primary/30 bg-primary/5",
  };

  return (
    <div className="space-y-4">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className={cn(
          "glass-panel p-6 rounded-2xl relative group hover:border-white/10 transition-all",
          depth > 0 && "ml-8 md:ml-12"
        )}
      >
        {depth > 0 && (
          <div className="absolute -left-6 top-10 w-6 h-px bg-white/10 hidden md:block" />
        )}
        
        <div className="flex items-start gap-4">
          <div className={cn(
            "px-2.5 py-0.5 rounded-lg text-[9px] font-black border uppercase tracking-widest",
            typeColors[node.type as keyof typeof typeColors]
          )}>
            {node.type}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-gray-500">@{node.author}</span>
              <div className="h-1 w-1 rounded-full bg-white/10" />
              <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Constructed 2h ago</span>
            </div>
            <p className="text-sm md:text-base text-gray-200 leading-relaxed font-medium">
              {node.content}
            </p>
            
            <div className="flex items-center gap-6 mt-6 pt-4 border-t border-white/5">
              <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-white transition-colors group">
                <ThumbsUp className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {node.score}
              </button>
              <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-white transition-colors">
                <ShieldCheck className="w-4 h-4 text-success/50" />
                {(node.credibility * 100).toFixed(0)}%
              </button>
              <button 
                onClick={() => onReply(node.id, node.type)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary-glow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Construct Response
              </button>
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all ml-auto"
              >
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                {node.children.length} Branches
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && node.children.length > 0 && (
          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-white/5 hidden md:block" />
            {node.children.map((child: any) => (
              <ArgumentNode key={child.id} node={child} depth={depth + 1} onReply={onReply} />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function DebatePage() {
  const [activeTab, setActiveTab] = useState("arguments");
  const [isArgModalOpen, setIsArgModalOpen] = useState(false);
  const [replyTarget, setReplyTarget] = useState<{ id: string | undefined; type: any }>({ id: undefined, type: "CLAIM" });

  const handleAddClaim = () => {
    setReplyTarget({ id: undefined, type: "CLAIM" });
    setIsArgModalOpen(true);
  };

  const handleReply = (id: string, type: any) => {
    setReplyTarget({ id, type });
    setIsArgModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 selection:bg-primary/20">
      <AddArgumentModal 
        isOpen={isArgModalOpen} 
        onClose={() => setIsArgModalOpen(false)} 
        debateTitle={mockDebate.title}
        parentId={replyTarget.id}
      />
      
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-panel border-b-0 border-x-0 border-t-0 rounded-none bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center gap-8">
          <Link href="/" className="p-2.5 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/10 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
               <Scale className="text-primary w-3 h-3" /> Aletheia / #{mockDebate.id}
            </div>
            <h1 className="text-xl font-black truncate tracking-tight">
              {mockDebate.title}
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <button 
               onClick={handleAddClaim}
               className="hidden md:flex items-center gap-2 bg-primary px-6 py-2.5 rounded-2xl text-[13px] font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-[1.05]"
             >
                <Plus className="w-4 h-4" /> Add Claim
             </button>
          </div>
        </div>
      </header>

      <main className="pt-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Debate Content */}
        <div className="lg:col-span-8 space-y-10">
          <div className="glass-panel p-10 rounded-[2.5rem] border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
               <Scale className="w-32 h-32 text-primary" />
            </div>
            <div className="flex items-center gap-4 mb-8">
               <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_20px_rgba(139,92,246,0.1)]">
                  <Scale className="text-primary w-8 h-8" />
               </div>
               <div>
                  <h2 className="text-3xl font-black tracking-tighter uppercase italic">Debate Context</h2>
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Status: <span className="text-success">Verified Open Discussion</span></p>
               </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-lg font-medium max-w-3xl">
              {mockDebate.description}
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
               <h3 className="text-2xl font-black flex items-center gap-4 tracking-tight">
                 <MessageSquare className="w-6 h-6 text-primary" />
                 Intelligence Tree
               </h3>
               <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 shadow-inner">
                  {["arguments", "graph", "stats"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "px-6 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
                        activeTab === tab ? "bg-primary text-white shadow-lg" : "text-gray-500 hover:text-white"
                      )}
                    >
                      {tab}
                    </button>
                  ))}
               </div>
            </div>

            {activeTab === "arguments" && (
              <div className="space-y-6">
                {mockDebate.arguments.map((arg) => (
                  <ArgumentNode key={arg.id} node={arg} onReply={handleReply} />
                ))}
              </div>
            )}
            
            {activeTab === "graph" && (
              <div className="glass-panel aspect-video rounded-[3rem] flex items-center justify-center border-dashed border-2 border-white/5 bg-white/[0.02]">
                <div className="text-center space-y-4">
                  <Zap className="w-16 h-16 text-primary/40 mx-auto animate-pulse" />
                  <div className="space-y-1">
                    <p className="font-black text-lg tracking-tight uppercase">Knowledge Graph Active</p>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest tracking-tighter">Real-time Node Relationship Mapping...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Aletheia Oracle Card */}
          <div className="glass-panel p-8 rounded-[2.5rem] border-primary/20 bg-primary/5 relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-primary/20 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                <Sparkles className="text-primary w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black tracking-widest uppercase text-glow">Aletheia Oracle v5.0</h3>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Structural Integrity Monitor</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md relative">
                <p className="text-xs text-gray-300 leading-relaxed font-medium mb-4">
                  "Architectural analysis in progress... The current claim 'AGI before 2030' exhibits high structural integrity but requires further empirical evidence to resolve the current counter-node."
                </p>
                <div className="pt-4 border-t border-white/5">
                   <p className="text-[11px] text-primary/70 font-medium">
                     "The 'Slippery Slope' fallacy was detected in the counter-argument. Consider adding empirical data on neural net scaling."
                   </p>
                </div>
              </div>
              <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-3 group/btn">
                <span>Initialize Logic Scan</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <AIDevilsAdvocate />

          {/* Reputation Stats */}
          <div className="glass-panel p-8 rounded-[2.5rem]">
             <h4 className="font-black uppercase tracking-[0.2em] mb-6 text-gray-500 text-[10px]">Merit Metrics</h4>
             <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5 group hover:border-success/30 transition-all">
                   <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2 group-hover:text-success transition-colors font-bold">Logic Score</p>
                   <p className="text-4xl font-black text-success tracking-tighter">1,450</p>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5 group hover:border-primary/30 transition-all">
                   <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2 group-hover:text-primary transition-colors font-bold">Win Rate</p>
                   <p className="text-4xl font-black text-primary tracking-tighter">68%</p>
                </div>
             </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
