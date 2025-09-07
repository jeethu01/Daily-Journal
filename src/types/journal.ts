export interface JournalEntry {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  title: string;
  content: string;
  mood: Mood;
  tags: string[];
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

export type Mood = 
  | 'excellent' 
  | 'good' 
  | 'neutral' 
  | 'bad' 
  | 'terrible';

export const MOOD_EMOJIS: Record<Mood, string> = {
  excellent: '😄',
  good: '😊',
  neutral: '😐',
  bad: '😔',
  terrible: '😢'
};

export const MOOD_LABELS: Record<Mood, string> = {
  excellent: 'Excellent',
  good: 'Good',
  neutral: 'Neutral',
  bad: 'Bad',
  terrible: 'Terrible'
};

export interface JournalFilters {
  searchTerm?: string;
  mood?: Mood;
  dateFrom?: string;
  dateTo?: string;
  tags?: string[];
}

export interface CreateJournalEntryInput {
  title: string;
  content: string;
  mood: Mood;
  tags: string[];
  date?: string; // Optional, defaults to today
}

// Common activity emojis for suggestions
export const ACTIVITY_EMOJIS = [
  '🏃‍♂️', '💼', '📚', '🍽️', '🧘‍♀️', '🎮', '🎵', '🎨', '🛒', '🚗',
  '✈️', '🏠', '👥', '📱', '💻', '🏋️‍♂️', '🚶‍♂️', '🛌', '🍳', '📺',
  '🌳', '☕', '🍕', '🎬', '📖', '✍️', '🧼', '🛁', '🚿', '👔'
];
