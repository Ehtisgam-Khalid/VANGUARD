import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { Target, Lightbulb, Users2, Trophy } from 'lucide-react';

const STATS = [
  { label: 'Projects Completed', value: '250+', icon: Target },
  { label: 'Happy Clients', value: '150+', icon: Users2 },
  { label: 'Creative Ideas', value: '9k+', icon: Lightbulb },
  { label: 'Awards Won', value: '45+', icon: Trophy },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-3xl lg:rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://picsum.photos/seed/agency-about/800/1000"
                alt="About Modern Agency"
                className="w-full h-[400px] lg:h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Abstract decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-red/10 blur-[80px] rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-rose/10 blur-[80px] rounded-full" />
          </motion.div>

          <div className="space-y-8 order-1 lg:order-2">
            <SectionHeading
              title="Transforming Brands through Innovation"
              subtitle="We combine artistic creativity with technological power to deliver results that matter."
              badge="About Our Agency"
              centered={false}
              className="mb-0"
            />
            
            <p className="text-white/60 leading-relaxed font-light text-sm md:text-base">
              Since 2018, we've helped startups and Fortune 500 companies alike navigate the digital landscape with bold design and cutting-edge tech. Our mission is to bridge the gap between imagination and reality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 pt-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-2 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-red/30 transition-all font-display"
                >
                  <stat.icon className="text-brand-red w-6 h-6 mb-2" />
                  <h4 className="text-4xl font-black tracking-tighter">{stat.value}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
