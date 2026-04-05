import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEY = 'layman_articles_cache';
const CACHE_FEATURED_KEY = 'layman_featured_cache';
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes
const PREFS_KEY = 'layman_user_prefs';

export async function cacheArticles(key, articles) {
  try {
    const payload = {
      timestamp: Date.now(),
      data: articles,
    };
    await AsyncStorage.setItem(key, JSON.stringify(payload));
  } catch (err) {
    console.error('Cache write error:', err);
  }
}

export async function getCachedArticles(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;

    const { timestamp, data } = JSON.parse(raw);
    const age = Date.now() - timestamp;

    if (age > CACHE_TTL) {
      await AsyncStorage.removeItem(key);
      return null;
    }

    return data;
  } catch (err) {
    console.error('Cache read error:', err);
    return null;
  }
}

export async function savePreferences(prefs) {
  try {
    await AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (err) {
    console.error('Prefs write error:', err);
  }
}

export async function loadPreferences() {
  try {
    const raw = await AsyncStorage.getItem(PREFS_KEY);
    if (!raw) return { notifications: true, darkMode: false };
    return JSON.parse(raw);
  } catch (err) {
    console.error('Prefs read error:', err);
    return { notifications: true, darkMode: false };
  }
}

export { CACHE_KEY, CACHE_FEATURED_KEY };
