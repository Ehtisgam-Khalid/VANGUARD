import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../constants';
import { ExternalLink, Hash } from 'lucide-react';

const CATEGORIES = ['All', 'Web', 'Mobile', 'Branding'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = PROJECTS.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <section id="portfolio" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Our Masterpieces"
          subtitle="Explore some of our most challenging and rewarding projects that define our expertise."
          badge="Recent Portfolio"
        />

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                filter === cat
                  ? 'bg-brand-red text-white shadow-[0_0_20px_rgba(255,0,0,0.4)]'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-3xl overflow-hidden"
              >
                <div className="aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10 cursor-pointer">
                  <div className="space-y-2 translate-y-10 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-center gap-2 text-brand-red font-bold text-sm">
                      <Hash size={14} /> {project.category}
                    </div>
                    <h3 className="text-2xl font-black tracking-tighter text-white uppercase">{project.title}</h3>
                    <div className="pt-4">
                      <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-brand-black rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-brand-red hover:text-white transition-colors">
                        Case Study <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
