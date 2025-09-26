'use client';

import { useEffect } from 'react';

export interface TipHistoryEntry {
  id: string;
  bill: number;
  tipPercentage: number;
  numberOfPeople: number;
  totalPerPerson: number;
  date: string;
  location?: {
    latitude: number;
    longitude: number;
  };
}

const STORAGE_KEY = 'tipSplitHistory';

export const useTipHistory = (
  setHistory: React.Dispatch<React.SetStateAction<TipHistoryEntry[]>>
) => {
  useEffect(() => {
    try {
      const items = window.localStorage.getItem(STORAGE_KEY);
      if (items) {
        setHistory(JSON.parse(items));
      }
    } catch (error) {
      console.error('Failed to load history from localStorage', error);
    }
  }, [setHistory]);

  const addTipToHistory = (newTip: Omit<TipHistoryEntry, 'id'>) => {
    const newEntry: TipHistoryEntry = {
      ...newTip,
      id: new Date().toISOString() + Math.random(),
    };

    const updateHistoryWithEntry = (entry: TipHistoryEntry) => {
      setHistory((prevHistory) => {
        const newHistory = [entry, ...prevHistory].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
        } catch (error) {
          console.error('Failed to save history', error);
        }
        return newHistory;
      });
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateHistoryWithEntry({
            ...newEntry,
            location: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
          });
        },
        () => {
          updateHistoryWithEntry(newEntry);
        }
      );
    } else {
      updateHistoryWithEntry(newEntry);
    }
  };

  const clearHistory = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setHistory([]);
    } catch (error) {
      console.error('Failed to clear history', error);
    }
  };

  return { addTipToHistory, clearHistory };
};
