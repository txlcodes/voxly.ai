import React from 'react';
import { useLiveGemini } from '../hooks/useLiveGemini';
import AudioVisualizer from './AudioVisualizer';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const DemoSection = () => {
  const { isConnected, isSpeaking, connect, disconnect, volume } = useLiveGemini();
  const [isHovered, setIsHovered] = React.useState(false);

  const handleToggle = () => {
    if (isConnected) {
      disconnect();
    } else {
      connect();
    }
  };

  return (
    <section id="demo" className="py-24 relative overflow-hidden">
        {/* Background ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                    Experience the Future of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Conversational Real Estate</span>
                </h2>
                <p className="text-zinc-400 mb-12 max-w-2xl mx-auto text-lg">
                    Talk to Voxly now. It can qualify leads, answer property questions, and schedule viewings just like your best agent.
                </p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative mx-auto w-full max-w-md aspect-square md:aspect-video rounded-3xl glass-panel p-8 flex flex-col items-center justify-center border border-white/10 shadow-2xl"
            >
                
                {/* Status Indicator */}
                <div className="absolute top-6 left-6 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                        {isConnected ? 'LIVE CONNECTION' : 'DISCONNECTED'}
                    </span>
                </div>

                {/* Central Interaction Element */}
                <div className="relative group">
                     {/* Outer Ring Animation */}
                    <div className={`absolute inset-0 rounded-full border border-indigo-500/30 scale-150 transition-transform duration-1000 ${isConnected ? 'animate-[spin_10s_linear_infinite]' : 'opacity-0'}`} />
                    <div className={`absolute inset-0 rounded-full border border-purple-500/20 scale-[1.8] transition-transform duration-1000 ${isConnected ? 'animate-[spin_15s_linear_infinite_reverse]' : 'opacity-0'}`} />

                    <button
                        onClick={handleToggle}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isConnected 
                            ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50' 
                            : 'bg-white text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]'
                        }`}
                    >
                        {isConnected ? (
                            <MicOff className="w-8 h-8" />
                        ) : (
                            <Mic className="w-8 h-8" />
                        )}
                    </button>
                </div>

                {/* Visualizer & Prompt */}
                <div className="mt-12 h-16 flex flex-col items-center justify-center gap-4">
                    {isConnected ? (
                        <>
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-medium text-zinc-500">USER</span>
                                <AudioVisualizer isActive={!isSpeaking && isConnected} volume={volume} />
                                <div className="h-4 w-[1px] bg-zinc-800" />
                                <AudioVisualizer isActive={isSpeaking} volume={isSpeaking ? 150 : 20} />
                                <span className="text-xs font-medium text-indigo-400">VOXLY</span>
                            </div>
                            <p className="text-sm text-zinc-400 animate-pulse mt-2">Listening...</p>
                        </>
                    ) : (
                        <p className="text-zinc-500 text-sm font-medium">Click microphone to start conversation</p>
                    )}
                </div>
            </motion.div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-600">
                <span>Powered by Gemini 2.5 Flash</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>Sub-500ms Latency</span>
            </div>
        </div>
    </section>
  );
};

export default DemoSection;