import React from 'react';
import { Phone, Calendar, BarChart3, Shield, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Features = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="features" className="py-24 px-6 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for top producers</h2>
          <p className="text-zinc-400 max-w-xl">Every tool you need to automate your inbound and outbound calls, packed into one powerful platform.</p>
        </motion.div>

        <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
            {/* Large Card */}
            <motion.div variants={item} className="md:col-span-2 rounded-3xl glass-panel p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px] group-hover:bg-indigo-500/20 transition-all" />
                <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400">
                        <Phone className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Autonomous Lead Qualification</h3>
                    <p className="text-zinc-400 max-w-md">Voxly engages leads instantly, asking the right questions to determine budget, timeline, and intent before passing them to you. It filters out the noise so you focus on closers.</p>
                </div>
            </motion.div>

            {/* Tall Card */}
            <motion.div variants={item} className="md:row-span-2 rounded-3xl glass-panel p-8 relative overflow-hidden group">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                <div className="relative z-10 h-full flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Smart Scheduling</h3>
                    <p className="text-zinc-400 mb-8">Directly books showings and calls into your Google or Outlook calendar.</p>
                    
                    {/* Fake Calendar UI */}
                    <div className="mt-auto bg-zinc-900 border border-white/5 rounded-xl p-4 transform group-hover:scale-105 transition-transform">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs text-zinc-500">Upcoming</span>
                            <span className="text-xs text-zinc-500">Today</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-zinc-800/50 border border-white/5">
                                <div className="w-1 h-8 rounded-full bg-green-500" />
                                <div>
                                    <div className="text-xs font-medium text-white">Viewing: 124 Main St</div>
                                    <div className="text-[10px] text-zinc-500">2:00 PM - Qualified by Voxly</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-zinc-800/50 border border-white/5">
                                <div className="w-1 h-8 rounded-full bg-indigo-500" />
                                <div>
                                    <div className="text-xs font-medium text-white">Listing Consult</div>
                                    <div className="text-[10px] text-zinc-500">4:30 PM - High Intent</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Small Card 1 */}
            <motion.div variants={item} className="rounded-3xl glass-panel p-8 relative overflow-hidden group hover:border-zinc-700 transition-colors">
                 <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-6 text-pink-400">
                    <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Instant Response</h3>
                <p className="text-sm text-zinc-400">Zero latency. Leads are contacted within 5 seconds of submission.</p>
            </motion.div>

             {/* Small Card 2 */}
             <motion.div variants={item} className="rounded-3xl glass-panel p-8 relative overflow-hidden group hover:border-zinc-700 transition-colors">
                 <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
                    <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Analytics Dashboard</h3>
                <p className="text-sm text-zinc-400">Track call sentiment, qualification rates, and booked appointments.</p>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;