import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_EVENTS } from '../data/timeline';
import { Target, Skull, Zap, Activity, Share2 } from 'lucide-react';

interface TrackerViewProps {
  onAchievement: (id: string) => void;
}

export default function TrackerView({ onAchievement }: TrackerViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentEvent = TIMELINE_EVENTS[currentIndex];

  useEffect(() => {
    if (currentIndex === TIMELINE_EVENTS.length - 1) {
      onAchievement('Emu Strategist');
    }
  }, [currentIndex, onAchievement]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 flex flex-col max-w-7xl mx-auto w-full p-6 gap-8"
    >
      {/* Timeline Control */}
      <div className="w-full space-y-4 bg-vintage-black/50 p-6 border border-dusty-green/30 rounded-lg backdrop-blur-sm">
        <div className="flex justify-between text-sm font-typewriter text-sand-beige/60 uppercase tracking-wider">
          <span>{TIMELINE_EVENTS[0].date}</span>
          <span className="text-accent-orange font-bold">{currentEvent.date}</span>
          <span>{TIMELINE_EVENTS[TIMELINE_EVENTS.length - 1].date}</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max={TIMELINE_EVENTS.length - 1} 
          value={currentIndex}
          onChange={(e) => setCurrentIndex(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        {/* Main Event Display */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentEvent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-dusty-green">
                  {currentEvent.title}
                </h2>
                <p className="text-xl md:text-2xl font-typewriter text-sand-beige/80 mt-4 leading-relaxed">
                  {currentEvent.description}
                </p>
              </div>

              {/* Core Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard 
                  icon={<Target className="text-accent-orange" />}
                  label="Emus Encountered"
                  value={currentEvent.stats.emusEncountered.toLocaleString()}
                />
                <StatCard 
                  icon={<Skull className="text-accent-red" />}
                  label="Emus Defeated"
                  value={currentEvent.stats.emusDefeated.toLocaleString()}
                />
                <StatCard 
                  icon={<Zap className="text-yellow-500" />}
                  label="Rounds Fired"
                  value={currentEvent.stats.roundsFired.toLocaleString()}
                />
                <StatCard 
                  icon={<Activity className="text-dusty-green" />}
                  label="Frustration Level"
                  value={`${currentEvent.stats.frustration}%`}
                  isProgress
                  progressValue={currentEvent.stats.frustration}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fun Metrics Panel */}
        <div className="space-y-6">
          <div className="bg-dusty-green/10 border border-dusty-green/30 p-6 rounded-lg space-y-6">
            <h3 className="font-typewriter text-accent-orange uppercase tracking-widest text-sm font-bold border-b border-dusty-green/30 pb-2">
              Tactical Metrics
            </h3>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEvent.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <MetricRow label="Accuracy vs Emu Speed" value={currentEvent.metrics.accuracy} />
                <MetricRow label="Bullets per Emu" value={currentEvent.metrics.bulletsPerEmu} />
                <MetricRow label="War Efficiency Rating" value={currentEvent.metrics.efficiency} />
                <MetricRow label="Emu Dominance Index" value={currentEvent.metrics.dominance} highlight />
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="w-full py-4 border border-sand-beige/20 hover:border-accent-orange hover:text-accent-orange transition-colors flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm group">
            <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Share SitRep
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, label, value, isProgress, progressValue }: { icon: React.ReactNode, label: string, value: string | number, isProgress?: boolean, progressValue?: number }) {
  return (
    <div className="bg-vintage-black/80 border border-sand-beige/10 p-4 rounded-lg flex flex-col gap-2 relative overflow-hidden">
      <div className="flex items-center gap-2 text-sand-beige/60">
        {icon}
        <span className="text-xs uppercase tracking-wider font-bold">{label}</span>
      </div>
      <div className="text-2xl md:text-3xl font-black tracking-tight">
        {value}
      </div>
      {isProgress && (
        <div className="absolute bottom-0 left-0 h-1 bg-dusty-green/30 w-full">
          <motion.div 
            className="h-full bg-accent-red"
            initial={{ width: 0 }}
            animate={{ width: `${progressValue}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
    </div>
  );
}

function MetricRow({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-sand-beige/5 last:border-0">
      <span className="text-sm text-sand-beige/70">{label}</span>
      <span className={`font-typewriter font-bold ${highlight ? 'text-accent-orange' : 'text-sand-beige'}`}>
        {value}
      </span>
    </div>
  );
}
