import { Rocket, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-gray pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-red rounded flex items-center justify-center">
                <Rocket className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter">
                MODERN<span className="text-brand-red">AGENCY</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              We are a team of visionary designers and developers dedicated to creating high-performance digital experiences that elevate brands.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition-colors">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand-red transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Mobile App Development</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Brand Identity</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Digital Marketing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#about" className="hover:text-brand-red transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-brand-red transition-colors">Our Projects</a></li>
              <li><a href="#team" className="hover:text-brand-red transition-colors">The Team</a></li>
              <li><a href="#pricing" className="hover:text-brand-red transition-colors">Pricing Plans</a></li>
              <li><a href="#contact" className="hover:text-brand-red transition-colors">Contact Form</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-red" />
                <span>hello@modernagency.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-red" />
                <span>+1 (555) 000-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-red" />
                <span>Silicon Valley, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © 2026 Modern Agency. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
