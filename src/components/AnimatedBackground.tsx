import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(135deg, #000000 0%, #E00000 50%, #000000 100%)',
            'linear-gradient(225deg, #000000 0%, #E00000 50%, #000000 100%)',
            'linear-gradient(315deg, #000000 0%, #E00000 50%, #000000 100%)',
            'linear-gradient(45deg, #000000 0%, #E00000 50%, #000000 100%)',
            'linear-gradient(135deg, #000000 0%, #E00000 50%, #000000 100%)',
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="absolute inset-0 overflow-hidden opacity-10">
        <motion.div
          className="absolute whitespace-nowrap text-[150px] md:text-[200px] lg:text-[300px] font-black text-white"
          style={{ fontFamily: 'Impact, sans-serif' }}
          animate={{
            x: ['-100%', '100%'],
            y: ['10%', '80%'],
          }}
          transition={{
            x: { duration: 40, repeat: Infinity, ease: 'linear' },
            y: { duration: 25, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' },
          }}
        >
          PR TV NEWS
        </motion.div>
        <motion.div
          className="absolute whitespace-nowrap text-[150px] md:text-[200px] lg:text-[300px] font-black text-white"
          style={{ fontFamily: 'Impact, sans-serif', top: '50%' }}
          animate={{
            x: ['100%', '-100%'],
            y: ['-20%', '40%'],
          }}
          transition={{
            x: { duration: 35, repeat: Infinity, ease: 'linear' },
            y: { duration: 20, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' },
          }}
        >
          PR TV NEWS
        </motion.div>
        <motion.div
          className="absolute whitespace-nowrap text-[150px] md:text-[200px] lg:text-[300px] font-black text-white"
          style={{ fontFamily: 'Impact, sans-serif', bottom: '10%' }}
          animate={{
            x: ['-50%', '150%'],
          }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          PR TV NEWS
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
    </div>
  );
};

export default AnimatedBackground;
