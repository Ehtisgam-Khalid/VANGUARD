import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-gray relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Premium Digital Services"
          subtitle="Specialized solutions for forward-thinking brands who demand excellence in every pixel."
          badge="What We Do"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group p-10 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-red/20 transition-all shadow-2xl backdrop-blur-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-8 group-hover:bg-brand-red transition-all group-hover:shadow-[0_0_25px_rgba(225,29,72,0.4)]">
                  {IconComponent && <IconComponent className="text-brand-red group-hover:text-white w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight mb-4">{service.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-light group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
                <div className="mt-8 flex items-center gap-2 text-brand-red font-bold text-xs opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 cursor-pointer">
                  DISCOVER MORE <Icons.ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
