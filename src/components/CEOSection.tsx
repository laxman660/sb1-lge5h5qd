import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Phone, MapPin } from 'lucide-react';

const CEOSection = () => {
  const { t } = useTranslation();

  return (
    <section id="ceo" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
            {t('ceo.title')}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-black to-red-600/20 rounded-2xl blur-xl" />

          <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border-2 border-red-600/50 rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-black to-red-600" />

            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 relative">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src="/assets/ceo-placeholder.jpg"
                    alt="T. Chandra Mouli"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23E00000;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23000000;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="600" height="800" fill="url(%23grad)"/%3E%3Ccircle cx="300" cy="250" r="80" fill="white" opacity="0.3"/%3E%3Crect x="200" y="350" width="200" height="250" rx="100" fill="white" opacity="0.3"/%3E%3Ctext x="300" y="720" text-anchor="middle" font-family="Arial" font-size="30" fill="white" opacity="0.5"%3ECEO Photo%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      '0 -5px 20px rgba(224, 0, 0, 0.5)',
                      '0 -5px 40px rgba(224, 0, 0, 0.8)',
                      '0 -5px 20px rgba(224, 0, 0, 0.5)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center">
                    <p className="text-white font-bold text-sm uppercase tracking-wider">{t('ceo.role')}</p>
                  </div>
                </motion.div>
              </div>

              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-black text-white mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {t('ceo.name')}
                </h3>

                <div className="flex items-center gap-2 text-red-500 mb-6">
                  <MapPin size={16} />
                  <p className="text-sm font-semibold">{t('ceo.from')}</p>
                </div>

                <p className="text-gray-300 text-base leading-relaxed mb-8">
                  {t('ceo.description')}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-red-600 p-2 rounded-lg">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{t('ceo.phone')}</p>
                      <a href="tel:8247579876" className="text-lg font-bold hover:text-red-400 transition-colors">
                        82475 79876
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-red-600 p-2 rounded-lg">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{t('ceo.phone')}</p>
                      <a href="tel:9553629273" className="text-lg font-bold hover:text-red-400 transition-colors">
                        95536 29273
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CEOSection;
