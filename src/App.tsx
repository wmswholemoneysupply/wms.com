/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Twitter, Wallet, Rocket, CheckCircle, Sparkles } from 'lucide-react';

// --- Background Components ---

const Stars = () => {
  const starCount = 80;
  const stars = useMemo(() => {
    return Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3,
      opacity: 0.2 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-0.5 h-0.5 bg-white rounded-full"
          style={{ top: star.top, left: star.left }}
          animate={{
            opacity: [star.opacity * 0.5, star.opacity, star.opacity * 0.5],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const BackgroundGlows = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-900/15 rounded-full blur-[80px]" />
    <div className="absolute bottom-20 -right-20 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[80px]" />
    <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-blue-800/12 rounded-full blur-[80px]" />
  </div>
);

// --- Main Components ---

export default function App() {
  const [twitter, setTwitter] = useState('');
  const [solana, setSolana] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!twitter.trim()) {
      setError('X (Twitter) username is required!');
      return;
    }
    if (!solana.trim() || solana.length < 32) {
      setError('Please enter a valid Solana wallet address (32+ chars)!');
      return;
    }

    // In a real app, this is where we'd hit Firebase or an API
    setIsSubmitted(true);
    setTwitter('');
    setSolana('');
  };

  return (
    <div className="relative min-h-screen bg-[#000814] font-sans selection:bg-blue-500/30">
      <Stars />
      <BackgroundGlows />

      <main className="relative z-10 max-w-[620px] mx-auto px-6 py-12 md:py-24">
        {/* Logo Area */}
        <div className="text-center mb-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-orbitron text-5xl md:text-6xl font-black tracking-[0.2em] text-white drop-shadow-[0_0_15px_rgba(0,140,255,0.8)]"
          >
            WMS
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-blue-400 text-sm tracking-[0.3em] uppercase mt-2 font-medium"
          >
            World Moon Solana
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-block mt-4 px-5 py-1.5 rounded-full bg-blue-900/20 border border-blue-400/40 text-blue-300 text-[10px] tracking-[0.15em] font-semibold"
          >
            ✦ OFFICIAL TOKEN GIVEAWAY ✦
          </motion.div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent my-10" />

        <div className="text-center mb-8">
          <h2 className="text-white text-xl md:text-2xl font-medium mb-2">🎁 Enter the Giveaway</h2>
          <p className="text-blue-200/60 text-sm">10 lucky winners will receive WMS tokens directly to their Solana wallet</p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/10 border border-blue-400/20 text-blue-400/80 text-xs">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]" />
            10 Winners · Limited Spots
          </div>
        </div>

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#051432]/70 border border-blue-500/25 rounded-2xl p-8 md:p-10 backdrop-blur-md shadow-2xl shadow-blue-900/20"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Twitter Handle */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Twitter size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-[#c8e0ff] text-[15px] font-medium leading-none">X (Twitter) Username</div>
                  <div className="text-[#4d7aaa] text-xs mt-1">Apna X account username daalo</div>
                </div>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400 font-bold text-sm pointer-events-none">@</span>
                <input
                  type="text"
                  value={twitter}
                  onChange={(e) => setTwitter(e.target.value)}
                  placeholder="yourhandle"
                  className="w-full bg-[#00143c]/60 border border-blue-500/30 rounded-xl py-3.5 pl-10 pr-4 text-[#e0f0ff] placeholder:text-[#2d5a8a] focus:outline-none focus:border-blue-400/70 focus:ring-4 focus:ring-blue-500/10 transition-all text-sm"
                />
              </div>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-3 py-2 text-[#2d4f7a] text-[10px] uppercase tracking-widest font-bold">
              <div className="flex-1 h-px bg-blue-500/20" />
              AND
              <div className="flex-1 h-px bg-blue-500/20" />
            </div>

            {/* Solana Address */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Wallet size={16} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-[#c8e0ff] text-[15px] font-medium leading-none">Solana Wallet Address</div>
                  <div className="text-[#4d7aaa] text-xs mt-1">WMS tokens yahan bheje jayenge</div>
                </div>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400 font-bold text-sm pointer-events-none">◎</span>
                <input
                  type="text"
                  value={solana}
                  onChange={(e) => setSolana(e.target.value)}
                  placeholder="e.g. 7xKX...mN9p"
                  className="w-full bg-[#00143c]/60 border border-blue-500/30 rounded-xl py-3.5 pl-10 pr-4 text-[#e0f0ff] placeholder:text-[#2d5a8a] focus:outline-none focus:border-blue-400/70 focus:ring-4 focus:ring-blue-500/10 transition-all text-sm font-mono tracking-tight"
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-red-400 text-xs text-center"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              className="relative w-full group overflow-hidden bg-gradient-to-r from-blue-700 via-blue-500 to-blue-700 bg-[length:200%_auto] rounded-xl py-4 text-white font-bold tracking-widest text-sm md:text-base shadow-[0_0_20px_rgba(0,100,255,0.4)] hover:shadow-[0_0_35px_rgba(0,140,255,0.6)] hover:-translate-y-0.5 active:scale-[0.98] transition-all animate-[background-pan_3s_linear_infinite]"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                <Sparkles size={18} />
                ENTER GIVEAWAY
                <Sparkles size={18} />
              </div>
              {/* Shine effect */}
              <div className="absolute top-0 -left-full w-1/2 h-full bg-white/10 skew-x-[-20deg] group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
            </button>
          </form>

          {/* Success Message */}
          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-8 p-6 text-center bg-blue-500/10 border border-blue-400/30 rounded-xl"
              >
                <div className="flex justify-center mb-3">
                  <Rocket className="text-blue-400 animate-bounce" size={40} />
                </div>
                <div className="text-[#7ecfff] text-lg font-bold mb-1">Entry Submitted!</div>
                <p className="text-[#4d7aaa] text-sm">Aapki entry register ho gayi. Winners announce honge jaldi!</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-blue-400/80 hover:text-blue-300 text-xs underline"
                >
                  Submit another entry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <footer className="mt-12 text-center">
          <div className="text-blue-900/40 text-[10px] leading-relaxed uppercase tracking-widest font-medium">
            wms.com · Official Giveaway · Powered by Solana<br />
            Sirf genuine entries valid hongi. Ek X account per ek entry.
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes background-pan {
          from { background-position: 0% center; }
          to { background-position: 200% center; }
        }
        @keyframes shine {
          from { left: -100%; }
          to { left: 200%; }
        }
      `}</style>
    </div>
  );
}
