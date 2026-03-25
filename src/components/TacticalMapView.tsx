import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, AlertTriangle, Crosshair } from 'lucide-react';

interface TacticalMapViewProps {
  onAchievement: (id: string) => void;
}

export default function TacticalMapView({ onAchievement }: TacticalMapViewProps) {
  const [blast, setBlast] = useState<{ x: number; y: number; emus: number; effectiveness: number } | null>(null);
  const [isTargeting, setIsTargeting] = useState(false);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // High density zone is Western Australia (left side of the map)
    const isHighDensity = x > 15 && x < 45 && y > 25 && y < 65;
    
    let emusKilled = 0;
    if (isHighDensity) {
      // High density (Western Australia)
      emusKilled = Math.floor(Math.random() * 15000) + 2000;
      onAchievement('Tactical Nuke');
    } else {
      // Low density (Eastern Australia / Ocean)
      emusKilled = Math.floor(Math.random() * 45);
    }

    const historicalKills = 986;
    const effectiveness = ((emusKilled - historicalKills) / historicalKills) * 100;

    setBlast({ x, y, emus: emusKilled, effectiveness });
    setIsTargeting(true);
    
    setTimeout(() => setIsTargeting(false), 500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 flex flex-col max-w-6xl mx-auto w-full p-6 gap-8"
    >
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-dusty-green flex items-center justify-center gap-4">
          <Target className="w-10 h-10 text-accent-orange" />
          Global Emu Density Radar
        </h2>
        <p className="font-typewriter text-sand-beige/70 max-w-2xl mx-auto">
          Select a target coordinates to deploy a theoretical strike. Compare your tactical efficiency against the historical 1932 military campaign.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 relative bg-vintage-black border-2 border-dusty-green/50 rounded-lg overflow-hidden cursor-crosshair group" onClick={handleMapClick}>
          {/* Radar scanning effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(20,20,20,0.8)_100%)] pointer-events-none z-10" />
          <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-dusty-green/20 -translate-y-1/2 -translate-x-1/2 rotate-45 pointer-events-none z-10" />
          <div className="absolute top-1/2 left-1/2 w-[2px] h-[200%] bg-dusty-green/20 -translate-y-1/2 -translate-x-1/2 rotate-45 pointer-events-none z-10" />
          
          {/* Australia Map SVG */}
          <svg viewBox="0 0 1000 800" className="w-full h-auto opacity-40 group-hover:opacity-60 transition-opacity">
            {/* Australia Mainland */}
            <path d="M 330 180 C 380 120, 480 140, 520 80 C 580 100, 620 150, 680 120 C 720 180, 780 200, 820 280 C 850 380, 880 480, 820 580 C 780 620, 720 680, 650 620 C 580 650, 520 580, 450 550 C 380 600, 320 620, 250 550 C 180 480, 150 380, 180 280 C 220 220, 280 250, 330 180 Z" fill="currentColor" className="text-dusty-green" />
            {/* Tasmania */}
            <path d="M 680 700 C 720 680, 760 720, 740 760 C 700 780, 660 740, 680 700 Z" fill="currentColor" className="text-dusty-green" />
          </svg>

          {/* Heatmap overlay for Western Australia */}
          <div className="absolute top-[35%] left-[18%] w-[25%] h-[35%] bg-accent-orange/30 blur-3xl rounded-full pointer-events-none z-10" />

          {/* Crosshair follow cursor (CSS only via hover) */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-20">
            <div className="w-full h-full relative">
              <div className="absolute border border-accent-orange/50 w-8 h-8 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ left: 'var(--mouse-x, 50%)', top: 'var(--mouse-y, 50%)' }} />
            </div>
          </div>

          <AnimatePresence>
            {blast && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: isTargeting ? 1.5 : 1, opacity: isTargeting ? 1 : 0.8 }}
                exit={{ opacity: 0 }}
                className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 flex items-center justify-center"
                style={{ left: `${blast.x}%`, top: `${blast.y}%` }}
              >
                <div className="absolute inset-0 border-2 border-accent-red rounded-full animate-ping" />
                <div className="absolute inset-2 bg-accent-orange/50 rounded-full blur-sm" />
                <Crosshair className="w-8 h-8 text-sand-beige relative z-10" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-dusty-green/10 border border-dusty-green/30 p-6 rounded-lg min-h-[300px] flex flex-col">
            <h3 className="font-typewriter text-accent-orange uppercase tracking-widest text-sm font-bold border-b border-dusty-green/30 pb-2 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Strike Assessment
            </h3>
            
            {blast ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 flex-1 flex flex-col justify-center"
              >
                <div className="space-y-1">
                  <p className="text-xs text-sand-beige/60 uppercase tracking-wider">Target Coordinates</p>
                  <p className="font-typewriter text-lg">{blast.x.toFixed(2)}°E, {blast.y.toFixed(2)}°S</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-sand-beige/60 uppercase tracking-wider">Emus Eliminated</p>
                  <p className="text-4xl font-black text-accent-red">{blast.emus.toLocaleString()}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-dusty-green/30">
                  <p className="text-xs text-sand-beige/60 uppercase tracking-wider">Historical Comparison (1932)</p>
                  <div className="flex justify-between items-end">
                    <p className="font-typewriter text-sm">Military Kills: 986</p>
                    <p className={`font-bold ${blast.effectiveness > 0 ? 'text-dusty-green' : 'text-accent-red'}`}>
                      {blast.effectiveness > 0 ? '+' : ''}{blast.effectiveness.toFixed(1)}%
                    </p>
                  </div>
                  <p className="text-xs text-sand-beige/50 italic mt-2">
                    {blast.emus > 986 
                      ? "Commander, your ruthless efficiency far surpasses Major Meredith's campaign."
                      : "A dismal failure. The emus continue their reign of terror."}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-sand-beige/30 font-typewriter text-sm text-center">
                Awaiting target coordinates.<br/>Click map to initiate strike.
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
