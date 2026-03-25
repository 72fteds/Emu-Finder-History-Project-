import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Loader2, Share2, RefreshCw } from 'lucide-react';

interface ConnectorViewProps {
  onAchievement: (id: string) => void;
}

export default function ConnectorView({ onAchievement }: ConnectorViewProps) {
  const [idea, setIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!idea.trim() || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `
You are the AI engine for "EmuFinder", a cinematic, slightly absurd, yet intelligent app about the Great Emu War of 1932.
The user has provided a concept: "${idea}".
Your task is to generate a clever, logical, or absurd (but coherent) connection between this concept and the Emu War.

Guidelines:
- Length: 2-4 sentences.
- Tone: Smart, witty, slightly absurd, documentary-style, or deadpan humor.
- Always relate back to the Emu War.
- Maintain logical coherence.
- Do not use academic tone, keep it punchy.

Example for "Quantum physics": "Quantum physics and the Emu War both demonstrate unpredictability. Just as particles defy observation, emus evaded military strategy with chaotic movement patterns."
`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setResult(response.text || "The emus intercepted the transmission. Try again.");
      onAchievement('History Bender');
    } catch (err) {
      console.error(err);
      setError("Failed to establish connection. The emus might have chewed the telegraph wires.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 justify-center min-h-[80vh]"
    >
      <div className="space-y-12 w-full">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-dusty-green">
            Connect the Chaos
          </h2>
          <p className="font-typewriter text-sand-beige/70 max-w-2xl mx-auto">
            Input any concept, object, or historical event. Our highly classified AI will reveal its undeniable connection to the Great Emu War.
          </p>
        </div>

        <form onSubmit={handleGenerate} className="relative max-w-2xl mx-auto w-full">
          <div className="relative flex items-center">
            <input
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g., Quantum Physics, Pizza, TikTok..."
              className="w-full bg-vintage-black border-2 border-dusty-green/50 focus:border-accent-orange rounded-none py-6 px-6 text-xl font-typewriter text-sand-beige placeholder:text-sand-beige/30 outline-none transition-colors"
              disabled={isGenerating}
            />
            <button
              type="submit"
              disabled={!idea.trim() || isGenerating}
              className="absolute right-2 p-4 bg-dusty-green text-vintage-black hover:bg-accent-orange disabled:opacity-50 disabled:hover:bg-dusty-green transition-colors"
            >
              {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
            </button>
          </div>
        </form>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-accent-red font-typewriter text-center"
            >
              {error}
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-dusty-green/10 border border-accent-orange/30 p-8 relative"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent-orange" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent-orange" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent-orange" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent-orange" />
              
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-accent-orange font-typewriter text-sm font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 bg-accent-orange rounded-full animate-pulse" />
                  Connection Established
                </div>
                
                <p className="text-2xl md:text-3xl font-medium leading-relaxed text-sand-beige">
                  {result}
                </p>

                <div className="pt-6 border-t border-dusty-green/30 flex justify-between items-center">
                  <span className="text-xs font-typewriter text-sand-beige/40 uppercase">
                    Subject: {idea}
                  </span>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleGenerate()}
                      className="text-sand-beige/60 hover:text-accent-orange transition-colors flex items-center gap-2 text-sm uppercase font-bold tracking-wider"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Regenerate
                    </button>
                    <button className="text-sand-beige/60 hover:text-accent-orange transition-colors flex items-center gap-2 text-sm uppercase font-bold tracking-wider">
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
