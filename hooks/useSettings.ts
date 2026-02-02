'use client';

import { useLocalStorage } from './useLocalStorage';
import { Settings, DEFAULT_SETTINGS, Category } from '@/types';

export function useSettings() {
  const [settings, setSettings, isLoaded] = useLocalStorage<Settings>('timebudget_settings', DEFAULT_SETTINGS);

  const updateBudget = (minutes: number) => {
    setSettings({ ...settings, dailyBudget: minutes });
  };

  const updateTheme = (theme: 'auto' | 'light' | 'dark') => {
    setSettings({ ...settings, theme });
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setSettings({
      ...settings,
      categories: [...settings.categories, newCategory],
    });
    return newCategory;
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setSettings({
      ...settings,
      categories: settings.categories.map(cat =>
        cat.id === id ? { ...cat, ...updates } : cat
      ),
    });
  };

  const deleteCategory = (id: string) => {
    setSettings({
      ...settings,
      categories: settings.categories.filter(cat => cat.id !== id),
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return {
    settings,
    updateBudget,
    updateTheme,
    addCategory,
    updateCategory,
    deleteCategory,
    resetSettings,
    isLoaded,
  };
}
