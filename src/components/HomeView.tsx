import { motion } from 'motion/react';
import { Crosshair, Link2 } from 'lucide-react';
import { ViewState } from '../App';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full border border-sand-beige/20 animate-[spin_60s_linear_infinite]" />
        <div className="absolute w-[600px] h-[600px] rounded-full border border-sand-beige/20 animate-[spin_40s_linear_infinite_reverse]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="space-y-4"
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-sand-beige to-dusty-green">
            EmuFinder
          </h1>
          <p className="font-typewriter text-xl md:text-2xl text-accent-orange tracking-widest uppercase">
            Track the war. Connect the chaos.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button
            onClick={() => onNavigate('tracker')}
            className="group relative px-8 py-4 bg-dusty-green text-sand-beige font-bold uppercase tracking-widest overflow-hidden border border-dusty-green hover:border-accent-orange transition-colors w-full sm:w-auto flex items-center justify-center gap-3"
          >
            <div className="absolute inset-0 bg-accent-orange translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Crosshair className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Track the War</span>
          </button>

          <button
            onClick={() => onNavigate('connector')}
            className="group relative px-8 py-4 bg-transparent text-sand-beige font-bold uppercase tracking-widest overflow-hidden border border-sand-beige/30 hover:border-accent-orange transition-colors w-full sm:w-auto flex items-center justify-center gap-3"
          >
            <div className="absolute inset-0 bg-accent-orange/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Link2 className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Connect an Idea</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
