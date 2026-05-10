import { motion } from 'motion/react';

const LOGOS = [
  'LUMINARY', 'TECHFLOW', 'ZENITH', 'VIBESTYLE', 'QUANTUM', 'NEXUS', 'SYNERGY', 'ORACLE'
];

export default function LogoMarquee() {
  return (
    <div className="py-20 bg-brand-black border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-10">
        <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
          Trusted by Innovative Teams Worldwide
        </p>
      </div>
      
      <div className="flex relative items-center">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 25,
              ease: 'linear',
            },
          }}
          className="flex whitespace-nowrap gap-20"
        >
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={i}
              className="text-4xl md:text-6xl font-black tracking-tighter text-white/5 hover:text-brand-red/20 transition-colors cursor-default select-none"
            >
              {logo}
            </span>
          ))}
        </motion.div>
        
        {/* Gradients to fade edges */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-brand-black to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-brand-black to-transparent z-10" />
      </div>
    </div>
  );
}
