import { useState, useEffect, useCallback } from 'react';
import { fetchArticles, fetchFeaturedArticles, searchArticles } from '../services/NewsService';
import { rewriteHeadline } from '../services/AIService';
import {
  cacheArticles, getCachedArticles,
  CACHE_KEY, CACHE_FEATURED_KEY,
} from '../services/CacheService';

const CONCURRENCY = 3;

async function rewriteWithConcurrency(articles) {
  const results = [...articles];

  for (let i = 0; i < results.length; i += CONCURRENCY) {
    const batch = results.slice(i, i + CONCURRENCY);
    const rewritten = await Promise.allSettled(
      batch.map(a => rewriteHeadline(a.title))
    );
    rewritten.forEach((result, idx) => {
      const article = results[i + idx];
      if (result.status === 'fulfilled' && result.value) {
        article.displayTitle = result.value;
      } else {
        article.displayTitle = article.title;
      }
    });
  }

  return results;
}

export function useArticleViewModel() {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [todaysPicks, setTodaysPicks] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [cachedFeatured, cachedPicks] = await Promise.all([
        getCachedArticles(CACHE_FEATURED_KEY),
        getCachedArticles(CACHE_KEY),
      ]);

      if (cachedFeatured && cachedPicks) {
        setFeaturedArticles(cachedFeatured);
        setTodaysPicks(cachedPicks);
        setAllArticles([...cachedFeatured, ...cachedPicks]);
        setLoading(false);
        fetchFreshArticles(true);
        return;
      }

      await fetchFreshArticles(false);
    } catch (err) {
      console.error('Load articles error:', err);
      setError('Unable to load articles. Pull to refresh.');
      setLoading(false);
    }
  }, []);

  const fetchFreshArticles = useCallback(async (silent) => {
    try {
      const [featuredData, techData, bizData] = await Promise.all([
        fetchFeaturedArticles().catch(() => []),
        fetchArticles('technology').catch(() => ({ articles: [] })),
        fetchArticles('business').catch(() => ({ articles: [] })),
      ]);

      const featured = featuredData.slice(0, 5);
      const combined = [...(techData.articles || []), ...(bizData.articles || [])];
      const uniqueArticles = combined.filter(
        (article, index, self) => self.findIndex(a => a.id === article.id) === index
      );
      const picks = uniqueArticles.slice(0, 10);

      // Rewrite headlines concurrently (batches of 3)
      const [rewrittenFeatured, rewrittenPicks] = await Promise.all([
        rewriteWithConcurrency(featured),
        rewriteWithConcurrency(picks),
      ]);

      setFeaturedArticles(rewrittenFeatured);
      setTodaysPicks(rewrittenPicks);
      setAllArticles([...rewrittenFeatured, ...rewrittenPicks]);

      const featuredPlain = rewrittenFeatured.map(a => ({ ...a }));
      const picksPlain = rewrittenPicks.map(a => ({ ...a }));
      cacheArticles(CACHE_FEATURED_KEY, featuredPlain);
      cacheArticles(CACHE_KEY, picksPlain);
    } catch (err) {
      if (!silent) {
        console.error('Fetch fresh articles error:', err);
        setError('Unable to load articles. Pull to refresh.');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchFreshArticles(false);
    setRefreshing(false);
  }, [fetchFreshArticles]);

  const handleSearch = useCallback(async (query) => {
    setSearchQuery(query);
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      const localResults = allArticles.filter(article =>
        (article.displayTitle || article.title).toLowerCase().includes(query.toLowerCase())
      );

      if (localResults.length > 0) {
        setSearchResults(localResults);
      } else {
        const results = await searchArticles(query);
        setSearchResults(results);
      }
    } catch {
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [allArticles]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
  }, []);

  const displayedArticles = searchQuery ? searchResults : todaysPicks;

  return {
    featuredArticles,
    todaysPicks,
    displayedArticles,
    loading,
    refreshing,
    searchQuery,
    isSearching,
    error,
    handleRefresh,
    handleSearch,
    clearSearch,
    loadArticles,
  };
}
