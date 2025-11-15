import { WatchlistItem } from "@/types";

// Legacy mock data - now using localStorage-based system in lib/watchlist.ts
// Keeping this for backward compatibility and initial seed data
export const mockWatchlist: WatchlistItem[] = [
  {
    id: "1",
    userId: "2",
    filmId: "1",
    addedAt: "2024-01-20T10:00:00Z",
  },
  {
    id: "2",
    userId: "2",
    filmId: "3",
    addedAt: "2024-02-15T14:30:00Z",
  },
];

// These functions now delegate to the localStorage-based system
// Import from lib/watchlist.ts for new code
export { getWatchlist as getUserWatchlist, isInWatchlist } from "@/lib/watchlist";

