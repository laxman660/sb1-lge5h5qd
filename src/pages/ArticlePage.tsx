import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, Share2, Copy, Globe } from 'lucide-react';
import { fetchNewsById, translateText } from '../utils/api';
import { NewsArticle } from '../types/news';

const ArticlePage = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [translatedContent, setTranslatedContent] = useState<string>('');
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    const loadArticle = async () => {
      if (!id) return;
      setLoading(true);
      const data = await fetchNewsById(id);
      setArticle(data);
      setTranslatedContent(data?.content || '');
      setLoading(false);
    };

    loadArticle();
  }, [id]);

  const handleTranslate = async (lang: string) => {
    if (!article) return;
    setTranslating(true);

    if (lang === 'en') {
      setTranslatedContent(article.content);
    } else {
      const translated = await translateText(article.content, lang);
      setTranslatedContent(translated);
    }

    setTranslating(false);
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = article?.title || '';

    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black text-white mb-4">Article Not Found</h1>
        <Link to="/news" className="text-red-500 hover:text-red-400">
          Back to News
        </Link>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    Politics: 'bg-blue-600',
    Sports: 'bg-green-600',
    Crime: 'bg-orange-600',
    Government: 'bg-purple-600',
    Local: 'bg-yellow-600',
    Business: 'bg-teal-600',
    Interviews: 'bg-pink-600',
  };

  const bgColor = categoryColors[article.category] || 'bg-red-600';

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 mb-8 font-semibold"
          >
            <ArrowLeft size={20} />
            {t('news.back')}
          </Link>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-xl overflow-hidden shadow-2xl">
            <div className="relative">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className={`absolute top-6 left-6 ${bgColor} text-white text-sm font-bold px-4 py-2 rounded-full`}>
                {article.category}
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>
                    {t('news.uploadedOn')} {new Date(article.date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-8 p-4 bg-black/50 rounded-lg border border-red-600/30">
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  <Share2 size={18} />
                  WhatsApp
                </button>

                <button
                  onClick={() => handleShare('copy')}
                  className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  <Copy size={18} />
                  Copy Link
                </button>

                <div className="flex items-center gap-2 ml-auto">
                  <Globe size={18} className="text-gray-400" />
                  <span className="text-gray-400 text-sm font-semibold mr-2">{t('news.translate')}:</span>
                  <button
                    onClick={() => handleTranslate('en')}
                    className={`px-3 py-1 rounded ${
                      i18n.language === 'en' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'
                    } text-sm font-semibold transition-colors`}
                    disabled={translating}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => handleTranslate('te')}
                    className={`px-3 py-1 rounded ${
                      i18n.language === 'te' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'
                    } text-sm font-semibold transition-colors`}
                    disabled={translating}
                  >
                    TE
                  </button>
                  <button
                    onClick={() => handleTranslate('hi')}
                    className={`px-3 py-1 rounded ${
                      i18n.language === 'hi' ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'
                    } text-sm font-semibold transition-colors`}
                    disabled={translating}
                  >
                    HI
                  </button>
                </div>
              </div>

              {translating ? (
                <div className="text-center py-10">
                  <div className="inline-block w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
                    {translatedContent}
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ArticlePage;
