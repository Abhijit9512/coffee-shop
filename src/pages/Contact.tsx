import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    showToast('Message sent successfully!', 'success');
    setForm({ name: '', email: '', message: '' });
    setLoading(false);
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      {/* Hero */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            {...fadeIn}
            className="text-4xl md:text-5xl font-bold text-amber-100 mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            {...fadeIn}
            transition={{ delay: 0.1 }}
            className="text-xl text-amber-300/80 max-w-2xl mx-auto"
          >
            We'd love to hear from you. Send us a message or visit our cafe!
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-amber-100 mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-amber-100 mb-2">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-700 rounded-xl text-amber-100 placeholder-amber-500 focus:outline-none focus:border-amber-500"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-amber-100 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-700 rounded-xl text-amber-100 placeholder-amber-500 focus:outline-none focus:border-amber-500"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-amber-100 mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-amber-950/50 border border-amber-700 rounded-xl text-amber-100 placeholder-amber-500 focus:outline-none focus:border-amber-500 resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-700 text-white font-semibold rounded-xl transition-colors"
                >
                  <Send className="w-5 h-5" />
                  {loading ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Map */}
              <div className="bg-amber-900/30 border border-amber-800/50 rounded-2xl overflow-hidden h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635959752081!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl p-6">
                  <MapPin className="w-8 h-8 text-amber-500 mb-3" />
                  <h3 className="text-amber-100 font-semibold mb-2">Address</h3>
                  <p className="text-amber-300/70 text-sm">
                    123 Coffee Street<br />
                    Downtown, NY 10001
                  </p>
                </div>

                <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl p-6">
                  <Phone className="w-8 h-8 text-amber-500 mb-3" />
                  <h3 className="text-amber-100 font-semibold mb-2">Phone</h3>
                  <p className="text-amber-300/70 text-sm">
                    +1 (555) 123-4567<br />
                    +1 (555) 765-4321
                  </p>
                </div>

                <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl p-6">
                  <Mail className="w-8 h-8 text-amber-500 mb-3" />
                  <h3 className="text-amber-100 font-semibold mb-2">Email</h3>
                  <p className="text-amber-300/70 text-sm">
                    hello@brewandbean.com<br />
                    support@brewandbean.com
                  </p>
                </div>

                <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl p-6">
                  <Clock className="w-8 h-8 text-amber-500 mb-3" />
                  <h3 className="text-amber-100 font-semibold mb-2">Hours</h3>
                  <p className="text-amber-300/70 text-sm">
                    Mon-Fri: 7am - 9pm<br />
                    Sat-Sun: 8am - 10pm
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}