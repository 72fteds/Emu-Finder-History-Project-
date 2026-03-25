import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import HomeView from './components/HomeView';
import TrackerView from './components/TrackerView';
import ConnectorView from './components/ConnectorView';
import TacticalMapView from './components/TacticalMapView';
import PublicationView from './components/PublicationView';
import { Bird, Award, Map as MapIcon, BookOpen } from 'lucide-react';

export type ViewState = 'home' | 'tracker' | 'connector' | 'map' | 'publication';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [achievements, setAchievements] = useState<string[]>([]);
  const [toast, setToast] = useState<{ id: string, message: string } | null>(null);

  const addAchievement = (id: string) => {
    if (!achievements.includes(id)) {
      setAchievements(prev => [...prev, id]);
      setToast({ id: Date.now().toString(), message: `Achievement Unlocked: ${id}` });
    }
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen bg-vintage-black text-sand-beige selection:bg-accent-orange selection:text-vintage-black font-sans">
      <div className="film-grain" />
      
      {/* Header / Nav */}
      <header className="fixed top-0 left-0 w-full p-6 z-40 flex justify-between items-center pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 pointer-events-auto cursor-pointer group"
          onClick={() => setCurrentView('home')}
        >
          <Bird className="w-8 h-8 text-accent-orange group-hover:rotate-12 transition-transform" />
          <span className="font-typewriter text-xl font-bold tracking-widest uppercase hidden sm:inline-block">EmuFinder</span>
        </motion.div>

        {currentView !== 'home' && (
          <motion.nav 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pointer-events-auto flex gap-4 sm:gap-6 flex-wrap justify-end"
          >
            <button 
              onClick={() => setCurrentView('tracker')}
              className={`text-xs sm:text-sm uppercase tracking-widest font-bold transition-colors ${currentView === 'tracker' ? 'text-accent-orange' : 'text-sand-beige/50 hover:text-sand-beige'}`}
            >
              Tracker
            </button>
            <button 
              onClick={() => setCurrentView('map')}
              className={`text-xs sm:text-sm uppercase tracking-widest font-bold transition-colors flex items-center gap-1 ${currentView === 'map' ? 'text-accent-orange' : 'text-sand-beige/50 hover:text-sand-beige'}`}
            >
              <MapIcon className="w-4 h-4 hidden sm:inline-block" /> Map
            </button>
            <button 
              onClick={() => setCurrentView('connector')}
              className={`text-xs sm:text-sm uppercase tracking-widest font-bold transition-colors ${currentView === 'connector' ? 'text-accent-orange' : 'text-sand-beige/50 hover:text-sand-beige'}`}
            >
              Connector
            </button>
            <button 
              onClick={() => setCurrentView('publication')}
              className={`text-xs sm:text-sm uppercase tracking-widest font-bold transition-colors flex items-center gap-1 ${currentView === 'publication' ? 'text-accent-orange' : 'text-sand-beige/50 hover:text-sand-beige'}`}
            >
              <BookOpen className="w-4 h-4 hidden sm:inline-block" /> About
            </button>
          </motion.nav>
        )}
      </header>

      {/* Main Content Area */}
      <main className="relative pt-24 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <HomeView key="home" onNavigate={setCurrentView} />
          )}
          {currentView === 'tracker' && (
            <TrackerView key="tracker" onAchievement={addAchievement} />
          )}
          {currentView === 'map' && (
            <TacticalMapView key="map" onAchievement={addAchievement} />
          )}
          {currentView === 'connector' && (
            <ConnectorView key="connector" onAchievement={addAchievement} />
          )}
          {currentView === 'publication' && (
            <PublicationView key="publication" />
          )}
        </AnimatePresence>
      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-dusty-green border border-accent-orange p-4 flex items-center gap-3 shadow-2xl"
          >
            <Award className="w-6 h-6 text-accent-orange" />
            <span className="font-typewriter font-bold uppercase tracking-wider text-sm">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
