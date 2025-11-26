import { NewsArticle } from '../types/news';

const API_URL = "https://sheetdb.io/api/v1/YOUR_API_ID";

export const fetchNews = async (): Promise<NewsArticle[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }
    const data = await response.json();

    const sortedData = Array.isArray(data) ? data : [];
    return sortedData.sort((a: NewsArticle, b: NewsArticle) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    return getMockNews();
  }
};

export const fetchNewsById = async (id: string): Promise<NewsArticle | null> => {
  try {
    const response = await fetch(`${API_URL}/search?id=${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch news article');
    }
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error('Error fetching news article:', error);
    const mockNews = getMockNews();
    return mockNews.find(n => n.id === id) || null;
  }
};

const getMockNews = (): NewsArticle[] => {
  return [
    {
      id: '1',
      title: 'Local Development Initiative Brings New Infrastructure to Wanaparthy',
      category: 'Government',
      date: '2025-11-24',
      imageUrl: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      summary: 'Major infrastructure projects announced for local development in Wanaparthy district.',
      content: 'The government has announced several infrastructure development projects aimed at improving connectivity and public facilities in the Wanaparthy district. The initiatives include road construction, water supply improvements, and new community centers. Local officials expressed optimism about the positive impact these projects will have on the community.',
    },
    {
      id: '2',
      title: 'Sports Tournament Brings Young Talent to Spotlight',
      category: 'Sports',
      date: '2025-11-23',
      imageUrl: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
      summary: 'Annual sports meet showcases exceptional local talent in various disciplines.',
      content: 'The annual district sports tournament concluded with remarkable performances from young athletes across multiple categories. The event, attended by hundreds of participants and spectators, highlighted the sporting potential in the region. Winners will represent the district at state-level competitions.',
    },
    {
      id: '3',
      title: 'Agricultural Fair Promotes Modern Farming Techniques',
      category: 'Local',
      date: '2025-11-22',
      imageUrl: 'https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=800',
      summary: 'Farmers learn about sustainable practices and new technologies at district fair.',
      content: 'A three-day agricultural fair brought together farmers, experts, and technology providers to discuss modern farming methods. The event featured demonstrations of sustainable farming practices, organic techniques, and new agricultural equipment. Government officials announced support schemes for farmers adopting innovative practices.',
    },
    {
      id: '4',
      title: 'Local Business Association Launches Support Program',
      category: 'Business',
      date: '2025-11-21',
      imageUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      summary: 'New initiative aims to boost small businesses and local entrepreneurship.',
      content: 'The district business association has launched a comprehensive support program for small businesses and entrepreneurs. The program includes training workshops, financial literacy sessions, and networking opportunities. Local shop owners and business leaders expressed appreciation for the initiative.',
    },
  ];
};

export const translateText = async (text: string, targetLang: string): Promise<string> => {
  if (targetLang === 'en') return text;

  return `[${targetLang.toUpperCase()}] ${text}`;
};
