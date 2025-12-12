import React from 'react';
import { Database, ArrowRight, Check, RefreshCw, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const CRMIntegration = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6 text-indigo-400">
            <RefreshCw className="w-3 h-3 animate-[spin_3s_linear_infinite]" /> 
            <span className="text-xs font-medium uppercase tracking-wider">Real-time Sync</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Your CRM, now on <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Autopilot</span>
          </h2>
          
          <p className="text-lg text-zinc-400 mb-8 leading-relaxed max-w-lg">
            Forget manual data entry. Voxly captures every detail from client calls—budget, timeline, preferences—and instantly populates your CRM. Turn conversations into structured data that drives revenue.
          </p>

          <div className="space-y-5 mb-10">
            {[
              { text: "Instant Call Logging & Transcription", desc: "Every word recorded and searchable." },
              { text: "Auto-tagging based on Lead Intent", desc: "Know who's ready to buy immediately." },
              { text: "Direct Appointment Booking", desc: "Syncs with Google & Outlook calendars." },
            ].map((item, i) => (
              <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                  className="flex gap-4 group"
              >
                <div className="mt-1 w-6 h-6 rounded-full bg-green-500/10 flex-shrink-0 flex items-center justify-center border border-green-500/20 group-hover:bg-green-500/20 transition-colors">
                  <Check className="w-3 h-3 text-green-500" />
                </div>
                <div>
                    <span className="block text-zinc-200 font-medium">{item.text}</span>
                    <span className="block text-zinc-500 text-sm mt-0.5">{item.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="flex items-center gap-2 text-white font-medium border-b border-indigo-500 pb-1 hover:text-indigo-400 hover:border-indigo-400 transition-all group">
            View all 50+ integrations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Right Visual */}
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
        >
          {/* Abstract representation of data flow */}
          <div className="relative z-10 bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden">
            
            {/* Glossy overlay */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none"></div>

            {/* Header of fake CRM */}
            <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-md flex items-center justify-center shadow-lg">
                    <Database className="w-4 h-4 text-white" />
                  </div>
                  <div>
                      <span className="block font-semibold text-white text-sm">Lead Dashboard</span>
                      <span className="block text-[10px] text-zinc-500 uppercase tracking-wider">Pipeline View</span>
                  </div>
               </div>
               <div className="flex gap-1.5">
                 <div className="w-2 h-2 rounded-full bg-red-500/50" />
                 <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                 <div className="w-2 h-2 rounded-full bg-green-500/50" />
               </div>
            </div>

            {/* List Items */}
            <div className="space-y-4">
              {/* Active Lead */}
              <div className="bg-zinc-800/40 border border-indigo-500/30 rounded-xl p-5 relative overflow-hidden shadow-inner group cursor-default hover:bg-zinc-800/60 transition-colors">
                <div className="absolute left-0 top-0 w-1 h-full bg-indigo-500" />
                
                {/* Header Row */}
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs font-bold text-white">SJ</div>
                      <div>
                        <h4 className="font-medium text-white text-sm">Sarah Jenkins</h4>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            <p className="text-[10px] text-zinc-400">Just called • 2m ago</p>
                        </div>
                      </div>
                   </div>
                   <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold uppercase rounded-full border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.2)]">High Intent</span>
                </div>
                
                {/* AI Extracted Data Grid */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                   <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                      <p className="text-[10px] text-zinc-500 uppercase font-semibold mb-1 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-yellow-500" /> Budget
                      </p>
                      <p className="text-sm text-white font-mono tracking-tight">$1.2M - $1.5M</p>
                   </div>
                   <div className="bg-black/40 p-2.5 rounded-lg border border-white/5">
                      <p className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Timeline</p>
                      <p className="text-sm text-white font-mono tracking-tight">ASAP (Relocation)</p>
                   </div>
                </div>
                
                {/* Transcription Snippet */}
                <div className="mt-3 p-2 rounded bg-white/5 border border-white/5">
                    <p className="text-[10px] text-zinc-400 italic">"...looking for a 3-bed in The Heights, modern finish, moving from NY next month..."</p>
                </div>
              </div>

              {/* Inactive leads */}
              {[1, 2].map((_, i) => (
                <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-4 opacity-40 blur-[0.5px]">
                  <div className="flex justify-between mb-2">
                     <div className="h-2 w-24 bg-white/20 rounded" />
                     <div className="h-2 w-12 bg-white/10 rounded" />
                  </div>
                  <div className="h-2 w-1/2 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Decorative elements behind */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-purple-600/20 rounded-full blur-3xl -z-10" />
        </motion.div>

      </div>
    </section>
  );
};

export default CRMIntegration;