'use client';

import { useLocalStorage } from './useLocalStorage';
import { TimeEntry } from '@/types';

export function useTimeEntries() {
  const [entries, setEntries, isLoaded] = useLocalStorage<TimeEntry[]>('timebudget_entries', []);

  const addEntry = (entry: Omit<TimeEntry, 'id'>) => {
    const newEntry: TimeEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setEntries([...entries, newEntry]);
    return newEntry;
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const getEntriesByDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return entries.filter(entry => entry.timestamp.startsWith(dateStr));
  };

  const clearAllEntries = () => {
    setEntries([]);
  };

  return {
    entries,
    addEntry,
    deleteEntry,
    getEntriesByDate,
    clearAllEntries,
    isLoaded,
  };
}
