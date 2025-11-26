import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      onAnimationComplete={() => setTimeout(onComplete, 2000)}
    >
      <motion.div
        className="relative"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl"
          animate={{
            boxShadow: [
              '0 0 20px rgba(224, 0, 0, 0.5)',
              '0 0 60px rgba(224, 0, 0, 0.8)',
              '0 0 20px rgba(224, 0, 0, 0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <img
            src="/assets/logo-prtv.png"
            alt="PR TV NEWS"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"%3E%3Ccircle cx="250" cy="250" r="250" fill="%23E00000"/%3E%3Ctext x="250" y="250" text-anchor="middle" dominant-baseline="middle" font-family="Impact" font-size="80" fill="white" font-weight="bold"%3EPR%3C/text%3E%3Ctext x="250" y="300" text-anchor="middle" dominant-baseline="middle" font-family="Impact" font-size="50" fill="white" font-weight="bold"%3ETV NEWS%3C/text%3E%3C/svg%3E';
            }}
          />
        </motion.div>

        <motion.div
          className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full shadow-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-white"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-white font-bold text-sm tracking-wider">{t('live')}</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-8 text-white text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h1 className="text-3xl md:text-5xl font-black tracking-wider" style={{ fontFamily: 'Impact, sans-serif' }}>
          PR TV NEWS
        </h1>
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;
