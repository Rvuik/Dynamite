
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Position } from '../types';

interface ValentineCardProps {
  onYes: () => void;
  onNoHover: () => void;
  noButtonPos: Position;
  recipientName: string;
}

const ValentineCard: React.FC<ValentineCardProps> = ({ onYes, onNoHover, noButtonPos, recipientName }) => {
  return (
    <div className="bg-white/60 backdrop-blur-2xl rounded-[3rem] p-10 md:p-16 shadow-[0_30px_70px_rgba(255,100,130,0.25)] border border-white/80 text-center relative overflow-hidden group">
      {/* Cinematic corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-rose-100/50 rounded-br-full -translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-rose-100/50 rounded-tl-full translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-700" />

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-8 relative z-10"
      >
        <div className="inline-block relative">
          <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full" 
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl font-light tracking-[0.3em] text-rose-400 uppercase">
            To My Dearest {recipientName}
          </h2>
          <div className="h-px w-16 bg-rose-200 mx-auto" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif-elegant italic text-rose-950 leading-[1.1]">
          Will You Be My <br />
          <span className="text-rose-600 font-romantic not-italic block mt-2 drop-shadow-sm">Valentine?</span>
        </h1>

        <div className="max-w-lg mx-auto space-y-4">
          <p className="text-rose-900/80 text-lg md:text-2xl font-light italic leading-relaxed">
            "In a world of billions, it was always you. You are my home, my peace, and my greatest adventure."
          </p>
          <p className="text-rose-400 font-romantic text-2xl">
            — With all my love
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12 relative min-h-[100px]">
          {/* YES Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(225, 29, 72, 0.3)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onYes}
            className="px-14 py-5 bg-rose-600 text-white rounded-full font-semibold text-2xl shadow-2xl shadow-rose-300 transition-all z-20 flex items-center gap-3"
          >
            YES
            <Heart className="w-6 h-6 fill-white" />
          </motion.button>

          {/* NO Button (Evasive) */}
          <motion.button
            onMouseEnter={onNoHover}
            onClick={onNoHover}
            animate={{
              x: noButtonPos.x !== 0 ? noButtonPos.x - (window.innerWidth / 2) + 75 : 0,
              y: noButtonPos.y !== 0 ? noButtonPos.y - (window.innerHeight / 2) + 50 : 0,
            }}
            transition={{ type: 'spring', damping: 18, stiffness: 200 }}
            className={`px-10 py-4 bg-white/80 text-rose-300 border border-rose-100 rounded-full font-medium text-lg shadow-sm backdrop-blur-sm transition-colors hover:bg-white ${noButtonPos.x !== 0 ? 'fixed z-30' : 'relative z-10'}`}
          >
            No...
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ValentineCard;
