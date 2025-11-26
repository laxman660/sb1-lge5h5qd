import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import WelcomeTicker from '../components/WelcomeTicker';
import NewsCarousel from '../components/NewsCarousel';
import NewsCard from '../components/NewsCard';
import WeCoverSection from '../components/WeCoverSection';
import CEOSection from '../components/CEOSection';
import AdsSection from '../components/AdsSection';
import ContactSection from '../components/ContactSection';
import { fetchNews } from '../utils/api';
import { NewsArticle } from '../types/news';

const HomePage = () => {
  const { t } = useTranslation();
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const articles = await fetchNews();
      setNews(articles);
      setLoading(false);
    };

    loadNews();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="pt-20">
        <WelcomeTicker />
      </div>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl"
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

              <div className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full">
                <motion.div
                  className="w-2 h-2 rounded-full bg-white"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-white font-bold text-sm tracking-wider">{t('live')}</span>
              </div>
            </div>

            <h1
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 tracking-wider"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              PR TV NEWS
            </h1>

            <p className="text-red-500 text-lg md:text-2xl font-bold mb-4">{t('hero.tagline')}</p>

            <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto">{t('hero.description')}</p>
          </motion.div>

          {!loading && news.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <NewsCarousel articles={news.slice(0, 5)} />
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-12 md:py-20 bg-black/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
              {t('news.latest')}
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto" />
          </motion.div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.slice(0, 6).map((article, index) => (
                <NewsCard key={article.id} article={article} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <WeCoverSection />
      <CEOSection />
      <AdsSection />
      <ContactSection />

      <footer className="bg-black border-t border-red-600/30 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 PR TV NEWS. All rights reserved. | Channel No: 13 | City Digital Set Top Box
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
