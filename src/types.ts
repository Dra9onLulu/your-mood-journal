export type MoodCategory = 'excellent' | 'good' | 'okay' | 'bad' | 'terrible';

export interface MoodEntry {
  id: string;
  date: string;
  
  // Self-Monitoring
  moodBefore: number; // 1-10 initial mood
  
  // Cognitive Appraisal
  trigger: string;
  automaticThought: string;
  cognitiveReframe: string;
  
  // Body Awareness
  bodyFeelings: string[]; // e.g., "chest tightness", "headache", "butterflies"
  
  // Emotion Regulation
  copingStrategy: string;
  copingNotes?: string;
  
  // Post-Coping Assessment
  moodAfter: number; // 1-10 mood after coping
  
  // Legacy fields for backward compatibility
  mood?: MoodCategory;
  emoji?: string;
  intensity?: number;
  note?: string;
  triggers?: string[];
  activities?: string[];
}

export type BodyFeelingType = 
  | 'chest_tightness'
  | 'headache'
  | 'butterflies'
  | 'tiredness'
  | 'heaviness'
  | 'restlessness'
  | 'nausea'
  | 'numbness'
  | 'tension'
  | 'other';

export const BODY_FEELINGS: Record<BodyFeelingType, string> = {
  chest_tightness: '😰 Chest tightness',
  headache: '🤕 Headache',
  butterflies: '🦋 Butterflies in stomach',
  tiredness: '😴 Tiredness/fatigue',
  heaviness: '⬇️ Heaviness',
  restlessness: '🚴 Restlessness',
  nausea: '🤢 Nausea',
  numbness: '🔲 Numbness',
  tension: '💪 Muscle tension',
  other: '📝 Other'
};

export const COPING_STRATEGIES = [
  '🫁 Deep breathing exercises',
  '🧘 Meditation/mindfulness',
  '🏃 Exercise/walk',
  '🗣️ Talk to friend/family',
  '🎵 Listen to music',
  '📔 Journaling',
  '✏️ Creative activity (art, music)',
  '😂 Watch something funny',
  '☕ Take a break/rest',
  '🚶 Go outside/nature',
  '💆 Self-care (shower, nap)',
  '🤗 Self-compassion practice',
  '📚 Read',
  '🎮 Gaming',
  '👥 Social activity',
  '🧴 Other'
];

export interface MoodStats {
  totalEntries: number;
  averageMood: number;
  averageMoodBefore: number;
  averageMoodAfter: number;
  averageImprovement: number;
  copingSuccessRate: number;
  topTriggers: string[];
  topCopingStrategies: string[];
  commonBodyFeelings: Record<string, number>;
  moodCounts: Record<string, number>;
  thisWeekAverage: number;
  trendingMood: string;
}
