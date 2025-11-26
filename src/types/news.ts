export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  summary: string;
  content: string;
}

export interface SheetDBResponse {
  data: NewsArticle[];
}
