"use client";

import { WatchlistItem } from "@/types";

const WATCHLIST_STORAGE_KEY = "loveworld_watchlist";

export function getWatchlist(userId: string): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!stored) return [];
    
    const allItems: WatchlistItem[] = JSON.parse(stored);
    return allItems.filter((item) => item.userId === userId);
  } catch {
    return [];
  }
}

export function isInWatchlist(userId: string, filmId: string): boolean {
  const watchlist = getWatchlist(userId);
  return watchlist.some((item) => item.filmId === filmId);
}

export function addToWatchlist(userId: string, filmId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const existing = getWatchlist(userId);
    if (existing.some((item) => item.filmId === filmId)) {
      return; // Already in watchlist
    }

    const newItem: WatchlistItem = {
      id: Date.now().toString(),
      userId,
      filmId,
      addedAt: new Date().toISOString(),
    };

    const stored = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    const allItems: WatchlistItem[] = stored ? JSON.parse(stored) : [];
    
    // Remove any existing item for this user+film combination
    const filtered = allItems.filter(
      (item) => !(item.userId === userId && item.filmId === filmId)
    );
    
    filtered.push(newItem);
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(filtered));
    
    // Dispatch custom event for reactivity
    window.dispatchEvent(new CustomEvent("watchlist-changed"));
  } catch (error) {
    console.error("Error adding to watchlist:", error);
  }
}

export function removeFromWatchlist(userId: string, filmId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const stored = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!stored) return;
    
    const allItems: WatchlistItem[] = JSON.parse(stored);
    const filtered = allItems.filter(
      (item) => !(item.userId === userId && item.filmId === filmId)
    );
    
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(filtered));
    
    // Dispatch custom event for reactivity
    window.dispatchEvent(new CustomEvent("watchlist-changed"));
  } catch (error) {
    console.error("Error removing from watchlist:", error);
  }
}

export function toggleWatchlist(userId: string, filmId: string): boolean {
  const isIn = isInWatchlist(userId, filmId);
  if (isIn) {
    removeFromWatchlist(userId, filmId);
    return false;
  } else {
    addToWatchlist(userId, filmId);
    return true;
  }
}

