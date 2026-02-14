
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Music, Pause, Play, Sparkles, ChevronRight } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import ValentineCard from './components/ValentineCard';
import { AppState, Position } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.BUILDUP_1);
  const [noButtonPos, setNoButtonPos] = useState<Position>({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); 
    audioRef.current.loop = true;
    
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleYes = useCallback(() => {
    setAppState(AppState.ACCEPTED);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff', '#ffb6c1']
    });
    
    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setNoButtonPos({ x: newX, y: newY });
  }, []);

  const nextStep = () => {
    if (appState === AppState.BUILDUP_1) setAppState(AppState.BUILDUP_2);
    else if (appState === AppState.BUILDUP_2) setAppState(AppState.PROPOSAL);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-100 to-rose-100 flex items-center justify-center p-4">
      <FloatingHearts count={appState === AppState.ACCEPTED ? 60 : 25} intensity={appState === AppState.ACCEPTED ? 2.5 : 1} />

      <button 
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white/60 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition-all group border border-rose-200"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-rose-500" />
        ) : (
          <Play className="w-6 h-6 text-rose-500 fill-rose-500" />
        )}
      </button>

      <AnimatePresence mode="wait">
        {appState === AppState.BUILDUP_1 && (
          <motion.div
            key="buildup1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="z-10 text-center space-y-8"
          >
            <h1 className="text-4xl md:text-6xl font-serif-elegant italic text-rose-900 leading-tight px-4">
              "Babe, I have something important <br /> to ask you..."
            </h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextStep}
              className="px-8 py-3 bg-white/40 backdrop-blur-sm border border-rose-200 rounded-full text-rose-600 font-medium flex items-center gap-2 mx-auto hover:bg-white/60 transition-all"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}

        {appState === AppState.BUILDUP_2 && (
          <motion.div
            key="buildup2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            className="z-10 text-center space-y-8"
          >
            <h1 className="text-4xl md:text-6xl font-serif-elegant italic text-rose-900 leading-tight px-4 max-w-4xl mx-auto">
              "You’ve made my world brighter in ways <br /> you don’t even realize."
            </h1>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextStep}
              className="px-8 py-3 bg-white/40 backdrop-blur-sm border border-rose-200 rounded-full text-rose-600 font-medium flex items-center gap-2 mx-auto hover:bg-white/60 transition-all"
            >
              One more thing... <ChevronRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}

        {appState === AppState.PROPOSAL && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="z-10 w-full max-w-2xl"
          >
            <ValentineCard 
              onYes={handleYes} 
              onNoHover={moveNoButton} 
              noButtonPos={noButtonPos}
              recipientName="Babe"
            />
          </motion.div>
        )}

        {appState === AppState.ACCEPTED && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 text-center space-y-8 px-4"
          >
            <div className="relative inline-block">
              <Heart className="w-24 h-24 text-rose-600 fill-rose-600 animate-pulse mx-auto" />
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute inset-0 bg-rose-400 rounded-full blur-3xl -z-10"
              />
            </div>
            
            <h1 className="text-5xl md:text-8xl font-romantic text-rose-600 drop-shadow-xl leading-tight">
              My Heart is Yours, Babe.
            </h1>
            
            <p className="text-xl md:text-3xl text-rose-900/90 font-serif-elegant italic max-w-2xl mx-auto leading-relaxed">
              "You just made me the luckiest person alive. I don't just want to be your Valentine; I want to be your forever."
            </p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="flex flex-col items-center gap-4"
            >
              <div className="h-px w-24 bg-rose-300 mb-2" />
              <div className="flex items-center gap-3 text-rose-500 font-romantic text-4xl">
                <span>Babe</span>
              </div>
              <p className="text-rose-400/80 font-light tracking-widest uppercase text-sm">Always & Forever</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.3)_100%)]" />
    </div>
  );
};

export default App;
