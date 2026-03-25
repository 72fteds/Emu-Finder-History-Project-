import { motion } from 'motion/react';
import { Info, Quote } from 'lucide-react';

export default function PublicationView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 py-12"
    >
      <div className="bg-[#DCD0C0] text-[#2C2C2C] p-8 md:p-16 rounded-sm shadow-2xl relative overflow-hidden">
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
        
        {/* Typewriter ribbon smudges */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-black/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[#4A5D4E]/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-10">
          <div className="text-center space-y-4 border-b-2 border-[#2C2C2C]/20 pb-8">
            <div className="flex justify-center mb-6">
              <Info className="w-8 h-8 text-[#8B261A]/80" />
            </div>
            <h1 className="font-typewriter text-3xl md:text-5xl font-bold tracking-tighter text-[#1A1A1A]">
              ABOUT THIS PROJECT
            </h1>
            <div className="pt-4 flex items-center justify-center gap-4 text-sm font-typewriter font-bold uppercase tracking-widest text-[#2C2C2C]/60">
              <span>Created by Theodore Walsh</span>
            </div>
          </div>

          <div className="font-typewriter text-lg leading-relaxed space-y-6 text-[#2C2C2C]/90">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#8B261A]">
              T
            </p>
            <p>
              his application was developed to document the sheer absurdity of the 1932 Great Emu War. While the Australian military had Lewis machine guns and 10,000 rounds of ammunition, I had React, Tailwind CSS, and a looming deadline. I'd like to think my code is slightly more effective than Major Meredith's tactics.
            </p>

            <div className="my-8 px-8 py-6 border-l-4 border-[#8B261A] bg-[#2C2C2C]/5 relative">
              <Quote className="absolute top-2 left-2 w-8 h-8 text-[#8B261A]/20" />
              <p className="italic text-xl relative z-10">
                "Thanks to Mr. Gould for letting me waste my time on this highly specific, incredibly chaotic piece of history instead of doing a standard presentation."
              </p>
              <p className="text-sm mt-4 font-bold uppercase tracking-wider">— Theodore Walsh</p>
            </div>

            <p className="pt-8 border-t border-[#2C2C2C]/20 font-bold text-center">
              Grade: Hopefully an A.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
