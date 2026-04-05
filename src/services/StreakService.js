import AsyncStorage from '@react-native-async-storage/async-storage';

const STREAK_KEY = '@layman_reading_streak';
const LAST_READ_KEY = '@layman_last_read_date';

function getToday() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export async function getReadingStreak() {
  try {
    const [streakStr, lastRead] = await Promise.all([
      AsyncStorage.getItem(STREAK_KEY),
      AsyncStorage.getItem(LAST_READ_KEY),
    ]);

    const streak = parseInt(streakStr || '0', 10);
    const today = getToday();

    if (lastRead === today) {
      return { streak, alreadyReadToday: true };
    }

    if (lastRead === getYesterday()) {
      return { streak, alreadyReadToday: false };
    }

    // Streak broken — more than 1 day gap
    if (lastRead && lastRead !== getYesterday() && lastRead !== today) {
      return { streak: 0, alreadyReadToday: false };
    }

    return { streak, alreadyReadToday: false };
  } catch {
    return { streak: 0, alreadyReadToday: false };
  }
}

export async function recordArticleRead() {
  try {
    const today = getToday();
    const lastRead = await AsyncStorage.getItem(LAST_READ_KEY);

    if (lastRead === today) {
      // Already recorded today
      return;
    }

    const streakStr = await AsyncStorage.getItem(STREAK_KEY);
    let streak = parseInt(streakStr || '0', 10);

    if (lastRead === getYesterday() || !lastRead) {
      streak += 1;
    } else {
      streak = 1; // Reset streak
    }

    await Promise.all([
      AsyncStorage.setItem(STREAK_KEY, String(streak)),
      AsyncStorage.setItem(LAST_READ_KEY, today),
    ]);

    return streak;
  } catch {
    return 1;
  }
}
