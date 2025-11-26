import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Calendar, ArrowRight } from 'lucide-react';
import { NewsArticle } from '../types/news';
import { Link } from 'react-router-dom';

interface NewsCardProps {
  article: NewsArticle;
  index: number;
}

const NewsCard = ({ article, index }: NewsCardProps) => {
  const { t } = useTranslation();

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-600/20 transition-all"
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className={`absolute top-3 left-3 ${bgColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
          {article.category}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
          <Calendar size={14} />
          <span>{new Date(article.date).toLocaleDateString()}</span>
        </div>

        <h3 className="text-white font-bold text-lg mb-3 line-clamp-2 group-hover:text-red-400 transition-colors">
          {article.title}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{article.summary}</p>

        <Link
          to={`/news/${article.id}`}
          className="inline-flex items-center gap-2 text-red-500 font-semibold text-sm hover:gap-3 transition-all"
        >
          {t('news.readMore')}
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
};

export default NewsCard;
