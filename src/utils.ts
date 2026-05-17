import type { MoodEntry, MoodStats, MoodCategory } from './types';

const STORAGE_KEY = 'mood_journal_entries';

export const getMoodEmoji = (mood: string): string => {
  const emojiMap: Record<string, string> = {
    excellent: '😄',
    good: '😊',
    okay: '😐',
    bad: '😔',
    terrible: '😢'
  };
  return emojiMap[mood] || '😐';
};

export const getMoodColor = (mood: string): string => {
  const colorMap: Record<string, string> = {
    excellent: '#4CAF50',
    good: '#8BC34A',
    okay: '#FFC107',
    bad: '#FF9800',
    terrible: '#f44336'
  };
  return colorMap[mood] || '#FFC107';
};

export const getMoodCategoryFromScore = (score: number): MoodCategory => {
  if (score >= 9) return 'excellent';
  if (score >= 7) return 'good';
  if (score >= 5) return 'okay';
  if (score >= 3) return 'bad';
  return 'terrible';
};

export const getMoodEmojiForScore = (score: number): string => {
  return getMoodEmoji(getMoodCategoryFromScore(score));
};

export const saveEntries = (entries: MoodEntry[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const loadEntries = (): MoodEntry[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return [];
  }

  const parsed = JSON.parse(data) as any[];
  return parsed.map(entry => {
    if (entry && typeof entry.moodBefore === 'number') {
      return entry as MoodEntry;
    }

    const legacyMood = entry?.mood as string | undefined;
    const legacyIntensity = typeof entry?.intensity === 'number' ? entry.intensity : undefined;
    const fallbackScore = legacyIntensity || (legacyMood === 'excellent' ? 9 : legacyMood === 'good' ? 7 : legacyMood === 'okay' ? 5 : legacyMood === 'bad' ? 3 : legacyMood === 'terrible' ? 1 : 5);

    return {
      id: entry.id ?? Date.now().toString(),
      date: entry.date ?? new Date().toISOString().split('T')[0],
      moodBefore: fallbackScore,
      trigger: (entry.triggers && entry.triggers.length > 0 ? entry.triggers[0] : '') as string,
      automaticThought: '',
      cognitiveReframe: '',
      bodyFeelings: [],
      copingStrategy: '',
      copingNotes: undefined,
      moodAfter: fallbackScore,
      note: entry.note ?? undefined,
      mood: legacyMood,
      emoji: entry.emoji,
      intensity: legacyIntensity,
    } as MoodEntry;
  });
};

const tally = (items: string[]) => {
  return items.reduce<Record<string, number>>((counts, item) => {
    const value = item?.trim();
    if (!value) return counts;
    counts[value] = (counts[value] || 0) + 1;
    return counts;
  }, {});
};

const getTopItems = (counts: Record<string, number>, limit = 3) => {
  return Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([item]) => item);
};

export const calculateStats = (entries: MoodEntry[]): MoodStats => {
  if (entries.length === 0) {
    return {
      totalEntries: 0,
      averageMood: 0,
      averageMoodBefore: 0,
      averageMoodAfter: 0,
      averageImprovement: 0,
      copingSuccessRate: 0,
      topTriggers: [],
      topCopingStrategies: [],
      commonBodyFeelings: {},
      moodCounts: {},
      thisWeekAverage: 0,
      trendingMood: 'none'
    };
  }

  const moodCounts: Record<string, number> = {
    excellent: 0,
    good: 0,
    okay: 0,
    bad: 0,
    terrible: 0
  };

  let totalMoodBefore = 0;
  let totalMoodAfter = 0;
  let moodAfterGreaterOrEqual = 0;

  const triggerList: string[] = [];
  const copingList: string[] = [];
  const bodyFeelingList: string[] = [];

  entries.forEach(entry => {
    const category = getMoodCategoryFromScore(entry.moodBefore);
    moodCounts[category]++;
    totalMoodBefore += entry.moodBefore;
    totalMoodAfter += entry.moodAfter;
    if (entry.moodAfter >= entry.moodBefore) {
      moodAfterGreaterOrEqual++;
    }
    if (entry.trigger) triggerList.push(entry.trigger);
    if (entry.copingStrategy) copingList.push(entry.copingStrategy);
    if (entry.bodyFeelings && entry.bodyFeelings.length > 0) {
      bodyFeelingList.push(...entry.bodyFeelings);
    }
  });

  const averageMoodBefore = totalMoodBefore / entries.length;
  const averageMoodAfter = totalMoodAfter / entries.length;
  const averageImprovement = averageMoodAfter - averageMoodBefore;
  const copingSuccessRate = Math.round((moodAfterGreaterOrEqual / entries.length) * 100);

  const triggerCounts = tally(triggerList);
  const copingCounts = tally(copingList);
  const bodyCounts = tally(bodyFeelingList);

  const topTriggers = getTopItems(triggerCounts);
  const topCopingStrategies = getTopItems(copingCounts);

  const averageMood = Math.round(((averageMoodBefore + averageMoodAfter) / 2) * 100) / 100;

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const thisWeekEntries = entries.filter(
    entry => new Date(entry.date) >= oneWeekAgo
  );

  let weekTotal = 0;
  thisWeekEntries.forEach(entry => {
    weekTotal += entry.moodBefore;
  });
  const thisWeekAverage = thisWeekEntries.length > 0 ? weekTotal / thisWeekEntries.length : 0;

  let trendingMood = 'none';
  let maxCount = 0;
  Object.entries(moodCounts).forEach(([mood, count]) => {
    if (count > maxCount) {
      maxCount = count;
      trendingMood = mood;
    }
  });

  return {
    totalEntries: entries.length,
    averageMood,
    averageMoodBefore: Math.round(averageMoodBefore * 100) / 100,
    averageMoodAfter: Math.round(averageMoodAfter * 100) / 100,
    averageImprovement: Math.round(averageImprovement * 100) / 100,
    copingSuccessRate,
    topTriggers,
    topCopingStrategies,
    commonBodyFeelings: bodyCounts,
    moodCounts,
    thisWeekAverage: Math.round(thisWeekAverage * 100) / 100,
    trendingMood
  };
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
