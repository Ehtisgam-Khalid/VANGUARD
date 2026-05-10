import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { TEAM } from '../constants';
import { Twitter, Linkedin, Github } from 'lucide-react';

export default function Team() {
  return (
    <section id="team" className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Meet Our Visionaries"
          subtitle="The creative minds and technical wizards behind our award-winning projects."
          badge="The Team"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative mb-8 rounded-2xl overflow-hidden aspect-[4/5] grayscale group-hover:grayscale-0 transition-all duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Social Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-brand-black/80 to-transparent">
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
                      <Twitter size={18} />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
                      <Linkedin size={18} />
                    </a>
                  )}
                  {member.socials.github && (
                    <a href={member.socials.github} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-red transition-colors">
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>

              <div className="text-center group-hover:translate-y-[-10px] transition-transform">
                <h3 className="text-2xl font-display font-bold group-hover:text-brand-red transition-colors">{member.name}</h3>
                <p className="text-white/50 uppercase tracking-[4px] text-[10px] mt-2 font-bold">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
