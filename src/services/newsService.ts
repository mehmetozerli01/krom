// NewsData.io API servisi - Gerçek haberleri çekmek için
// Ücretsiz API anahtarı - günlük 200 istek limiti
const API_KEY = 'pub_95ac63ee41164ab7a027bf5744ea4baa';
const BASE_URL = 'https://newsdata.io/api/1';

// Alternatif API - NewsAPI.org (ücretsiz)
const NEWS_API_KEY = 'your_newsapi_key_here';
const NEWS_API_BASE = 'https://newsapi.org/v2';

export interface NewsArticle {
  article_id: string;
  title: string;
  link: string;
  keywords?: string[];
  creator?: string[];
  video_url?: string;
  description: string;
  content?: string;
  pubDate: string;
  image_url?: string;
  source_id: string;
  source_priority: number;
  source_url: string;
  source_icon?: string;
  language: string;
  country: string[];
  category: string[];
  ai_tag?: string;
  sentiment?: string;
  sentiment_stats?: string;
  ai_region?: string;
  ai_org?: string[];
  duplicate?: boolean;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  results: NewsArticle[];
  nextPage?: string;
}

// Dummy veriler kaldırıldı - artık gerçek API kullanılıyor

// Türkiye'den güncel haberleri çek
export const fetchLatestNews = async (page: number = 0): Promise<NewsResponse> => {
  try {
    const url = `${BASE_URL}/news?country=TR&language=tr&page=${page}&apikey=${API_KEY}`;
    console.log('API URL:', url);
    
    const response = await fetch(url);
    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Error response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    const data: NewsResponse = await response.json();
    console.log('Haberler API yanıtı:', data);
    
    return data;
    
  } catch (error) {
    console.error('Haberler çekme hatası:', error);
    throw error;
  }
};

// Kategoriye göre haberleri çek
export const fetchNewsByCategory = async (category: string, page: number = 0): Promise<NewsResponse> => {
  try {
    const url = `${BASE_URL}/news?country=TR&language=tr&category=${category}&page=${page}&apikey=${API_KEY}`;
    console.log(`Kategori API URL: ${url}`);
    
    const response = await fetch(url);
    console.log('Category Response status:', response.status);
    console.log('Category Response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Category Error response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    const data: NewsResponse = await response.json();
    console.log('Kategori API yanıtı:', data);
    
    return data;
    
  } catch (error) {
    console.error('Kategori haberleri çekme hatası:', error);
    throw error;
  }
};

// Arama yaparak haberleri çek
export const searchNews = async (query: string, page: number = 0): Promise<NewsResponse> => {
  try {
    const response = await fetch(
      `${BASE_URL}/news?country=TR&language=tr&q=${encodeURIComponent(query)}&page=${page}&apikey=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: NewsResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Haber arama hatası:', error);
    throw error;
  }
};

// Tarihi Türkçe formatında döndür
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Haber başlığını kısalt
export const truncateTitle = (title: string, maxLength: number = 80): string => {
  if (title.length <= maxLength) return title;
  return title.substring(0, maxLength) + '...';
};

// Haber açıklamasını kısalt
export const truncateDescription = (description: string, maxLength: number = 120): string => {
  if (!description) return 'Açıklama mevcut değil';
  if (description.length <= maxLength) return description;
  return description.substring(0, maxLength) + '...';
};
