"use client";

import { WatchHistory } from "@/types";

const WATCH_HISTORY_STORAGE_KEY = "loveworld_watch_history";

export function getWatchHistory(userId: string): WatchHistory[] {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(WATCH_HISTORY_STORAGE_KEY);
    if (!stored) return [];
    
    const allHistory: WatchHistory[] = JSON.parse(stored);
    return allHistory.filter((history) => history.userId === userId);
  } catch {
    return [];
  }
}

export function getFilmWatchHistory(userId: string, filmId: string, episodeId?: string): WatchHistory | undefined {
  const history = getWatchHistory(userId);
  return history.find(
    (h) => h.filmId === filmId && (!episodeId || h.episodeId === episodeId)
  );
}

export function updateWatchHistory(
  userId: string,
  filmId: string,
  progress: number,
  episodeId?: string
): void {
  if (typeof window === "undefined") return;
  
  try {
    const stored = localStorage.getItem(WATCH_HISTORY_STORAGE_KEY);
    const allHistory: WatchHistory[] = stored ? JSON.parse(stored) : [];
    
    // Remove existing entry for this user+film+episode
    const filtered = allHistory.filter(
      (h) => !(
        h.userId === userId &&
        h.filmId === filmId &&
        (!episodeId || h.episodeId === episodeId)
      )
    );
    
    const newEntry: WatchHistory = {
      id: Date.now().toString(),
      userId,
      filmId,
      watchedAt: new Date().toISOString(),
      progress: Math.min(100, Math.max(0, progress)),
      episodeId,
    };
    
    filtered.push(newEntry);
    localStorage.setItem(WATCH_HISTORY_STORAGE_KEY, JSON.stringify(filtered));
    
    // Dispatch custom event for reactivity
    window.dispatchEvent(new CustomEvent("watch-history-changed"));
  } catch (error) {
    console.error("Error updating watch history:", error);
  }
}

export function clearWatchHistory(userId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const stored = localStorage.getItem(WATCH_HISTORY_STORAGE_KEY);
    if (!stored) return;
    
    const allHistory: WatchHistory[] = JSON.parse(stored);
    const filtered = allHistory.filter((h) => h.userId !== userId);
    
    localStorage.setItem(WATCH_HISTORY_STORAGE_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new CustomEvent("watch-history-changed"));
  } catch (error) {
    console.error("Error clearing watch history:", error);
  }
}

