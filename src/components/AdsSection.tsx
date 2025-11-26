import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Cake, ShoppingBag, Camera, Tv } from 'lucide-react';

const AdsSection = () => {
  const { t } = useTranslation();

  const adTypes = [
    { icon: Cake, key: 'birthday', color: 'from-pink-600 to-rose-600' },
    { icon: ShoppingBag, key: 'business', color: 'from-blue-600 to-cyan-600' },
    { icon: Camera, key: 'events', color: 'from-purple-600 to-violet-600' },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
            {t('ads.title')}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-8 shadow-2xl border-2 border-red-500/50 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Tv size={32} className="text-white" />
              <p className="text-white text-xl md:text-2xl font-black">
                {t('ads.channelInfo')}
              </p>
            </div>
            <p className="text-white/90 text-base md:text-lg">
              {t('ads.description')}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {adTypes.map((adType, index) => {
            const Icon = adType.icon;
            return (
              <motion.div
                key={adType.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group h-full"
              >
                <div className={`bg-gradient-to-br ${adType.color} rounded-xl p-8 md:p-10 shadow-xl border border-white/20 hover:shadow-2xl hover:border-white/40 transition-all h-full flex flex-col items-center justify-center text-center`}>
                  <div className="bg-white/25 backdrop-blur-md p-5 md:p-6 rounded-full mb-6 group-hover:scale-125 transition-transform">
                    <Icon size={48} className="text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-6 leading-tight">
                    {t(`ads.${adType.key}`)}
                  </h3>
                  <a
                    href="#contact"
                    className="bg-white text-gray-900 font-bold px-6 py-2 md:py-3 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 mt-auto w-full md:w-auto text-center"
                  >
                    {t('ads.contactBtn')}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AdsSection;
