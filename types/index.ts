export interface TimeEntry {
  id: string;
  category: string;
  duration: number; // minutos
  timestamp: string; // ISO date
  note?: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface Settings {
  dailyBudget: number; // minutos (default: 960 = 16h)
  categories: Category[];
  theme: 'auto' | 'light' | 'dark';
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work', name: 'Trabalho', emoji: '💼', color: '#3b82f6' },
  { id: 'study', name: 'Estudo', emoji: '📚', color: '#8b5cf6' },
  { id: 'home', name: 'Casa', emoji: '🏠', color: '#ec4899' },
  { id: 'family', name: 'Família', emoji: '👨‍👩‍👧', color: '#f59e0b' },
  { id: 'leisure', name: 'Lazer', emoji: '🎮', color: '#10b981' },
  { id: 'health', name: 'Saúde', emoji: '🏃', color: '#ef4444' },
  { id: 'rest', name: 'Descanso', emoji: '😴', color: '#6366f1' },
];

export const DEFAULT_SETTINGS: Settings = {
  dailyBudget: 960, // 16h
  categories: DEFAULT_CATEGORIES,
  theme: 'auto',
};
