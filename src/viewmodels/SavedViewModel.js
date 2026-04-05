import { useState, useEffect, useCallback } from 'react';
import { getSavedArticles, saveArticle, unsaveArticle, isArticleSaved } from '../services/SupabaseService';
import { SavedArticle } from '../models/SavedArticle';

export function useSavedViewModel() {
  const [savedArticles, setSavedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedUrls, setSavedUrls] = useState(new Set());

  useEffect(() => {
    loadSavedArticles();
  }, []);

  const loadSavedArticles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getSavedArticles();
      const articles = data.map(item => new SavedArticle(item));
      setSavedArticles(articles);
      setSavedUrls(new Set(articles.map(a => a.articleUrl)));
    } catch (err) {
      console.error('Load saved articles error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleSave = useCallback(async (article) => {
    const url = article.sourceUrl || article.articleUrl;
    const isSaved = savedUrls.has(url);

    try {
      if (isSaved) {
        await unsaveArticle(url);
        setSavedArticles(prev => prev.filter(a => a.articleUrl !== url));
        setSavedUrls(prev => {
          const next = new Set(prev);
          next.delete(url);
          return next;
        });
      } else {
        await saveArticle(article);
        await loadSavedArticles();
      }
    } catch (err) {
      console.error('Toggle save error:', err);
    }
  }, [savedUrls, loadSavedArticles]);

  const checkIfSaved = useCallback((articleUrl) => {
    return savedUrls.has(articleUrl);
  }, [savedUrls]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const displayedArticles = searchQuery
    ? savedArticles.filter(article =>
        article.headline.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : savedArticles;

  return {
    savedArticles: displayedArticles,
    allSavedCount: savedArticles.length,
    loading,
    searchQuery,
    savedUrls,
    toggleSave,
    checkIfSaved,
    handleSearch,
    clearSearch,
    loadSavedArticles,
  };
}
