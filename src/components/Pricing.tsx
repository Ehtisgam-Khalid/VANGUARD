import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { PRICING } from '../constants';
import { Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Pricing() {
  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ffffff', '#8b0000']
    });
  };

  return (
    <section id="pricing" className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Simple & Transparent Pricing"
          subtitle="Choose the perfect plan for your business needs. No hidden fees, just pure value."
          badge="Pricing Plans"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRICING.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-10 rounded-[32px] border transition-all hover:translate-y-[-8px] ${
                plan.recommended
                  ? 'bg-white/5 border-brand-red shadow-[0_0_50px_rgba(225,29,72,0.15)] backdrop-blur-xl'
                  : 'bg-white/5 border-white/5 hover:border-white/20 backdrop-blur-md'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-red to-brand-rose text-white text-[10px] font-black px-5 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-lg shadow-brand-red/20">
                  <Sparkles size={12} /> Recommended
                </div>
              )}

              <div className="mb-10 text-center">
                <h3 className="text-sm font-black text-white/40 mb-4 uppercase tracking-[0.2em]">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-black tracking-tighter">{plan.id === '3' ? '' : plan.price}</span>
                  {plan.id !== '3' && <span className="text-white/40 text-xs font-bold uppercase tracking-widest">/mo</span>}
                  {plan.id === '3' && <span className="text-5xl font-black tracking-tighter">Quote</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-12">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-4 text-xs font-medium text-white/60">
                    <div className="w-5 h-5 rounded-full bg-brand-red/20 border border-brand-red/30 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-brand-red" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={plan.recommended ? handleCelebrate : undefined}
                className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${
                plan.recommended
                  ? 'bg-gradient-to-r from-brand-red to-brand-rose text-white shadow-xl shadow-brand-red/20 hover:brightness-110'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
              >
                Get Started Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
