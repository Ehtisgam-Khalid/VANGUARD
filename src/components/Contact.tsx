import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Ready to Start Your Journey?"
          subtitle="Let's build something extraordinary together. Send us a message and we'll get back to you within 24 hours."
          badge="Contact Us"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10">
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-brand-gray border border-white/5 space-y-6">
              <h3 className="text-2xl font-display font-bold">Get In Touch</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Whether you have a specific project in mind or just want to say hi, our team is ready to listen and help.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Mail className="text-brand-red group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Email Us</p>
                    <p className="font-medium">hello@modernagency.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Phone className="text-brand-red group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Call Us</p>
                    <p className="font-medium">+1 (555) 000-0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <MapPin className="text-brand-red group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Location</p>
                    <p className="font-medium">Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-6 bg-brand-gray p-10 rounded-3xl border border-white/5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-1">Your Name</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-xl bg-brand-black border border-white/10 focus:border-brand-red outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-xl bg-brand-black border border-white/10 focus:border-brand-red outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Subject</label>
                <input
                  required
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-6 py-4 rounded-xl bg-brand-black border border-white/10 focus:border-brand-red outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  className="w-full px-6 py-4 rounded-xl bg-brand-black border border-white/10 focus:border-brand-red outline-none transition-colors resize-none"
                />
              </div>

              <button
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : submitted ? (
                  "MESSAGE SENT SUCCESSFULLY"
                ) : (
                  <>SEND MESSAGE <Send size={18} /></>
                )}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
