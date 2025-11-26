import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const WelcomeTicker = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-red-600 py-2 overflow-hidden border-y border-red-700 shadow-lg relative">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-red-600 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-red-600 to-transparent z-10" />

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 pl-4 z-20">
          <motion.div
            className="w-2 h-2 rounded-full bg-white"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <span className="text-white font-bold text-xs tracking-wider whitespace-nowrap">
            {t('live')}
          </span>
        </div>

        <motion.div
          className="flex gap-16"
          animate={{ x: [0, -1000] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="text-white font-bold text-sm md:text-base tracking-wide whitespace-nowrap"
            >
              {t('hero.welcome')}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default WelcomeTicker;
