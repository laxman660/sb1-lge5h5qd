import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Instagram, Youtube } from 'lucide-react';
import { useState } from 'react';

const ContactSection = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message submitted! (Frontend only - connect to backend for real submission)');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
            {t('contact.title')}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-white font-bold text-xl mb-6">{t('contact.title')}</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600 p-3 rounded-lg">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">{t('contact.email')}</p>
                    <a href="mailto:prnews311@gmail.com" className="text-white font-semibold hover:text-red-400 transition-colors">
                      prnews311@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-600 p-3 rounded-lg">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">{t('contact.phone')}</p>
                    <a href="tel:8247579876" className="text-white font-semibold hover:text-red-400 transition-colors block">
                      82475 79876
                    </a>
                    <a href="tel:9553629273" className="text-white font-semibold hover:text-red-400 transition-colors block">
                      95536 29273
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-600 p-3 rounded-lg">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">{t('contact.office')}</p>
                    <p className="text-white font-semibold">Wanaparthy District</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-white font-bold text-xl mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/prnewsmediawnp?igsh=MTk1dGdpMnM3bGp4Zw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-pink-600 to-purple-600 p-4 rounded-lg hover:scale-110 transition-transform"
                >
                  <Instagram size={28} className="text-white" />
                </a>
                <a
                  href="https://youtube.com/@prnewsmedia4233?si=f7hUDACvPwjPKX0f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-lg hover:scale-110 transition-transform"
                >
                  <Youtube size={28} className="text-white" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-600/20 to-black border border-red-600/30 rounded-xl p-6">
              <p className="text-white text-sm leading-relaxed mb-3">{t('contact.brandCollab')}</p>
              <p className="text-white text-sm leading-relaxed mb-3">{t('contact.followUs')}</p>
              <p className="text-white text-sm leading-relaxed">{t('contact.submitNews')}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-white font-bold text-xl mb-6">{t('contact.form.submit')}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder={t('contact.form.name')}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-black/50 border border-red-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
                <input
                  type="tel"
                  placeholder={t('contact.form.phone')}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full bg-black/50 border border-red-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
                <textarea
                  placeholder={t('contact.form.message')}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full bg-black/50 border border-red-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  {t('contact.form.submit')}
                </button>
              </form>
            </div>

            <div className="rounded-xl overflow-hidden border-2 border-red-600/30 shadow-xl h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.5!2d78.06586936978178!3d16.361125965426748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDIxJzQwLjAiTiA3OMKwMDMnNTcuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
