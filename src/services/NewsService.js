import ENV from '../config/AppConfig';
import { Article } from '../models/Article';

const BASE_URL = 'https://newsdata.io/api/1/latest';

export async function fetchArticles(category = 'technology', page = null) {
  try {
    const params = new URLSearchParams({
      apikey: ENV.NEWS_API_KEY,
      category: category,
      language: 'en',
      size: 10,
    });

    if (page) {
      params.append('page', page);
    }

    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const json = await response.json();

    if (json.status !== 'success') {
      throw new Error(json.results?.message || 'Failed to fetch news');
    }

    const articles = (json.results || [])
      .filter(item => item.title && item.title.trim() !== '')
      .map(item => new Article(item));

    return {
      articles,
      nextPage: json.nextPage || null,
    };
  } catch (error) {
    console.error('NewsService fetch error:', error);
    throw error;
  }
}

export async function fetchFeaturedArticles() {
  try {
    const params = new URLSearchParams({
      apikey: ENV.NEWS_API_KEY,
      category: 'technology,business',
      language: 'en',
      size: 5,
      image: 1,
    });

    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const json = await response.json();

    if (json.status !== 'success') {
      throw new Error('Failed to fetch featured articles');
    }

    return (json.results || [])
      .filter(item => item.title && item.image_url)
      .map(item => new Article(item));
  } catch (error) {
    console.error('NewsService featured fetch error:', error);
    throw error;
  }
}

export async function searchArticles(query) {
  try {
    const params = new URLSearchParams({
      apikey: ENV.NEWS_API_KEY,
      q: query,
      language: 'en',
      category: 'technology,business',
      size: 10,
    });

    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const json = await response.json();

    if (json.status !== 'success') {
      return [];
    }

    return (json.results || [])
      .filter(item => item.title && item.title.trim() !== '')
      .map(item => new Article(item));
  } catch (error) {
    console.error('NewsService search error:', error);
    return [];
  }
}
