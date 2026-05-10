import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.particle', {
        x: 'random(-100, 100)',
        y: 'random(-100, 100)',
        duration: 'random(5, 10)',
        repeat: -1,
        yoyo: true,
        ease: 'none',
        stagger: 0.5,
      });
      
      gsap.from('.hero-text', {
        opacity: 0,
        x: -100,
        duration: 1.2,
        ease: 'power4.out',
      });

      gsap.from('.hero-card', {
        opacity: 0,
        x: 100,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.2
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-brand-black"
    >
      {/* Background with particles */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/10 via-brand-black to-brand-black" />
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-brand-red rounded-full opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 hero-text space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-4 py-1.5 bg-brand-red/10 border border-brand-red/20 rounded-full"
            >
              <span className="text-brand-red text-xs font-bold tracking-widest uppercase">Next-Gen Digital Solutions</span>
            </motion.div>

            <h1 className="text-[48px] md:text-[80px] lg:text-[90px] leading-[0.95] md:leading-[0.9] font-extrabold tracking-tighter text-white">
              WE CRAFT <br className="hidden md:block" />
              <span className="text-gradient">DIGITAL LEGACIES</span>
            </h1>

            <p className="text-base md:text-xl text-white/60 max-w-lg leading-relaxed font-light">
              Empowering brands with high-performance ecosystems, futuristic UI/UX, and growth-focused digital strategies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary w-full sm:w-auto">
                EXPLORE PORTFOLIO
              </button>
              <button className="btn-secondary w-full sm:w-auto">
                OUR SERVICES
              </button>
            </div>
          </div>

          {/* Glassmorphism Preview Card */}
          <div className="lg:col-span-5 hero-card relative mt-12 lg:mt-0">
            <div className="absolute -top-10 lg:-top-20 -right-10 lg:-right-20 w-48 lg:w-64 h-48 lg:h-64 bg-brand-red/20 blur-[80px] lg:blur-[100px] rounded-full" />
            <div className="absolute -bottom-10 lg:-bottom-20 -left-5 lg:-left-10 w-32 lg:w-48 h-32 lg:h-48 bg-brand-rose/10 blur-[60px] lg:blur-[80px] rounded-full" />
            
            <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-6 lg:p-8 rounded-[32px] shadow-2xl overflow-hidden group">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-red/20 border border-brand-red/40 flex items-center justify-center">
                  <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Active Project</div>
                  <div className="font-bold text-sm">Luminary AI Platform</div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="h-28 bg-white/5 rounded-2xl border border-white/5 p-5 flex flex-col justify-end">
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-brand-red to-brand-rose" 
                    />
                  </div>
                  <div className="flex justify-between text-[10px] uppercase font-black tracking-tighter text-white/40">
                    <span>Development Progress</span>
                    <span className="text-brand-red">75%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center justify-center space-y-1">
                    <div className="text-2xl font-black tracking-tighter">+42%</div>
                    <div className="text-[9px] uppercase font-bold tracking-widest text-white/40 text-center">Conversion</div>
                  </div>
                  <div className="h-24 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center justify-center space-y-1">
                    <div className="text-2xl font-black tracking-tighter">0.8s</div>
                    <div className="text-[9px] uppercase font-bold tracking-widest text-white/40 text-center">LCP Load</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
