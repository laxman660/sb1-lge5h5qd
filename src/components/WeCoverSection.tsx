import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Landmark, Trophy, Mic, AlertCircle, FileText, Calendar, Building2, Users } from 'lucide-react';

const WeCoverSection = () => {
  const { t } = useTranslation();

  const categories = [
    { icon: Landmark, key: 'politics', color: 'from-blue-600 to-blue-800' },
    { icon: Trophy, key: 'sports', color: 'from-green-600 to-green-800' },
    { icon: Mic, key: 'interviews', color: 'from-pink-600 to-pink-800' },
    { icon: AlertCircle, key: 'crime', color: 'from-orange-600 to-orange-800' },
    { icon: FileText, key: 'schemes', color: 'from-purple-600 to-purple-800' },
    { icon: Calendar, key: 'events', color: 'from-yellow-600 to-yellow-800' },
    { icon: Building2, key: 'business', color: 'from-teal-600 to-teal-800' },
    { icon: Users, key: 'social', color: 'from-red-600 to-red-800' },
  ];

  return (
    <section id="categories" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
            {t('weCover.title')}
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.08, y: -8 }}
                className="group relative h-full"
              >
                <div className={`bg-gradient-to-br ${category.color} rounded-xl p-6 md:p-8 shadow-xl border border-white/10 hover:shadow-2xl hover:border-white/20 transition-all h-full flex flex-col items-center justify-center`}>
                  <div className="flex flex-col items-center text-center w-full">
                    <div className="bg-white/25 backdrop-blur-md p-4 md:p-5 rounded-full mb-4 group-hover:scale-125 transition-transform">
                      <Icon size={36} className="text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xs md:text-sm lg:text-base leading-tight">
                      {t(`weCover.${category.key}`)}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WeCoverSection;
